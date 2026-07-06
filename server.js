const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
require('dotenv').config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

app.use("/api/communes", require("./backend/routes/communes"));

app.use(express.static(path.join(__dirname, 'frontend')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// CREATE uploads folder if not exists
if (!fs.existsSync('uploads')) {
    fs.mkdirSync('uploads');
}

// ================= DB =================
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'e_bourg'
});


app.post('/api/relances', (req, res) => {
    const { commune_id } = req.body;

    const query = `
        INSERT INTO relances (commune_id)
        VALUES (?)
    `;

    db.query(query, [commune_id], (err) => {
        if (err) {
            return res.status(500).json({ message: "Erreur lors de la relance." });
        }

        io.to('chef_quartier').emit('notification_decret', {
            alerte: "Relance envoyée par le Bourgmestre",
            contenu: "Veuillez transmettre votre rapport."
        });

        res.json({ message: "Relance envoyée avec succès !" });
    });
});
















db.connect((err) => {
    if (err) {
        console.error('DB ERROR:', err);
        return;
    }
    console.log('MySQL connected');
});

// ================= MULTER =================
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) =>
        cb(null, Date.now() + '-' + file.originalname)
});

const upload = multer({ storage });

// ================= ROUTES =================

// ROOT
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// LOGIN (CORRIGÉ + SECURISABLE ensuite)
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Champs requis" });
    }

    const sql = `
        SELECT u.id, u.nom, u.email, u.role, u.commune_id, u.quartier_id,
               c.nom AS nom_commune, q.nom AS nom_quartier
        FROM users u
        LEFT JOIN communes c ON u.commune_id = c.id
        LEFT JOIN quartiers q ON u.quartier_id = q.id
        WHERE u.email = ? AND u.password = ?
    `;

    db.query(sql, [email, password], (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur serveur" });

        if (results.length === 0) {
            return res.status(401).json({ message: "Login incorrect" });
        }

        res.json({ user: results[0] });
    });
});

// RAPPORTS
app.post('/api/rapports', upload.single('document_pdf'), (req, res) => {
    const {
        chef_id,
        quartier_id,
        avenue,
        titre,
        description,
        ind_insecurite,
        ind_electricite,
        ind_eau,
        ind_insalubrite,
        ind_routes
    } = req.body;

    const pdf_url = req.file ? `/uploads/${req.file.filename}` : null;

    const sql = `
        INSERT INTO rapports 
        (chef_id, quartier_id, avenue, titre, description, pdf_url,
        ind_insecurite, ind_electricite, ind_eau, ind_insalubrite, ind_routes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        chef_id,
        quartier_id,
        avenue,
        titre,
        description,
        pdf_url,
        +ind_insecurite || 0,
        +ind_electricite || 0,
        +ind_eau || 0,
        +ind_insalubrite || 0,
        +ind_routes || 0
    ];

    db.query(sql, values, (err, result) => {
        if (err) return res.status(500).json({ message: "Erreur rapport" });

        io.to('bourgmestre').emit('nouveau_rapport', {
            id: result.insertId,
            titre,
            description,
            pdf_url
        });

        res.status(201).json({ message: "Rapport envoyé" });
    });
});

// STATS GOUVERNEUR
app.get('/api/gouverneur/stats-indicateurs', (req, res) => {
    const sql = `
        SELECT 
        IFNULL(SUM(ind_insecurite),0) insecurite,
        IFNULL(SUM(ind_electricite),0) electricite,
        IFNULL(SUM(ind_eau),0) eau,
        IFNULL(SUM(ind_insalubrite),0) insalubrite,
        IFNULL(SUM(ind_routes),0) routes
        FROM rapports
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ message: "Erreur stats" });
        res.json(results[0]);
    });
});

// SYNTHESES
app.post('/api/syntheses/ajouter', upload.single('pdfSynthese'), (req, res) => {
    const { commune_id } = req.body;
    const pdf_url = req.file ? `/uploads/${req.file.filename}` : null;

    if (!pdf_url) {
        return res.status(400).json({ message: "PDF requis" });
    }

    db.query(
        `INSERT INTO syntheses (commune_id, pdf_url) VALUES (?, ?)`,
        [commune_id, pdf_url],
        (err, result) => {
            if (err) return res.status(500).json({ message: "Erreur synthese" });

            io.to('gouverneur').emit('nouvelle_synthese_recue', {
                id: result.insertId,
                pdf_url
            });

            res.json({ message: "Synthèse envoyée" });
        }
    );
});

// SOCKET
io.on('connection', (socket) => {
    socket.on('join_role_room', (role) => {
        socket.join(role);
    });
});

// SERVER
const PORT = 3001;
server.listen(PORT, () => {
    console.log(`Server running http://127.0.0.1:${PORT}`);
});