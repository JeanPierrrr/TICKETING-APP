import express from 'express';
import {
    createPaymentIntent,
    confirmPayment,
    handleWebhook
} from '../controllers/paymentController.js';
import { authenticate } from '../middleware/auth.js';
import twilio from 'twilio';

const router = express.Router();

// Routes protégées (nécessitent authentification)
router.post('/payment-intent', authenticate, createPaymentIntent);
router.post('/confirm-payment', authenticate, confirmPayment);

// Webhook Stripe (public, mais sécurisé par signature)
router.post('/webhook', express.raw({ type: 'application/json' }), handleWebhook);

// Envoi d'un SMS de validation (public, pour test)
router.post('/send-validation-sms', async (req, res) => {
    const { phone, amount, quantity } = req.body;
    if (!phone || !amount || !quantity) {
        return res.status(400).json({ message: 'Paramètres manquants' });
    }
    try {
        const accountSid = process.env.TWILIO_SID;
        const authToken = process.env.TWILIO_TOKEN;
        const fromNumber = process.env.TWILIO_FROM;
        const client = twilio(accountSid, authToken);
        await client.messages.create({
            body: `Votre paiement de ${amount} XOF pour ${quantity} ticket(s) a été initié.`,
            from: fromNumber,
            to: phone.startsWith('+') ? phone : '+221' + phone
        });
        return res.json({ success: true });
    } catch (e) {
        return res.status(500).json({ message: "Erreur lors de l'envoi du SMS" });
    }
});

export default router;
