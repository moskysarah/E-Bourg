const user = getUser();

if (!user || user.role !== "gouverneur") {
    window.location.href = "login.html";
}

// logout bouton
document.getElementById("logout-btn")?.addEventListener("click", logout);

// exemple: charger stats
async function loadStats() {
    const data = await request("/gouverneur/dashboard");

    console.log("Dashboard:", data);
}

loadStats();