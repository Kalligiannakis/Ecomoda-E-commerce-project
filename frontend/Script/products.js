const API_URL = "/api";
const productNameTranslations = {
    "Knitted Recycled Wool Cardigan": "Πλεκτή ζακέτα από ανακυκλωμένο μαλλί",
    "Bamboo Fiber Relaxed Chinos": "Άνετο chino παντελόνι από ίνες μπαμπού",
    "Hemp Fleece Oversized Hoodie": "Oversized φούτερ από ύφασμα κάνναβης",
    "Eco Linen Summer Midi Dress": "Καλοκαιρινό midi φόρεμα από οικολογικό λινό",
    "Recycled Denim High-Waist Jeans": "Ψηλόμεσο τζιν από ανακυκλωμένο denim",
    "Organic Cotton Basic T-Shirt": "Βασικό T-shirt από βιολογικό βαμβάκι"
};

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ecomoda_dark_mode") === "true") {
        document.body.classList.add("dark-theme");
    }

    const productsGrid = document.getElementById("productsGrid");
    const productSearch = document.getElementById("productSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const stockFilter = document.getElementById("stockFilter");

    const toggleFormBtn = document.getElementById("toggleFormBtn");
    const addProductSection = document.getElementById("addProductSection");
    const addProductForm = document.getElementById("addProductForm");

    const totalProductsCount = document.getElementById("totalProductsCount");
    const lowStockCount = document.getElementById("lowStockCount");
    const outOfStockCount = document.getElementById("outOfStockCount");

    let products = [];

    async function fetchProducts() {
        try {
            const res = await fetch(`${API_URL}/products`);
            if (!res.ok) throw new Error("API error");
            products = await res.json();
            updateStats();
            renderProducts();
        } catch (err) {
            productsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">🔌</div>
                    <h3>Αδυναμία σύνδεσης με την Αποθήκη</h3>
                    <p>Βεβαιώσου ότι τρέχει ο server για να φορτωθεί ο κατάλογος ρούχων.</p>
                </div>`;
        }
    }

    function getStockBadge(stock) {
        if (stock === 0) return { text: "Εξαντλημένο (0 τεμ.)", className: "stock-out" };
        if (stock <= 5) return { text: `Απομένουν μόλις ${stock} τεμ.!`, className: "stock-low" };
        return { text: `Σε απόθεμα (${stock} τεμ.)`, className: "stock-ok" };
    }

    function updateStats() {
        if (totalProductsCount) totalProductsCount.textContent = products.length;
        if (lowStockCount) lowStockCount.textContent = products.filter(p => p.stock > 0 && p.stock <= 5).length;
        if (outOfStockCount) outOfStockCount.textContent = products.filter(p => p.stock === 0).length;
    }

    function renderProducts() {
        const searchText = (productSearch?.value || "").toLowerCase().trim();
        const selectedCategory = categoryFilter?.value || "all";
        const selectedStock = stockFilter?.value || "all";

        productsGrid.innerHTML = "";

        const filtered = products.filter(p => {
            const translatedName = productNameTranslations[p.name] || p.name;
            const translatedCategory = window.ecomodaTranslateText?.(p.category) || p.category;
            const matchesSearch =
                translatedName.toLowerCase().includes(searchText) ||
                p.name.toLowerCase().includes(searchText) ||
                translatedCategory.toLowerCase().includes(searchText) ||
                p.category.toLowerCase().includes(searchText);
            const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;

            let matchesStock = true;
            if (selectedStock === "low") matchesStock = p.stock > 0 && p.stock <= 5;
            if (selectedStock === "out") matchesStock = p.stock === 0;

            return matchesSearch && matchesCategory && matchesStock;
        });

        if (filtered.length === 0) {
            const isFiltered = searchText !== "" || selectedCategory !== "all" || selectedStock !== "all";
            productsGrid.innerHTML = `
                <div class="empty-state" style="grid-column: 1 / -1;">
                    <div class="empty-state-icon">${isFiltered ? "🔍" : "👗"}</div>
                    <h3>${isFiltered ? "Δεν βρέθηκαν ρούχα με αυτά τα κριτήρια" : "Ο κατάλογος ρούχων είναι κενός"}</h3>
                    <p>${isFiltered ? "Δοκίμασε να καθαρίσεις τα φίλτρα αναζήτησης." : "Ξεκίνα προσθέτοντας το πρώτο είδος ρουχισμού στην αποθήκη."}</p>
                    ${!isFiltered ? '<button type="button" class="empty-state-btn" id="emptyAddProductBtn">+ Προσθήκη Πρώτου Ρούχου</button>' : ""}
                </div>`;

            const emptyBtn = document.getElementById("emptyAddProductBtn");
            emptyBtn?.addEventListener("click", () => {
                addProductSection?.classList.remove("hidden");
                document.getElementById("prodName")?.focus();
            });
            return;
        }

        filtered.forEach(p => {
            const badge = getStockBadge(p.stock);
            const translatedName = productNameTranslations[p.name] || p.name;
            const card = document.createElement("article");
            card.className = "product-card";
            card.innerHTML = `
                <div class="product-top">
                    <div class="product-icon">${p.icon || "👕"}</div>
                    <div class="product-info">
                        <h3>${translatedName}</h3>
                        <div class="product-tags">
                            <span class="product-category">${p.category}</span>
                            <span class="product-size">Size: ${p.size}</span>
                        </div>
                    </div>
                </div>
                <div class="product-middle">
                    <span class="product-price">${Number(p.price).toFixed(2)} €</span>
                    <span class="stock-badge ${badge.className}">${badge.text}</span>
                </div>
                <div class="product-actions">
                    <div class="stock-controls">
                        <button type="button" class="btn-stock" data-action="decrease" data-id="${p.id}">-</button>
                        <span>Απόθεμα</span>
                        <button type="button" class="btn-stock" data-action="increase" data-id="${p.id}">+</button>
                    </div>
                    <button type="button" class="btn-delete" data-action="delete" data-id="${p.id}">Διαγραφή</button>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    toggleFormBtn?.addEventListener("click", () => {
        addProductSection?.classList.toggle("hidden");
    });

    addProductForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        const payload = {
            name: document.getElementById("prodName").value.trim(),
            category: document.getElementById("prodCategory").value,
            size: document.getElementById("prodSize").value,
            price: parseFloat(document.getElementById("prodPrice").value),
            stock: parseInt(document.getElementById("prodStock").value, 10),
            icon: document.getElementById("prodIcon").value
        };

        await fetch(`${API_URL}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        addProductForm.reset();
        addProductSection?.classList.add("hidden");
        fetchProducts();
    });

    productsGrid.addEventListener("click", async (e) => {
        const btn = e.target.closest("button");
        if (!btn) return;
        const id = btn.getAttribute("data-id");
        const action = btn.getAttribute("data-action");
        if (!id || !action) return;

        if (action === "increase" || action === "decrease") {
            const delta = action === "increase" ? 1 : -1;
            await fetch(`${API_URL}/products/${id}/stock`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ delta })
            });
        } else if (action === "delete") {
            await fetch(`${API_URL}/products/${id}`, { method: "DELETE" });
        }
        fetchProducts();
    });

    productSearch?.addEventListener("input", renderProducts);
    categoryFilter?.addEventListener("change", renderProducts);
    stockFilter?.addEventListener("change", renderProducts);

    fetchProducts();
    setInterval(fetchProducts, 10000);
});