# Anatomy Lab AI — Hostinger MySQL Database Setup & phpMyAdmin Guide

This guide details step-by-step instructions for creating, importing, and initializing the production MySQL database on **Hostinger shared hosting**.

---

## 1. Create MySQL Database in Hostinger hPanel

1. Log into your **Hostinger hPanel** dashboard.
2. Navigate to **Databases -> MySQL Databases**.
3. Create a new MySQL Database:
   - **Database Name**: `u123456789_anatomy_lab` (Hostinger automatically prepends your account prefix)
   - **MySQL Username**: `u123456789_anatomy_user`
   - **MySQL Password**: Set a strong password.
4. Click **Create**.
5. Note down your **Database Hostname** (usually `localhost` or `127.0.0.1`), **Database Name**, **Username**, and **Password**.

---

## 2. Import Schema & Seed Data via phpMyAdmin

1. In Hostinger hPanel under **Databases -> MySQL Databases**, click **Enter phpMyAdmin** next to your database.
2. Select your newly created database in the left sidebar.

### Step 2A: Import Database Schema
1. Click the **Import** tab at the top.
2. Click **Choose File** and select `ANATOMY_LAB_DATABASE.sql` from your project root.
3. Keep default settings (Format: SQL) and click **Import** (or **Go**).
4. Verify that 35+ tables (e.g., `users`, `flashcard_decks`, `flashcards`, `anatomy_structures`, `blog_posts`, `contact_messages`) appear in your database.

### Step 2B: Import Initial Seed Data
1. Click the **Import** tab again.
2. Click **Choose File** and select `ANATOMY_LAB_SEED_DATA.sql`.
3. Click **Import**.
4. Verify that 11 body systems, 9 regions, 12 templates, blog categories, and published articles are populated.

---

## 3. Configure Production PHP Credentials

In Hostinger File Manager or in your `.env` file (placed securely outside `public_html`), configure:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=u123456789_anatomy_lab
DB_USER=u123456789_anatomy_user
DB_PASS=your_secure_password
```

Or update `backend/config/config.php` environment fallbacks.

---

## 4. Test Database Connectivity & System Health

Visit the system health endpoint in your browser:

```
https://planar-blanchedalmond-newt-13.hostingersite.com/api/v1/health
```

Expected JSON Response:
```json
{
  "status": "healthy",
  "database": "connected",
  "schemaVersion": "1.0.0",
  "tablesCount": 35,
  "phpVersion": "8.2.x"
}
```

---

## 5. Creating the First Administrator Account

To initialize your first administrator account securely:

1. Open `https://planar-blanchedalmond-newt-13.hostingersite.com/init-admin` (or call `/api/v1/init-admin`).
2. Provide your chosen administrator email and password.
3. The system creates an administrator user in the `users` table with role `Administrator`.
4. Log into `/login` to access the Admin Panel (`/admin`).
