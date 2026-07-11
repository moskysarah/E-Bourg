const mysql = require('mysql2/promise');
require('dotenv').config();

async function createDatabase() {
    try {
        // 1. Connexion initiale à MySQL (sans spécifier de BDD)
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || process.env.DB_PASS || '',
            port: process.env.DB_PORT || 3306
        });

        console.log('🔌 Connexion au serveur MySQL réussie...');

        // 2. Création de la base de données si elle n'existe pas
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`e_bourg\`;`);
        console.log('✅ Base de données "e_bourg" initialisée !');

        // 3. Connexion spécifique à la base e_bourg pour créer la table
        await connection.changeUser({ database: 'e_bourg' });

        // 4. Création de la table utilisateurs
        const tableQuery = `
            CREATE TABLE IF NOT EXISTS \`utilisateurs\` (
                \`id\` INT AUTO_INCREMENT PRIMARY KEY,
                \`nom\` VARCHAR(100) NOT NULL,
                \`email\` VARCHAR(150) UNIQUE NOT NULL,
                \`mot_de_passe\` VARCHAR(255) NOT NULL,
                \`role\` ENUM('gouverneur', 'bourgmestre', 'chef_quartier') NOT NULL,
                \`commune\` VARCHAR(100) DEFAULT NULL,
                \`quartier\` VARCHAR(100) DEFAULT NULL,
                \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `;
        await connection.query(tableQuery);
        console.log('📊 Table "utilisateurs" prête !');

        // Nettoyage pour éviter les doublons si vous relancez le script
        await connection.query('TRUNCATE TABLE `utilisateurs`;');

        // 5. Insertion du Gouverneur
        await connection.query(
            `INSERT INTO utilisateurs (nom, email, mot_de_passe, role) 
             VALUES ('Gouverneur de Kinshasa', 'gouverneur@kinshasa.cd', 'govKin2026!', 'gouverneur')`
        );
        console.log('👑 Compte Gouverneur créé.');

        // 6. Insertion des 24 Bourgmestres
        const communes = [
            'Bandalungwa', 'Barumbu', 'Bumbu', 'Gombe', 'Kalamu', 'Kasa-Vubu',
            'Kisenso', 'Kimbanseke', 'Kinshasa', 'Kintambo', 'Lemba', 'Limete',
            'Lingwala', 'Makala', 'Maluku', 'Masina', 'Matete', 'Ngaba',
            'Ngaliema', 'Ngiri-Ngiri', 'Nsele', 'Selembao', 'Mont-Ngafula', 'Kinkole'
        ];

        for (const commune of communes) {
            const email = `bg.${commune.toLowerCase()}@kinshasa.cd`;
            const password = `${commune.toLowerCase()}2026*`;
            await connection.query(
                `INSERT INTO utilisateurs (nom, email, mot_de_passe, role, commune) 
                 VALUES (?, ?, ?, 'bourgmestre', ?生)`,
                [`Bourgmestre de ${commune}`, email, password, commune]
            );
        }
        console.log('🏢 Les 24 comptes Bourgmestres créés.');

        // 7. Génération et insertion automatique des 365 Chefs de quartier
        console.log('⚡ Génération des 365 comptes de quartiers...');
        let totalQuartiers = 0;

        for (let i = 1; i <= 365; i++) {
            // Distribue les quartiers équitablement parmi les 24 communes
            const communeAssignee = communes[i % communes.length]; 
            const nomQuartier = `Quartier ${i}`;
            const email = `cq.quartier${i}@kinshasa.cd`;
            const password = `cq123`;

            await connection.query(
                `INSERT INTO utilisateurs (nom, email, mot_de_passe, role, commune, quartier) 
                 VALUES (?, ?, ?, 'chef_quartier', ?, ?)`,
                [`Chef du ${nomQuartier}`, email, password, communeAssignee, nomQuartier]
            );
            totalQuartiers++;
        }
        console.log(`✅ ${totalQuartiers} comptes Chefs de quartier créés avec succès !`);

        await connection.end();
        console.log('🚀 Configuration terminée avec succès !');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erreur durant la configuration :', error.message);
        process.exit(1);
    }
}

createDatabase();