-- Désactivation temporaire des clés étrangères pour vider proprement
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `syntheses`;
DROP TABLE IF EXISTS `relances`;
DROP TABLE IF EXISTS `instructions`;
DROP TABLE IF EXISTS `rapports`;
DROP TABLE IF EXISTS `users`;
DROP TABLE IF EXISTS `quartiers`;
DROP TABLE IF EXISTS `communes`;
SET FOREIGN_KEY_CHECKS = 1;

-- =========================================================================
-- 1. TABLE COMMUNES
-- =========================================================================
CREATE TABLE `communes` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nom` VARCHAR(100) NOT NULL,
  `code_postal` VARCHAR(10) NOT NULL,
  `nombre_quartiers` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertion des 24 communes de Kinshasa
INSERT INTO `communes` (`nom`, `code_postal`, `nombre_quartiers`) VALUES 
('Bandalungwa', '00150', 8),
('Barumbu', '00170', 9),
('Bumbu', '00210', 13),
('Gombe', '00100', 10),
('Kalamu', '00130', 18),
('Kasa-Vubu', '00180', 7),
('Kimbanseke', '00220', 42),
('Kinshasa', '00190', 7),
('Kintambo', '00160', 8),
('Kisenso', '00230', 17),
('Lemba', '00240', 15),
('Limete', '00110', 14),
('Lingwala', '00140', 9),
('Makala', '00250', 18),
('Maluku', '00260', 20),
('Masina', '00270', 21),
('Matete', '00280', 13),
('Mont-Ngafula', '00310', 25),
('Ndjili', '00320', 13),
('Ngaba', '00290', 6),
('Ngaliema', '00120', 21),
('Ngiri-Ngiri', '00200', 8),
('Nsele', '00300', 25),
('Selembao', '00330', 18);

-- =========================================================================
-- 2. TABLE QUARTIERS
-- =========================================================================
CREATE TABLE `quartiers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `commune_id` INT NOT NULL,
  `nom` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`commune_id`) REFERENCES `communes`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Exemples de quartiers pour les tests cibulés
INSERT INTO `quartiers` (`commune_id`, `nom`) VALUES 
((SELECT id FROM communes WHERE nom = 'Gombe' LIMIT 1), 'Kalina'),
((SELECT id FROM communes WHERE nom = 'Gombe' LIMIT 1), 'Hôpital'),
((SELECT id FROM communes WHERE nom = 'Limete' LIMIT 1), 'Kingabwa'),
((SELECT id FROM communes WHERE nom = 'Limete' LIMIT 1), 'Résidentiel'),
((SELECT id FROM communes WHERE nom = 'Masina' LIMIT 1), 'Sans-Fil'),
((SELECT id FROM communes WHERE nom = 'Ngaliema' LIMIT 1), 'Binza Pigeon');

-- =========================================================================
-- 3. TABLE USERS (Gouverneur, Bourgmestres, Chefs de quartiers)
-- =========================================================================
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `nom` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` ENUM('gouverneur', 'bourgmestre', 'chef_quartier') NOT NULL,
  `commune_id` INT NULL DEFAULT NULL,
  `quartier_id` INT NULL DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`commune_id`) REFERENCES `communes`(`id`) ON DELETE SET NULL,
  FOREIGN KEY (`quartier_id`) REFERENCES `quartiers`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertion des profils complets
INSERT INTO `users` (`nom`, `email`, `password`, `role`, `commune_id`, `quartier_id`) VALUES 
('Son Excellence le Gouverneur', 'gouverneur@kin.cd', 'gov123', 'gouverneur', NULL, NULL),
('M. Léopold Manzanza', 'bourgmestre.gombe@kin.cd', 'bourg123', 'bourgmestre', (SELECT id FROM communes WHERE nom = 'Gombe' LIMIT 1), NULL),
('Mme. Nathalie Alamba', 'bourgmestre.limete@kin.cd', 'bourg123', 'bourgmestre', (SELECT id FROM communes WHERE nom = 'Limete' LIMIT 1), NULL),
('M. Joseph Tshimanga', 'bourgmestre.masina@kin.cd', 'bourg123', 'bourgmestre', (SELECT id FROM communes WHERE nom = 'Masina' LIMIT 1), NULL),
('M. Dieudonné Nkitani', 'bourgmestre.ngaliema@kin.cd', 'bourg123', 'bourgmestre', (SELECT id FROM communes WHERE nom = 'Ngaliema' LIMIT 1), NULL),
('Chef Kingabwa', 'chef.kingabwa@kin.cd', 'chef123', 'chef_quartier', (SELECT id FROM communes WHERE nom = 'Limete' LIMIT 1), (SELECT id FROM quartiers WHERE nom = 'Kingabwa' LIMIT 1));

-- =========================================================================
-- 4. TABLE RAPPORTS (Avec les 5 indicateurs intégrés)
-- =========================================================================
CREATE TABLE `rapports` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `chef_id` INT NOT NULL,
  `quartier_id` INT NOT NULL,
  `avenue` VARCHAR(255) NOT NULL,
  `titre` VARCHAR(150) NOT NULL,
  `description` TEXT NOT NULL,
  `pdf_url` VARCHAR(255) NULL DEFAULT NULL,
  `ind_insecurite` TINYINT(1) DEFAULT 0,  -- 1 = Coché, 0 = Non coché
  `ind_electricite` TINYINT(1) DEFAULT 0, -- 1 = Coché, 0 = Non coché
  `ind_eau` TINYINT(1) DEFAULT 0,         -- 1 = Coché, 0 = Non coché
  `ind_insalubrite` TINYINT(1) DEFAULT 0, -- 1 = Coché, 0 = Non coché
  `ind_routes` TINYINT(1) DEFAULT 0,      -- 1 = Coché, 0 = Non coché
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`chef_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`quartier_id`) REFERENCES `quartiers`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Insertion d'un rapport de test (Inondation = Eau + Insalubrité + Routes impactées)
INSERT INTO `rapports` (`chef_id`, `quartier_id`, `avenue`, `titre`, `description`, `pdf_url`, `ind_insecurite`, `ind_electricite`, `ind_eau`, `ind_insalubrite`, `ind_routes`) VALUES
((SELECT id FROM users WHERE email = 'chef.kingabwa@kin.cd'), 
 (SELECT id FROM quartiers WHERE nom = 'Kingabwa'), 
 'Avenue des Entrepôts', 'Inondation majeure', 'Suite aux pluies diluviennes, l\'avenue est complètement submergée. Risque sanitaire élevé.', NULL, 0, 0, 1, 1, 1);

-- =========================================================================
-- 5. TABLE INSTRUCTIONS (Décrets du Gouverneur)
-- =========================================================================
CREATE TABLE `instructions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `gouverneur_id` INT NOT NULL,
  `message` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`gouverneur_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================================================
-- 6. TABLE RELANCES (Alertes envoyées par le Bourgmestre ou Gouverneur)
-- =========================================================================
CREATE TABLE `relances` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `commune_id` INT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`commune_id`) REFERENCES `communes`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =========================================================================
-- 7. TABLE SYNTHESES (Nouveau : Rapports Mensuels Communaux envoyés au Gouv)
-- =========================================================================
CREATE TABLE `syntheses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `commune_id` INT NOT NULL,
  `pdf_url` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`commune_id`) REFERENCES `communes`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;