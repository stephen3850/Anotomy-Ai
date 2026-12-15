<?php
/**
 * Anatomy Lab AI — Multi-Provider Environment & Configuration
 */

define('APP_NAME', 'Anatomy Lab AI');
define('APP_ENV', getenv('APP_ENV') ?: 'production');
define('DEMO_MODE', filter_var(getenv('DEMO_MODE') ?: 'false', FILTER_VALIDATE_BOOLEAN));

// Primary Text Providers
define('AI_PRIMARY_PROVIDER', getenv('AI_PRIMARY_PROVIDER') ?: 'gemini');
define('AI_FALLBACK_PROVIDER', getenv('AI_FALLBACK_PROVIDER') ?: 'groq');
define('AI_SECONDARY_FALLBACK_PROVIDER', getenv('AI_SECONDARY_FALLBACK_PROVIDER') ?: 'openrouter');

// API Credentials
define('GEMINI_API_KEY', getenv('GEMINI_API_KEY') ?: '');
define('GEMINI_MODEL', getenv('GEMINI_MODEL') ?: 'gemini-1.5-flash');

define('GROQ_API_KEY', getenv('GROQ_API_KEY') ?: '');
define('GROQ_MODEL', getenv('GROQ_MODEL') ?: 'llama3-8b-8192');

define('OPENROUTER_API_KEY', getenv('OPENROUTER_API_KEY') ?: '');
define('OPENROUTER_MODEL', getenv('OPENROUTER_MODEL') ?: 'meta-llama/llama-3-8b-instruct:free');

// Image Generation & Asset Providers
define('IMAGE_PROVIDER', getenv('IMAGE_PROVIDER') ?: 'cloudflare');
define('CLOUDFLARE_ACCOUNT_ID', getenv('CLOUDFLARE_ACCOUNT_ID') ?: '');
define('CLOUDFLARE_API_TOKEN', getenv('CLOUDFLARE_API_TOKEN') ?: '');
define('CLOUDFLARE_IMAGE_MODEL', getenv('CLOUDFLARE_IMAGE_MODEL') ?: '@cf/black-forest-labs/flux-1-schnell');

define('ENABLE_AI_IMAGES', filter_var(getenv('ENABLE_AI_IMAGES') ?: 'true', FILTER_VALIDATE_BOOLEAN));
define('ENABLE_LICENSED_IMAGES', filter_var(getenv('ENABLE_LICENSED_IMAGES') ?: 'true', FILTER_VALIDATE_BOOLEAN));
define('ENABLE_3D_ANATOMY', filter_var(getenv('ENABLE_3D_ANATOMY') ?: 'true', FILTER_VALIDATE_BOOLEAN));
define('ALLOW_PAID_AI_MODELS', filter_var(getenv('ALLOW_PAID_AI_MODELS') ?: 'false', FILTER_VALIDATE_BOOLEAN));

// Headers & CORS
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}
