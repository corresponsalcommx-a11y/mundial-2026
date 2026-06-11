<?php
/**
 * API: Obtener todas las noticias
 * GET /api/get_noticias.php
 */
require_once __DIR__ . '/../config.php';

try {
    $pdo = getDBConnection();
    $sql = "SELECT id, titulo, imagen, url, activo, orden, created_at FROM noticias ORDER BY orden ASC, created_at DESC";
    $stmt = $pdo->query($sql);
    $noticias = $stmt->fetchAll();

    $noticias = array_map(function($n) {
        return [
            'id' => (int) $n['id'],
            'titulo' => $n['titulo'],
            'imagen' => $n['imagen'] ?? '',
            'url' => $n['url'] ?? '',
            'activo' => (bool) $n['activo'],
            'orden' => (int) $n['orden'],
            'created_at' => $n['created_at']
        ];
    }, $noticias);

    sendResponse($noticias, 200);
} catch (PDOException $e) {
    error_log("Error en get_noticias.php: " . $e->getMessage());
    sendError('Error al obtener las noticias', 500);
}
