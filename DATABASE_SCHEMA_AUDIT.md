# Anatomy Lab AI — Production Database Schema Audit

This document provides a complete schema inventory and code query audit comparing the implemented PHP backend REST API and React frontend models against the production MySQL database structure.

---

## 1. Table Inventory & Code Query Mapping

| Module | Table Name | Purpose | Primary Key | Foreign Keys | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **System** | `db_version` | Migration Tracking | `id` (INT) | None | **VERIFIED** |
| **Auth** | `users` | User Accounts | `id` (VARCHAR 64) | None | **VERIFIED** |
| **Auth** | `user_profiles` | Extended Profile Data | `user_id` (VARCHAR 64) | `user_id -> users.id` | **VERIFIED** |
| **Auth** | `roles` | System Roles | `id` (INT) | None | **VERIFIED** |
| **Auth** | `user_roles` | Role Assignment | `(user_id, role_id)` | `user_id -> users.id`, `role_id -> roles.id` | **VERIFIED** |
| **Auth** | `sessions` | Active Web Sessions | `id` (VARCHAR 128) | `user_id -> users.id` | **VERIFIED** |
| **Auth** | `password_resets` | Password Tokens | `email` (VARCHAR 191) | None | **VERIFIED** |
| **Anatomy Atlas** | `anatomy_systems` | 11 Body Systems | `id` (INT) | None | **VERIFIED** |
| **Anatomy Atlas** | `anatomy_regions` | 9 Body Regions | `id` (INT) | None | **VERIFIED** |
| **Anatomy Atlas** | `anatomy_structures` | Structures Index | `id` (VARCHAR 64) | None | **VERIFIED** |
| **Anatomy Atlas** | `anatomical_illustrations` | Diagrams & SVGs | `id` (VARCHAR 64) | `structure_id -> anatomy_structures.id` | **VERIFIED** |
| **Flashcards** | `flashcard_decks` | Study Collections | `id` (VARCHAR 64) | `user_id -> users.id` | **VERIFIED** |
| **Flashcards** | `flashcards` | Individual Cards | `id` (VARCHAR 64) | `deck_id -> flashcard_decks.id` | **VERIFIED** |
| **Flashcards** | `flashcard_templates` | 12 Visual Themes | `id` (VARCHAR 64) | None | **VERIFIED** |
| **Flashcards** | `flashcard_reviews` | FSRS Study Logs | `id` (INT) | `card_id -> flashcards.id`, `user_id -> users.id` | **VERIFIED** |
| **Flashcards** | `study_sessions` | Time Tracking | `id` (VARCHAR 64) | `deck_id -> flashcard_decks.id`, `user_id -> users.id` | **VERIFIED** |
| **AI Gateway** | `ai_providers` | Configured LLMs | `id` (INT) | None | **VERIFIED** |
| **AI Gateway** | `ai_generation_logs` | Request Telemetry | `id` (INT) | None | **VERIFIED** |
| **Quizzes** | `quizzes` | Practice Exams | `id` (VARCHAR 64) | None | **VERIFIED** |
| **Quizzes** | `quiz_questions` | Exam Questions | `id` (VARCHAR 64) | `quiz_id -> quizzes.id` | **VERIFIED** |
| **Quizzes** | `quiz_attempts` | Student Scores | `id` (VARCHAR 64) | `quiz_id -> quizzes.id`, `user_id -> users.id` | **VERIFIED** |
| **CMS** | `blog_categories` | 10 Blog Categories | `id` (INT) | None | **VERIFIED** |
| **CMS** | `blog_posts` | Educational Posts | `id` (VARCHAR 64) | None | **VERIFIED** |
| **CMS** | `faqs` | Platform FAQs | `id` (INT) | None | **VERIFIED** |
| **CMS** | `website_settings` | Key-Value Settings | `setting_key` (VARCHAR) | None | **VERIFIED** |
| **Admin** | `contact_messages` | Contact Inquiries | `id` (INT) | None | **VERIFIED** |

---

## 2. Encoding & Storage Engine Standards

- **Engine**: InnoDB (Transaction-safe with Foreign Key enforcement).
- **Collation**: `utf8mb4_unicode_ci` (Full multibyte Unicode support for medical symbols, Latin terminology, and international characters).
- **Deletion Rules**: `ON DELETE CASCADE` for child items (`flashcards`, `quiz_questions`, `user_roles`); `ON DELETE SET NULL` for author references (`user_id`).
