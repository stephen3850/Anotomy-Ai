<?php
/**
 * Anatomy Lab AI — PDO Database Connection Wrapper
 * Supports Hostinger Production Credentials, Prepared Statements & UTF8MB4
 */

class Database {
    private static ?PDO $instance = null;

    public static function getConnection(): PDO {
        if (self::$instance === null) {
            $host = getenv('DB_HOST') ?: '127.0.0.1';
            $port = getenv('DB_PORT') ?: '3306';
            $db   = getenv('DB_NAME') ?: (getenv('DB_DATABASE') ?: 'anatomy_lab_ai');
            $user = getenv('DB_USER') ?: (getenv('DB_USERNAME') ?: 'root');
            $pass = getenv('DB_PASS') ?: (getenv('DB_PASSWORD') ?: '');
            $charset = 'utf8mb4';

            $dsn = "mysql:host=$host;port=$port;dbname=$db;charset=$charset";
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];

            try {
                self::$instance = new PDO($dsn, $user, $pass, $options);
            } catch (PDOException $e) {
                http_response_code(500);
                echo json_encode([
                    'error' => 'Database connection failed',
                    'message' => 'Unable to connect to production MySQL database. Check DB credentials.'
                ]);
                exit();
            }
        }
        return self::$instance;
    }

    public static function testHealth(): array {
        try {
            $pdo = self::getConnection();
            $stmt = $pdo->query("SELECT COUNT(*) AS table_count FROM information_schema.tables WHERE table_schema = DATABASE()");
            $row = $stmt->fetch();
            return [
                'status' => 'connected',
                'table_count' => (int)($row['table_count'] ?? 0)
            ];
        } catch (Exception $e) {
            return [
                'status' => 'failed',
                'error' => $e->getMessage()
            ];
        }
    }
}
