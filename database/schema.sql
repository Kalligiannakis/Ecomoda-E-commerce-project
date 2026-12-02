-- Tables Remove

DROP TRIGGER IF EXISTS trg_before_order_insert ON orders;
DROP TRIGGER IF EXISTS trg_after_order_insert ON orders;
DROP TRIGGER IF EXISTS trg_after_order_status_update ON orders;

DROP FUNCTION IF EXISTS fn_calc_order_total() CASCADE;
DROP FUNCTION IF EXISTS fn_after_order_insert() CASCADE;
DROP FUNCTION IF EXISTS fn_auto_handle_new_order() CASCADE;
DROP FUNCTION IF EXISTS fn_auto_restock_on_cancel() CASCADE;

DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS customers CASCADE;
DROP TABLE IF EXISTS store_settings CASCADE;
DROP TABLE IF EXISTS support_tickets CASCADE;
DROP TABLE IF EXISTS messages CASCADE;

-- Tables Create

CREATE TABLE customers (
    customer_id SERIAL PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    category VARCHAR(80) NOT NULL,
    size VARCHAR(20) NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    stock INT NOT NULL DEFAULT 0 CHECK (stock >= 0),
    icon VARCHAR(10) DEFAULT '👕',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    order_code VARCHAR(20) UNIQUE NOT NULL,
    customer_id INT REFERENCES customers(customer_id) ON DELETE SET NULL,
    customer_name VARCHAR(100) NOT NULL,
    product_id INT REFERENCES products(id) ON DELETE SET NULL,
    quantity INT NOT NULL DEFAULT 1 CHECK (quantity > 0),
    payment_method VARCHAR(40) DEFAULT 'Πιστωτική Κάρτα',
    status VARCHAR(30) DEFAULT 'Σε εξέλιξη' CHECK (status IN ('Σε εξέλιξη', 'Ολοκληρωμένη', 'Ακυρωμένη')),
    total NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
    transaction_id SERIAL PRIMARY KEY,
    trx_code VARCHAR(20) UNIQUE NOT NULL,
    order_id INT REFERENCES orders(order_id) ON DELETE CASCADE,
    customer VARCHAR(100) NOT NULL,
    product_id INT REFERENCES products(id) ON DELETE SET NULL,
    product VARCHAR(150) NOT NULL,
    method VARCHAR(40) NOT NULL,
    amount NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE store_settings (
    id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
    admin_name VARCHAR(100) DEFAULT 'Admin Ecomoda',
    admin_email VARCHAR(120) DEFAULT 'admin@ecomoda.gr',
    admin_phone VARCHAR(30) DEFAULT '+30 210 1234567',
    store_name VARCHAR(100) DEFAULT 'Ecomoda Commerce',
    store_currency VARCHAR(20) DEFAULT 'Ευρώ (€)',
    free_shipping NUMERIC(10, 2) DEFAULT 50.00,
    dark_mode BOOLEAN DEFAULT FALSE
);

CREATE TABLE support_tickets (
    ticket_id SERIAL PRIMARY KEY,
    ticket_code VARCHAR(20) UNIQUE NOT NULL,
    subject VARCHAR(150) NOT NULL,
    category VARCHAR(60) NOT NULL,
    priority VARCHAR(30) DEFAULT 'Κανονική',
    message TEXT,
    status VARCHAR(30) DEFAULT 'Νέο Αίτημα',
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
    message_id SERIAL PRIMARY KEY,
    order_code VARCHAR(20) NOT NULL,
    customer_name VARCHAR(100) NOT NULL,
    sender VARCHAR(20) NOT NULL CHECK (sender IN ('incoming', 'outgoing')),
    body TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

--PostgreSQL Triggers

-- Trigger A (BEFORE INSERT): Calculates the total amount of an order based on product price and quantity
CREATE OR REPLACE FUNCTION fn_calc_order_total()
RETURNS TRIGGER AS $$
DECLARE
    v_product_price NUMERIC(10, 2);
BEGIN
    SELECT price INTO v_product_price
    FROM products
    WHERE id = NEW.product_id;

    IF NEW.total IS NULL OR NEW.total = 0 THEN
        NEW.total := COALESCE(v_product_price, 25.00) * NEW.quantity;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_before_order_insert
BEFORE INSERT ON orders
FOR EACH ROW
EXECUTE FUNCTION fn_calc_order_total();

-- Trigger B (AFTER INSERT): Reduces the stock of the product and creates a transaction record after an order is placed
CREATE OR REPLACE FUNCTION fn_after_order_insert()
RETURNS TRIGGER AS $$
DECLARE
    v_product_name VARCHAR(150);
BEGIN
    SELECT name INTO v_product_name
    FROM products
    WHERE id = NEW.product_id;

    UPDATE products
    SET stock = GREATEST(0, stock - NEW.quantity)
    WHERE id = NEW.product_id;

    INSERT INTO transactions (trx_code, order_id, customer, product_id, product, method, amount)
    VALUES (
        '#TRX-' || (9000 + NEW.order_id),
        NEW.order_id,
        NEW.customer_name,
        NEW.product_id,
        COALESCE(v_product_name, 'Είδος Ρουχισμού'),
        NEW.payment_method,
        NEW.total
    );

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_after_order_insert
AFTER INSERT ON orders
FOR EACH ROW
EXECUTE FUNCTION fn_after_order_insert();

-- Trigger C (AFTER UPDATE): Restocks the product and deletes the transaction record if an order is canceled
CREATE OR REPLACE FUNCTION fn_auto_restock_on_cancel()
RETURNS TRIGGER AS $$
BEGIN
    IF OLD.status <> 'Ακυρωμένη' AND NEW.status = 'Ακυρωμένη' THEN
        UPDATE products
        SET stock = stock + OLD.quantity
        WHERE id = OLD.product_id;

        DELETE FROM transactions
        WHERE order_id = OLD.order_id;
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_after_order_status_update
AFTER UPDATE OF status ON orders
FOR EACH ROW
EXECUTE FUNCTION fn_auto_restock_on_cancel();

--Seed Data

INSERT INTO store_settings DEFAULT VALUES;

INSERT INTO products (name, category, size, price, stock, icon) VALUES
('Organic Cotton Basic T-Shirt', 'Μπλούζες & T-Shirts', 'XS - L', 24.90, 32, '👕'),
('Recycled Denim High-Waist Jeans', 'Παντελόνια & Jeans', 'S - XL', 59.00, 12, '👖'),
('Eco Linen Summer Midi Dress', 'Φορέματα & Φούστες', 'XS - L', 68.50, 4, '👗'),
('Hemp Fleece Oversized Hoodie', 'Πανωφόρια & Ζακέτες', 'S - XL', 74.00, 8, '🧥'),
('Bamboo Fiber Relaxed Chinos', 'Παντελόνια & Jeans', 'S - XL', 49.90, 18, '👖'),
('Knitted Recycled Wool Cardigan', 'Πανωφόρια & Ζακέτες', 'One Size', 62.00, 3, '🧣');

INSERT INTO customers (full_name, email) VALUES
('Γιάννης Παπαδόπουλος', 'giannis@ecomoda.gr'),
('Μαρία Δημητρίου', 'maria@ecomoda.gr');

INSERT INTO orders (order_code, customer_id, customer_name, product_id, quantity, payment_method, status) VALUES
('#ORD-1001', 1, 'Γιάννης Παπαδόπουλος', 1, 2, 'Πιστωτική Κάρτα', 'Σε εξέλιξη'),
('#ORD-1002', 2, 'Μαρία Δημητρίου', 3, 1, 'PayPal', 'Ολοκληρωμένη');

INSERT INTO support_tickets (ticket_code, subject, category, priority, status) VALUES
('#TCK-401', 'Συγχρονισμός αποθέματος στις ζακέτες', 'Αποθήκη Ρούχων', 'Κανονική', 'Απαντήθηκε');

INSERT INTO messages (order_code, customer_name, sender, body, is_read) VALUES
('#ORD-1001', 'Λεωνίδας Παπαδόπουλος', 'incoming', 'Καλησπέρα! Μπορώ να μάθω σε ποιο στάδιο βρίσκεται η παραγγελία μου;', FALSE),
('#ORD-1001', 'Λεωνίδας Παπαδόπουλος', 'outgoing', 'Γεια σας! Η παραγγελία σας ετοιμάζεται και θα αποσταλεί σύντομα.', TRUE),
('#ORD-1002', 'Μάνος Ακουμιανάκης', 'incoming', 'Παρέλαβα σήμερα το δέμα, εξαιρετική ποιότητα!', FALSE),
('#ORD-1003', 'Κώστας Στιβακτάκης', 'incoming', 'Θα ήθελα να επιβεβαιώσω ότι ακυρώθηκε η παραγγελία μου.', FALSE);