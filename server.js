const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

// Configuration globale du temps réel CORS
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());

// Rendre le dossier des uploads accessible publiquement
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// =========================================================================
// CONNEXION BASE DE DONNÉES MYSQL
// =========================================================================
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'e_bourg'
});

db.connect((err) => {
    if (err) {
        console.error('❌ Erreur de connexion MySQL :', err);
        return;
    }
    console.log('✅ Connecté à la base de données MySQL (e_bourg)');
});

// =========================================================================
// CONFIGURATION DE STOCKAGE DES FICHIERS PDF (MULTER)
// =========================================================================
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// =========================================================================
// ROUTE 1 : CONNEXION (LOGIN) API
// =========================================================================
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Veuillez remplir tous les champs." });
    }

    const query = `
        SELECT u.id, u.nom as nom_complet, u.email, u.role, u.commune_id, u.quartier_id,
               c.nom as nom_commune, q.nom as nom_quartier
        FROM users u
        LEFT JOIN communes c ON u.commune_id = c.id
        LEFT JOIN quartiers q ON u.quartier_id = q.id
        WHERE u.email = ? AND u.password = ?
    `;

    db.query(query, [email, password], (err, results) => {
        if (err) {
            console.error("Erreur SQL lors du login :", err);
            return res.status(500).json({ message: "Erreur interne du serveur." });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect." });
        }

        const user = results[0];
        res.json({
            message: "Connexion réussie !",
            user: {
                id: user.id,
                nom_complet: user.nom_complet,
                email: user.email,
                role: user.role,
                commune_id: user.commune_id,
                quartier_id: user.quartier_id,
                nom_commune: user.nom_commune || 'Non spécifiée',
                nom_quartier: user.nom_quartier || 'Non spécifié'
            }
        });
    });
});

// =========================================================================
// ROUTE 2 : ENVOI DE RAPPORT PAR LE CHEF DE QUARTIER (Avec Indicateurs)
// =========================================================================
app.post('/api/rapports', upload.single('document_pdf'), (req, res) => {
    // Récupération des données du formulaire incluant les 5 indicateurs
    const { 
        chef_id, quartier_id, avenue, titre, description,
        ind_insecurite, ind_electricite, ind_eau, ind_insalubrite, ind_routes 
    } = req.body;
    
    let pdf_url = null;
    if (req.file) {
        pdf_url = `/uploads/${req.file.filename}`;
    }

    const query = `
        INSERT INTO rapports (chef_id, quartier_id, avenue, titre, description, pdf_url, ind_insecurite, ind_electricite, ind_eau, ind_insalubrite, ind_routes) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    // Conversion explicite en entier (0 ou 1) pour MySQL
    const params = [
        chef_id, quartier_id, avenue, titre, description, pdf_url,
        parseInt(ind_insecurite || 0),
        parseInt(ind_electricite || 0),
        parseInt(ind_eau || 0),
        parseInt(ind_insalubrite || 0),
        parseInt(ind_routes || 0)
    ];

    db.query(query, params, (err, result) => {
        if (err) {
            console.error("Erreur SQL lors de l'insertion du rapport :", err);
            return res.status(500).json({ message: "Erreur lors de la transmission au serveur central." });
        }

        // Notification temps réel enrichie avec les indicateurs pour le Bourgmestre
        io.to('bourgmestre').emit('nouveau_rapport', {
            id: result.insertId,
            titre,
            description,
            avenue,
            pdf_url,
            ind_insecurite: parseInt(ind_insecurite || 0),
            ind_electricite: parseInt(ind_electricite || 0),
            ind_eau: parseInt(ind_eau || 0),
            ind_insalubrite: parseInt(ind_insalubrite || 0),
            ind_routes: parseInt(ind_routes || 0),
            created_at: new Date()
        });

        res.status(201).json({ message: "Rapport enregistré et transmis avec succès !", rapportId: result.insertId });
    });
});

// =========================================================================
// ROUTE 3 : CENTRALISATION DU DASHBOARD DU BOURGMESTRE (Par Commune)
// =========================================================================
app.get('/api/communes/:commune_id/rapports', (req, res) => {
    const { commune_id } = req.params;

    const query = `
        SELECT r.*, q.nom as nom_quartier, u.nom as nom_chef
        FROM rapports r
        INNER JOIN quartiers q ON r.quartier_id = q.id
        INNER JOIN users u ON r.chef_id = u.id
        WHERE q.commune_id = ?
        ORDER BY r.created_at DESC
    `;

    db.query(query, [commune_id], (err, results) => {
        if (err) {
            console.error("Erreur lors de la récupération des rapports de la commune :", err);
            return res.status(500).json({ message: "Erreur lors de la récupération des données." });
        }
        res.json(results);
    });
});

// =========================================================================
// ROUTE 4 : COMPTEUR GLOBAL DES INDICATEURS (Pour les cartes du Gouverneur)
// =========================================================================
app.get('/api/gouverneur/stats-indicateurs', (req, res) => {
    const query = `
        SELECT 
            IFNULL(SUM(ind_insecurite), 0) as total_insecurite,
            IFNULL(SUM(ind_electricite), 0) as total_electricite,
            IFNULL(SUM(ind_eau), 0) as total_eau,
            IFNULL(SUM(ind_insalubrite), 0) as total_insalubrite,
            IFNULL(SUM(ind_routes), 0) as total_routes
        FROM rapports
    `;

    db.query(query, (err, results) => {
        if (err) {
            console.error("Erreur calcul statistiques Gouverneur :", err);
            return res.status(500).json({ message: "Erreur lors du calcul des indicateurs." });
        }
        res.json(results[0]);
    });
});

// =========================================================================
// ROUTE 5 : ENVOI DE LA SYNTHÈSE MENSUELLE DU BOURGMESTRE AU GOUVERNEUR
// =========================================================================
app.post('/api/syntheses/ajouter', upload.single('pdfSynthese'), (req, res) => {
    const { commune_id } = req.body;
    const pdf_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!pdf_url) {
        return res.status(400).json({ message: "Veuillez joindre le document PDF de synthèse." });
    }

    const query = `INSERT INTO syntheses (commune_id, pdf_url) VALUES (?, ?)`;

    db.query(query, [commune_id, pdf_url], (err, result) => {
        if (err) {
            console.error("Erreur lors de l'enregistrement de la synthèse :", err);
            return res.status(500).json({ message: "Erreur serveur lors de la sauvegarde." });
        }

        // Notification temps réel destinée au dashboard du Gouverneur
        io.to('gouverneur').emit('nouvelle_synthese_recue', { 
            id: result.insertId,
            commune_id: parseInt(commune_id), 
            pdf_url,
            created_at: new Date()
        });

        res.json({ message: "Rapport communal validé et téléversé avec succès à destination du Gouverneur !" });
    });
});

// =========================================================================
// GESTION DU TEMPS RÉEL (SOCKET.IO)
// =========================================================================
io.on('connection', (socket) => {
    console.log(`🔌 Un utilisateur s'est connecté : ${socket.id}`);

    // Permet aux utilisateurs de rejoindre une salle spécifique selon leur rôle
    socket.on('join_role_room', (role) => {
        socket.join(role);
        console.log(`🏠 Utilisateur ${socket.id} a rejoint la salle : ${role}`);
    });

    socket.on('disconnect', () => {
        console.log(`❌ Utilisateur déconnecté : ${socket.id}`);
    });
});

// Démarrage de l'infrastructure sur le port 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Serveur E-Bourg mis à jour et actif sur http://127.0.0.1:${PORT}`);
});