<?php
require_once __DIR__ . '/../../config/config.php';
require_once __DIR__ . '/../../config/database.php';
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
} elseif ($action === 'health') {
    $dbHealth = Database::testHealth();
    echo json_encode([
        'status' => 'healthy',
        'database' => $dbHealth['status'],
        'tablesCount' => $dbHealth['table_count'] ?? 0,
        'schemaVersion' => '1.0.0',
        'phpVersion' => PHP_VERSION,
        'timestamp' => date('c')
    ]);
} elseif ($action === 'init-admin' && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true) ?: [];
    $email = trim($input['email'] ?? '');
    $password = trim($input['password'] ?? '');

    if (empty($email) || empty($password)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Email and password required']);
        exit();
    }

    try {
        $pdo = Database::getConnection();
        $hash = password_hash($password, PASSWORD_BCRYPT);
        $userId = 'usr_admin_' . time();
        $stmt = $pdo->prepare("INSERT INTO users (id, email, password_hash, name, role, plan) VALUES (?, ?, ?, 'System Administrator', 'Administrator', 'Institutional') ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'Administrator'");
        $stmt->execute([$userId, $email, $hash]);

        echo json_encode([
            'success' => true,
            'message' => 'Administrator account initialized successfully. You can now log in.'
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => $e->getMessage()]);
    }
} else {
    echo json_encode([
        'status' => 'online',
        'message' => 'Anatomy Lab AI REST API v1 Running',
        'timestamp' => date('c')
    ]);
}
