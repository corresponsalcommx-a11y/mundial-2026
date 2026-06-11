<?php
/**
 * API: Eliminar una noticia
 * POST /api/delete_noticia.php
 */
require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendError('Metodo no permitido', 405);

try {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input || empty($input['id'])) sendError('El id es obligatorio', 400);

    $pdo = getDBConnection();
    $checkStmt = $pdo->prepare("SELECT id FROM noticias WHERE id = :id");
    $checkStmt->execute([':id' => (int) $input['id']]);
    if (!$checkStmt->fetch()) sendError('La noticia no existe', 404);

    $sql = "DELETE FROM noticias WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => (int) $input['id']]);

    sendResponse(['success' => true, 'message' => 'Noticia eliminada'], 200);
} catch (PDOException $e) {
    error_log("Error en delete_noticia.php: " . $e->getMessage());
    sendError('Error al eliminar', 500);
}
