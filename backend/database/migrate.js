import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function runMigration() {
    let connection;

    try {
        // Connexion sans base de données spécifique
        connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || ''
        });

        console.log('🔄 Starting database migration...');

        // Créer la base de données si elle n'existe pas
        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME || 'ticketing'} 
      CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);

        console.log('✅ Database created/verified');

        // Utiliser la base de données
        await connection.query(`USE ${process.env.DB_NAME || 'ticketing'}`);

        // Lire le fichier schema.sql
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Exécuter les commandes SQL une par une
        const statements = schema
            .split(';')
            .map(statement => statement.trim())
            .filter(statement => statement.length > 0);

        for (const statement of statements) {
            try {
                await connection.query(statement);
                console.log(`✓ Executed: ${statement.substring(0, 50)}...`);
            } catch (error) {
                // Ignorer les erreurs de "table already exists"
                if (!error.message.includes('already exists')) {
                    console.error('Error executing statement:', error.message);
                }
            }
        }

        // Ajout d'événements pour Technologie et Art & Culture
        try {
            await connection.query(`INSERT INTO events (organizer_id, title, description, location, start_date, end_date, capacity, price, status, category) VALUES 
                (2, 'Salon Tech Paris', 'Salon des innovations technologiques', 'Paris Expo Porte de Versailles', '2025-03-10 09:00:00', '2025-03-12 18:00:00', 2000, 59.99, 'published', 'tech'),
                (2, 'Expo Art Moderne', 'Exposition d''art contemporain et moderne', 'Musée d''Art Moderne, Paris', '2025-04-05 10:00:00', '2025-04-20 18:00:00', 500, 25.00, 'published', 'art')
            `);
            console.log('✓ Événements Technologie et Art & Culture ajoutés');
        } catch (error) {
            if (!String(error.message).includes('Duplicate entry')) {
                console.error('Erreur ajout événements:', error.message);
            }
        }

        console.log('🎉 Migration completed successfully!');

    } catch (error) {
        console.error('❌ Migration failed:', error);
    } finally {
        if (connection) {
            await connection.end();
        }
    }
}

// Exécuter la migration
runMigration();