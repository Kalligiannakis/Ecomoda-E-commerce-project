const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ecomoda_dark_mode") === "true") {
        document.body.classList.add("dark-theme");
    }

    const faqSearch = document.getElementById("faqSearch");
    const accordionItems = document.querySelectorAll(".accordion-item");
    const noFaqResults = document.getElementById("noFaqResults");
    const ticketForm = document.getElementById("ticketForm");
    const ticketsList = document.getElementById("ticketsList");

    async function fetchTickets() {
        try {
            const res = await fetch(`${API_URL}/tickets`);
            if (!res.ok) throw new Error("API error");
            const tickets = await res.json();

            ticketsList.innerHTML = "";

            if (tickets.length === 0) {
                ticketsList.innerHTML = `
                    <li>
                        <div class="empty-state">
                            <div class="empty-state-icon">🎫</div>
                            <h3>Κανένα ανοιχτό αίτημα</h3>
                            <p>Δεν έχεις υποβάλει ακόμη κάποιο αίτημα τεχνικής υποστήριξης.</p>
                        </div>
                    </li>`;
                return;
            }

            tickets.forEach(t => {
                const li = document.createElement("li");
                li.className = "ticket-item";
                li.innerHTML = `
                    <div class="ticket-info">
                        <strong>${t.id} - ${t.subject}</strong>
                        <span>Κατηγορία: ${t.category} | Προτεραιότητα: ${t.priority}</span>
                    </div>
                    <span class="ticket-badge">${t.status}</span>
                `;
                ticketsList.appendChild(li);
            });
        } catch (err) {
            ticketsList.innerHTML = `
                <li>
                    <div class="empty-state">
                        <div class="empty-state-icon">🔌</div>
                        <h3>Αδυναμία φόρτωσης αιτημάτων</h3>
                        <p>Έλεγξε τη σύνδεση με τον server.</p>
                    </div>
                </li>`;
        }
    }

    accordionItems.forEach(item => {
        const header = item.querySelector(".accordion-header");
        header?.addEventListener("click", () => {
            item.classList.toggle("active");
        });
    });

    faqSearch?.addEventListener("input", () => {
        const query = faqSearch.value.toLowerCase().trim();
        let visible = 0;

        accordionItems.forEach(item => {
            const match = item.textContent.toLowerCase().includes(query);
            item.style.display = match ? "" : "none";
            if (match) visible++;
        });

        noFaqResults?.classList.toggle("hidden", visible > 0);
    });

    ticketForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            subject: document.getElementById("ticketSubject").value.trim(),
            category: document.getElementById("ticketCategory").value,
            priority: document.getElementById("ticketPriority").value,
            message: document.getElementById("ticketMessage").value.trim()
        };

        await fetch(`${API_URL}/tickets`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        ticketForm.reset();
        fetchTickets();
    });

    fetchTickets();
    setInterval(fetchTickets, 15000);
});