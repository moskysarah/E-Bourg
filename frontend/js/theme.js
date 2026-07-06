const btn = document.getElementById("theme-toggle");
const icon = document.getElementById("theme-toggle-icon");

// Si ce script est chargé sur une page sans toggle (ou avec un autre id), on applique quand même le thème.
const saved = localStorage.getItem("theme") || "light";
if (saved === "dark") {
    document.documentElement.classList.add("dark");
} else {
    document.documentElement.classList.remove("dark");
}

function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.classList.add("dark");
        icon?.classList.replace("fa-moon", "fa-sun");
    } else {
        document.documentElement.classList.remove("dark");
        icon?.classList.replace("fa-sun", "fa-moon");
    }
}

// applique le thème uniquement si le toggle existe
applyTheme(localStorage.getItem("theme") || "light");

btn?.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");

    const newTheme = isDark ? "light" : "dark";
    localStorage.setItem("theme", newTheme);

    applyTheme(newTheme);
});