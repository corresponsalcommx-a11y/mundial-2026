<?php
/**
 * API: Obtener partidos desde JSON
 * GET /api/get_partidos.php
 */
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$jsonFile = __DIR__ . '/../data/partidos.json';
if (!file_exists($jsonFile)) {
    http_response_code(404);
    echo json_encode(['error' => 'Archivo no encontrado']);
    exit;
}

$data = file_get_contents($jsonFile);
echo $data;
