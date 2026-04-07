<?php
/**
 * Mark Notifications as Read Endpoint
 * PUT /api/notifications/mark-read.php
 */

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../includes/response.php';
require_once __DIR__ . '/../../middleware/auth.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    sendError('Method not allowed', 405);
}

try {
    $userId = requireAuth();
    
    $data = getJsonInput();
    $pdo = getConnection();
    
    if (isset($data['id'])) {
        // Mark specific notification as read
        $stmt = $pdo->prepare("
            UPDATE Notifications
            SET est_lu = TRUE
            WHERE id = ? AND utilisateur_id = ?
        ");
        $stmt->execute([$data['id'], $userId]);
    } else {
        // Mark all notifications as read
        $stmt = $pdo->prepare("
            UPDATE Notifications
            SET est_lu = TRUE
            WHERE utilisateur_id = ? AND est_lu = FALSE
        ");
        $stmt->execute([$userId]);
    }
    
    sendSuccess(null, 'Notifications marked as read');
    
} catch (PDOException $e) {
    error_log("Mark Notifications Read Error: " . $e->getMessage());
    sendError('Failed to mark notifications as read', 500);
}
