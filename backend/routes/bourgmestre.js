const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");
const db = require("../config/db");

// Dashboard bourgmestre
router.get("/dashboard", auth, role("bourgmestre"), (req, res) => {
    res.json({
        message: "Bienvenue Bourgmestre",
        user: req.user
    });
});

// Voir les rapports de sa commune
router.get("/rapports", auth, role("bourgmestre"), (req, res) => {
    const communeId = req.user.commune_id;

    const sql = "SELECT * FROM rapports WHERE commune_id = ?";

    db.query(sql, [communeId], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur" });
        }

        res.json(result);
    });
});

// Envoyer un rapport
router.post("/rapport", auth, role("bourgmestre"), (req, res) => {
    const { titre, contenu } = req.body;

    const sql = `
        INSERT INTO rapports (titre, contenu, commune_id)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [titre, contenu, req.user.commune_id], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Erreur serveur" });
        }

        res.json({
            message: "Rapport envoyé avec succès",
            id: result.insertId
        });
    });
});

module.exports = router;