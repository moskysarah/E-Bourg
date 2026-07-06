const user = getUser();

if (!user || user.role !== "bourgmestre") {
    window.location.href = "login.html";
}

document.getElementById("logout-btn")?.addEventListener("click", logout);

// charger rapports
async function loadRapports() {
    const data = await request("/bourgmestre/rapports");

    console.log("Rapports:", data);
}

loadRapports();