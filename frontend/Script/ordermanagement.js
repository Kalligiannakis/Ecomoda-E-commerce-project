// Escape HTML for XSS attacks
function escapeHTML(value) {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}



const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ecomoda_dark_mode") === "true") {
        document.body.classList.add("dark-theme");
    }

    const searchInput = document.getElementById("orderSearch");
    const statusFilter = document.getElementById("statusFilter");
    const tableBody = document.getElementById("ordersTableBody");

    const statuses = ["Σε εξέλιξη", "Ολοκληρωμένη", "Ακυρωμένη"];
    let ordersData = [];

    function getStatusBadgeClass(status) {
        if (status === "Ολοκληρωμένη") return "completed";
        if (status === "Ακυρωμένη") return "cancelled";
        return "pending";
    }

    async function fetchOrders() {
        try {
            const res = await fetch(`${API_URL}/orders`);
            if (!res.ok) throw new Error("API error");
            ordersData = await res.json();
            renderOrders();
        } catch (err) {
            tableBody.innerHTML = `
                <tr class="empty-state-row">
                    <td colspan="6">
                        <div class="empty-state">
                            <div class="empty-state-icon">🔌</div>
                            <h3>Αδυναμία φόρτωσης παραγγελιών</h3>
                            <p>Έλεγξε ότι ο Express server τρέχει κανονικά.</p>
                        </div>
                    </td>
                </tr>`;
        }
    }

    function renderOrders() {
        const searchText = (searchInput?.value || "").toLowerCase().trim();
        const selectedStatus = statusFilter?.value || "all";
        tableBody.innerHTML = "";

        const filtered = ordersData.filter(o => {
            const matchesSearch =
                o.id.toLowerCase().includes(searchText) ||
                o.customer.toLowerCase().includes(searchText);
            const matchesStatus = selectedStatus === "all" || o.status === selectedStatus;
            return matchesSearch && matchesStatus;
        });

        if (filtered.length === 0) {
            const isSearching = searchText !== "" || selectedStatus !== "all";
            tableBody.innerHTML = `
                <tr class="empty-state-row">
                    <td colspan="6">
                        <div class="empty-state">
                            <div class="empty-state-icon">${isSearching ? "🔍" : "📦"}</div>
                            <h3>${isSearching ? "Δεν βρέθηκαν παραγγελίες" : "Δεν υπάρχουν ακόμη παραγγελίες"}</h3>
                            <p>${isSearching ? "Δοκίμασε διαφορετικούς όρους αναζήτησης ή άλλαξε το φίλτρο." : "Οι νέες παραγγελίες πελατών θα εμφανιστούν εδώ αυτόματα."}</p>
                        </div>
                    </td>
                </tr>`;
            return;
        }

        filtered.forEach(o => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td class="order-id"><strong>${o.id}</strong></td>
                <td class="customer-name">${o.customer}</td>
                <td>${o.date}</td>
                <td class="order-status"><span class="status-badge ${getStatusBadgeClass(o.status)}">${o.status}</span></td>
                <td>${Number(o.total).toFixed(2)} €</td>
                <td>
                    <button type="button" class="btn-details" data-id="${o.id}">Λεπτομέρειες</button>
                    <button type="button" class="btn-status" data-id="${o.id}" data-status="${o.status}">Αλλαγή Κατάστασης</button>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }

    tableBody.addEventListener("click", async (e) => {
        const target = e.target;
        const orderId = target.getAttribute("data-id");
        if (!orderId) return;

        if (target.classList.contains("btn-details")) {
            const order = ordersData.find(o => o.id === orderId);
            if (order) {
                alert(`Παραγγελία: ${order.id}\nΠελάτης: ${order.customer}\nΗμερομηνία: ${order.date}\nΚατάσταση: ${order.status}\nΣύνολο: ${Number(order.total).toFixed(2)} €`);
            }
        }

        if (target.classList.contains("btn-status")) {
            const currentStatus = target.getAttribute("data-status");
            const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];

            await fetch(`${API_URL}/orders/${encodeURIComponent(orderId)}/status`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: nextStatus })
            });
            fetchOrders();
        }
    });

    searchInput?.addEventListener("input", renderOrders);
    statusFilter?.addEventListener("change", renderOrders);

    fetchOrders();
    setInterval(fetchOrders, 10000);
});