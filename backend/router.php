<?php
/**
 * Anatomy Lab AI — Local PHP Built-in Server Router
 * Usage: php -S localhost:8000 backend/router.php
 */

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// Allow static files to be served directly if they exist
if ($uri !== '/' && file_exists(__DIR__ . '/..' . $uri)) {
    return false;
}

// Ensure CORS headers for local Vite frontend (localhost:5173)
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Forward all API requests to the API router index.php
require_once __DIR__ . '/api/v1/index.php';
