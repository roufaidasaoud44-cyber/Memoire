<?php
/**
 * Admin - Get Statistics Endpoint
 * GET /api/admin/statistics.php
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
    requireAdmin();
    
    $pdo = getConnection();
    $stats = [];
    
    // Total users
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM Utilisateurs");
    $stats['total_users'] = $stmt->fetch()['count'];
    
    // New users this month
    $stmt = $pdo->query("
        SELECT COUNT(*) as count FROM Utilisateurs
        WHERE MONTH(date_inscription) = MONTH(CURRENT_DATE())
        AND YEAR(date_inscription) = YEAR(CURRENT_DATE())
    ");
    $stats['new_users_this_month'] = $stmt->fetch()['count'];
    
    // Total properties
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM Logements");
    $stats['total_properties'] = $stmt->fetch()['count'];
    
    // Properties by category
    $stmt = $pdo->query("
        SELECT categorie, COUNT(*) as count
        FROM Logements
        GROUP BY categorie
    ");
    $stats['properties_by_category'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    
    // Properties by wilaya
    $stmt = $pdo->query("
        SELECT wilaya, COUNT(*) as count
        FROM Logements
        GROUP BY wilaya
        ORDER BY count DESC
        LIMIT 10
    ");
    $stats['top_wilayas'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    
    // Total reservations
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM DemandesReservation");
    $stats['total_reservations'] = $stmt->fetch()['count'];
    
    // Reservations by status
    $stmt = $pdo->query("
        SELECT statut, COUNT(*) as count
        FROM DemandesReservation
        GROUP BY statut
    ");
    $stats['reservations_by_status'] = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);
    
    // Total reviews
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM AvisSurProprietes");
    $stats['total_reviews'] = $stmt->fetch()['count'];
    
    // Average property rating
    $stmt = $pdo->query("SELECT AVG(note) as avg FROM AvisSurProprietes");
    $stats['average_property_rating'] = round($stmt->fetch()['avg'], 1);
    
    sendSuccess($stats, 'Statistics retrieved successfully');
    
} catch (PDOException $e) {
    error_log("Get Statistics Error: " . $e->getMessage());
    sendError('Failed to retrieve statistics', 500);
}
