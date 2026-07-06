SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS syntheses;
DROP TABLE IF EXISTS relances;
DROP TABLE IF EXISTS instructions;
DROP TABLE IF EXISTS rapports;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS quartiers;
DROP TABLE IF EXISTS communes;

SET FOREIGN_KEY_CHECKS = 1;

-- =========================
-- COMMUNES
-- =========================
CREATE TABLE communes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  code_postal VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =========================
-- QUARTIERS
-- =========================
CREATE TABLE quartiers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  commune_id INT NOT NULL,
  nom VARCHAR(100) NOT NULL,
  FOREIGN KEY (commune_id) REFERENCES communes(id) ON DELETE CASCADE
);

-- =========================
-- USERS (AUTH CENTRAL)
-- =========================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('gouverneur','bourgmestre','chef_quartier','admin') NOT NULL,
  commune_id INT NULL,
  quartier_id INT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (commune_id) REFERENCES communes(id) ON DELETE SET NULL,
  FOREIGN KEY (quartier_id) REFERENCES quartiers(id) ON DELETE SET NULL
);

-- =========================
-- RAPPORTS (CORE SYSTEM)
-- =========================
CREATE TABLE rapports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  chef_id INT NOT NULL,
  quartier_id INT NOT NULL,

  titre VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  avenue VARCHAR(255),

  pdf_url VARCHAR(255),

  insecurite BOOLEAN DEFAULT 0,
  electricite BOOLEAN DEFAULT 0,
  eau BOOLEAN DEFAULT 0,
  insalubrite BOOLEAN DEFAULT 0,
  routes BOOLEAN DEFAULT 0,

  statut ENUM('en_attente','valide','rejete') DEFAULT 'en_attente',

  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (chef_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (quartier_id) REFERENCES quartiers(id) ON DELETE CASCADE
);

-- =========================
-- INSTRUCTIONS (GOUVERNEUR → COMMUNES)
-- =========================
CREATE TABLE instructions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  gouverneur_id INT NOT NULL,
  message TEXT NOT NULL,
  cible_commune_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (gouverneur_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (cible_commune_id) REFERENCES communes(id) ON DELETE SET NULL
);

-- =========================
-- RELANCES (ALERTES)
-- =========================
CREATE TABLE relances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  commune_id INT NOT NULL,
  message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (commune_id) REFERENCES communes(id) ON DELETE CASCADE
);

-- =========================
-- SYNTHESES (BULLETINS MENSUELS)
-- =========================
CREATE TABLE syntheses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  commune_id INT NOT NULL,
  pdf_url VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (commune_id) REFERENCES communes(id) ON DELETE CASCADE
);