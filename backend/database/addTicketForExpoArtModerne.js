import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function addTicketForExpoArtModerne() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'ticketing',
    });

    // Récupérer l'id de l'événement Expo Art Moderne
    const [events] = await connection.query("SELECT id FROM events WHERE title = 'Expo Art Moderne' LIMIT 1");
    if (events.length === 0) {
        console.log("Événement 'Expo Art Moderne' non trouvé.");
        await connection.end();
        return;
    }
    const eventId = events[0].id;

    // Vérifier s'il y a déjà un ticket pour cet événement
    const [tickets] = await connection.query('SELECT id FROM tickets WHERE event_id = ?', [eventId]);
    if (tickets.length === 0) {
        await connection.query(
            `INSERT INTO tickets (event_id, user_id, ticket_number, qr_code_data, status, price, price_paid, quantity_available, quantity_sold) VALUES (?, 1, CONCAT('T-', UUID()), 'QR-EXPO-ART', 'reserved', 25.00, 25.00, 100, 0)`,
            [eventId]
        );
        console.log(`Ticket ajouté pour l'événement Expo Art Moderne (id=${eventId})`);
    } else {
        console.log('Un ticket existe déjà pour cet événement.');
    }
    await connection.end();
}

addTicketForExpoArtModerne().catch(console.error);
