<?php
require_once __DIR__ . '/../providers/AIProviderManager.php';
require_once __DIR__ . '/../config/database.php';

class FlashcardController {
    public function generate() {
        $input = json_decode(file_get_contents('php://input'), true) ?: [];
        $manager = new AIProviderManager();

        try {
            $result = $manager->generateFlashcards($input);
            $cards = $result['cards'];

            echo json_encode([
                'success' => true,
                'mode' => 'live_api',
                'providerUsed' => $result['providerUsed'],
                'deck' => [
                    'id' => 'deck-' . time(),
                    'title' => ($input['topic'] ?? 'Human Anatomy') . ' Flashcards',
                    'topic' => $input['topic'] ?? 'Human Anatomy',
                    'bodySystem' => $input['bodySystem'] ?? 'General & Regional',
                    'difficulty' => $input['difficulty'] ?? 'Intermediate',
                    'cardCount' => count($cards),
                    'cards' => $cards,
                    'coverImageUrl' => $cards[0]['imageUrl'] ?? 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800'
                ]
            ]);
        } catch (Exception $e) {
            http_response_code(500);
            echo json_encode([
                'success' => false,
                'message' => $e->getMessage()
            ]);
        }
    }

    public function listDecks() {
        try {
            $pdo = Database::getConnection();
            $stmt = $pdo->query("SELECT * FROM flashcard_decks ORDER BY created_at DESC");
            $decks = $stmt->fetchAll();
            echo json_encode(['success' => true, 'decks' => $decks]);
        } catch (Exception $e) {
            echo json_encode(['success' => false, 'message' => $e->getMessage()]);
        }
    }
}
