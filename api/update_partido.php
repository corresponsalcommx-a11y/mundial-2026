<?php
/**
 * API: Actualizar partido en JSON
 * POST /api/update_partido.php
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error' => 'Metodo no permitido']); exit; }

$input = json_decode(file_get_contents('php://input'), true);
if (!$input || empty($input['id'])) { http_response_code(400); echo json_encode(['error' => 'Datos invalidos']); exit; }

$jsonFile = __DIR__ . '/../data/partidos.json';
$partidos = json_decode(file_get_contents($jsonFile), true) ?: [];

$found = false;
foreach ($partidos as &$p) {
    if ($p['id'] == $input['id']) {
        if (isset($input['fecha'])) $p['fecha'] = $input['fecha'];
        if (isset($input['hora'])) $p['hora'] = $input['hora'];
        if (isset($input['local'])) $p['local'] = trim($input['local']);
        if (isset($input['visitante'])) $p['visitante'] = trim($input['visitante']);
        if (isset($input['resultado'])) $p['resultado'] = !empty($input['resultado']) ? $input['resultado'] : null;
        if (isset($input['estado'])) $p['estado'] = $input['estado'];
        if (isset($input['url'])) $p['url'] = !empty($input['url']) ? $input['url'] : null;
        if (isset($input['imagen'])) $p['imagen'] = !empty($input['imagen']) ? $input['imagen'] : null;
        $found = true;
        break;
    }
}

if (!$found) { http_response_code(404); echo json_encode(['error' => 'Partido no encontrado']); exit; }

file_put_contents($jsonFile, json_encode($partidos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
echo json_encode(['success' => true]);
