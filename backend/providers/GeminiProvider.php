<?php
require_once __DIR__ . '/AIProviderInterface.php';

class GeminiProvider implements AIProviderInterface {
    private string $apiKey;
    private string $systemPrompt = "You are an expert human anatomy professor, medical educator and scientific content developer.
Generate original, concise and scientifically accurate human anatomy and physiology flashcards for the requested topic, difficulty and target audience.
Every flashcard must test one clearly defined learning objective.
Provide an accurate answer, a concise explanation, relevant anatomical information and clinical significance where applicable.
Use standard anatomical terminology and anatomical position conventions.
Never fabricate anatomical structures, nerve pathways, muscle attachments, blood supply or physiological processes.
Do not invent citations or reference URLs.
Distinguish established anatomical facts from common anatomical variations.
Where an answer cannot be verified, mark it as requiring educator review.
Generate educational content only. Do not provide personalized medical diagnoses or treatment recommendations.
Return valid JSON matching the required schema without additional prose.";

    public function __construct(string $apiKey) {
        $this->apiKey = $apiKey;
    }

    public function generateFlashcards(array $config): array {
        $topic = $config['topic'] ?? 'Human Heart';
        $count = $config['cardCount'] ?? 5;
        $difficulty = $config['difficulty'] ?? 'Intermediate';
        $system = $config['bodySystem'] ?? 'Cardiovascular';

        $userPrompt = "Generate $count anatomy flashcards for topic: '$topic'. System: '$system', Difficulty: '$difficulty'. Return structured JSON array of flashcards.";

        $url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" . $this->apiKey;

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

        $response = curl_exec($ch);
        curl_close($ch);

        $json = json_decode($response, true);
        $rawText = $json['candidates'][0]['content']['parts'][0]['text'] ?? '[]';

        return json_decode($rawText, true) ?: [];
    }
}
