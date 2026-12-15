<?php
require_once __DIR__ . '/GeminiProvider.php';
require_once __DIR__ . '/GroqProvider.php';
require_once __DIR__ . '/OpenRouterProvider.php';
require_once __DIR__ . '/CloudflareImageProvider.php';
require_once __DIR__ . '/AnatomyAssetProvider.php';

class AIProviderManager {
    private array $providers = [];
    private AnatomyAssetProvider $assetProvider;
    private CloudflareImageProvider $cloudflareImageProvider;

    public function __construct() {
        $this->providers['gemini'] = new GeminiProvider();
        $this->providers['groq'] = new GroqProvider();
        $this->providers['openrouter'] = new OpenRouterProvider();
        $this->assetProvider = new AnatomyAssetProvider();
        $this->cloudflareImageProvider = new CloudflareImageProvider();
    }

    /**
     * Executes generation with automatic fallback strategy and attaches visual image URLs to every card
     */
    public function generateFlashcards(array $config): array {
        $primary = AI_PRIMARY_PROVIDER;
        $fallback = AI_FALLBACK_PROVIDER;
        $secondary = AI_SECONDARY_FALLBACK_PROVIDER;

        $sequence = [$primary, $fallback, $secondary];
        $lastError = null;
        $result = null;

        foreach ($sequence as $providerKey) {
            if (isset($this->providers[$providerKey])) {
                $provider = $this->providers[$providerKey];
                try {
                    $rawCards = $provider->generateFlashcards($config);
                    if (!empty($rawCards)) {
                        $result = [
                            'providerUsed' => $provider->getProviderName(),
                            'cards' => $rawCards
                        ];
                        break;
                    }
                } catch (Exception $e) {
                    $lastError = $e->getMessage();
                    error_log("AI Gateway Fallback: $providerKey failed -> " . $e->getMessage());
                }
            }
        }

        if (!$result) {
            throw new Exception($lastError ?: "All configured AI providers failed to return results.");
        }

        // Attach image URLs to every card
        $style = $config['visualStyle'] ?? 'Realistic 3D Medical';
        $system = $config['bodySystem'] ?? 'General & Regional';

        $processedCards = [];
        foreach ($result['cards'] as $index => $card) {
            $name = $card['anatomicalName'] ?? ($card['title'] ?? ($config['topic'] . ' Structure ' . ($index + 1)));

            // 1. Check Cloudflare Workers AI if configured
            $imageUrl = null;
            $imageSource = 'Open-Access Medical Atlas';
            $license = 'CC BY 4.0';

            if ($this->cloudflareImageProvider->isConfigured()) {
                $prompt = "Medical illustration of human $name, $system system, $style style, highly detailed medical atlas diagram";
                $cfUrl = $this->cloudflareImageProvider->generateImage($prompt);
                if ($cfUrl) {
                    $imageUrl = $cfUrl;
                    $imageSource = 'Cloudflare Workers AI (Flux-1)';
                    $license = 'Royalty-Free Educational Use';
                }
            }

            // 2. Fallback to AnatomyAssetProvider atlas
            if (!$imageUrl) {
                $asset = $this->assetProvider->getAssetForStructure($name);
                $imageUrl = $asset['url'];
                $imageSource = $asset['attribution'];
                $license = $asset['license'];
            }

            $card['id'] = 'card-' . time() . '-' . ($index + 1);
            $card['title'] = $name;
            $card['anatomicalName'] = $name;
            $card['imageUrl'] = $imageUrl;
            $card['imageAltText'] = "Anatomical diagram of $name";
            $card['imageSource'] = $imageSource;
            $card['imageLicense'] = $license;
            $card['illustrationStyle'] = $style;
            $card['reviewStatus'] = 'AI Generated (Unreviewed)';

            $processedCards[] = $card;
        }

        return [
            'success' => true,
            'providerUsed' => $result['providerUsed'],
            'cards' => $processedCards
        ];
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
