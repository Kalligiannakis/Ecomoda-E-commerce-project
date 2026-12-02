-- Έλεγχος αποθέματος ρούχων
SELECT * FROM products ORDER BY id;

-- Έλεγχος παραγγελιών
SELECT * FROM orders ORDER BY order_id DESC;

-- Έλεγχος αυτόματων πωλήσεων (από το Trigger)
SELECT * FROM transactions ORDER BY transaction_id DESC;

-- Έλεγχος ρυθμίσεων & αιτημάτων υποστήριξης
SELECT * FROM store_settings;
SELECT * FROM support_tickets ORDER BY ticket_id DESC;