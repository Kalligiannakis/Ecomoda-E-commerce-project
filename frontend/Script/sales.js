const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ecomoda_dark_mode") === "true") {
        document.body.classList.add("dark-theme");
    }

    const transactionsBody = document.getElementById("transactionsBody");
    const salesSearch = document.getElementById("salesSearch");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const addSaleForm = document.getElementById("addSaleForm");

    const dailyTurnoverEl = document.getElementById("dailyTurnover");
    const dailyCountEl = document.getElementById("dailyCount");
    const weeklyTurnoverEl = document.getElementById("weeklyTurnover");
    const topPaymentMethodEl = document.getElementById("topPaymentMethod");

    let activeMethodFilter = "all";
    let transactions = [];

    async function fetchSales() {
        try {
            const res = await fetch(`${API_URL}/sales`);
            if (!res.ok) throw new Error("API error");
            transactions = await res.json();
            updateTurnoverCards();
            renderTable();
        } catch (err) {
            transactionsBody.innerHTML = `
                <tr class="empty-state-row">
                    <td colspan="6">
                        <div class="empty-state">
                            <div class="empty-state-icon">🔌</div>
                            <h3>Αδυναμία φόρτωσης πωλήσεων</h3>
                            <p>Έλεγξε τη σύνδεση με τον Express server.</p>
                        </div>
                    </td>
                </tr>`;
        }
    }

    function getMethodBadgeClass(method) {
        if (method === "Πιστωτική Κάρτα") return "method-card";
        if (method === "PayPal") return "method-paypal";
        return "method-cod";
    }

    function updateTurnoverCards() {
        const todayTransactions = transactions.filter(t => t.isToday);
        const dailySum = todayTransactions.reduce((sum, t) => sum + Number(t.amount), 0);
        const totalSum = transactions.reduce((sum, t) => sum + Number(t.amount), 0);

        if (dailyTurnoverEl) dailyTurnoverEl.textContent = `${dailySum.toFixed(2)} €`;
        if (dailyCountEl) dailyCountEl.textContent = `${todayTransactions.length} συναλλαγές σήμερα`;
        if (weeklyTurnoverEl) weeklyTurnoverEl.textContent = `${totalSum.toFixed(2)} €`;

        const counts = {};
        let topMethod = "-";
        let maxCount = 0;

        transactions.forEach(t => {
            counts[t.method] = (counts[t.method] || 0) + 1;
            if (counts[t.method] > maxCount) {
                maxCount = counts[t.method];
                topMethod = t.method;
            }
        });

        if (topPaymentMethodEl) topPaymentMethodEl.textContent = topMethod;
    }

    function renderTable() {
        const searchText = (salesSearch?.value || "").toLowerCase().trim();
        transactionsBody.innerHTML = "";

        const filtered = transactions.filter(t => {
            const matchesMethod = activeMethodFilter === "all" || t.method === activeMethodFilter;
            const matchesSearch =
                t.id.toLowerCase().includes(searchText) ||
                t.customer.toLowerCase().includes(searchText) ||
                t.product.toLowerCase().includes(searchText);
            return matchesMethod && matchesSearch;
        });

        if (filtered.length === 0) {
            transactionsBody.innerHTML = `
                <tr class="empty-state-row">
                    <td colspan="6">
                        <div class="empty-state">
                            <div class="empty-state-icon">💳</div>
                            <h3>Δεν βρέθηκαν συναλλαγές</h3>
                            <p>Καταχώρησε μια νέα πώληση παραπάνω ή άλλαξε το φίλτρο τρόπου πληρωμής.</p>
                        </div>
                    </td>
                </tr>`;
            return;
        }

        filtered.forEach(t => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td><strong>${t.id}</strong></td>
                <td>${t.customer}</td>
                <td>${t.product}</td>
                <td>${t.date}</td>
                <td><span class="method-badge ${getMethodBadgeClass(t.method)}">${t.method}</span></td>
                <td class="amount-cell">+${Number(t.amount).toFixed(2)} €</td>
            `;
            transactionsBody.appendChild(row);
        });
    }

    salesSearch?.addEventListener("input", renderTable);

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeMethodFilter = btn.getAttribute("data-method");
            renderTable();
        });
    });

    addSaleForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            customer: document.getElementById("saleCustomer").value.trim(),
            product: document.getElementById("saleProduct").value.trim(),
            amount: parseFloat(document.getElementById("saleAmount").value),
            method: document.getElementById("saleMethod").value
        };

        await fetch(`${API_URL}/sales`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        addSaleForm.reset();
        fetchSales();
    });

    fetchSales();
    setInterval(fetchSales, 10000);
});