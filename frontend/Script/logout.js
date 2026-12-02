document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.querySelector(".theme-toggle");
    const themeIcon = themeToggle?.querySelector(".theme-icon");
    const logoutButton = document.querySelector(".sign-out button");

    function applyTheme(enabled, persist = true) {
        const isDark = Boolean(enabled);
        document.body.classList.toggle("dark-theme", isDark);
        document.body.dataset.theme = isDark ? "dark" : "light";
        if (persist) localStorage.setItem("ecomoda_dark_mode", String(isDark));

        if (themeToggle) {
            themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} mode`);
            themeToggle.setAttribute("aria-pressed", String(isDark));
        }
        if (themeIcon) {
            themeIcon.textContent = isDark ? "☀️" : "🌙";
        }
    }

    window.applyEcomodaTheme = applyTheme;
    const savedTheme = localStorage.getItem("ecomoda_dark_mode");
    applyTheme(savedTheme === "true", savedTheme !== null);

    themeToggle?.addEventListener("click", () => {
        applyTheme(!document.body.classList.contains("dark-theme"));
    });

    logoutButton?.addEventListener("click", () => {
        if (!window.confirm("Θέλεις σίγουρα να αποσυνδεθείς από το Ecomoda Admin;")) return;

        sessionStorage.clear();
        window.alert("Η αποσύνδεση ολοκληρώθηκε. Τα δεδομένα της τρέχουσας συνεδρίας διαγράφηκαν.");
    });
});
