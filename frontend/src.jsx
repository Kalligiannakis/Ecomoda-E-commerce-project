import React, { useState, useEffect } from "react";
import "./App.css";

const API_URL = "/api";

function EmptyState({ icon, title, subtitle, actionLabel, onAction }) {
    return (
        <div className="empty-state">
            <div className="empty-state-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{subtitle}</p>
            {actionLabel && (
                <button type="button" className="empty-state-btn" onClick={onAction}>
                    {actionLabel}
                </button>
            )}
        </div>
    );
}

export default function App() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [globalSearch, setGlobalSearch] = useState("");
    const [toast, setToast] = useState(null);

    // CRM DATA STATE (Orders, Products, Sales, Reports, Settings, Tickets)
    const [crmData, setCrmData] = useState({
        orders: [],
        products: [],
        sales: [],
        reports: { totalRevenue: 0, avgCart: 0, totalOrders: 0, totalCustomers: 0 },
        settings: {
            admin_name: "Admin Ecomoda",
            admin_email: "admin@ecomoda.gr",
            admin_phone: "+30 2810 12345678",
            store_name: "Ecomoda Commerce",
            store_currency: "Ευρώ (€)",
            free_shipping: 50,
            dark_mode: false
        },
        tickets: []
    });
    

    // Local States
    const [orderSearch, setOrderSearch] = useState("");
    const [orderStatusFilter, setOrderStatusFilter] = useState("all");
    const [reportTimeframe, setReportTimeframe] = useState("weeks");
    const [salesSearch, setSalesSearch] = useState("");
    const [paymentFilter, setPaymentFilter] = useState("all");
    const [productSearch, setProductSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [stockFilter, setStockFilter] = useState("all");
    const [showProductForm, setShowProductForm] = useState(false);
    const [faqSearch, setFaqSearch] = useState("");
    const [openFaqIndex, setOpenFaqIndex] = useState(0);

    // State για το Messaging Hub του Dashboard
    const [chatInput, setChatInput] = useState("");
    const [chatMessages, setChatMessages] = useState([
        { sender: "incoming", text: "Καλησπέρα! Θα ήθελα να μάθω αν η παραγγελία #ORD-1002 έχει αποσταλεί.", time: "14:10" },
        { sender: "outgoing", text: "Γεια σας! Ναι, έχει παραδοθεί στην courier και θα παραλάβετε αύριο.", time: "14:12" }
    ]);

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(null), 3000);
    };

    const fetchCrmData = async () => {
        try {
            const res = await fetch(`${API_URL}/crm-data`);
            if (!res.ok) return;
            const data = await res.json();
            setCrmData(data);
        } catch (err) {
            console.error("Σφάλμα συγχρονισμού CRM:", err);
        }
    };

    useEffect(() => {
        fetchCrmData();
        const interval = setInterval(fetchCrmData, 10000);
        return () => clearInterval(interval);
    }, []);

    // Εναλλαγή Κατάστασης Παραγγελίας
    const handleCycleOrderStatus = async (order) => {
        const statuses = ["Σε εξέλιξη", "Ολοκληρωμένη", "Ακυρωμένη"];
        const nextStatus = statuses[(statuses.indexOf(order.status) + 1) % statuses.length];
        await fetch(`${API_URL}/orders/${encodeURIComponent(order.id)}/status`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: nextStatus })
        });
        showToast(`Η παραγγελία ${order.id} άλλαξε σε: ${nextStatus}`);
        fetchCrmData();
    };

    // Προσθήκη Νέου Ρούχου
    const handleAddProduct = async (e) => {
        e.preventDefault();
        const form = e.target;
        const payload = {
            name: form.prodName.value.trim(),
            category: form.prodCategory.value,
            size: form.prodSize.value,
            price: parseFloat(form.prodPrice.value),
            stock: parseInt(form.prodStock.value, 10),
            icon: form.prodIcon.value
        };
        await fetch(`${API_URL}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        form.reset();
        setShowProductForm(false);
        showToast("✔ Το νέο είδος ρουχισμού προστέθηκε στην αποθήκη!");
        fetchCrmData();
    };

    // Αυξομείωση & Διαγραφή Stock Ρούχου
    const handleStockChange = async (id, delta) => {
        await fetch(`${API_URL}/products/${id}/stock`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ delta })
        });
        fetchCrmData();
    };

    const handleDeleteProduct = async (id) => {
        await fetch(`${API_URL}/products/${id}`, { method: "DELETE" });
        showToast("Το ρούχο αφαιρέθηκε από τον κατάλογο.");
        fetchCrmData();
    };

    // Καταχώρηση Νέας Πώλησης
    const handleAddSale = async (e) => {
        e.preventDefault();
        const form = e.target;
        const payload = {
            customer: form.saleCustomer.value.trim(),
            product: form.saleProduct.value.trim(),
            amount: parseFloat(form.saleAmount.value),
            method: form.saleMethod.value
        };
        await fetch(`${API_URL}/sales`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        form.reset();
        showToast("✔ Η συναλλαγή καταχωρήθηκε και το απόθεμα ενημερώθηκε!");
        fetchCrmData();
    };

    // Storage Settings 
    const handleSaveSettings = async (e) => {
        e.preventDefault();
        await fetch(`${API_URL}/settings`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(crmData.settings)
        });
        showToast("✔ Οι ρυθμίσεις αποθηκεύτηκαν στη βάση!");
        fetchCrmData();
    };

    // Support Ticket Submission
    const handleAddTicket = async (e) => {
        e.preventDefault();
        const form = e.target;
        const payload = {
            subject: form.ticketSubject.value.trim(),
            category: form.ticketCategory.value,
            priority: form.ticketPriority.value,
            message: form.ticketMessage.value.trim()
        };
        await fetch(`${API_URL}/tickets`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        form.reset();
        showToast("✔ Το αίτημα υποστήριξης καταχωρήθηκε!");
        fetchCrmData();
    };

    //Messaging Hub 
    const handleSendChat = (e) => {
        e.preventDefault();
        if (!chatInput.trim()) return;
        const now = new Date().toTimeString().slice(0, 5);
        setChatMessages([...chatMessages, { sender: "outgoing", text: chatInput, time: now }]);
        setChatInput("");
    };

    const statusBadgeClass = (status) => {
        if (status === "Ολοκληρωμένη") return "completed";
        if (status === "Ακυρωμένη") return "cancelled";
        return "pending";
    };

    const faqs = [
        { q: "Πώς αλλάζω την κατάσταση μιας παραγγελίας;", a: "Στη σελίδα Order Management πάτησε το κουμπί «Αλλαγή Κατάστασης». Αν επιλέξεις «Ακυρωμένη», το Trigger της PostgreSQL επιστρέφει αυτόματα το ρούχο στο απόθεμα." },
        { q: "Πώς ενημερώνεται το απόθεμα στα είδη ρουχισμού;", a: "Μειώνεται αυτόματα σε κάθε νέα αγορά πελάτη ή χειροκίνητα από τα κουμπιά + και - στη σελίδα Products." },
        { q: "Πώς υπολογίζονται τα έσοδα στο Reports;", a: "Όλα τα ποσά υπολογίζονται ζωντανά με SQL SUM() και AVG() πάνω στον πίνακα transactions της PostgreSQL." }
    ];

    return (
        <div className={`app-wrapper ${crmData.settings?.dark_mode ? "dark-theme" : ""}`}>
            {/* HEADER */}
            <header className="header">
                <a href="#dashboard" onClick={() => setActiveTab("dashboard")} className="brand">
                    <img src="/Ecomoda Logo.png" alt="Ecomoda Logo" />
                </a>
                <form className="search-bar" onSubmit={(e) => { e.preventDefault(); setActiveTab("products"); setProductSearch(globalSearch); }}>
                    <input
                        type="search"
                        placeholder="Search products..."
                        value={globalSearch}
                        onChange={(e) => setGlobalSearch(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </header>

            <div className="dashboard-layout">
                {/* SIDEBAR NAVIGATION */}
                <aside className="sidebar" aria-label="Main Navigation">
                    <div className="sidebar-top">
                        <section className="sidebar-section">
                            <h2>ShopAdmin</h2>
                            <nav>
                                <ul>
                                    <li><button className={activeTab === "dashboard" ? "active" : ""} onClick={() => setActiveTab("dashboard")}>Dashboard</button></li>
                                    <li><button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>Order Management</button></li>
                                    <li><button className={activeTab === "reports" ? "active" : ""} onClick={() => setActiveTab("reports")}>Reports</button></li>
                                    <li><button className={activeTab === "sales" ? "active" : ""} onClick={() => setActiveTab("sales")}>Sales</button></li>
                                    <li><button className={activeTab === "products" ? "active" : ""} onClick={() => setActiveTab("products")}>Products</button></li>
                                </ul>
                            </nav>
                        </section>

                        <section className="sidebar-section">
                            <h2>Others</h2>
                            <nav>
                                <ul>
                                    <li><button className={activeTab === "settings" ? "active" : ""} onClick={() => setActiveTab("settings")}>Settings</button></li>
                                    <li><button className={activeTab === "gethelp" ? "active" : ""} onClick={() => setActiveTab("gethelp")}>Get Help</button></li>
                                </ul>
                            </nav>
                        </section>
                    </div>

                    <div className="sidebar-bottom">
                        <button type="button" className="btn-logout" onClick={() => showToast("Αποσύνδεση διαχειριστή...")}>Log Out</button>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="main-content">

                    {/* Dashboard View */}
                    {activeTab === "dashboard" && (
                        <>
                            <header className="content-header">
                                <h1>Welcome!</h1>
                                <p className="subtitle">Here is what's happening with your online store today.</p>
                            </header>

                            <section className="metrics-grid">
                                <article className="metric-card">
                                    <span className="metric-title">Total Sales</span>
                                    <div className="metric-value">{Number(crmData.reports.totalRevenue).toFixed(2)} €</div>
                                    <span className="metric-trend positive">Live από PostgreSQL</span>
                                </article>
                                <article className="metric-card">
                                    <span className="metric-title">Total Orders</span>
                                    <div className="metric-value">{crmData.orders.length}</div>
                                    <span className="metric-trend positive">Αυτόματη ενημέρωση</span>
                                </article>
                                <article className="metric-card">
                                    <span className="metric-title">Average Order Value</span>
                                    <div className="metric-value">{Number(crmData.reports.avgCart).toFixed(2)} €</div>
                                    <span className="metric-trend">Across all items</span>
                                </article>
                            </section>

                            <section className="overview-grid">
                                <article className="card">
                                    <div className="card-header">
                                        <h2>Sales Overview</h2>
                                        <span className="link-more" onClick={() => setActiveTab("reports")}>Full Report</span>
                                    </div>
                                    <div className="chart-placeholder">
                                        {[45, 65, 50, 80, 95, 70, 85].map((h, i) => (
                                            <div key={i} className="mini-bar" style={{ height: `${h}%` }} data-day={["Δευ", "Τρι", "Τετ", "Πεμ", "Παρ", "Σαβ", "Κυρ"][i]} />
                                        ))}
                                    </div>
                                </article>

                                <article className="card">
                                    <div className="card-header">
                                        <h2>Top Products</h2>
                                    </div>
                                    {crmData.products.length === 0 ? (
                                        <EmptyState icon="👕" title="Κανένα ρούχο" subtitle="Προσθέστε ρούχα στην αποθήκη." />
                                    ) : (
                                        <ul className="simple-list">
                                            {crmData.products.slice(0, 4).map(p => (
                                                <li key={p.id}>
                                                    <span>{p.icon} {p.name}</span>
                                                    <strong>{p.stock} τεμ.</strong>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </article>

                                <article className="card">
                                    <div className="card-header">
                                        <h2>Recent Activity</h2>
                                    </div>
                                    {crmData.orders.length === 0 ? (
                                        <EmptyState icon="🕒" title="Καμία κίνηση" subtitle="Αναμονή νέων παραγγελιών." />
                                    ) : (
                                        <ul className="activity-timeline">
                                            {crmData.orders.slice(0, 4).map(o => (
                                                <li key={o.id}>
                                                    <span className="time">LIVE</span>
                                                    <p>Παραγγελία <strong>{o.id}</strong> ({o.customer})</p>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </article>
                            </section>

                            <section className="card">
                                <div className="card-header">
                                    <h2>Recent Orders</h2>
                                    <span className="link-more" onClick={() => setActiveTab("orders")}>View All</span>
                                </div>
                                {crmData.orders.length === 0 ? (
                                    <EmptyState icon="📭" title="Δεν υπάρχουν πρόσφατες παραγγελίες" subtitle="Οι νέες αγορές πελατών εμφανίζονται αυτόματα εδώ." />
                                ) : (
                                    <div className="table-responsive">
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Order ID</th>
                                                    <th>Customer</th>
                                                    <th>Date</th>
                                                    <th>Status</th>
                                                    <th>Total</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {crmData.orders.slice(0, 5).map(o => (
                                                    <tr key={o.id}>
                                                        <td><strong>{o.id}</strong></td>
                                                        <td>{o.customer}</td>
                                                        <td>{o.date}</td>
                                                        <td><span className={`status-badge ${statusBadgeClass(o.status)}`}>{o.status}</span></td>
                                                        <td>{Number(o.total).toFixed(2)} €</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </section>

                            <section className="card">
                                <div className="card-header">
                                    <h2>Messaging Hub</h2>
                                </div>
                                <div className="messaging-container">
                                    <aside className="chat-contacts">
                                        <div className="contact-item active">
                                            <div className="contact-avatar">ΑΚ</div>
                                            <div>
                                                <strong>Αλέξανδρος</strong>
                                                <small style={{ display: "block", color: "#666" }}>Ερώτηση παραγγελίας</small>
                                            </div>
                                        </div>
                                    </aside>
                                    <div className="chat-thread">
                                        <div className="chat-messages">
                                            {chatMessages.map((m, idx) => (
                                                <div key={idx} className={`chat-bubble ${m.sender}`}>
                                                    <p>{m.text}</p>
                                                    <span className="bubble-time">{m.time}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <form className="chat-input-bar" onSubmit={handleSendChat}>
                                            <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Reply to customer..." />
                                            <button type="submit" className="btn-send">Send</button>
                                        </form>
                                    </div>
                                </div>
                            </section>
                        </>
                    )}

                    {/* Order Management View */}
                    {activeTab === "orders" && (() => {
                        const filteredOrders = crmData.orders.filter(o => {
                            const matchesText = o.id.toLowerCase().includes(orderSearch.toLowerCase()) || o.customer.toLowerCase().includes(orderSearch.toLowerCase());
                            const matchesStatus = orderStatusFilter === "all" || o.status === orderStatusFilter;
                            return matchesText && matchesStatus;
                        });

                        return (
                            <>
                                <header className="content-header">
                                    <h1>Διαχείριση Παραγγελιών (Order Management)</h1>
                                    <p className="subtitle">Ζωντανή ενημέρωση παραγγελιών και αυτόματος συγχρονισμός αποθήκης</p>
                                </header>

                                <section className="order-controls">
                                    <input type="text" placeholder="Αναζήτηση με ID ή Όνομα Πελάτη..." value={orderSearch} onChange={(e) => setOrderSearch(e.target.value)} />
                                    <select value={orderStatusFilter} onChange={(e) => setOrderStatusFilter(e.target.value)}>
                                        <option value="all">Όλες οι καταστάσεις</option>
                                        <option value="Σε εξέλιξη">Σε εξέλιξη</option>
                                        <option value="Ολοκληρωμένη">Ολοκληρωμένη</option>
                                        <option value="Ακυρωμένη">Ακυρωμένη</option>
                                    </select>
                                </section>

                                <section className="card">
                                    {filteredOrders.length === 0 ? (
                                        <EmptyState icon="📦" title="Δεν βρέθηκαν παραγγελίες" subtitle="Δοκίμασε διαφορετικό φίλτρο ή περίμενε τη νέα αυτόματη παραγγελία." />
                                    ) : (
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>ID Παραγγελίας</th>
                                                    <th>Όνομα Πελάτη</th>
                                                    <th>Ημερομηνία</th>
                                                    <th>Κατάσταση</th>
                                                    <th>Συνολικό Ποσό</th>
                                                    <th>Ενέργειες</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredOrders.map(o => (
                                                    <tr key={o.id}>
                                                        <td><strong>{o.id}</strong></td>
                                                        <td>{o.customer}</td>
                                                        <td>{o.date}</td>
                                                        <td><span className={`status-badge ${statusBadgeClass(o.status)}`}>{o.status}</span></td>
                                                        <td>{Number(o.total).toFixed(2)} €</td>
                                                        <td>
                                                            <button className="btn-details" onClick={() => alert(`Παραγγελία: ${o.id}\nΠελάτης: ${o.customer}\nΠοσό: ${o.total} €`)}>Λεπτομέρειες</button>
                                                            <button className="btn-status" onClick={() => handleCycleOrderStatus(o)}>Αλλαγή Κατάστασης</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </section>
                            </>
                        );
                    })()}

                    {/* Reports View */}
                    {activeTab === "reports" && (() => {
                        const mult = reportTimeframe === "days" ? 1 : reportTimeframe === "weeks" ? 4 : 12;
                        const rev = Number(crmData.reports.totalRevenue || 0) * mult;
                        const chartBars = [
                            { label: "Περίοδος 1", val: Math.round(rev * 0.45) },
                            { label: "Περίοδος 2", val: Math.round(rev * 0.65) },
                            { label: "Περίοδος 3", val: Math.round(rev * 0.8) },
                            { label: "Τρέχουσα (Live)", val: Math.round(rev) }
                        ];
                        const maxVal = Math.max(...chartBars.map(b => b.val), 100);

                        return (
                            <>
                                <div className="order-controls">
                                    <div>
                                        <h1>Αναφορές & Στατιστικά (Reports)</h1>
                                        <p className="subtitle">Δυναμική ανάλυση εσόδων από την PostgreSQL</p>
                                    </div>
                                    <select value={reportTimeframe} onChange={(e) => setReportTimeframe(e.target.value)}>
                                        <option value="days">Τελευταίες 7 ημέρες</option>
                                        <option value="weeks">Τελευταίες 30 ημέρες</option>
                                        <option value="months">Φέτος (Ανά Μήνα)</option>
                                    </select>
                                </div>

                                <section className="metrics-grid">
                                    <article className="metric-card">
                                        <span className="metric-title">Συνολικά Έσοδα Περιόδου</span>
                                        <div className="metric-value">{rev.toFixed(2)} €</div>
                                        <span className="metric-trend positive">{crmData.reports.totalOrders} συνολικές συναλλαγές</span>
                                    </article>
                                    <article className="metric-card">
                                        <span className="metric-title">Εγγεγραμμένοι Πελάτες</span>
                                        <div className="metric-value">{crmData.reports.totalCustomers}</div>
                                        <span className="metric-trend positive">Αυτόματη εγγραφή πελατών</span>
                                    </article>
                                    <article className="metric-card">
                                        <span className="metric-title">Μέσος Όρος Καλαθιού</span>
                                        <div className="metric-value">{Number(crmData.reports.avgCart).toFixed(2)} €</div>
                                        <span className="metric-trend">Ανά παραγγελία</span>
                                    </article>
                                </section>

                                <section className="card">
                                    <div className="card-header">
                                        <h2>Δυναμικό Γράφημα Πωλήσεων</h2>
                                    </div>
                                    <div className="bar-chart-container">
                                        {chartBars.map((b, idx) => (
                                            <div key={idx} className="bar-wrapper">
                                                <div className="bar" style={{ height: `${Math.round((b.val / maxVal) * 100)}%` }} data-value={`${b.val} €`} />
                                                <span className="bar-label">{b.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            </>
                        );
                    })()}

                    {/* Sales View */}
                    {activeTab === "sales" && (() => {
                        const filteredSales = crmData.sales.filter(s => {
                            const matchesMethod = paymentFilter === "all" || s.method === paymentFilter;
                            const matchesSearch = s.id.toLowerCase().includes(salesSearch.toLowerCase()) || s.customer.toLowerCase().includes(salesSearch.toLowerCase()) || s.product.toLowerCase().includes(salesSearch.toLowerCase());
                            return matchesMethod && matchesSearch;
                        });

                        const todaySum = crmData.sales.filter(s => s.isToday).reduce((acc, s) => acc + Number(s.amount), 0);
                        const totalSum = crmData.sales.reduce((acc, s) => acc + Number(s.amount), 0);

                        return (
                            <>
                                <header className="content-header">
                                    <h1>Πωλήσεις & Συναλλαγές (Sales)</h1>
                                    <p className="subtitle">Παρακολούθηση τζίρου και τρόπων πληρωμής σε πραγματικό χρόνο</p>
                                </header>

                                <section className="metrics-grid">
                                    <article className="metric-card">
                                        <span className="metric-title">Ημερήσιος Τζίρος (Σήμερα)</span>
                                        <div className="metric-value">{todaySum.toFixed(2)} €</div>
                                    </article>
                                    <article className="metric-card">
                                        <span className="metric-title">Συνολικός Τζίρος</span>
                                        <div className="metric-value">{totalSum.toFixed(2)} €</div>
                                    </article>
                                </section>

                                <section className="card">
                                    <div className="card-header">
                                        <h2>+ Νέα Συναλλαγή (Άμεση Ενημέρωση Βάσης)</h2>
                                    </div>
                                    <form className="inline-form" onSubmit={handleAddSale}>
                                        <input name="saleCustomer" placeholder="Όνομα Πελάτη" required />
                                        <input name="saleProduct" placeholder="Ρούχο (π.χ. Organic Cotton Basic T-Shirt)" required />
                                        <input name="saleAmount" type="number" step="0.01" min="1" placeholder="Ποσό (€)" required />
                                        <select name="saleMethod">
                                            <option value="Πιστωτική Κάρτα">Πιστωτική Κάρτα</option>
                                            <option value="PayPal">PayPal</option>
                                            <option value="Αντικαταβολή">Αντικαταβολή</option>
                                        </select>
                                        <button type="submit" className="btn-status">Καταχώρηση</button>
                                    </form>
                                </section>

                                <section className="order-controls">
                                    <input placeholder="Αναζήτηση συναλλαγής..." value={salesSearch} onChange={(e) => setSalesSearch(e.target.value)} />
                                    <div className="filter-pills">
                                        {["all", "Πιστωτική Κάρτα", "PayPal", "Αντικαταβολή"].map(m => (
                                            <button key={m} type="button" className={`pill-btn ${paymentFilter === m ? "active" : ""}`} onClick={() => setPaymentFilter(m)}>
                                                {m === "all" ? "Όλα" : m}
                                            </button>
                                        ))}
                                    </div>
                                </section>

                                <section className="card">
                                    {filteredSales.length === 0 ? (
                                        <EmptyState icon="💳" title="Δεν βρέθηκαν συναλλαγές" subtitle="Καταχώρησε μια πώληση παραπάνω ή άλλαξε φίλτρο πληρωμής." />
                                    ) : (
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Κωδικός</th>
                                                    <th>Πελάτης</th>
                                                    <th>Προϊόν Ρουχισμού</th>
                                                    <th>Ημερομηνία</th>
                                                    <th>Μέθοδος</th>
                                                    <th>Ποσό</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {filteredSales.map(s => (
                                                    <tr key={s.id}>
                                                        <td><strong>{s.id}</strong></td>
                                                        <td>{s.customer}</td>
                                                        <td>{s.product}</td>
                                                        <td>{s.date}</td>
                                                        <td><span className="status-badge completed">{s.method}</span></td>
                                                        <td><strong>+{Number(s.amount).toFixed(2)} €</strong></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    )}
                                </section>
                            </>
                        );
                    })()}

                    {/* Products View */}
                    {activeTab === "products" && (() => {
                        const filteredProducts = crmData.products.filter(p => {
                            const matchesSearch = p.name.toLowerCase().includes(productSearch.toLowerCase()) || p.category.toLowerCase().includes(productSearch.toLowerCase());
                            const matchesCat = categoryFilter === "all" || p.category === categoryFilter;
                            const matchesStock = stockFilter === "all" || (stockFilter === "low" && p.stock > 0 && p.stock <= 5) || (stockFilter === "out" && p.stock === 0);
                            return matchesSearch && matchesCat && matchesStock;
                        });

                        return (
                            <>
                                <div className="order-controls">
                                    <div>
                                        <h1>Κατάλογος Ρούχων & Αποθήκη (Products)</h1>
                                        <p className="subtitle">Διαχείριση ειδών ρουχισμού, μεγεθών και αποθεμάτων Ecomoda</p>
                                    </div>
                                    <button type="button" className="btn-status" onClick={() => setShowProductForm(!showProductForm)}>
                                        {showProductForm ? "✕ Κλείσιμο Φόρμας" : "+ Προσθήκη Νέου Ρούχου"}
                                    </button>
                                </div>

                                {showProductForm && (
                                    <section className="card">
                                        <form className="inline-form" onSubmit={handleAddProduct}>
                                            <input name="prodName" placeholder="Όνομα Ρούχου (π.χ. Linen Shirt)" required />
                                            <select name="prodCategory" required>
                                                <option value="Μπλούζες & T-Shirts">Μπλούζες & T-Shirts</option>
                                                <option value="Παντελόνια & Jeans">Παντελόνια & Jeans</option>
                                                <option value="Φορέματα & Φούστες">Φορέματα & Φούστες</option>
                                                <option value="Πανωφόρια & Ζακέτες">Πανωφόρια & Ζακέτες</option>
                                            </select>
                                            <select name="prodSize" required>
                                                <option value="XS - L">XS - L</option>
                                                <option value="S - XL">S - XL</option>
                                                <option value="One Size">One Size</option>
                                            </select>
                                            <input name="prodPrice" type="number" step="0.01" min="1" placeholder="Τιμή (€)" required />
                                            <input name="prodStock" type="number" min="0" placeholder="Απόθεμα" required />
                                            <select name="prodIcon">
                                                <option value="👕">👕 Μπλούζα</option>
                                                <option value="👖">👖 Παντελόνι</option>
                                                <option value="👗">👗 Φόρεμα</option>
                                                <option value="🧥">🧥 Πανωφόρι</option>
                                                <option value="🧣">🧣 Πλεκτό</option>
                                            </select>
                                            <button type="submit" className="btn-status">Αποθήκευση</button>
                                        </form>
                                    </section>
                                )}

                                <section className="order-controls">
                                    <input placeholder="Αναζήτηση ρούχου..." value={productSearch} onChange={(e) => setProductSearch(e.target.value)} />
                                    <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
                                        <option value="all">Όλες οι κατηγορίες</option>
                                        <option value="Μπλούζες & T-Shirts">Μπλούζες & T-Shirts</option>
                                        <option value="Παντελόνια & Jeans">Παντελόνια & Jeans</option>
                                        <option value="Φορέματα & Φούστες">Φορέματα & Φούστες</option>
                                        <option value="Πανωφόρια & Ζακέτες">Πανωφόρια & Ζακέτες</option>
                                    </select>
                                    <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)}>
                                        <option value="all">Όλα τα αποθέματα</option>
                                        <option value="low">Χαμηλό Απόθεμα (≤5)</option>
                                        <option value="out">Εξαντλημένα (0)</option>
                                    </select>
                                </section>

                                {filteredProducts.length === 0 ? (
                                    <EmptyState
                                        icon="👗"
                                        title="Δεν βρέθηκαν είδη ρουχισμού"
                                        subtitle="Προσθέστε νέα ρούχα στον κατάλογο ή αλλάξτε τα φίλτρα αναζήτησης."
                                        actionLabel="+ Προσθήκη Ρούχου"
                                        onAction={() => setShowProductForm(true)}
                                    />
                                ) : (
                                    <section className="products-grid">
                                        {filteredProducts.map(p => (
                                            <article key={p.id} className="card product-card">
                                                <div className="product-top">
                                                    <span className="product-icon">{p.icon}</span>
                                                    <div>
                                                        <h3>{p.name}</h3>
                                                        <small>{p.category} • <strong>Size: {p.size}</strong></small>
                                                    </div>
                                                </div>
                                                <div className="product-middle">
                                                    <strong style={{ fontSize: "1.25rem" }}>{Number(p.price).toFixed(2)} €</strong>
                                                    <span className={`status-badge ${p.stock === 0 ? "cancelled" : p.stock <= 5 ? "pending" : "completed"}`}>
                                                        {p.stock === 0 ? "Εξαντλημένο" : p.stock <= 5 ? `Μόλις ${p.stock} τεμ.!` : `${p.stock} τεμ.`}
                                                    </span>
                                                </div>
                                                <div className="product-actions">
                                                    <div>
                                                        <button className="btn-details" onClick={() => handleStockChange(p.id, -1)}>-</button>
                                                        <button className="btn-details" onClick={() => handleStockChange(p.id, 1)}>+</button>
                                                    </div>
                                                    <button className="btn-delete" onClick={() => handleDeleteProduct(p.id)}>Διαγραφή</button>
                                                </div>
                                            </article>
                                        ))}
                                    </section>
                                )}
                            </>
                        );
                    })()}

                    {/* Settings View */}
                    {activeTab === "settings" && (
                        <>
                            <header className="content-header">
                                <h1>Ρυθμίσεις Καταστήματος (Settings)</h1>
                                <p className="subtitle">Διαχείριση στοιχείων διαχειριστή, νομίσματος και εμφάνισης</p>
                            </header>

                            <section className="card">
                                <form className="settings-form" onSubmit={handleSaveSettings}>
                                    <label>
                                        Ονοματεπώνυμο Διαχειριστή
                                        <input value={crmData.settings.admin_name || ""} onChange={(e) => setCrmData({ ...crmData, settings: { ...crmData.settings, admin_name: e.target.value } })} />
                                    </label>
                                    <label>
                                        Email Επικοινωνίας
                                        <input type="email" value={crmData.settings.admin_email || ""} onChange={(e) => setCrmData({ ...crmData, settings: { ...crmData.settings, admin_email: e.target.value } })} />
                                    </label>
                                    <label>
                                        Όνομα Καταστήματος
                                        <input value={crmData.settings.store_name || ""} onChange={(e) => setCrmData({ ...crmData, settings: { ...crmData.settings, store_name: e.target.value } })} />
                                    </label>
                                    <label className="checkbox-row">
                                        <input
                                            type="checkbox"
                                            checked={Boolean(crmData.settings.dark_mode)}
                                            onChange={(e) => setCrmData({ ...crmData, settings: { ...crmData.settings, dark_mode: e.target.checked } })}
                                        />
                                        <span>Ενεργοποίηση Dark Mode</span>
                                    </label>
                                    <button type="submit" className="btn-status">Αποθήκευση Ρυθμίσεων</button>
                                </form>
                            </section>
                        </>
                    )}

                    {/* Get Help view */}
                    {activeTab === "gethelp" && (
                        <>
                            <header className="content-header">
                                <h1>Κέντρο Βοήθειας & Υποστήριξης (Get Help)</h1>
                                <p className="subtitle">Συχνές ερωτήσεις διαχειριστών και υποβολή τεχνικού αιτήματος</p>
                            </header>

                            <div className="overview-grid" style={{ gridTemplateColumns: "1fr 1fr" }}>
                                <section className="card">
                                    <div className="card-header">
                                        <h2>Συχνές Ερωτήσεις (FAQ)</h2>
                                    </div>
                                    <input
                                        style={{ width: "100%", padding: "10px", marginBottom: "14px", borderRadius: "8px", border: "1px solid #ccc" }}
                                        placeholder="Αναζήτηση βοήθειας..."
                                        value={faqSearch}
                                        onChange={(e) => setFaqSearch(e.target.value)}
                                    />
                                    {faqs.filter(f => f.q.toLowerCase().includes(faqSearch.toLowerCase()) || f.a.toLowerCase().includes(faqSearch.toLowerCase())).map((f, i) => (
                                        <div key={i} className="faq-item" onClick={() => setOpenFaqIndex(openFaqIndex === i ? -1 : i)}>
                                            <strong>{f.q}</strong>
                                            {openFaqIndex === i && <p style={{ marginTop: "8px", color: "#555" }}>{f.a}</p>}
                                        </div>
                                    ))}
                                </section>

                                <section className="card">
                                    <div className="card-header">
                                        <h2>Νέο Αίτημα Υποστήριξης (Ticket)</h2>
                                    </div>
                                    <form className="settings-form" onSubmit={handleAddTicket}>
                                        <input name="ticketSubject" placeholder="Θέμα αιτήματος" required />
                                        <select name="ticketCategory">
                                            <option value="Τεχνικό Θέμα">Τεχνικό Θέμα</option>
                                            <option value="Αποθήκη Ρούχων">Αποθήκη Ρούχων</option>
                                            <option value="Πληρωμές & Τζίρος">Πληρωμές & Τζίρος</option>
                                        </select>
                                        <select name="ticketPriority">
                                            <option value="Κανονική">Κανονική</option>
                                            <option value="Υψηλή">Υψηλή</option>
                                        </select>
                                        <textarea name="ticketMessage" rows="3" placeholder="Περιγραφή..." required />
                                        <button type="submit" className="btn-status">Αποστολή Ticket</button>
                                    </form>

                                    <h3 style={{ marginTop: "20px", marginBottom: "10px" }}>Πρόσφατα Αιτήματα</h3>
                                    {crmData.tickets.length === 0 ? (
                                        <EmptyState icon="🎫" title="Κανένα αίτημα" subtitle="Δεν υπάρχουν ανοιχτά tickets." />
                                    ) : (
                                        <ul className="simple-list">
                                            {crmData.tickets.map(t => (
                                                <li key={t.id}>
                                                    <span><strong>{t.id}</strong> - {t.subject}</span>
                                                    <span className="status-badge completed">{t.status}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            </div>
                        </>
                    )}

                </main>
            </div>

            {toast && <div className="toast-popup">{toast}</div>}
        </div>
    );
}