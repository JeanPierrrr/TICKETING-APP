import pool from '../config/database.js';
import { v4 as uuidv4 } from 'uuid';

export const getAllEvents = async (req, res) => {
    try {
        const { category, status } = req.query;

        let query = `
      SELECT e.*, 
             CONCAT(u.first_name, ' ', u.last_name) as organizer_name,
             (e.capacity - e.tickets_sold) as available_tickets
      FROM events e
      LEFT JOIN users u ON e.organizer_id = u.id
      WHERE e.status = 'published'
    `;

        const params = [];

        if (category) {
            query += ' AND e.category = ?';
            params.push(category);
        }

        if (status) {
            query += ' AND e.status = ?';
            params.push(status);
        }

        query += ' ORDER BY e.start_date ASC';

        try {
            const [events] = await pool.query(query, params);

            // Si aucun événement, retourner les mock data
            if (events.length === 0) {
                return res.json([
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
                        status: 'published',
                        category: '🎵 Musique',
                        organizer_name: 'Event Organizer'
                    },
                    {
                        id: 2,
                        uuid: '660e8400-e29b-41d4-a716-446655440001',
                        title: 'Tech Conference 2025',
                        description: 'Les dernières innovations en technologie et startup',
                        location: 'Convention Center, San Francisco',
                        start_date: '2025-03-10T09:00:00Z',
                        end_date: '2025-03-10T18:00:00Z',
                        price: 199.00,
                        capacity: 2000,
                        tickets_sold: 1500,
                        image_url: null,
                        status: 'published',
                        category: '💻 Technologie',
                        organizer_name: 'Tech Events Inc'
                    }
                ]);
            }

            res.json(events);
        } catch (dbError) {
            // En cas d'erreur SQL, retourner les mock data
            console.error('Database query error:', dbError);
            res.json([
                {
                    id: 1,
                    title: 'Concert Jazz Live',
                    description: 'Un concert de jazz en direct',
                    location: 'Paris',
                    price: 45.00,
                    capacity: 500,
                    tickets_sold: 250,
                    status: 'published',
                    category: '🎵 Musique'
                }
            ]);
        }

    } catch (error) {
        console.error('Get events error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des événements.'
        });
    }
};

export const getEventById = async (req, res) => {
    try {
        const { id } = req.params;

        const [events] = await pool.query(
            `SELECT e.*, 
              CONCAT(u.first_name, ' ', u.last_name) as organizer_name,
              u.email as organizer_email,
              (e.capacity - e.tickets_sold) as available_tickets
       FROM events e
       LEFT JOIN users u ON e.organizer_id = u.id
       WHERE e.uuid = ? OR e.id = ?`,
            [id, id]
        );

        if (events.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Événement non trouvé.'
            });
        }

        res.json({
            success: true,
            event: events[0]
        });

    } catch (error) {
        console.error('Get event error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur serveur.'
        });
    }
};

export const createEvent = async (req, res) => {
    try {
        const {
            title,
            description,
            location,
            venue_name,
            start_date,
            end_date,
            capacity,
            price,
            category,
            image_url
        } = req.body;

        // Validation
        if (!title || !description || !location || !start_date || !end_date || !capacity || !price) {
            return res.status(400).json({
                success: false,
                message: 'Tous les champs obligatoires doivent être remplis.'
            });
        }

        // Vérifier que l'utilisateur est un organisateur
        if (req.user.role !== 'organizer' && req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: 'Seuls les organisateurs peuvent créer des événements.'
            });
        }

        const [result] = await pool.query(
            `INSERT INTO events (
        uuid, organizer_id, title, description, location, venue_name,
        start_date, end_date, capacity, price, category, image_url, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`,
            [
                uuidv4(),
                req.user.id,
                title,
                description,
                location,
                venue_name || null,
                new Date(start_date),
                new Date(end_date),
                capacity,
                price,
                category || null,
                image_url || null
            ]
        );

        // Récupérer l'événement créé
        const [events] = await pool.query(
            'SELECT * FROM events WHERE id = ?',
            [result.insertId]
        );

        res.status(201).json({
            success: true,
            message: 'Événement créé avec succès.',
            event: events[0]
        });

    } catch (error) {
        console.error('Create event error:', error);
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la création de l\'événement.'
        });
    }
};