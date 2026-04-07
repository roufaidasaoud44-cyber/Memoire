<?php
/**
 * Get Conversations Endpoint
 * GET /api/messages/conversations.php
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
    $pdo = getConnection();
    
    // Get all conversations with latest message
    $stmt = $pdo->prepare("
        SELECT 
            CASE 
                WHEN m.expediteur_id = ? THEN m.destinataire_id 
                ELSE m.expediteur_id 
            END as other_user_id,
            u.nom as other_user_nom,
            u.photo_profil as other_user_photo,
            m.message as dernier_message,
            m.date_envoi as dernier_message_date,
            m.expediteur_id as dernier_message_expediteur_id
        FROM Messages m
        JOIN (
            SELECT 
                LEAST(expediteur_id, destinataire_id) as user1,
                GREATEST(expediteur_id, destinataire_id) as user2,
                MAX(date_envoi) as max_date
            FROM Messages
            WHERE expediteur_id = ? OR destinataire_id = ?
            GROUP BY user1, user2
        ) latest ON (
            LEAST(m.expediteur_id, m.destinataire_id) = latest.user1
            AND GREATEST(m.expediteur_id, m.destinataire_id) = latest.user2
            AND m.date_envoi = latest.max_date
        )
        JOIN Utilisateurs u ON u.id = CASE 
            WHEN m.expediteur_id = ? THEN m.destinataire_id 
            ELSE m.expediteur_id 
        END
        WHERE m.expediteur_id = ? OR m.destinataire_id = ?
        ORDER BY m.date_envoi DESC
    ");
    $stmt->execute([$userId, $userId, $userId, $userId, $userId, $userId]);
    $conversations = $stmt->fetchAll();
    
    sendSuccess($conversations, 'Conversations retrieved successfully');
    
} catch (PDOException $e) {
    error_log("Get Conversations Error: " . $e->getMessage());
    sendError('Failed to retrieve conversations', 500);
}
