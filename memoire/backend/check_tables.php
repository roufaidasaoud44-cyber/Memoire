<?php
require_once __DIR__ . '/config/database.php';
try {
    $pdo = getConnection();
    $tables = ['AvisSurProprietes', 'AvisSurUtilisateurs', 'Logements'];
    foreach ($tables as $table) {
        echo "Table: $table\n";
        $stmt = $pdo->query("DESCRIBE $table");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        print_r($columns);
        echo "\n";
    }
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
