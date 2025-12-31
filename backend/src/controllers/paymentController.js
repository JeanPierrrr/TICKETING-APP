import stripe from 'stripe';
import pool from '../config/database.js';

const stripeClient = stripe(process.env.STRIPE_SECRET_KEY);

export const createPaymentIntent = async (req, res) => {
    try {
        const { bookingId, amount } = req.body;
        const userId = req.user.id;

        // Vérifier que la réservation appartient à l'utilisateur
        const [bookings] = await pool.query(
            'SELECT * FROM bookings WHERE id = ? AND user_id = ?',
            [bookingId, userId]
        );

        if (bookings.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Réservation non trouvée'
            });
        }

        const booking = bookings[0];

        // Créer une intention de paiement Stripe
        const paymentIntent = await stripeClient.paymentIntents.create({
            amount: Math.round(amount * 100), // Convertir en centimes
            currency: 'eur',
            metadata: {
                bookingId: booking.uuid,
                userId: booking.user_id,
                eventId: booking.event_id
            }
        });

        res.json({
            success: true,
            clientSecret: paymentIntent.client_secret,
            paymentIntentId: paymentIntent.id
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const confirmPayment = async (req, res) => {
    try {
        const { bookingId, paymentIntentId } = req.body;
        const userId = req.user.id;

        // Vérifier la réservation
        const [bookings] = await pool.query(
            'SELECT * FROM bookings WHERE id = ? AND user_id = ?',
            [bookingId, userId]
        );

        if (bookings.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Réservation non trouvée'
            });
        }

        // Vérifier le paiement auprès de Stripe
        const paymentIntent = await stripeClient.paymentIntents.retrieve(paymentIntentId);

        if (paymentIntent.status !== 'succeeded') {
            return res.status(400).json({
                success: false,
                message: 'Paiement non confirmé'
            });
        }

        // Mettre à jour la réservation
        await pool.query(
            'UPDATE bookings SET status = ?, stripe_payment_id = ?, confirmation_date = NOW() WHERE id = ?',
            ['confirmed', paymentIntentId, bookingId]
        );

        res.json({
            success: true,
            message: 'Paiement confirmé avec succès',
            booking: {
                id: bookings[0].id,
                uuid: bookings[0].uuid,
                status: 'confirmed'
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const handleWebhook = async (req, res) => {
    const sig = req.headers['stripe-signature'];

    try {
        const event = stripeClient.webhooks.constructEvent(
            req.body,
            sig,
            process.env.STRIPE_WEBHOOK_SECRET
        );

        if (event.type === 'payment_intent.succeeded') {
            const paymentIntent = event.data.object;

            // Mettre à jour la réservation
            await pool.query(
                'UPDATE bookings SET status = ?, stripe_payment_id = ? WHERE uuid = ?',
                ['confirmed', paymentIntent.id, paymentIntent.metadata.bookingId]
            );
        }

        res.json({ received: true });
    } catch (error) {
        res.status(400).send(`Webhook Error: ${error.message}`);
    }
};
