const API_URL = "http://127.0.0.1:3001/api";

/**
 * Requête générique vers l’API
 */
async function request(url, options = {}) {
    try {
        const res = await fetch(API_URL + url, {
            method: options.method || "GET",
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            },
            body: options.body ? JSON.stringify(options.body) : undefined
        });

        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Erreur API");
        }

        return data;

    } catch (error) {
        console.error("API Error:", error.message);
        throw error;
    }
}