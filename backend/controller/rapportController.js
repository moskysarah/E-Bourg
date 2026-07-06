const db = require("../config/db");

exports.getRapports = (req, res) => {
    db.query("SELECT * FROM rapports", (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        res.json(result);
    });
};