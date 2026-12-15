<?php
require_once __DIR__ . '/../providers/GeminiProvider.php';
require_once __DIR__ . '/../config/database.php';

class FlashcardController {
    public function generate() {
        $input = json_decode(file_get_contents('php://input'), true) ?: [];

        $apiKey = GEMINI_API_KEY;
        if (empty($apiKey)) {
            // Demonstration Fallback
            echo json_encode([
                'success' => true,
                'mode' => 'demonstration',
                'message' => 'API Key not set. Serving demonstration deck.',
                'deck' => [
                    'id' => 'deck-' . time(),
                    'title' => ($input['topic'] ?? 'Human Anatomy') . ' Flashcards',
                    'description' => 'AI-generated anatomical flashcards.',
                    'topic' => $input['topic'] ?? 'Human Anatomy',
                    'bodySystem' => $input['bodySystem'] ?? 'Cardiovascular',
                    'difficulty' => $input['difficulty'] ?? 'Intermediate',
                    'cardCount' => $input['cardCount'] ?? 5,
                    'cards' => [
                        [
                            'id' => 'card-1',
                            'deckId' => 'deck-' . time(),
                            'title' => 'Anatomical Structure',
                            'topic' => $input['topic'] ?? 'Human Anatomy',
                            'bodySystem' => $input['bodySystem'] ?? 'Cardiovascular',
                            'difficulty' => 'Intermediate',
                            'questionType' => 'Structure & Function',
                            'question' => 'What is the primary function of structure in ' . ($input['topic'] ?? 'Human Anatomy') . '?',
                            'answer' => 'Maintains regional anatomical position and physiological equilibrium.',
                            'explanation' => 'Organized according to standard anatomical position rules.',
                            'clinicalRelevance' => 'Lesions present with localized functional deficits.',
                            'mnemonic' => 'Remember spatial depth ordering.',
                            'tags' => [$input['bodySystem'] ?? 'Cardiovascular', 'AI Generated'],
                            'reviewStatus' => 'AI Generated',
                            'createdAt' => date('c'),
                            'updatedAt' => date('c')
                        ]
                    ]
                ]
            ]);
            return;
        }

        $provider = new GeminiProvider($apiKey);
        $cards = $provider->generateFlashcards($input);

        echo json_encode([
            'success' => true,
            'mode' => 'live_api',
            'deck' => [
                'id' => 'deck-' . time(),
                'title' => ($input['topic'] ?? 'Human Anatomy') . ' Flashcards',
                'topic' => $input['topic'] ?? 'Human Anatomy',
                'bodySystem' => $input['bodySystem'] ?? 'Cardiovascular',
                'difficulty' => $input['difficulty'] ?? 'Intermediate',
                'cardCount' => count($cards),
                'cards' => $cards
            ]
        ]);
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
