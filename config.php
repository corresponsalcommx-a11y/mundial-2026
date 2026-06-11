<?php
/**
 * ============================================
 * CONFIGURACION DE BASE DE DATOS
 * ============================================
 *
 * Este archivo contiene las credenciales de conexion
 * a la base de datos MySQL.
 *
 * INSTRUCCIONES:
 * 1. Modificar los valores segun tu servidor
 * 2. Nunca compartir este archivo publicamente
 * 3. En produccion, usar variables de entorno
 * ============================================
 */

// Evitar acceso directo al archivo
if (!defined('DB_CONFIG')) {
    define('DB_CONFIG', true);
}

// ============================================
// CREDENCIALES DE BASE DE DATOS
// ============================================
// Modificar estos valores segun tu servidor

define('DB_HOST', 'localhost');        // Servidor de base de datos
define('DB_NAME', 'mundial2026');      // Nombre de la base de datos
define('DB_USER', 'root');             // Usuario de MySQL
define('DB_PASS', '');                 // Contrasena de MySQL
define('DB_CHARSET', 'utf8mb4');       // Codificacion de caracteres

// ============================================
// CONFIGURACION DE CORS (opcional)
// ============================================
// Permitir peticiones desde otros dominios si es necesario

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Manejar preflight requests de CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// ============================================
// FUNCION DE CONEXION A LA BASE DE DATOS
// ============================================
/**
 * Establece y retorna una conexion PDO a la base de datos.
 *
 * @return PDO Instancia de conexion PDO
 * @throws PDOException Si falla la conexion
 */
function getDBConnection() {
    static $pdo = null;

    if ($pdo === null) {
        try {
            // DSN (Data Source Name) para PDO
            $dsn = "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=" . DB_CHARSET;

            // Opciones de PDO para seguridad y rendimiento
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,     // Lanzar excepciones en errores
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,           // Retornar arrays asociativos
                PDO::ATTR_EMULATE_PREPARES   => false,                      // Usar prepared statements reales
                PDO::ATTR_PERSISTENT         => false                       // No usar conexiones persistentes
            ];

            // Crear la conexion PDO
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);

        } catch (PDOException $e) {
            // En produccion, registrar el error en log en lugar de mostrarlo
            error_log("Error de conexion a la base de datos: " . $e->getMessage());

            // Retornar error generico al cliente
            http_response_code(500);
            echo json_encode([
                'error' => 'Error de conexion a la base de datos'
            ]);
            exit;
        }
    }

    return $pdo;
}

// ============================================
// FUNCION DE RESPUESTA JSON
// ============================================
/**
 * Envia una respuesta JSON al cliente.
 *
 * @param mixed $data Datos a enviar
 * @param int $status Codigo HTTP de respuesta
 */
function sendResponse($data, $status = 200) {
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    exit;
}

// ============================================
// FUNCION DE RESPUESTA DE ERROR
// ============================================
/**
 * Envia una respuesta de error JSON al cliente.
 *
 * @param string $message Mensaje de error
 * @param int $status Codigo HTTP de respuesta
 */
function sendError($message, $status = 400) {
    http_response_code($status);
    echo json_encode([
        'error' => $message
    ], JSON_UNESCAPED_UNICODE);
    exit;
}
