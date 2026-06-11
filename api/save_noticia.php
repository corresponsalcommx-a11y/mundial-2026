<?php
/**
 * API: Guardar una nueva noticia
 * POST /api/save_noticia.php
 */
require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendError('Metodo no permitido', 405);

try {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) sendError('No se recibieron datos', 400);
    if (empty($input['titulo'])) sendError('El titulo es obligatorio', 400);
    if (empty($input['url'])) sendError('La URL es obligatoria', 400);

    $pdo = getDBConnection();
    $sql = "INSERT INTO noticias (titulo, imagen, url, activo, orden) VALUES (:titulo, :imagen, :url, :activo, :orden)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':titulo' => trim($input['titulo']),
        ':imagen' => !empty($input['imagen']) ? $input['imagen'] : null,
        ':url' => trim($input['url']),
        ':activo' => isset($input['activo']) ? (int) $input['activo'] : 1,
        ':orden' => (int) ($input['orden'] ?? 0)
    ]);

    sendResponse(['success' => true, 'message' => 'Noticia guardada', 'id' => (int) $pdo->lastInsertId()], 201);
} catch (PDOException $e) {
    error_log("Error en save_noticia.php: " . $e->getMessage());
    sendError('Error al guardar la noticia', 500);
}
