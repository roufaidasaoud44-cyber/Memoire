<?php
/**
 * Create Property Endpoint
 * POST /api/properties/create.php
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
    
    // Validate required fields
    validateRequired($data, [
        'titre', 'wilaya', 'prix_par_nuit', 'nombre_invites',
        'nombre_chambres', 'nombre_lits', 'nombre_salles_bain', 'categorie'
    ]);
    
    $pdo = getConnection();
    $pdo->beginTransaction();
    
    // Insert property
    $stmt = $pdo->prepare("
        INSERT INTO Logements (
            proprietaire_id, titre, description, wilaya, prix_par_nuit,
            nombre_invites, nombre_chambres, nombre_lits, nombre_salles_bain,
            categorie, statut
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ");
    
    $stmt->execute([
        $userId,
        sanitizeInput($data['titre']),
        isset($data['description']) ? sanitizeInput($data['description']) : null,
        sanitizeInput($data['wilaya']),
        $data['prix_par_nuit'],
        $data['nombre_invites'],
        $data['nombre_chambres'],
        $data['nombre_lits'],
        $data['nombre_salles_bain'],
        $data['categorie'],
        'disponible'
    ]);
    
    $logementId = $pdo->lastInsertId();
    
    // Create annonce for this property
    $stmt = $pdo->prepare("INSERT INTO Annonces (logement_id, type_usage) VALUES (?, ?)");
    $typeUsage = isset($data['type_usage']) ? sanitizeInput($data['type_usage']) : 'Vacation';
    $stmt->execute([$logementId, $typeUsage]);
    
    // Insert espaces if provided
    if (isset($data['espaces']) && is_array($data['espaces'])) {
        $stmt = $pdo->prepare("INSERT INTO Espaces (logement_id, type_espace) VALUES (?, ?)");
        foreach ($data['espaces'] as $espace) {
            $stmt->execute([$logementId, sanitizeInput($espace)]);
        }
    }
    
    $pdo->commit();
    
    sendSuccess([
        'id' => $logementId,
        'message' => 'Property created successfully. You can now upload images.'
    ], 'Property created successfully', 201);
    
} catch (PDOException $e) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    error_log("Create Property Error: " . $e->getMessage());
    sendError('Failed to create property', 500);
}
