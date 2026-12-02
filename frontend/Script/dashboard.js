const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    const revenueEl = document.getElementById("dashboardRevenue");
    const orderCountEl = document.getElementById("dashboardOrderCount");
    const avgOrderEl = document.getElementById("dashboardAverageOrder");
    const salesChartEl = document.getElementById("dashboardSalesChart");
    const statusSummaryEl = document.getElementById("orderStatusSummary");
    const activityListEl = document.getElementById("activityList");
    const ordersBodyEl = document.getElementById("ordersBody");

    function getStatusBadgeClass(status) {
        if (status === "Ολοκληρωμένη") return "completed";
        if (status === "Ακυρωμένη") return "cancelled";
        return "pending";
    }

    function formatCurrency(value) {
        return `${Number(value || 0).toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        })} €`;
    }

    function parseOrderDate(dateStr) {
        if (!dateStr) return new Date();
        const [datePart] = dateStr.split(" ");
        const [day, month, year] = datePart.split("/").map(Number);
        if (!day || !month || !year) return new Date();
        return new Date(year, month - 1, day);
    }

    function renderSalesChart(orders) {
        if (!salesChartEl) return;

        const validOrders = orders.filter(o => o.status !== "Ακυρωμένη");
        if (validOrders.length === 0) {
            salesChartEl.innerHTML = `
                <div class="empty-state" style="width:100%;">
                    <div class="empty-state-icon">📊</div>
                    <h3>Δεν υπάρχουν πωλήσεις</h3>
                    <p>Το γράφημα θα ενημερωθεί μόλις καταχωρηθεί η πρώτη παραγγελία.</p>
                </div>`;
            return;
        }

        const now = new Date();
        const weeks = [
            { label: "Week 1", total: 0 },
            { label: "Week 2", total: 0 },
            { label: "Week 3", total: 0 },
            { label: "This Week", total: 0 }
        ];

        validOrders.forEach(o => {
            const orderDate = parseOrderDate(o.date);
            const diffDays = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));
            const amount = Number(o.total || 0);

            if (diffDays >= 21) weeks[0].total += amount;
            else if (diffDays >= 14) weeks[1].total += amount;
            else if (diffDays >= 7) weeks[2].total += amount;
            else weeks[3].total += amount;
        });

        const maxVal = Math.max(...weeks.map(w => w.total), 1);
        salesChartEl.innerHTML = "";

        weeks.forEach(w => {
            const pct = w.total > 0 ? Math.max(12, Math.round((w.total / maxVal) * 100)) : 4;
            const wrapper = document.createElement("div");
            wrapper.className = "bar-wrapper";
            wrapper.innerHTML = `
                <div class="bar" style="height: ${pct}%;" data-value="${w.total.toFixed(0)} €"></div>
                <span class="bar-label">${w.label}</span>
            `;
            salesChartEl.appendChild(wrapper);
        });
    }

    function renderOrderStatusSummary(orders) {
        if (!statusSummaryEl) return;

        if (orders.length === 0) {
            statusSummaryEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📋</div>
                    <h3>Καμία παραγγελία</h3>
                    <p>Δεν υπάρχουν δεδομένα κατάστασης ακόμα.</p>
                </div>`;
            return;
        }

        const counts = {
            "Σε εξέλιξη": 0,
            "Ολοκληρωμένη": 0,
            "Ακυρωμένη": 0
        };

        orders.forEach(o => {
            if (counts[o.status] !== undefined) counts[o.status]++;
        });

        const rows = [
            { label: "Σε εξέλιξη", count: counts["Σε εξέλιξη"], cls: "pending" },
            { label: "Ολοκληρωμένη", count: counts["Ολοκληρωμένη"], cls: "completed" },
            { label: "Ακυρωμένη", count: counts["Ακυρωμένη"], cls: "cancelled" }
        ];

        statusSummaryEl.innerHTML = rows.map(r => {
            const percent = Math.round((r.count / orders.length) * 100);
            return `
                <div class="status-row" style="display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:1px solid #e4ebe6;">
                    <span class="status-badge ${r.cls}">${r.label}</span>
                    <strong>${r.count} <small style="color:#64736b;font-weight:500;">(${percent}%)</small></strong>
                </div>
            `;
        }).join("");
    }

    function renderActivity(orders, products) {
        if (!activityListEl) return;

        if (orders.length === 0 && products.length === 0) {
            activityListEl.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">🕒</div>
                    <h3>Καμία πρόσφατη κίνηση</h3>
                    <p>Οι νέες παραγγελίες και αλλαγές αποθέματος θα εμφανίζονται εδώ.</p>
                </div>`;
            return;
        }

        const items = orders.slice(0, 5).map(o => `
            <div class="activity-item" style="display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #e4ebe6;font-size:0.88rem;">
                <div>
                    <strong>${o.id}</strong> · ${o.customer}
                    <div style="color:#64736b;font-size:0.78rem;">Κατάσταση: ${o.status} (${formatCurrency(o.total)})</div>
                </div>
                <small style="color:#218838;font-weight:600;white-space:nowrap;">${o.date.split(" ")[1] || "Live"}</small>
            </div>
        `);

        const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5);
        if (lowStock.length > 0) {
            items.push(`
                <div class="activity-item" style="padding:10px 0;font-size:0.86rem;color:#856404;">
                    ⚠️ <strong>Χαμηλό απόθεμα:</strong> ${lowStock[0].name} (${lowStock[0].stock} τεμ.)
                </div>
            `);
        }

        activityListEl.innerHTML = items.join("");
    }

    function renderRecentOrders(orders) {
        if (!ordersBodyEl) return;
        ordersBodyEl.innerHTML = "";

        if (orders.length === 0) {
            ordersBodyEl.innerHTML = `
                <tr class="empty-state-row">
                    <td colspan="5">
                        <div class="empty-state">
                            <div class="empty-state-icon">📭</div>
                            <h3>Δεν υπάρχουν πρόσφατες παραγγελίες</h3>
                            <p>Μόλις γίνει η πρώτη παραγγελία, θα εμφανιστεί αυτόματα εδώ.</p>
                        </div>
                    </td>
                </tr>`;
            return;
        }

        orders.slice(0, 5).forEach(o => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${o.id}</strong></td>
                <td>${o.customer}</td>
                <td>${o.date}</td>
                <td><span class="status-badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
                <td>${formatCurrency(o.total)}</td>
            `;
            ordersBodyEl.appendChild(tr);
        });
    }

    async function loadDashboard() {
        try {
            const [reportsRes, ordersRes, productsRes] = await Promise.all([
                fetch(`${API_URL}/reports`),
                fetch(`${API_URL}/orders`),
                fetch(`${API_URL}/products`)
            ]);

            if (!reportsRes.ok || !ordersRes.ok || !productsRes.ok) {
                throw new Error("API response error");
            }

            const reports = await reportsRes.json();
            const orders = await ordersRes.json();
            const products = await productsRes.json();

            if (revenueEl) revenueEl.textContent = formatCurrency(reports.totalRevenue);
            if (orderCountEl) orderCountEl.textContent = orders.length;
            if (avgOrderEl) avgOrderEl.textContent = formatCurrency(reports.avgCart);

            renderSalesChart(orders);
            renderOrderStatusSummary(orders);
            renderActivity(orders, products);
            renderRecentOrders(orders);
        } catch (err) {
            console.error("Dashboard load error:", err);
            if (ordersBodyEl) {
                ordersBodyEl.innerHTML = `
                    <tr class="empty-state-row">
                        <td colspan="5">
                            <div class="empty-state">
                                <div class="empty-state-icon">🔌</div>
                                <h3>Αδυναμία σύνδεσης με το Backend</h3>
                                <p>Βεβαιώσου ότι τρέχει το <code>npm start</code> και άνοιξε το <code>http://localhost:3000</code>.</p>
                            </div>
                        </td>
                    </tr>`;
            }
        }
    }

    // Messaging Hub: Αλλαγή συνομιλίας & αποστολή απάντησης
    // =========================================================
    // ΔΙΑΔΡΑΣΤΙΚΟ MESSAGING HUB (Live DB + Quick Replies + Typing)
    // =========================================================
    const messageListEl = document.querySelector(".message-list");
    const previewHeaderEl = document.querySelector(".preview-header");
    const conversationPreviewEl = document.querySelector(".conversation-preview");
    const composerEl = document.querySelector(".composer");
    const composerInput = composerEl?.querySelector("input");
    const composerBtn = composerEl?.querySelector("button");
    const viewAllBtn = document.querySelector(".view-all-btn");

    const quickReplies = [
        "Η παραγγελία σας παραδόθηκε στην courier 🚚",
        "Ετοιμάζουμε το δέμα σας σήμερα 📦",
        "Ευχαριστούμε πολύ για την προτίμηση! 🌿"
    ];

    const autoCustomerReplies = [
        "Τέλεια, ευχαριστώ πολύ για την άμεση ενημέρωση!",
        "Ευχαριστώ πολύ! Αναμένω το δέμα.",
        "Υπέροχα, καλή συνέχεια στην ομάδα σας!"
    ];

    let allMessages = [];
    let activeOrderCode = null;
    let isCustomerTyping = false;

    // Δημιουργία μπάρας Quick Replies πάνω από το composer (μία φορά)
    let quickReplyBar = document.querySelector(".quick-replies");
    if (!quickReplyBar && conversationPreviewEl && composerEl) {
        quickReplyBar = document.createElement("div");
        quickReplyBar.className = "quick-replies";
        quickReplies.forEach(text => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "quick-reply-chip";
            chip.textContent = text;
            chip.addEventListener("click", () => sendMessage(text));
            quickReplyBar.appendChild(chip);
        });
        conversationPreviewEl.insertBefore(quickReplyBar, composerEl);
    }

    function getInitials(name) {
        return name
            .split(" ")
            .map(part => part[0] || "")
            .join("")
            .slice(0, 2)
            .toUpperCase();
    }

    function groupThreads(messages) {
        const map = new Map();
        messages.forEach(msg => {
            if (!map.has(msg.order_code)) {
                map.set(msg.order_code, {
                    orderCode: msg.order_code,
                    customerName: msg.customer_name,
                    messages: [],
                    unreadCount: 0,
                    lastTime: msg.time_label,
                    lastBody: msg.body
                });
            }
            const thread = map.get(msg.order_code);
            thread.messages.push(msg);
            thread.lastTime = msg.time_label;
            thread.lastBody = msg.body;
            if (msg.sender === "incoming" && !msg.is_read) {
                thread.unreadCount++;
            }
        });
        // Νεότερες συνομιλίες πρώτες
        return Array.from(map.values()).reverse();
    }

    function renderMessagingHub() {
        if (!messageListEl || !conversationPreviewEl) return;

        const threads = groupThreads(allMessages);
        if (threads.length === 0) {
            messageListEl.innerHTML = `<div class="empty-state"><p>Δεν υπάρχουν μηνύματα ακόμα.</p></div>`;
            return;
        }

        if (!activeOrderCode || !threads.some(t => t.orderCode === activeOrderCode)) {
            activeOrderCode = threads[0].orderCode;
        }

        // 1. Αριστερή λίστα συνομιλιών
        messageListEl.innerHTML = "";
        threads.forEach((thread, idx) => {
            const div = document.createElement("div");
            div.className = `message-thread ${thread.orderCode === activeOrderCode ? "active" : ""}`;
            const avatarClass = idx % 3 === 1 ? "avatar alt" : idx % 3 === 2 ? "avatar alt2" : "avatar";

            div.innerHTML = `
                <div class="${avatarClass}">${getInitials(thread.customerName)}</div>
                <div class="thread-meta">
                    <strong>${thread.customerName}</strong>
                    <span>${thread.orderCode} · ${thread.lastBody.slice(0, 28)}...</span>
                </div>
                <div class="thread-right">
                    <time>${thread.lastTime || ""}</time>
                    ${thread.unreadCount > 0 ? `<span class="unread-badge">${thread.unreadCount}</span>` : ""}
                </div>
            `;

            div.addEventListener("click", async () => {
                activeOrderCode = thread.orderCode;
                if (thread.unreadCount > 0) {
                    await fetch(`${API_URL}/messages/${encodeURIComponent(thread.orderCode)}/read`, {
                        method: "PATCH"
                    });
                    allMessages.forEach(m => {
                        if (m.order_code === thread.orderCode && m.sender === "incoming") {
                            m.is_read = true;
                        }
                    });
                }
                renderMessagingHub();
            });

            messageListEl.appendChild(div);
        });

        // 2. Δεξί παράθυρο ενεργής συνομιλίας
        const activeThread = threads.find(t => t.orderCode === activeOrderCode);
        if (!activeThread) return;

        if (previewHeaderEl) {
            previewHeaderEl.innerHTML = `
                <div class="avatar">${getInitials(activeThread.customerName)}</div>
                <div>
                    <strong>${activeThread.customerName}</strong>
                    <small>Order ${activeThread.orderCode} · Online</small>
                </div>
            `;
        }

        conversationPreviewEl.querySelectorAll(".message-bubble, .typing-indicator").forEach(el => el.remove());

        const insertAnchor = quickReplyBar || composerEl;
        activeThread.messages.forEach(m => {
            const bubble = document.createElement("div");
            bubble.className = `message-bubble ${m.sender}`;
            bubble.textContent = m.body;

            const timeSpan = document.createElement("span");
            timeSpan.className = "bubble-timestamp";
            timeSpan.textContent = m.time_label || "";
            bubble.appendChild(timeSpan);

            conversationPreviewEl.insertBefore(bubble, insertAnchor);
        });

        if (isCustomerTyping) {
            const typing = document.createElement("div");
            typing.className = "typing-indicator";
            typing.textContent = `${activeThread.customerName} πληκτρολογεί...`;
            conversationPreviewEl.insertBefore(typing, insertAnchor);
        }
    }

    async function loadMessages() {
        try {
            const res = await fetch(`${API_URL}/messages`);
            if (!res.ok) return;
            allMessages = await res.json();
            renderMessagingHub();
        } catch (err) {
            console.error("Messages load error:", err);
        }
    }

    async function sendMessage(presetText) {
        const text = (typeof presetText === "string" ? presetText : composerInput?.value || "").trim();
        if (!text || !activeOrderCode) return;

        const currentThread = groupThreads(allMessages).find(t => t.orderCode === activeOrderCode);
        if (!currentThread) return;

        if (composerInput) composerInput.value = "";

        const res = await fetch(`${API_URL}/messages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                order_code: currentThread.orderCode,
                customer_name: currentThread.customerName,
                sender: "outgoing",
                body: text
            })
        });

        if (res.ok) {
            const savedMsg = await res.json();
            allMessages.push(savedMsg);

            // Προσομοίωση ότι ο πελάτης πληκτρολογεί και απαντάει
            isCustomerTyping = true;
            renderMessagingHub();

            const targetOrder = currentThread.orderCode;
            const targetCustomer = currentThread.customerName;

            setTimeout(async () => {
                isCustomerTyping = false;
                const replyText = autoCustomerReplies[Math.floor(Math.random() * autoCustomerReplies.length)];
                const replyRes = await fetch(`${API_URL}/messages`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        order_code: targetOrder,
                        customer_name: targetCustomer,
                        sender: "incoming",
                        body: replyText
                    })
                });
                if (replyRes.ok) {
                    allMessages.push(await replyRes.json());
                }
                renderMessagingHub();
            }, 2500);
        }
    }

    composerBtn?.addEventListener("click", () => sendMessage());
    composerInput?.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    });

    viewAllBtn?.addEventListener("click", () => {
        window.location.href = "gethelp.html";
    });

    loadDashboard();
    loadMessages();
    setInterval(() => {
        loadDashboard();
        loadMessages();
    }, 10000);

    loadDashboard();
    setInterval(loadDashboard, 10000);
});