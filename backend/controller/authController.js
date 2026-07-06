const db = require("../config/db");

exports.login = (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        if (result.length === 0) {
            return res.status(401).json({ message: "Identifiants incorrects" });
        }

        const user = result[0];

        res.json({
            message: "Connexion réussie",
            user
        });
    });
};