-- Table tickets
CREATE TABLE IF NOT EXISTS tickets (
    id INT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    event_id INT NOT NULL,
    user_id INT NOT NULL,
    ticket_number VARCHAR(50) UNIQUE NOT NULL,
    qr_code_data TEXT NOT NULL,
    status ENUM('reserved','paid','cancelled','checked_in','refunded') DEFAULT 'reserved',
    price DECIMAL(10, 2) NOT NULL DEFAULT 0,
    price_paid DECIMAL(10, 2) NOT NULL DEFAULT 0,
    quantity_available INT NOT NULL DEFAULT 100,
    quantity_sold INT NOT NULL DEFAULT 0,
    attendee_first_name VARCHAR(100),
    attendee_last_name VARCHAR(100),
    attendee_email VARCHAR(255),
    seat_number VARCHAR(20),
    purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    check_in_time TIMESTAMP NULL,
    payment_intent_id VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY idx_ticket_number (ticket_number),
    UNIQUE KEY idx_uuid (uuid),
    KEY idx_event (event_id),
    KEY idx_user (user_id),
    CONSTRAINT FK_tickets_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    CONSTRAINT FK_tickets_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Table bookings
CREATE TABLE IF NOT EXISTS bookings (
    id INT PRIMARY KEY AUTO_INCREMENT,
    uuid VARCHAR(36) UNIQUE NOT NULL,
    user_id INT NOT NULL,
    event_id INT NOT NULL,
    ticket_id INT NOT NULL,
    quantity INT NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
    total_price DECIMAL(10,2) NOT NULL,
    payment_status ENUM('unpaid','paid','refunded') DEFAULT 'unpaid',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY idx_uuid (uuid),
    KEY idx_user (user_id),
    KEY idx_event (event_id),
    KEY idx_ticket (ticket_id),
    CONSTRAINT FK_bookings_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT FK_bookings_event FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    CONSTRAINT FK_bookings_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE
);

-- Table de liaison bookings <-> tickets
CREATE TABLE IF NOT EXISTS booking_tickets (
    booking_id INT NOT NULL,
    ticket_id INT NOT NULL,
    PRIMARY KEY (booking_id, ticket_id),
    CONSTRAINT FK_booking_tickets_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
    CONSTRAINT FK_booking_tickets_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE
);

-- Données d'exemple utilisateurs
INSERT IGNORE INTO users (
    email, password_hash, first_name, last_name, role
) VALUES
    ('admin@ticketing.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeG3YkEF.ZkNDeD6iH3PPndkC1CzxW5t6', 'Admin', 'System', 'admin'),
    ('organizer@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeG3YkEF.ZkNDeD6iH3PPndkC1CzxW5t6', 'Event', 'Organizer', 'organizer'),
    ('user@example.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeG3YkEF.ZkNDeD6iH3PPndkC1CzxW5t6', 'John', 'Doe', 'user');

-- Données d'exemple événements
INSERT INTO events (
    organizer_id, title, description, location, start_date, end_date, capacity, price, status
) VALUES
    -- Événements Technologies
    (2, 'Conférence Tech', 'Conférence sur les dernières technologies', 'Station F, Paris', '2024-07-10 09:00:00', '2024-07-10 18:00:00', 300, 149.99, 'published'),
    (2, 'Salon Innovation', 'Salon international de l’innovation et des startups', 'Palais des Congrès, Paris', '2024-09-15 10:00:00', '2024-09-15 18:00:00', 1000, 99.99, 'published'),
    -- Événements Arts
    (2, 'Expo Art Moderne', 'Exposition d’art moderne et contemporain', 'Musée d’Art Moderne, Paris', '2024-05-01 10:00:00', '2024-05-31 18:00:00', 2000, 29.99, 'published'),
    (2, 'Festival de Peinture', 'Festival international de peinture', 'Montmartre, Paris', '2024-06-10 09:00:00', '2024-06-12 19:00:00', 500, 19.99, 'published');