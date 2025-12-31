import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database.js';

// Routes
import authRoutes from './routes/auth.js';
import eventRoutes from './routes/events.js';
import ticketRoutes from './routes/tickets.js';
import paymentRoutes from './routes/payments.js';

// Charger .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express.json());

// Root route
app.get('/', (req, res) => {
    res.json({
        message: '🎫 Ticketing API',
        version: '1.0.0',
        status: 'running',
        redirectTo: '/api/health'
    });
});

// Test de connexion à la base de données au démarrage
let dbConnected = false;

app.use(async (req, res, next) => {
    if (!dbConnected) {
        dbConnected = await testConnection();
        if (!dbConnected) {
            console.warn('⚠️ Database connection failed - using mock data');
        }
    }
    next();
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        services: {
            api: 'running',
            database: dbConnected ? 'connected' : 'mock',
            environment: process.env.NODE_ENV
        }
    });
});

// Routes API
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/tickets', ticketRoutes);
app.use('/api/payments', paymentRoutes);

// Mock data - Fallback si la base de données n'est pas disponible
const mockEvents = [
    {
        id: 1,
        uuid: '550e8400-e29b-41d4-a716-446655440000',
        title: 'Concert Jazz Live',
        description: 'Un concert de jazz en direct avec les meilleurs musiciens',
        location: 'Salle de concert Paris',
        start_date: '2025-01-15T20:00:00Z',
        end_date: '2025-01-15T23:00:00Z',
        price: 45.00,
        capacity: 500,
        tickets_sold: 250,
        image_url: null,
        status: 'published'
    },
    {
        id: 2,
        uuid: '550e8400-e29b-41d4-a716-446655440001',
        title: 'Festival Électronique',
        description: 'Le plus grand festival de musique électronique de l\'année',
        location: 'Parc Jean Drapeau, Montréal',
        start_date: '2025-02-20T18:00:00Z',
        end_date: '2025-02-21T05:00:00Z',
        price: 99.00,
        capacity: 5000,
        tickets_sold: 4200,
        image_url: null,
        status: 'published'
    },
    {
        id: 3,
        uuid: '550e8400-e29b-41d4-a716-446655440002',
        title: 'Conférence Tech 2025',
        description: 'Les dernières innovations en technologie et startup',
        location: 'Convention Center, San Francisco',
        start_date: '2025-03-10T09:00:00Z',
        end_date: '2025-03-10T18:00:00Z',
        price: 199.00,
        capacity: 2000,
        tickets_sold: 1500,
        image_url: null,
        status: 'published'
    }
];

// Fallback API endpoints avec données mockées
app.get('/api/events-fallback', (req, res) => {
    res.json(mockEvents);
});
app.get('/api/events/:id-fallback', (req, res) => {
    const event = mockEvents.find(e => e.id === parseInt(req.params.id));
    if (!event) {
        return res.status(404).json({ error: 'Event not found' });
    }
    res.json(event);
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found',
        path: req.path,
        method: req.method,
        availableRoutes: [
            'GET /api/health',
            'GET /api/events',
            'GET /api/events/:id',
            'POST /api/auth/register',
            'POST /api/auth/login',
            'GET /api/auth/profile',
            'GET /api/tickets/events/:eventId/tickets',
            'POST /api/tickets/bookings',
            'GET /api/tickets/bookings',
            'DELETE /api/tickets/bookings/:bookingId',
            'POST /api/payments/payment-intent',
            'POST /api/payments/confirm-payment'
        ]
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Backend Server running on http://localhost:${PORT}`);
    console.log(`📁 Environment: ${process.env.NODE_ENV}`);
    console.log(`✅ CORS enabled for: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
});