<?php
require_once 'config/database.php';
try {
    $pdo = getConnection();
    $stmt = $pdo->query("DESCRIBE Utilisateurs");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo "<pre>";
    print_r($columns);
    echo "</pre>";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
