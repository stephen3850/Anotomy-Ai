<?php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../controllers/FlashcardController.php';
require_once __DIR__ . '/../../providers/AIProviderManager.php';

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$uri = explode('/', trim($uri, '/'));

$action = end($uri);

if ($action === 'generate' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $controller = new FlashcardController();
    $controller->generate();
} elseif ($action === 'ai-status') {
    $manager = new AIProviderManager();
    echo json_encode([
        'success' => true,
        'providers' => $manager->getProviderStatuses()
    ]);
} else {
    echo json_encode([
        'status' => 'online',
        'message' => 'Anatomy Lab AI Multi-Provider REST API v1 Running',
        'timestamp' => date('c')
    ]);
}
