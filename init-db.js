const mysql = require('mysql2/promise');
require('dotenv').config();

async function createDatabase() {
    try {
        // 1. On se connecte à MySQL SANS spécifier de base de données
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || process.env.DB_PASS || '',
            port: process.env.DB_PORT || 3306
        });

        console.log('🔌 Connexion au serveur MySQL réussie...');

        // 2. On crée la base de données e_bourg si elle n'existe pas
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`e_bourg\`;`);
        console.log('✅ Base de données "e_bourg" créée ou déjà existante !');

        await connection.end();
        process.exit(0);
    } catch (error) {
        console.error('❌ Impossible de créer la base de données :', error.message);
        process.exit(1);
    }
}

createDatabase();