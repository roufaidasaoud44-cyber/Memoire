<?php
/**
 * User Registration Endpoint
 * POST /api/auth/register.php
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../includes/response.php';


if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
}

try {
    // Get input data
    $data = getJsonInput();
    
    // Validate required fields
    validateRequired($data, ['nom', 'email', 'mot_de_passe']);
    
    // Sanitize inputs
    $nom = sanitizeInput($data['nom']);
    $email = sanitizeInput($data['email']);
    $motDePasse = $data['mot_de_passe'];
    
    // Validate email format
    if (!validateEmail($email)) {
        sendError('Invalid email format', 400);
    }
    
    // Validate password strength (minimum 6 characters)
    if (strlen($motDePasse) < 6) {
        sendError('Password must be at least 6 characters long', 400);
    }
    
    // Get database connection
    $pdo = getConnection();
    
    // Check if email already exists
    $stmt = $pdo->prepare("SELECT id FROM Utilisateurs WHERE email = ?");
    $stmt->execute([$email]);
    
    if ($stmt->fetch()) {
        sendError('Email already registered', 409);
    }
    
    // Hash password
    $hashedPassword = password_hash($motDePasse, PASSWORD_BCRYPT);
    
    // Insert new user
    $stmt = $pdo->prepare("
        INSERT INTO Utilisateurs (nom, email, mot_de_passe)
        VALUES (?, ?, ?)
    ");
    $stmt->execute([$nom, $email, $hashedPassword]);
    
    $userId = $pdo->lastInsertId();
    
    // Auto-login after registration
    $_SESSION['user_id'] = $userId;
    $_SESSION['user_nom'] = $nom;
    $_SESSION['user_email'] = $email;
    
    // Get user data with date_inscription
    $stmt = $pdo->prepare("SELECT date_inscription FROM Utilisateurs WHERE id = ?");
    $stmt->execute([$userId]);
    $userInfo = $stmt->fetch();
    
    $userData = [
        'id' => $userId,
        'nom' => $nom,
        'email' => $email,
        'photo_profil' => null,
        'date_inscription' => $userInfo['date_inscription']
    ];
    
    sendSuccess($userData, 'Registration successful', 201);
    
} catch (PDOException $e) {
    error_log("Registration Error: " . $e->getMessage());
    sendError('Registration failed', 500);
}
