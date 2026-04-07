-- ============================================
-- WINSTAY Database Installation Script
-- Property Rental Platform Database Schema
-- ============================================

-- Drop existing tables if they exist (in reverse order of dependencies)
DROP TABLE IF EXISTS Favoris;
DROP TABLE IF EXISTS Notifications;
DROP TABLE IF EXISTS Messages;
DROP TABLE IF EXISTS AvisSurProprietes;
DROP TABLE IF EXISTS AvisSurUtilisateurs;
DROP TABLE IF EXISTS CommentairesSurProprietes;
DROP TABLE IF EXISTS CommentairesSurUtilisateurs;
DROP TABLE IF EXISTS DemandesReservation;
DROP TABLE IF EXISTS Annonces;
DROP TABLE IF EXISTS Images;
DROP TABLE IF EXISTS Espaces;
DROP TABLE IF EXISTS Logements;
DROP TABLE IF EXISTS Admin;
DROP TABLE IF EXISTS Utilisateurs;

-- ============================================
-- Table: Utilisateurs (المستخدمين)
-- ============================================
CREATE TABLE Utilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    photo_profil VARCHAR(255) DEFAULT NULL,
    date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Admin (المسؤول)
-- ============================================
CREATE TABLE Admin (
    id INT PRIMARY KEY AUTO_INCREMENT,
    utilisateur_id INT UNIQUE NOT NULL,
    FOREIGN KEY (utilisateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Logements (المساكن)
-- ============================================
CREATE TABLE Logements (
    id INT PRIMARY KEY AUTO_INCREMENT,
    proprietaire_id INT NOT NULL,
    titre VARCHAR(200) NOT NULL,
    description TEXT,
    wilaya VARCHAR(50) NOT NULL,
    prix_par_nuit DECIMAL(10, 2) NOT NULL,
    nombre_invites INT NOT NULL,
    nombre_chambres INT NOT NULL,
    nombre_lits INT NOT NULL,
    nombre_salles_bain INT NOT NULL,
    categorie ENUM('House', 'Apartment', 'Guesthouse', 'Hotel', 'Cabin', 'Villa') NOT NULL,
    statut ENUM('disponible', 'occupe', 'en_maintenance', 'inactif') DEFAULT 'disponible',
    date_creation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (proprietaire_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_proprietaire (proprietaire_id),
    INDEX idx_wilaya (wilaya),
    INDEX idx_categorie (categorie),
    INDEX idx_statut (statut),
    INDEX idx_prix (prix_par_nuit),
    INDEX idx_date_creation (date_creation)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Espaces (المساحات)
-- ============================================
CREATE TABLE Espaces (
    id INT PRIMARY KEY AUTO_INCREMENT,
    logement_id INT NOT NULL,
    type_espace VARCHAR(50) NOT NULL,
    FOREIGN KEY (logement_id) REFERENCES Logements(id) ON DELETE CASCADE,
    INDEX idx_logement (logement_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Images (الصور)
-- ============================================
CREATE TABLE Images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    logement_id INT DEFAULT NULL,
    espace_id INT DEFAULT NULL,
    url_image VARCHAR(255) NOT NULL,
    FOREIGN KEY (logement_id) REFERENCES Logements(id) ON DELETE CASCADE,
    FOREIGN KEY (espace_id) REFERENCES Espaces(id) ON DELETE CASCADE,
    INDEX idx_logement (logement_id),
    INDEX idx_espace (espace_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Annonces (الإعلانات)
-- ============================================
CREATE TABLE Annonces (
    id INT PRIMARY KEY AUTO_INCREMENT,
    logement_id INT NOT NULL,
    type_usage VARCHAR(50) DEFAULT NULL,
    FOREIGN KEY (logement_id) REFERENCES Logements(id) ON DELETE CASCADE,
    INDEX idx_logement (logement_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: DemandesReservation (طلبات الحجز)
-- ============================================
CREATE TABLE DemandesReservation (
    id INT PRIMARY KEY AUTO_INCREMENT,
    utilisateur_id INT NOT NULL,
    annonce_id INT NOT NULL,
    date_arrivee DATE NOT NULL,
    date_depart DATE NOT NULL,
    nombre_invites INT NOT NULL,
    statut ENUM('en_attente', 'confirmee', 'annulee', 'completee') DEFAULT 'en_attente',
    date_demande TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (annonce_id) REFERENCES Annonces(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_annonce (annonce_id),
    INDEX idx_statut (statut),
    INDEX idx_dates (date_arrivee, date_depart)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: CommentairesSurUtilisateurs (تعليقات على المستخدمين)
-- ============================================
CREATE TABLE CommentairesSurUtilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    evaluateur_id INT NOT NULL,
    evalue_id INT NOT NULL,
    commentaire TEXT,
    date_commentaire TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (evaluateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (evalue_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_evaluateur (evaluateur_id),
    INDEX idx_evalue (evalue_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: CommentairesSurProprietes (تعليقات على الممتلكات)
-- ============================================
CREATE TABLE CommentairesSurProprietes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    demande_reservation_id INT NOT NULL,
    message TEXT NOT NULL,
    date_commentaire TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (demande_reservation_id) REFERENCES DemandesReservation(id) ON DELETE CASCADE,
    INDEX idx_demande (demande_reservation_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: AvisSurUtilisateurs (آراء حول المستخدمين)
-- ============================================
CREATE TABLE AvisSurUtilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    utilisateur_id INT NOT NULL,
    note INT NOT NULL CHECK (note BETWEEN 1 AND 5),
    commentaire TEXT,
    date_avis TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: AvisSurProprietes (آراء حول الممتلكات)
-- ============================================
CREATE TABLE AvisSurProprietes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    demande_reservation_id INT NOT NULL,
    note INT NOT NULL CHECK (note BETWEEN 1 AND 5),
    commentaire TEXT,
    date_avis TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (demande_reservation_id) REFERENCES DemandesReservation(id) ON DELETE CASCADE,
    INDEX idx_demande (demande_reservation_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Messages (الرسائل)
-- ============================================
CREATE TABLE Messages (
    id INT PRIMARY KEY AUTO_INCREMENT,
    expediteur_id INT NOT NULL,
    destinataire_id INT NOT NULL,
    message TEXT NOT NULL,
    date_envoi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (expediteur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (destinataire_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_expediteur (expediteur_id),
    INDEX idx_destinataire (destinataire_id),
    INDEX idx_conversation (expediteur_id, destinataire_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Notifications (الإشعارات)
-- ============================================
CREATE TABLE Notifications (
    id INT PRIMARY KEY AUTO_INCREMENT,
    utilisateur_id INT NOT NULL,
    type_notification VARCHAR(100),
    message TEXT,
    est_lu BOOLEAN DEFAULT FALSE,
    date_notification TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (utilisateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_est_lu (est_lu)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: Favoris (المفضلة)
-- ============================================
CREATE TABLE Favoris (
    id INT PRIMARY KEY AUTO_INCREMENT,
    utilisateur_id INT NOT NULL, 
    logement_id INT NOT NULL,
    date_ajout TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_favori (utilisateur_id, logement_id),
    FOREIGN KEY (utilisateur_id) REFERENCES Utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (logement_id) REFERENCES Logements(id) ON DELETE CASCADE,
    INDEX idx_utilisateur (utilisateur_id),
    INDEX idx_logement (logement_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- End of Installation Script
-- ============================================
