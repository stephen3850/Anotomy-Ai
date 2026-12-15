<?php
require_once __DIR__ . '/GeminiProvider.php';
require_once __DIR__ . '/GroqProvider.php';
require_once __DIR__ . '/OpenRouterProvider.php';
require_once __DIR__ . '/CloudflareImageProvider.php';

class AIProviderManager {
    private array $providers = [];

    public function __construct() {
        $this->providers['gemini'] = new GeminiProvider();
        $this->providers['groq'] = new GroqProvider();
        $this->providers['openrouter'] = new OpenRouterProvider();
    }

    /**
     * Executes generation with automatic fallback strategy
     */
    public function generateFlashcards(array $config): array {
        $primary = AI_PRIMARY_PROVIDER;
        $fallback = AI_FALLBACK_PROVIDER;
        $secondary = AI_SECONDARY_FALLBACK_PROVIDER;

        $sequence = [$primary, $fallback, $secondary];
        $lastError = null;

        foreach ($sequence as $providerKey) {
            if (isset($this->providers[$providerKey])) {
                $provider = $this->providers[$providerKey];
                try {
                    $cards = $provider->generateFlashcards($config);
                    if (!empty($cards)) {
                        return [
                            'success' => true,
                            'providerUsed' => $provider->getProviderName(),
                            'cards' => $cards
                        ];
                    }
                } catch (Exception $e) {
                    $lastError = $e->getMessage();
                    error_log("AI Gateway Fallback: $providerKey failed -> " . $e->getMessage());
                }
            }
        }

        throw new Exception($lastError ?: "All configured AI providers failed to return results.");
    }

    public function getProviderStatuses(): array {
        $statuses = [];
        foreach ($this->providers as $key => $provider) {
            $statuses[$key] = [
                'name' => $provider->getProviderName(),
                'status' => $provider->testConnection() ? 'Connected' : 'Not Configured / Unavailable'
            ];
        }
        return $statuses;
    }
}
