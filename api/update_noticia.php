<?php
/**
 * API: Actualizar una noticia
 * POST /api/update_noticia.php
 */
require_once __DIR__ . '/../config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') sendError('Metodo no permitido', 405);

try {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!$input) sendError('No se recibieron datos', 400);
    if (empty($input['id'])) sendError('El id es obligatorio', 400);

    $pdo = getDBConnection();
    $checkStmt = $pdo->prepare("SELECT id FROM noticias WHERE id = :id");
    $checkStmt->execute([':id' => $input['id']]);
    if (!$checkStmt->fetch()) sendError('La noticia no existe', 404);

    $fields = []; $params = [':id' => (int) $input['id']];
    $updatable = ['titulo', 'imagen', 'url', 'activo', 'orden'];

    foreach ($updatable as $field) {
        if (isset($input[$field])) {
            $fields[] = "{$field} = :{$field}";
            if ($field === 'activo') $params[":{$field}"] = (int) $input[$field];
            elseif ($field === 'orden') $params[":{$field}"] = (int) $input[$field];
            elseif ($field === 'imagen') $params[":{$field}"] = !empty($input[$field]) ? $input[$field] : null;
            else $params[":{$field}"] = trim($input[$field]);
        }
    }

    if (empty($fields)) sendError('No se proporcionaron campos', 400);

    $sql = "UPDATE noticias SET " . implode(', ', $fields) . " WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    sendResponse(['success' => true, 'message' => 'Noticia actualizada'], 200);
} catch (PDOException $e) {
    error_log("Error en update_noticia.php: " . $e->getMessage());
    sendError('Error al actualizar', 500);
}
