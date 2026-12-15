<?php
require_once __DIR__ . '/AIProviderInterface.php';

class OpenRouterProvider implements AIProviderInterface {
    private string $apiKey;
    private string $model;

    public function __construct(?string $apiKey = null, ?string $model = null) {
        $this->apiKey = $apiKey ?: OPENROUTER_API_KEY;
        $this->model = $model ?: OPENROUTER_MODEL;
    }

    public function getProviderName(): string {
        return "OpenRouter API (" . $this->model . ")";
    }

    public function testConnection(): bool {
        if (empty($this->apiKey)) return false;
        $url = "https://openrouter.ai/api/v1/models";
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
            throw new Exception("OpenRouter API key is not configured.");
        }

        $topic = $config['topic'] ?? 'Human Anatomy';
        $count = $config['cardCount'] ?? 5;

        $prompt = "Generate $count distinct anatomy flashcards for '$topic'. Return valid JSON array of objects with fields: anatomicalName, question, answer, explanation, location, function, clinicalRelevance, mnemonic.";

        $url = "https://openrouter.ai/api/v1/chat/completions";
        $payload = [
            "model" => $this->model,
            "messages" => [
                ["role" => "user", "content" => $prompt]
            ]
        ];

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Authorization: Bearer " . $this->apiKey,
            "Content-Type: application/json",
            "HTTP-Referer: https://anatomylab.ai"
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 15);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($httpCode !== 200 || !$response) {
            throw new Exception("OpenRouter API error (HTTP $httpCode)");
        }

        $json = json_decode($response, true);
        $rawText = $json['choices'][0]['message']['content'] ?? '[]';
        return json_decode($rawText, true) ?: [];
    }
}
