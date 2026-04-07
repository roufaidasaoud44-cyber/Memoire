<?php
/**
 * Update Property Endpoint
 * PUT /api/properties/update.php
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
    
    if (!isset($data['id'])) {
        sendError('Property ID is required', 400);
    }
    
    $propertyId = (int)$data['id'];
    
    // Verify ownership
    requireOwnership('property', $propertyId);
    
    $pdo = getConnection();
    
    $updates = [];
    $params = [];
    
    // Build dynamic update query
    $updateableFields = [
        'titre', 'description', 'wilaya', 'prix_par_nuit',
        'nombre_invites', 'nombre_chambres', 'nombre_lits',
        'nombre_salles_bain', 'categorie', 'statut'
    ];
    
    foreach ($updateableFields as $field) {
        if (isset($data[$field])) {
            $updates[] = "$field = ?";
            $params[] = in_array($field, ['titre', 'description', 'wilaya', 'categorie', 'statut']) 
                ? sanitizeInput($data[$field]) 
                : $data[$field];
        }
    }
    
    if (empty($updates)) {
        sendError('No fields to update', 400);
    }
    
    $params[] = $propertyId;
    
    $sql = "UPDATE Logements SET " . implode(", ", $updates) . " WHERE id = ?";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    // Update Espaces (Amenities)
    if (isset($data['espaces']) && is_array($data['espaces'])) {
        // Delete existing spaces
        $stmt = $pdo->prepare("DELETE FROM Espaces WHERE logement_id = ?");
        $stmt->execute([$propertyId]);

        // Insert new spaces
        $stmt = $pdo->prepare("INSERT INTO Espaces (logement_id, type_espace) VALUES (?, ?)");
        foreach ($data['espaces'] as $espace) {
            $stmt->execute([$propertyId, sanitizeInput($espace)]);
        }
    }
    
    sendSuccess(['id' => $propertyId], 'Property updated successfully');
    
} catch (PDOException $e) {
    error_log("Update Property Error: " . $e->getMessage());
    sendError('Failed to update property', 500);
}
