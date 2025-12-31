import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function addTicketsForAllEvents() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'ticketing',
    });

    // Récupérer tous les événements
    const [events] = await connection.query('SELECT id FROM events');

    for (const event of events) {
        // Vérifier s'il y a déjà des tickets pour cet événement
        const [tickets] = await connection.query('SELECT id FROM tickets WHERE event_id = ?', [event.id]);
        if (tickets.length === 0) {
            // Créer un ticket par défaut avec prix et quantité
            await connection.query(
                `INSERT INTO tickets (event_id, user_id, ticket_number, qr_code_data, status, price, price_paid, quantity_available, quantity_sold) VALUES (?, 1, CONCAT('T-', UUID()), 'QR-DATA', 'reserved', 20.00, 20.00, 100, 0)`,
                [event.id]
            );
            console.log(`Ticket ajouté pour l'événement id=${event.id}`);
        }
    }
    await connection.end();
    console.log('Ajout des tickets terminé.');
}

addTicketsForAllEvents().catch(console.error);
