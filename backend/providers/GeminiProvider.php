<?php
require_once __DIR__ . '/AIProviderInterface.php';

class GeminiProvider implements AIProviderInterface {
    private string $apiKey;
    private string $model;
    private string $systemPrompt = "You are an expert human anatomy professor, medical educator and scientific content developer.
Generate original, concise and scientifically accurate human anatomy and physiology flashcards for the requested topic, difficulty and target audience.
Every flashcard must test one clearly defined learning objective. Identify real, specific anatomical structures associated with the topic.
Provide an accurate answer, a concise explanation, relevant anatomical information and clinical significance where applicable.
Use standard anatomical terminology and anatomical position conventions.
Never fabricate anatomical structures, nerve pathways, muscle attachments, blood supply or physiological processes. Never generate generic placeholders like 'structure #1' or unnamed landmarks.
Do not invent citations or reference URLs.
Return valid JSON matching the required schema without additional prose.";

    public function __construct(?string $apiKey = null, ?string $model = null) {
        $this->apiKey = $apiKey ?: GEMINI_API_KEY;
        $this->model = $model ?: GEMINI_MODEL;
    }

    public function getProviderName(): string {
        return "Google Gemini API (" . $this->model . ")";
    }

    public function testConnection(): bool {
        if (empty($this->apiKey)) return false;
        $url = "https://generativelanguage.googleapis.com/v1beta/models/" . $this->model . "?key=" . $this->apiKey;
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_TIMEOUT, 5);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return $httpCode === 200;
    }

    public function generateFlashcards(array $config): array {
        if (empty($this->apiKey)) {
            throw new Exception("Gemini API key is not configured.");
        }

        $topic = $config['topic'] ?? 'Human Anatomy';
        $count = $config['cardCount'] ?? 5;
        $difficulty = $config['difficulty'] ?? 'Intermediate';
        $system = $config['bodySystem'] ?? 'General & Regional';

        $userPrompt = "Generate $count distinct anatomy flashcards for topic: '$topic'. System: '$system', Difficulty: '$difficulty'. Return valid JSON array of objects with fields: anatomicalName, question, answer, explanation, location, function, clinicalRelevance, mnemonic.";

        $url = "https://generativelanguage.googleapis.com/v1beta/models/" . $this->model . ":generateContent?key=" . $this->apiKey;

        $payload = [
            "system_instruction" => ["parts" => [["text" => $this->systemPrompt]]],
            "contents" => [["parts" => [["text" => $userPrompt]]]],
            "generationConfig" => ["response_mime_type" => "application/json"]
        ];

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
        curl_setopt($ch, CURLOPT_TIMEOUT, 15);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode !== 200 || !$response) {
            throw new Exception("Gemini API error (HTTP $httpCode)");
        }

        $json = json_decode($response, true);
        $rawText = $json['candidates'][0]['content']['parts'][0]['text'] ?? '[]';
        $cards = json_decode($rawText, true);

        if (!is_array($cards) || count($cards) === 0) {
            throw new Exception("Gemini API returned unparseable flashcard output");
        }

        return $cards;
    }
}
