<?php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../controllers/FlashcardController.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', trim($uri, '/'));

// Basic Routing Engine
if (end($uri) === 'generate' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $controller = new FlashcardController();
    $controller->generate();
} else {
    echo json_encode([
        'status' => 'online',
        'message' => 'Anatomy Lab AI Backend REST API v1 Running',
        'timestamp' => date('c')
    ]);
}
