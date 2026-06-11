<?php
/**
 * API: Eliminar partido de JSON
 * POST /api/delete_partido.php
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['error' => 'Metodo no permitido']); exit; }

$input = json_decode(file_get_contents('php://input'), true);
if (!$input || empty($input['id'])) { http_response_code(400); echo json_encode(['error' => 'Datos invalidos']); exit; }

$jsonFile = __DIR__ . '/../data/partidos.json';
$partidos = json_decode(file_get_contents($jsonFile), true) ?: [];

$partidos = array_values(array_filter($partidos, function($p) use ($input) {
    return $p['id'] != $input['id'];
}));

file_put_contents($jsonFile, json_encode($partidos, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
echo json_encode(['success' => true]);
