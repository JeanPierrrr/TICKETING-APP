import pool from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

export const getTickets = async (req, res) => {
    try {
        const { eventId } = req.params;

        const [tickets] = await pool.query(
            'SELECT * FROM tickets WHERE event_id = ?',
            [eventId]
        );

        res.json({
            success: true,
            tickets
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const createBooking = async (req, res) => {
    try {
        const { eventId, ticketId, quantity } = req.body;
        const userId = req.user.id;

        // Vérifier le ticket
        const [tickets] = await pool.query(
            'SELECT * FROM tickets WHERE id = ? AND event_id = ?',
            [ticketId, eventId]
        );

        if (tickets.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Ticket non trouvé'
            });
        }

        const ticket = tickets[0];
        const availableQuantity = ticket.quantity_available - ticket.quantity_sold;

        if (typeof quantity !== 'number' || isNaN(quantity) || quantity <= 0) {
            return res.status(400).json({
                success: false,
                message: 'La quantité doit être un nombre valide et supérieur à 0.'
            });
        }

        if (typeof ticket.price !== 'number' || isNaN(ticket.price)) {
            return res.status(400).json({
                success: false,
                message: 'Le prix du ticket est invalide.'
            });
        }

        if (quantity > availableQuantity) {
            return res.status(400).json({
                success: false,
                message: `Seulement ${availableQuantity} tickets disponibles`
            });
        }

        // Créer la réservation
        const bookingUuid = uuidv4();
        const totalPrice = quantity * ticket.price;

        const [result] = await pool.query(
            'INSERT INTO bookings (uuid, user_id, event_id, ticket_id, quantity, total_price, status) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [bookingUuid, userId, eventId, ticketId, quantity, totalPrice, 'pending']
        );

        // Mettre à jour la quantité de tickets vendus
        await pool.query(
            'UPDATE tickets SET quantity_sold = quantity_sold + ? WHERE id = ?',
            [quantity, ticketId]
        );

        // Mettre à jour le nombre de tickets vendus pour l'événement
        await pool.query(
            'UPDATE events SET tickets_sold = tickets_sold + ? WHERE id = ?',
            [quantity, eventId]
        );

        res.status(201).json({
            success: true,
            message: 'Réservation créée avec succès',
            bookingId: result.insertId,
            uuid: bookingUuid
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const getBookings = async (req, res) => {
    try {
        const userId = req.user.id;

        const [bookings] = await pool.query(
            `SELECT b.*, e.title as event_title, e.start_date, t.ticket_type, t.price
             FROM bookings b
             JOIN events e ON b.event_id = e.id
             JOIN tickets t ON b.ticket_id = t.id
             WHERE b.user_id = ?
             ORDER BY b.created_at DESC`,
            [userId]
        );

        res.json({
            success: true,
            bookings
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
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

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                success: false,
                message: 'Cette réservation est déjà annulée'
            });
        }

        // Annuler la réservation
        await pool.query(
            'UPDATE bookings SET status = ?, cancelled_date = NOW() WHERE id = ?',
            ['cancelled', bookingId]
        );

        // Remettre à jour les quantités
        await pool.query(
            'UPDATE tickets SET quantity_sold = quantity_sold - ? WHERE id = ?',
            [booking.quantity, booking.ticket_id]
        );

        await pool.query(
            'UPDATE events SET tickets_sold = tickets_sold - ? WHERE id = ?',
            [booking.quantity, booking.event_id]
        );

        res.json({
            success: true,
            message: 'Réservation annulée avec succès'
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
