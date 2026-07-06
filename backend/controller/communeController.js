const db = require("../config/db");

// 🔹 infos commune
exports.getCommune = (req, res) => {
    const id = req.params.id;

    const sql = `
        SELECT c.*, u.nom_complet AS bourgmestre
        FROM communes c
        LEFT JOIN users u ON u.commune_id = c.id AND u.role = 'bourgmestre'
        WHERE c.id = ?
    `;

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });
        res.json(result[0]);
    });
};

// 🔹 quartiers d'une commune
exports.getQuartiers = (req, res) => {
    const id = req.params.id;

    db.query(
        "SELECT * FROM quartiers WHERE commune_id = ?",
        [id],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur serveur" });
            res.json(result);
        }
    );
};

// 🔹 ajouter quartier
exports.addQuartier = (req, res) => {
    const { nom, commune_id } = req.body;

    db.query(
        "INSERT INTO quartiers (nom, commune_id) VALUES (?, ?)",
        [nom, commune_id],
        (err) => {
            if (err) return res.status(500).json({ message: "Erreur serveur" });
            res.json({ message: "Quartier ajouté" });
        }
    );
};