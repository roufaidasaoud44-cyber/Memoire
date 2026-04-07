<?php
/**
 * Get Messages in Conversation Endpoint
 * GET /api/messages/get.php?user_id={other_user_id}
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../includes/response.php';
require_once __DIR__ . '/../../middleware/auth.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    sendError('Method not allowed', 405);
}

try {
    $userId = requireAuth();
    
    if (!isset($_GET['user_id'])) {
        sendError('User ID is required', 400);
    }
    
    $otherUserId = (int)$_GET['user_id'];
    $pdo = getConnection();
    
    // Get all messages between two users
    $stmt = $pdo->prepare("
        SELECT 
            m.*,
            u1.nom as expediteur_nom,
            u1.photo_profil as expediteur_photo,
            u2.nom as destinataire_nom,
            u2.photo_profil as destinataire_photo
        FROM Messages m
        JOIN Utilisateurs u1 ON m.expediteur_id = u1.id
        JOIN Utilisateurs u2 ON m.destinataire_id = u2.id
        WHERE 
            (m.expediteur_id = ? AND m.destinataire_id = ?)
            OR (m.expediteur_id = ? AND m.destinataire_id = ?)
        ORDER BY m.date_envoi ASC
    ");
    $stmt->execute([$userId, $otherUserId, $otherUserId, $userId]);
    $messages = $stmt->fetchAll();
    
    sendSuccess($messages, 'Messages retrieved successfully');
    
} catch (PDOException $e) {
    error_log("Get Messages Error: " . $e->getMessage());
    sendError('Failed to retrieve messages', 500);
}
