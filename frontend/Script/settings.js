const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    // Forms & Buttons
    const profileForm = document.getElementById("profileForm");
    const storeForm = document.getElementById("storeForm");
    const passwordForm = document.getElementById("passwordForm");
    const resetSettingsBtn = document.getElementById("resetSettingsBtn");

    // Profile Preview Card
    const avatarInitialsEl = document.getElementById("avatarInitials");
    const previewAdminNameEl = document.getElementById("previewAdminName");
    const previewAdminEmailEl = document.getElementById("previewAdminEmail");

    // Profile Inputs
    const adminNameEl = document.getElementById("adminName");
    const adminEmailEl = document.getElementById("adminEmail");
    const adminPhoneEl = document.getElementById("adminPhone");

    // Store Inputs
    const storeNameEl = document.getElementById("storeName");
    const storeCurrencyEl = document.getElementById("storeCurrency");
    const freeShippingEl = document.getElementById("freeShippingLimit");

    // Toggles
    const darkModeToggle = document.getElementById("darkModeToggle");
    const lowStockToggle = document.getElementById("lowStockToggle");
    const orderSoundToggle = document.getElementById("orderSoundToggle");

    // Toast
    const toastEl = document.getElementById("toastNotification");
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.classList.remove("hidden");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.classList.add("hidden");
        }, 3000);
    }

    function getInitials(name) {
        const parts = (name || "AD").trim().split(/\s+/);
        if (parts.length >= 2) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return (parts[0].slice(0, 2) || "AD").toUpperCase();
    }

    function updateProfilePreview(name, email) {
        const safeName = name || "Admin Ecomoda";
        const safeEmail = email || "admin@ecomoda.gr";
        if (previewAdminNameEl) previewAdminNameEl.textContent = safeName;
        if (previewAdminEmailEl) previewAdminEmailEl.textContent = safeEmail;
        if (avatarInitialsEl) avatarInitialsEl.textContent = getInitials(safeName);
    }

    function applyDarkMode(enabled) {
        const isDark = Boolean(enabled);
        document.body.classList.toggle("dark-theme", isDark);
        localStorage.setItem("ecomoda_dark_mode", String(isDark));
    }

    function collectSettingsPayload() {
        const shippingVal = parseFloat(freeShippingEl?.value);
        return {
            admin_name: adminNameEl?.value.trim() || "Admin Ecomoda",
            admin_email: adminEmailEl?.value.trim() || "admin@ecomoda.gr",
            admin_phone: adminPhoneEl?.value.trim() || "+30 210 1234567",
            store_name: storeNameEl?.value.trim() || "Ecomoda Commerce",
            store_currency: storeCurrencyEl?.value || "Ευρώ (€)",
            free_shipping: Number.isFinite(shippingVal) ? shippingVal : 50,
            dark_mode: Boolean(darkModeToggle?.checked)
        };
    }

    async function saveToDatabase(payload, successMessage) {
        try {
            const res = await fetch(`${API_URL}/settings`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const saved = await res.json();

            updateProfilePreview(saved.admin_name ?? payload.admin_name, saved.admin_email ?? payload.admin_email);
            applyDarkMode(saved.dark_mode ?? payload.dark_mode);
            showToast(successMessage);
        } catch (err) {
            console.error("Σφάλμα αποθήκευσης ρυθμίσεων:", err);
            showToast("❌ Αποτυχία αποθήκευσης. Έλεγξε ότι τρέχει το Backend.");
        }
    }

    async function loadSettings() {
        // Φόρτωση τοπικών προτιμήσεων ειδοποιήσεων
        const savedLowStock = localStorage.getItem("ecomoda_low_stock_alert");
        const savedOrderSound = localStorage.getItem("ecomoda_order_sound");
        if (lowStockToggle && savedLowStock !== null) lowStockToggle.checked = savedLowStock === "true";
        if (orderSoundToggle && savedOrderSound !== null) orderSoundToggle.checked = savedOrderSound === "true";

        try {
            const res = await fetch(`${API_URL}/settings`);
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();

            if (!data || Object.keys(data).length === 0) return;

            if (adminNameEl) adminNameEl.value = data.admin_name || "Admin Ecomoda";
            if (adminEmailEl) adminEmailEl.value = data.admin_email || "admin@ecomoda.gr";
            if (adminPhoneEl) adminPhoneEl.value = data.admin_phone || "+30 210 1234567";
            if (storeNameEl) storeNameEl.value = data.store_name || "Ecomoda Commerce";
            if (storeCurrencyEl) storeCurrencyEl.value = data.store_currency || "Ευρώ (€)";
            if (freeShippingEl) freeShippingEl.value = data.free_shipping ?? 50;
            if (darkModeToggle) darkModeToggle.checked = Boolean(data.dark_mode);

            updateProfilePreview(data.admin_name, data.admin_email);
            applyDarkMode(data.dark_mode);
        } catch (err) {
            console.error("Σφάλμα φόρτωσης ρυθμίσεων:", err);
            showToast("⚠️ Αδυναμία φόρτωσης ρυθμίσεων από τη βάση.");
        }
    }

    // 1. Save Profile Button
    profileForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        await saveToDatabase(collectSettingsPayload(), "✔ Το προφίλ διαχειριστή αποθηκεύτηκε!");
    });

    // 2. Save Store Settings Button
    storeForm?.addEventListener("submit", async (e) => {
        e.preventDefault();
        await saveToDatabase(collectSettingsPayload(), "✔ Οι ρυθμίσεις καταστήματος αποθηκεύτηκαν!");
    });

    // 3. Dark Mode Toggle (άμεση αποθήκευση στη βάση)
    darkModeToggle?.addEventListener("change", async () => {
        applyDarkMode(darkModeToggle.checked);
        await saveToDatabase(collectSettingsPayload(), "🎨 Η εμφάνιση ενημερώθηκε!");
    });

    // 4. Notification Toggles (αποθήκευση στο localStorage)
    lowStockToggle?.addEventListener("change", () => {
        localStorage.setItem("ecomoda_low_stock_alert", String(lowStockToggle.checked));
        showToast("🔔 Οι ειδοποιήσεις αποθέματος ενημερώθηκαν!");
    });

    orderSoundToggle?.addEventListener("change", () => {
        localStorage.setItem("ecomoda_order_sound", String(orderSoundToggle.checked));
        showToast("🔊 Ο ήχος ειδοποίησης παραγγελιών ενημερώθηκε!");
    });

    // 5. Reset Defaults Button
    resetSettingsBtn?.addEventListener("click", async () => {
        if (!confirm("Θέλεις να επαναφέρεις όλες τις ρυθμίσεις στις αρχικές τιμές;")) return;

        const defaults = {
            admin_name: "Admin Ecomoda",
            admin_email: "admin@ecomoda.gr",
            admin_phone: "+30 210 1234567",
            store_name: "Ecomoda Commerce",
            store_currency: "Ευρώ (€)",
            free_shipping: 50,
            dark_mode: false
        };

        if (adminNameEl) adminNameEl.value = defaults.admin_name;
        if (adminEmailEl) adminEmailEl.value = defaults.admin_email;
        if (adminPhoneEl) adminPhoneEl.value = defaults.admin_phone;
        if (storeNameEl) storeNameEl.value = defaults.store_name;
        if (storeCurrencyEl) storeCurrencyEl.value = defaults.store_currency;
        if (freeShippingEl) freeShippingEl.value = defaults.free_shipping;
        if (darkModeToggle) darkModeToggle.checked = defaults.dark_mode;
        if (lowStockToggle) lowStockToggle.checked = true;
        if (orderSoundToggle) orderSoundToggle.checked = true;

        localStorage.setItem("ecomoda_low_stock_alert", "true");
        localStorage.setItem("ecomoda_order_sound", "true");

        await saveToDatabase(defaults, "↺ Έγινε επαναφορά στις αρχικές ρυθμίσεις!");
    });

    // 6. Change Password Form
    passwordForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        const newPass = document.getElementById("newPassword")?.value || "";
        const confirmPass = document.getElementById("confirmPassword")?.value || "";

        if (newPass.length < 6) {
            showToast("❌ Ο κωδικός πρέπει να έχει τουλάχιστον 6 χαρακτήρες.");
            return;
        }
        if (newPass !== confirmPass) {
            showToast("❌ Οι κωδικοί δεν ταιριάζουν.");
            return;
        }
        passwordForm.reset();
        showToast("🔒 Ο κωδικός πρόσβασης ενημερώθηκε επιτυχώς!");
    });

    // Top Search Bar -> Products
    const topSearchForm = document.querySelector(".search-bar");
    topSearchForm?.addEventListener("submit", (e) => {
        e.preventDefault();
        window.location.href = "products.html";
    });

    loadSettings();
});