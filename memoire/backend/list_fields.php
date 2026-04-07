<?php
require_once __DIR__ . '/config/database.php';
try {
    $pdo = getConnection();
    $stmt = $pdo->query("DESCRIBE AvisSurProprietes");
    $columns = $stmt->fetchAll(PDO::FETCH_COLUMN);
    echo implode(", ", $columns) . "\n";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
