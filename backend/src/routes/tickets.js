import express from 'express';
import {
    getTickets,
    createBooking,
    getBookings,
    cancelBooking
} from '../controllers/ticketController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Routes publiques
router.get('/events/:eventId/tickets', getTickets);

// Routes protégées (nécessitent authentification)
router.post('/bookings', authenticate, createBooking);
router.get('/bookings', authenticate, getBookings);
router.delete('/bookings/:bookingId', authenticate, cancelBooking);

export default router;
