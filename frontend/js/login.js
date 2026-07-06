document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await fetch("http://localhost:3001/api/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Erreur de connexion");
            return;
        }

        // sauvegarde utilisateur
        localStorage.setItem("user", JSON.stringify(data.user));

        // redirection selon rôle
        switch (data.user.role) {
            case "gouverneur":
                window.location.href = "gouverneur.html";
                break;

            case "bourgmestre":
                window.location.href = "bourgmestre.html";
                break;

            case "chef_quartier":
                window.location.href = "chef-quartier.html";
                break;

            default:
                alert("Rôle inconnu");
        }

    } catch (error) {
        console.error(error);
        alert("Serveur inaccessible");
    }
});