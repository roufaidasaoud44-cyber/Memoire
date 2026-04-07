<?php
/**
 * Get Notifications Endpoint
 * GET /api/notifications/list.php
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
    
    // Get notifications
    $stmt = $pdo->prepare("
        SELECT *
        FROM Notifications
        WHERE utilisateur_id = ?
        ORDER BY date_notification DESC
        LIMIT 50
    ");
    $stmt->execute([$userId]);
    $notifications = $stmt->fetchAll();
    
    // Get unread count
    $stmt = $pdo->prepare("
        SELECT COUNT(*) as count
        FROM Notifications
        WHERE utilisateur_id = ? AND est_lu = FALSE
    ");
    $stmt->execute([$userId]);
    $unreadCount = $stmt->fetch()['count'];
    
    sendSuccess([
        'notifications' => $notifications,
        'unread_count' => (int)$unreadCount
    ], 'Notifications retrieved successfully');
    
} catch (PDOException $e) {
    error_log("Get Notifications Error: " . $e->getMessage());
    sendError('Failed to retrieve notifications', 500);
}
