const API_URL = "/api";

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("ecomoda_dark_mode") === "true") {
        document.body.classList.add("dark-theme");
    }

    const timeframeSelect = document.getElementById("timeframeSelect");
    const kpiRevenue = document.getElementById("kpiRevenue");
    const kpiRevenueTrend = document.getElementById("kpiRevenueTrend");
    const kpiGrowth = document.getElementById("kpiGrowth");
    const kpiGrowthTrend = document.getElementById("kpiGrowthTrend");
    const kpiAvgCart = document.getElementById("kpiAvgCart");
    const kpiCartTrend = document.getElementById("kpiCartTrend");
    const chartTitle = document.getElementById("chartTitle");
    const salesChart = document.getElementById("salesChart");

    async function updateReports() {
        try {
            const res = await fetch(`${API_URL}/reports`);
            if (!res.ok) throw new Error("API error");
            const liveStats = await res.json();

            const period = timeframeSelect?.value || "days";
            const baseRevenue = Number(liveStats.totalRevenue || 0);
            const avgCart = Number(liveStats.avgCart || 0);
            const totalOrders = Number(liveStats.totalOrders || 0);
            const totalCustomers = Number(liveStats.totalCustomers || 0);

            const multiplier = period === "days" ? 1 : period === "weeks" ? 4 : 12;
            const periodRevenue = baseRevenue * multiplier;

            if (kpiRevenue) kpiRevenue.textContent = `${periodRevenue.toFixed(2)} €`;
            if (kpiRevenueTrend) kpiRevenueTrend.textContent = `Live (${totalOrders} πωλήσεις)`;

            if (kpiGrowth) kpiGrowth.textContent = `${totalCustomers * 4}%`;
            if (kpiGrowthTrend) kpiGrowthTrend.textContent = `${totalCustomers} εγγεγραμμένοι πελάτες`;

            if (kpiAvgCart) kpiAvgCart.textContent = `${avgCart.toFixed(2)} €`;
            if (kpiCartTrend) kpiCartTrend.textContent = "Μέσος όρος ανά παραγγελία";

            if (!salesChart) return;

            if (baseRevenue === 0) {
                salesChart.innerHTML = `
                    <div class="empty-state" style="width: 100%;">
                        <div class="empty-state-icon">📊</div>
                        <h3>Δεν υπάρχουν δεδομένα γραφήματος</h3>
                        <p>Μόλις καταχωρηθούν οι πρώτες πωλήσεις, το γράφημα θα ενημερωθεί αυτόματα.</p>
                    </div>`;
                return;
            }

            const charts = {
                days: [
                    { label: "Δευ", value: Math.round(baseRevenue * 0.4) },
                    { label: "Τρι", value: Math.round(baseRevenue * 0.6) },
                    { label: "Τετ", value: Math.round(baseRevenue * 0.8) },
                    { label: "Σήμερα (Live)", value: Math.round(baseRevenue) }
                ],
                weeks: [
                    { label: "Εβδ 1", value: Math.round(periodRevenue * 0.2) },
                    { label: "Εβδ 2", value: Math.round(periodRevenue * 0.25) },
                    { label: "Εβδ 3", value: Math.round(periodRevenue * 0.28) },
                    { label: "Τρέχουσα", value: Math.round(periodRevenue * 0.35) }
                ],
                months: [
                    { label: "Αυγ", value: Math.round(periodRevenue * 0.18) },
                    { label: "Σεπ", value: Math.round(periodRevenue * 0.24) },
                    { label: "Οκτ", value: Math.round(periodRevenue * 0.28) },
                    { label: "Νοε (Live)", value: Math.round(periodRevenue * 0.32) }
                ]
            };

            const currentChart = charts[period] || charts.days;
            if (chartTitle && timeframeSelect) {
                chartTitle.textContent = `Γράφημα Πωλήσεων (${timeframeSelect.options[timeframeSelect.selectedIndex].text})`;
            }

            salesChart.innerHTML = "";
            const maxValue = Math.max(...currentChart.map(i => i.value), 100);

            currentChart.forEach(item => {
                const wrapper = document.createElement("div");
                wrapper.className = "bar-wrapper";

                const bar = document.createElement("div");
                bar.className = "bar";
                bar.setAttribute("data-value", `${item.value} €`);

                const label = document.createElement("span");
                label.className = "bar-label";
                label.textContent = item.label;

                wrapper.appendChild(bar);
                wrapper.appendChild(label);
                salesChart.appendChild(wrapper);

                setTimeout(() => {
                    bar.style.height = `${Math.max(8, Math.round((item.value / maxValue) * 100))}%`;
                }, 50);
            });
        } catch (err) {
            if (salesChart) {
                salesChart.innerHTML = `
                    <div class="empty-state" style="width: 100%;">
                        <div class="empty-state-icon">🔌</div>
                        <h3>Αδυναμία φόρτωσης αναφορών</h3>
                        <p>Βεβαιώσου ότι τρέχει το Backend.</p>
                    </div>`;
            }
        }
    }

    timeframeSelect?.addEventListener("change", updateReports);

    updateReports();
    setInterval(updateReports, 10000);
});