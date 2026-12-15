<?php
require_once __DIR__ . '/AIProviderInterface.php';

class GroqProvider implements AIProviderInterface {
    private string $apiKey;
    private string $model;

    public function __construct(?string $apiKey = null, ?string $model = null) {
        $this->apiKey = $apiKey ?: GROQ_API_KEY;
        $this->model = $model ?: GROQ_MODEL;
    }

    public function getProviderName(): string {
        return "Groq API (" . $this->model . ")";
    }

    public function testConnection(): bool {
        if (empty($this->apiKey)) return false;
        $url = "https://api.groq.com/openai/v1/models";
        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Authorization: Bearer " . $this->apiKey
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 5);
        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return $httpCode === 200;
    }

    public function generateFlashcards(array $config): array {
        if (empty($this->apiKey)) {
            throw new Exception("Groq API key is not configured.");
        }

        $topic = $config['topic'] ?? 'Human Anatomy';
        $count = $config['cardCount'] ?? 5;
        $difficulty = $config['difficulty'] ?? 'Intermediate';

        $prompt = "You are an expert anatomy professor. Generate $count anatomy flashcards for '$topic' ($difficulty Level). Return ONLY a JSON array of flashcard objects with keys: anatomicalName, question, answer, explanation, location, function, clinicalRelevance, mnemonic.";

        $url = "https://api.groq.com/openai/v1/chat/completions";
        $payload = [
            "model" => $this->model,
            "messages" => [
                ["role" => "system", "content" => "You output valid JSON only."],
                ["role" => "user", "content" => $prompt]
            ],
            "response_format" => ["type" => "json_object"]
        ];

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Authorization: Bearer " . $this->apiKey,
            "Content-Type: application/json"
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 15);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode !== 200 || !$response) {
            throw new Exception("Groq API error (HTTP $httpCode)");
        }

        $json = json_decode($response, true);
        $rawText = $json['choices'][0]['message']['content'] ?? '{}';
        $decoded = json_decode($rawText, true);

        $cards = $decoded['cards'] ?? $decoded['flashcards'] ?? $decoded;
        if (!is_array($cards)) {
            throw new Exception("Groq API output structure invalid");
        }

        return $cards;
    }
}
