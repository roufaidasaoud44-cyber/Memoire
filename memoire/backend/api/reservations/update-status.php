<?php
/**
 * Update Reservation Status Endpoint
 * PUT /api/reservations/update-status.php
 * For property owners to confirm/cancel/complete reservations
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
    requireAuth();
    
    $data = getJsonInput();
    validateRequired($data, ['id', 'statut']);
    
    $reservationId = (int)$data['id'];
    $newStatus = $data['statut'];
    
    // Validate status
    $validStatuses = ['confirmee', 'annulee', 'completee'];
    if (!in_array($newStatus, $validStatuses)) {
        sendError('Invalid status', 400);
    }
    
    // Verify ownership
    requireOwnership('reservation', $reservationId);
    
    $pdo = getConnection();
    
    // Get reservation details for notification
    $stmt = $pdo->prepare("
        SELECT dr.utilisateur_id, l.titre
        FROM DemandesReservation dr
        JOIN Annonces a ON dr.annonce_id = a.id
        JOIN Logements l ON a.logement_id = l.id
        WHERE dr.id = ?
    ");
    $stmt->execute([$reservationId]);
    $reservation = $stmt->fetch();
    
    // Update status
    $stmt = $pdo->prepare("UPDATE DemandesReservation SET statut = ? WHERE id = ?");
    $stmt->execute([$newStatus, $reservationId]);
    
    // Create notification for guest
    $messages = [
        'confirmee' => 'Your reservation has been confirmed!',
        'annulee' => 'Your reservation has been cancelled by the host.',
        'completee' => 'Your stay is complete. Please leave a review!'
    ];
    
    $stmt = $pdo->prepare("
        INSERT INTO Notifications (utilisateur_id, type_notification, message)
        VALUES (?, 'reservation_update', ?)
    ");
    $stmt->execute([
        $reservation['utilisateur_id'],
        $messages[$newStatus]
    ]);
    
    sendSuccess(['statut' => $newStatus], 'Reservation status updated successfully');
    
} catch (PDOException $e) {
    error_log("Update Reservation Status Error: " . $e->getMessage());
    sendError('Failed to update reservation status', 500);
}
