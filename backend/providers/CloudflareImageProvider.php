<?php
/**
 * Cloudflare Workers AI Image Generation Provider (Flux-1 Schnell Model)
 * Enforces Strict Binary Image Validation & Rejects HTML/JSON Error Responses
 */
class CloudflareImageProvider {
    private string $accountId;
    private string $apiToken;
    private string $model;

    public function __construct(?string $accountId = null, ?string $apiToken = null, ?string $model = null) {
        $this->accountId = $accountId ?: CLOUDFLARE_ACCOUNT_ID;
        $this->apiToken = $apiToken ?: CLOUDFLARE_API_TOKEN;
        $this->model = $model ?: CLOUDFLARE_IMAGE_MODEL;
    }

    public function isConfigured(): bool {
        return !empty($this->accountId) && !empty($this->apiToken);
    }

    public function generateImage(string $prompt): ?string {
        if (!$this->isConfigured()) {
            return null;
        }

        $url = "https://api.cloudflare.com/client/v4/accounts/" . $this->accountId . "/ai/run/" . $this->model;
        $payload = [
            "prompt" => "Medical anatomy textbook illustration of $prompt, clear anatomical detail, clean light background",
            "num_steps" => 4
        ];

        $ch = curl_init($url);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            "Authorization: Bearer " . $this->apiToken,
            "Content-Type: application/json"
        ]);
        curl_setopt($ch, CURLOPT_TIMEOUT, 20);

        $imageBytes = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        // Strict Validation: HTTP 200, size > 1KB, and valid PNG/JPEG magic bytes
        if ($httpCode === 200 && $imageBytes && strlen($imageBytes) > 1024) {
            $isPng = (substr($imageBytes, 0, 8) === "\x89PNG\r\n\x1a\n");
            $isJpeg = (substr($imageBytes, 0, 3) === "\xFF\xD8\xFF");

            if ($isPng || $isJpeg) {
                $ext = $isPng ? '.png' : '.jpg';
                $filename = "cf_img_" . md5($prompt) . $ext;
                $storageDir = __DIR__ . "/../../storage/images/";

                if (!file_exists($storageDir)) {
                    mkdir($storageDir, 0755, true);
                }

                file_put_contents($storageDir . $filename, $imageBytes);
                return "/storage/images/" . $filename;
            }
        }

        return null;
    }
}
