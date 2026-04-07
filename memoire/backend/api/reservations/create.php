<?php
/**
 * Create Reservation Request Endpoint
 * POST /api/reservations/create.php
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
    validateRequired($data, ['annonce_id', 'date_arrivee', 'date_depart', 'nombre_invites']);
    
    $pdo = getConnection();
    
    // Validate annonce exists
    $stmt = $pdo->prepare("
        SELECT a.id, l.proprietaire_id, l.prix_par_nuit, l.nombre_invites
        FROM Annonces a
        JOIN Logements l ON a.logement_id = l.id
        WHERE a.id = ? AND l.statut = 'disponible'
    ");
    $stmt->execute([$data['annonce_id']]);
    $annonce = $stmt->fetch();
    
    if (!$annonce) {
        sendError('Property not available', 404);
    }
    
    // Can't book own property
    if ($annonce['proprietaire_id'] == $userId) {
        sendError('Cannot book your own property', 400);
    }
    
    // Validate guest capacity
    if ($data['nombre_invites'] > $annonce['nombre_invites']) {
        sendError('Number of guests exceeds property capacity', 400);
    }
    
    // Check for conflicting reservations
    $stmt = $pdo->prepare("
        SELECT COUNT(*) as count
        FROM DemandesReservation
        WHERE annonce_id = ?
        AND statut IN ('en_attente', 'confirmee')
        AND (
            (date_arrivee <= ? AND date_depart >= ?)
            OR (date_arrivee <= ? AND date_depart >= ?)
            OR (date_arrivee >= ? AND date_depart <= ?)
        )
    ");
    $stmt->execute([
        $data['annonce_id'],
        $data['date_arrivee'], $data['date_arrivee'],
        $data['date_depart'], $data['date_depart'],
        $data['date_arrivee'], $data['date_depart']
    ]);
    
    if ($stmt->fetch()['count'] > 0) {
        sendError('Property not available for selected dates', 409);
    }
    
    // Create reservation
    $stmt = $pdo->prepare("
        INSERT INTO DemandesReservation (
            utilisateur_id, annonce_id, date_arrivee, date_depart,
            nombre_invites, statut
        ) VALUES (?, ?, ?, ?, ?, 'en_attente')
    ");
    $stmt->execute([
        $userId,
        $data['annonce_id'],
        $data['date_arrivee'],
        $data['date_depart'],
        $data['nombre_invites']
    ]);
    
    $reservationId = $pdo->lastInsertId();
    
    // Fetch guest name for the notification
    $guestStmt = $pdo->prepare("SELECT nom FROM Utilisateurs WHERE id = ?");
    $guestStmt->execute([$userId]);
    $guest = $guestStmt->fetch();
    $guestName = $guest ? $guest['nom'] : 'A guest';

    // Create notification for property owner
    $stmt = $pdo->prepare("
        INSERT INTO Notifications (utilisateur_id, type_notification, message)
        VALUES (?, 'new_reservation', ?)
    ");
    $stmt->execute([
        $annonce['proprietaire_id'],
        $guestName . ' has requested to book your property'
    ]);
    
    sendSuccess([
        'id' => $reservationId,
        'statut' => 'en_attente'
    ], 'Reservation request created successfully', 201);
    
} catch (PDOException $e) {
    error_log("Create Reservation Error: " . $e->getMessage());
    sendError('Failed to create reservation', 500);
}
