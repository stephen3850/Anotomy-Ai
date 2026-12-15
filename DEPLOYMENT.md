# Hostinger Deployment Guide — Anatomy Lab AI

This guide details the step-by-step process for deploying **Anatomy Lab AI** onto Hostinger shared web hosting (or VPS).

---

## 1. Prerequisites & Hostinger Setup

1. **Hostinger hPanel**: Log into your Hostinger control panel.
2. **PHP Version**: Set PHP version to **PHP 8.2** or newer under *Advanced -> PHP Configuration*.
3. **Database**: Create a MySQL Database and Database User under *Databases -> MySQL Databases*.
   - Note down: `DB_NAME`, `DB_USER`, `DB_PASS`, `DB_HOST` (usually `localhost`).

---

## 2. Frontend Build & File Upload

1. On your local machine, run:
   ```bash
   cd frontend
   npm install
   npm run build
   ```
2. Open Hostinger *File Manager* and navigate to `public_html/`.
3. Upload all contents of `frontend/dist/` into `public_html/`.

---

## 3. Backend Deployment

1. Upload the `backend/` directory to `public_html/backend/` (or outside `public_html/` for maximum security).
2. Configure environment variables in Hostinger *Environment Variables* or in `backend/config/config.php`:
   ```php
   define('GEMINI_API_KEY', 'your_actual_gemini_api_key_here');
   ```

---

## 4. Database Import

1. Open Hostinger **phpMyAdmin**.
2. Select your newly created database.
3. Click **Import** and upload `backend/migrations/001_initial_schema.sql`.

---

## 5. Apache `.htaccess` Configuration

Ensure `public_html/.htaccess` contains the following SPA rewrite rules:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Force HTTPS
  RewriteCond %{HTTPS} off
  RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

  # API Endpoint Proxy
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^api/v1/(.*)$ backend/api/v1/index.php [QSA,L]

  # SPA React Route Fallback
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>
```

---

## 6. SSL & Verification

1. Enable Hostinger **Free SSL Certificate** under *Security -> SSL*.
2. Visit `https://yourdomain.com` in your browser.
3. Test topic generation (e.g. "Brachial plexus"), study mode, and PDF/Anki exports.
