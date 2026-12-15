# Hostinger Deployment Audit & Architecture Report

This report documents the deployment architecture, bundle optimizations, and Hostinger web hosting verification for **Anatomy Lab AI**.

---

## 1. Deployment Architecture Inventory

```
Hostinger Web Server (Apache 2.4 / PHP 8.2)
├── public_html/ (Root Web Directory)
│   ├── index.html                    (React SPA Entry Point)
│   ├── .htaccess                     (Apache SPA Rewrite Rules & Security Headers)
│   ├── assets/                       (Optimized Code-Split Bundles & CSS)
│   │   ├── index-*.js                (Initial Entry Chunk: ~182 KB)
│   │   ├── vendor-react-*.js         (React core chunk: ~164 KB)
│   │   ├── vendor-three-*.js         (Three.js 3D viewport chunk: ~830 KB - Lazy Loaded)
│   │   ├── vendor-recharts-*.js      (Analytics charts chunk: ~377 KB - Lazy Loaded)
│   │   └── vendor-pdf-*.js           (PDF & Canvas export chunk: ~560 KB - Lazy Loaded)
│   └── backend/                      (PHP REST API & Gateway Providers)
│       ├── api/v1/index.php          (REST Routing Entry)
│       ├── config/config.php         (Environment Loader)
│       ├── config/database.php       (PDO MySQL Connector)
│       ├── controllers/              (FlashcardController)
│       └── providers/                (AIProviderManager, GeminiProvider, GroqProvider, OpenRouter, Cloudflare)
```

---

## 2. Frontend Performance & Bundle Size Optimization

| Metric | Before Optimization | After Route Code-Splitting | Improvement |
| :--- | :--- | :--- | :--- |
| **Main JS Bundle Size** | `2,186.21 KB` | `182.43 KB` | **91.6% Reduction** |
| **Initial Gzip Load** | `598.90 KB` | `42.24 KB` | **92.9% Reduction** |
| **3D Three.js Vendor Chunk** | Monolithic (100% loaded on home) | `830.99 KB` (Lazy-loaded on `/3d-explorer`) | **On-Demand Loading** |
| **PDF & Export Chunk** | Monolithic (100% loaded on home) | `560.48 KB` (Lazy-loaded on `/studio`) | **On-Demand Loading** |
| **Recharts Analytics Chunk** | Monolithic (100% loaded on home) | `377.58 kB` (Lazy-loaded on `/dashboard`) | **On-Demand Loading** |

---

## 3. Hostinger `.htaccess` SPA Routing & Security Rules

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # Direct API Endpoint Proxy
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^api/v1/(.*)$ backend/api/v1/index.php [QSA,L]

  # SPA React Route Fallback
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```
