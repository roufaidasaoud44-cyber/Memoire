<?php
/**
 * Send Message Endpoint
 * POST /api/messages/send.php
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../includes/response.php';
require_once __DIR__ . '/../../middleware/auth.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    sendError('Method not allowed', 405);
}

try {
    $userId = requireAuth();
    
    $data = getJsonInput();
    validateRequired($data, ['destinataire_id', 'message']);
    
    $destinataireId = (int)$data['destinataire_id'];
    $message = sanitizeInput($data['message']);
    
    // Can't send message to self
    if ($destinataireId == $userId) {
        sendError('Cannot send message to yourself', 400);
    }
    
    $pdo = getConnection();
    
    // Check if recipient exists
    $stmt = $pdo->prepare("SELECT id FROM Utilisateurs WHERE id = ?");
    $stmt->execute([$destinataireId]);
    
    if (!$stmt->fetch()) {
        sendError('Recipient not found', 404);
    }
    
    // Insert message
    $stmt = $pdo->prepare("
        INSERT INTO Messages (expediteur_id, destinataire_id, message)
        VALUES (?, ?, ?)
    ");
    $stmt->execute([$userId, $destinataireId, $message]);
    
    $messageId = $pdo->lastInsertId();
    
    // Create notification for recipient
    $stmt = $pdo->prepare("
        INSERT INTO Notifications (utilisateur_id, type_notification, message)
        VALUES (?, 'new_message', ?)
    ");
    $stmt->execute([$destinataireId, 'You have a new message']);
    
    sendSuccess(['id' => $messageId], 'Message sent successfully', 201);
    
} catch (PDOException $e) {
    error_log("Send Message Error: " . $e->getMessage());
    sendError('Failed to send message', 500);
}
