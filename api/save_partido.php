<?php
/**
 * API: Guardar partido en JSON
 * POST /api/save_partido.php
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error' => 'Metodo no permitido']); exit; }

$input = json_decode(file_get_contents('php://input'), true);
if (!$input) { http_response_code(400); echo json_encode(['error' => 'Datos invalidos']); exit; }

$jsonFile = __DIR__ . '/../data/partidos.json';
$partidos = json_decode(file_get_contents($jsonFile), true) ?: [];

$maxId = 0;
foreach ($partidos as $p) { if ($p['id'] > $maxId) $maxId = $p['id']; }

$newPartido = [
    'id' => $maxId + 1,
    'fecha' => $input['fecha'],
    'hora' => $input['hora'],
    'local' => trim($input['local']),
    'visitante' => trim($input['visitante']),
    'resultado' => !empty($input['resultado']) ? $input['resultado'] : null,
    'estado' => $input['estado'],
    'url' => !empty($input['url']) ? $input['url'] : null,
    'imagen' => !empty($input['imagen']) ? $input['imagen'] : null
];

$partidos[] = $newPartido;
file_put_contents($jsonFile, json_encode($partidos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

echo json_encode(['success' => true, 'id' => $newPartido['id']]);
