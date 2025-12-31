import express from 'express';
import {
    getAllEvents,
    getEventById,
    createEvent
} from '../controllers/eventController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getAllEvents);
router.get('/:id', getEventById);

// Protected routes
router.post('/', authenticate, authorize('organizer', 'admin'), createEvent);

export default router;