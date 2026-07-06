/**
 * Utilitaires d’auth côté front.
 * Ces fonctions sont utilisées par plusieurs pages (bourgmestre/admin/etc.).
 */

function getUser() {
    try {
        const raw = localStorage.getItem("user");
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

// Ne pas casser les pages où #login-form n’existe pas
document
    .getElementById("login-form")
    ?.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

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

        localStorage.setItem("user", JSON.stringify(data.user));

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
            case "admin_commune":
                window.location.href = "admin-communes.html";
                break;
            default:
                alert("Rôle inconnu");
        }
    });

