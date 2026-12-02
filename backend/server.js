const express = require("express");
const cors = require("cors");
const path = require("path");
const db = require("./config/db");

const app = express();
app.use(cors());
app.use(express.json());

function sendDatabaseError(res, err) {
    console.error("Database error:", err);
    res.status(503).json({ error: "Database unavailable", detail: err.message });
}

//  Boostrap Endpoint to fetch all CRM data at once
app.get("/api/crm-data", async (req, res) => {
    try {
        const [orders, products, sales, settings, tickets, stats, customers] = await Promise.all([
            db.query("SELECT order_id, order_code AS id, customer_name AS customer, TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') AS date, status, total::float FROM orders ORDER BY order_id DESC"),
            db.query("SELECT id, name, category, size, price::float, stock, icon FROM products ORDER BY id DESC"),
            db.query("SELECT trx_code AS id, customer, product, TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') AS date, (created_at::date = CURRENT_DATE) AS \"isToday\", method, amount::float FROM transactions ORDER BY transaction_id DESC"),
            db.query("SELECT * FROM store_settings WHERE id = 1"),
            db.query("SELECT ticket_code AS id, subject, category, priority, status FROM support_tickets ORDER BY ticket_id DESC"),
            db.query("SELECT COALESCE(SUM(amount),0)::float AS revenue, COALESCE(AVG(amount),0)::float AS avg_cart, COUNT(*)::int AS total_orders FROM transactions"),
            db.query("SELECT COUNT(*)::int AS count FROM customers")
        ]);

        res.json({
            orders: orders.rows,
            products: products.rows,
            sales: sales.rows,
            settings: settings.rows[0] || {},
            tickets: tickets.rows,
            reports: {
                totalRevenue: stats.rows[0].revenue,
                avgCart: stats.rows[0].avg_cart,
                totalOrders: stats.rows[0].total_orders,
                totalCustomers: customers.rows[0].count
            }
        });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// Orders Endpoints
app.get("/api/orders", async (req, res) => {
    try {
        const result = await db.query(`
            SELECT order_id, order_code AS id, customer_name AS customer,
                   TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') AS date,
                   status, total::float
            FROM orders
            ORDER BY order_id DESC
        `);
        res.json(result.rows);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.patch("/api/orders/:code/status", async (req, res) => {
    const { status } = req.body;
    const code = decodeURIComponent(req.params.code);
    try {
        const result = await db.query(
            "UPDATE orders SET status = $1 WHERE order_code = $2 RETURNING *",
            [status, code]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// Products Endpoints
app.get("/api/products", async (req, res) => {
    try {
        const result = await db.query(
            "SELECT id, name, category, size, price::float, stock, icon FROM products ORDER BY id DESC"
        );
        res.json(result.rows);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.post("/api/products", async (req, res) => {
    const { name, category, size, price, stock, icon } = req.body;
    if (!name || !category || price == null || stock == null) {
        return res.status(400).json({ error: "name, category, price and stock are required" });
    }
    try {
        const result = await db.query(
            "INSERT INTO products (name, category, size, price, stock, icon) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
            [name, category, size, price, stock, icon || "👕"]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.patch("/api/products/:id/stock", async (req, res) => {
    const { delta } = req.body;
    if (!Number.isInteger(Number(delta))) {
        return res.status(400).json({ error: "delta must be an integer" });
    }
    try {
        const result = await db.query(
            "UPDATE products SET stock = GREATEST(0, stock + $1) WHERE id = $2 RETURNING *",
            [delta, req.params.id]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.delete("/api/products/:id", async (req, res) => {
    try {
        await db.query("DELETE FROM products WHERE id = $1", [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// 4. Sales and Reports Endpoints
app.get("/api/sales", async (req, res) => {
    try {
        const result = await db.query(`
            SELECT trx_code AS id, customer, product,
                   TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') AS date,
                   (created_at::date = CURRENT_DATE) AS "isToday",
                   method, amount::float
            FROM transactions
            ORDER BY transaction_id DESC
        `);
        res.json(result.rows);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.post("/api/sales", async (req, res) => {
    const { customer, product, amount, method } = req.body;
    if (!customer || !product || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
        return res.status(400).json({ error: "customer, product and a positive amount are required" });
    }
    try {
        const prodRes = await db.query("SELECT id FROM products WHERE name ILIKE $1 LIMIT 1", [`%${product}%`]);
        const productId = prodRes.rows[0]?.id || 1;
        const orderCode = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;

        await db.query(
            "INSERT INTO orders (order_code, customer_name, product_id, quantity, payment_method, status, total) VALUES ($1, $2, $3, 1, $4, 'Ολοκληρωμένη', $5)",
            [orderCode, customer, productId, method, amount]
        );
        res.json({ success: true });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.get("/api/reports", async (req, res) => {
    try {
        const [statsRes, custRes] = await Promise.all([
            db.query("SELECT COALESCE(SUM(amount), 0)::float AS revenue, COALESCE(AVG(amount), 0)::float AS avg_cart, COUNT(*)::int AS total_orders FROM transactions"),
            db.query("SELECT COUNT(*)::int AS count FROM customers")
        ]);

        res.json({
            totalRevenue: statsRes.rows[0].revenue,
            avgCart: statsRes.rows[0].avg_cart,
            totalOrders: statsRes.rows[0].total_orders,
            totalCustomers: custRes.rows[0].count
        });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// Settings and Support Tickets Endpoints
app.get("/api/settings", async (req, res) => {
    try {
        const result = await db.query("SELECT * FROM store_settings WHERE id = 1");
        res.json(result.rows[0] || {});
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.put("/api/settings", async (req, res) => {
    const {
        admin_name = null,
        admin_email = null,
        admin_phone = null,
        store_name = null,
        store_currency = null,
        free_shipping = null,
        dark_mode = null
    } = req.body;

    try {
        const result = await db.query(
            `INSERT INTO store_settings (
                id, admin_name, admin_email, admin_phone,
                store_name, store_currency, free_shipping, dark_mode
            )
            VALUES (
                1,
                COALESCE($1, 'Admin Ecomoda'),
                COALESCE($2, 'admin@ecomoda.gr'),
                COALESCE($3, '+30 210 1234567'),
                COALESCE($4, 'Ecomoda Commerce'),
                COALESCE($5, 'Ευρώ (€)'),
                COALESCE($6, 50),
                COALESCE($7, FALSE)
            )
            ON CONFLICT (id) DO UPDATE SET
                admin_name = COALESCE($1, store_settings.admin_name),
                admin_email = COALESCE($2, store_settings.admin_email),
                admin_phone = COALESCE($3, store_settings.admin_phone),
                store_name = COALESCE($4, store_settings.store_name),
                store_currency = COALESCE($5, store_settings.store_currency),
                free_shipping = COALESCE($6, store_settings.free_shipping),
                dark_mode = COALESCE($7, store_settings.dark_mode)
            RETURNING *`,
            [admin_name, admin_email, admin_phone, store_name, store_currency, free_shipping, dark_mode]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.post("/api/tickets", async (req, res) => {
    const { subject, category, priority, message } = req.body;
    const code = `#TCK-${Math.floor(402 + Math.random() * 900)}`;
    try {
        const result = await db.query(
            "INSERT INTO support_tickets (ticket_code, subject, category, priority, message) VALUES ($1, $2, $3, $4, $5) RETURNING *",
            [code, subject, category, priority, message]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// Messages Endpoints
app.get("/api/messages", async (req, res) => {
    try {
        const result = await db.query(`
            SELECT message_id, order_code, customer_name, sender, body, is_read,
                   TO_CHAR(created_at, 'HH24:MI') AS time_label
            FROM messages
            ORDER BY message_id ASC
        `);
        res.json(result.rows);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.post("/api/messages", async (req, res) => {
    const { order_code, customer_name, sender, body } = req.body;
    if (!order_code || !customer_name || !body) {
        return res.status(400).json({ error: "order_code, customer_name and body are required" });
    }
    const msgSender = sender === "incoming" ? "incoming" : "outgoing";
    try {
        const result = await db.query(
            `INSERT INTO messages (order_code, customer_name, sender, body, is_read)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING message_id, order_code, customer_name, sender, body, is_read,
                       TO_CHAR(created_at, 'HH24:MI') AS time_label`,
            [order_code, customer_name, msgSender, body.trim(), msgSender === "outgoing"]
        );
        res.json(result.rows[0]);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.patch("/api/messages/:orderCode/read", async (req, res) => {
    const orderCode = decodeURIComponent(req.params.orderCode);
    try {
        await db.query(
            "UPDATE messages SET is_read = TRUE WHERE order_code = $1 AND sender = 'incoming'",
            [orderCode]
        );
        res.json({ success: true });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

// Auto-Order Simulator
const sampleCustomers = [
    { name: "Κώστας Νικολάου", email: "kostas.n@ecomoda.gr" },
    { name: "Σοφία Μάρκου", email: "sofia.m@ecomoda.gr" },
    { name: "Δημήτρης Λάμπρου", email: "dimitris.l@ecomoda.gr" },
    { name: "Κατερίνα Βλάχου", email: "katerina.v@ecomoda.gr" },
    { name: "Αλέξανδρος Οικονόμου", email: "alex.o@ecomoda.gr" }
];
const methods = ["Πιστωτική Κάρτα", "PayPal", "Αντικαταβολή"];

async function runAutoOrderSimulator() {
    try {
        const prodRes = await db.query("SELECT * FROM products WHERE stock > 0 ORDER BY RANDOM() LIMIT 1");
        if (prodRes.rows.length === 0) return;
        const product = prodRes.rows[0];
        const cust = sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];

        const custRes = await db.query(
            "INSERT INTO customers (full_name, email) VALUES ($1, $2) ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name RETURNING customer_id",
            [cust.name, cust.email]
        );

        const orderCode = `#ORD-${Math.floor(1000 + Math.random() * 9000)}`;
        const method = methods[Math.floor(Math.random() * methods.length)];

        await db.query(
            "INSERT INTO orders (order_code, customer_id, customer_name, product_id, quantity, payment_method, status) VALUES ($1, $2, $3, $4, 1, $5, 'Σε εξέλιξη')",
            [orderCode, custRes.rows[0].customer_id, cust.name, product.id, method]
        );

        
        const sampleQuestions = [
    `Καλησπέρα! Μόλις έκανα την παραγγελία ${orderCode} (${product.name}). Πότε περίπου θα αποσταλεί;`,
    `Γεια σας! Μπορώ να προσθέσω συσκευασία δώρου στην παραγγελία ${orderCode};`,
    `Καλημέρα! Υπάρχει tracking number για την παραγγελία ${orderCode};`
];
const randomMsg = sampleQuestions[Math.floor(Math.random() * sampleQuestions.length)];

await db.query(
    "INSERT INTO messages (order_code, customer_name, sender, body, is_read) VALUES ($1, $2, 'incoming', $3, FALSE)",
    [orderCode, cust.name, randomMsg]
);

        console.log(`🛒 [AUTO-ORDER] Νέα παραγγελία ${orderCode} (${product.name})`);
    } catch (err) {
        console.error("Auto-order error:", err.message);
    }
}

// Server Static Files
const frontendDir = path.join(__dirname, "../frontend");
app.use(express.static(frontendDir));
app.use(express.static(path.join(frontendDir, "Pages")));
app.get("/", (req, res) => {
    res.sendFile(path.join(frontendDir, "dashboard.html"));
});

const PORT = process.env.PORT || 3000;

async function start() {
    try {
        await db.initializeDatabase();
        await db.query("SELECT 1");

        const simulatorTimer = setInterval(runAutoOrderSimulator, 45000);

        const server = app.listen(PORT, () => {
            console.log(`🚀 Ecomoda Public Server running on http://localhost:${PORT}`);
        });

        async function shutdown() {
            clearInterval(simulatorTimer);
            server.close(async () => {
                await db.end();
                process.exit(0);
            });
        }

        process.once("SIGINT", shutdown);
        process.once("SIGTERM", shutdown);
    } catch (err) {
        console.error("Failed to initialize database:", err.message);
        await db.end();
        process.exit(1);
    }
}

const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

// Safe HTTP Headers ( Clickjacking, MIME sniffing, XSS, etc.)
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'"],
            styleSrc: ["'self'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            imgSrc: ["'self'", "data:"]
        }
    }
}));

// JSON with Size-Limit for DoS attacks (10KB max)
app.use(express.json({ limit: "10kb" }));

// Rate Limiting for API and Auth Endpoints to prevent brute-force and DoS attacks
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15min
    max: 200, // 200 requests per 15min per IP
    message: { error: "Πολλά αιτήματα. Δοκιμάστε ξανά σε λίγο." }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 10, // 10 login attempts per 15min per IP
    message: { error: "Πολλές αποτυχημένες προσπάθειες σύνδεσης." }
});

app.use("/api/", apiLimiter);
app.use("/api/login", authLimiter);

// Hide Insider Info in Error Responses
function sendDatabaseError(res, err) {
    console.error("DB Error:", err); // You can only see the error in the server logs
    res.status(500).json({ error: "Εσωτερικό σφάλμα διακομιστή." });
}


start();