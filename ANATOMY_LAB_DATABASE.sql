-- =====================================================================
-- ANATOMY LAB AI — COMPLETE PRODUCTION MYSQL DATABASE SCHEMA
-- Version: 1.0.0
-- Encoding: UTF8MB4 (utf8mb4_unicode_ci)
-- Engine: InnoDB
-- Compatible with Hostinger phpMyAdmin & MySQL 8.0+ / MariaDB 10.3+
-- =====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- ---------------------------------------------------------------------
-- 0. Database Version Tracking
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS db_version (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version VARCHAR(20) NOT NULL,
    description VARCHAR(255) NOT NULL,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 1. AUTHENTICATION & USER MANAGEMENT
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role ENUM('Student', 'Educator', 'Content Reviewer', 'Administrator') DEFAULT 'Student',
    plan ENUM('Free', 'Pro', 'Creator', 'Institutional') DEFAULT 'Free',
    profile_image VARCHAR(500),
    generation_quota_used INT DEFAULT 0,
    generation_quota_limit INT DEFAULT 10,
    streak_days INT DEFAULT 0,
    last_active_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_email (email),
    INDEX idx_user_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_profiles (
    user_id VARCHAR(64) PRIMARY KEY,
    bio TEXT,
    institution VARCHAR(255),
    specialty VARCHAR(100),
    country VARCHAR(100),
    study_goals TEXT,
    preferred_language VARCHAR(20) DEFAULT 'en',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_roles (
    user_id VARCHAR(64) NOT NULL,
    role_id INT NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(128) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    payload TEXT NOT NULL,
    last_activity INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_session_user (user_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS password_resets (
    email VARCHAR(191) NOT NULL,
    token VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_password_resets_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 2. ANATOMY ATLAS & STRUCTURES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS anatomy_systems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    latin_name VARCHAR(100),
    description TEXT,
    icon VARCHAR(50),
    image_url VARCHAR(500),
    card_count INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS anatomy_regions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS anatomy_structures (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(191) NOT NULL UNIQUE,
    latin_name VARCHAR(191),
    system_name VARCHAR(100) NOT NULL,
    region VARCHAR(100),
    description TEXT,
    location TEXT,
    primary_function TEXT,
    origin TEXT,
    insertion TEXT,
    action TEXT,
    innervation TEXT,
    blood_supply TEXT,
    clinical_significance TEXT,
    image_url VARCHAR(500),
    model_3d_identifier VARCHAR(100),
    references_json JSON,
    review_status ENUM('Draft', 'AI Generated', 'Under Review', 'Approved', 'Published') DEFAULT 'Approved',
    seo_slug VARCHAR(191) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_structure_system (system_name),
    INDEX idx_structure_slug (seo_slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS anatomical_illustrations (
    id VARCHAR(64) PRIMARY KEY,
    structure_id VARCHAR(64),
    title VARCHAR(255) NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    source ENUM('Licensed Library', 'Open-Access Medical Atlas', '3D Model Snapshot', 'AI Generated', 'User Uploaded') DEFAULT 'Open-Access Medical Atlas',
    attribution VARCHAR(255),
    license VARCHAR(100),
    is_verified BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (structure_id) REFERENCES anatomy_structures(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 3. FLASHCARDS & STUDY SESSIONS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS flashcard_decks (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    topic VARCHAR(191) NOT NULL,
    body_system VARCHAR(100) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced', 'Medical Professional') DEFAULT 'Intermediate',
    card_count INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    cover_image_url VARCHAR(500),
    rating DECIMAL(3,2) DEFAULT 5.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_deck_user (user_id),
    INDEX idx_deck_topic (topic),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS flashcards (
    id VARCHAR(64) PRIMARY KEY,
    deck_id VARCHAR(64) NOT NULL,
    title VARCHAR(255),
    topic VARCHAR(191) NOT NULL,
    body_system VARCHAR(100) NOT NULL,
    anatomical_region VARCHAR(100),
    category VARCHAR(100),
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced', 'Medical Professional') DEFAULT 'Intermediate',
    question_type VARCHAR(100),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    explanation TEXT,
    anatomical_location TEXT,
    primary_function TEXT,
    origin TEXT,
    insertion TEXT,
    action TEXT,
    innervation TEXT,
    blood_supply TEXT,
    clinical_relevance TEXT,
    mnemonic TEXT,
    image_url VARCHAR(500),
    image_alt_text VARCHAR(255),
    image_source VARCHAR(100),
    image_license VARCHAR(100),
    illustration_style VARCHAR(100),
    references_json JSON,
    review_status ENUM('Draft', 'AI Generated', 'Under Review', 'Approved', 'Published') DEFAULT 'AI Generated',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_card_deck (deck_id),
    INDEX idx_card_topic (topic),
    FOREIGN KEY (deck_id) REFERENCES flashcard_decks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS flashcard_templates (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    background_color VARCHAR(20) NOT NULL,
    border_color VARCHAR(20) NOT NULL,
    text_color VARCHAR(20) NOT NULL,
    accent_color VARCHAR(20) NOT NULL,
    badge_bg VARCHAR(50) NOT NULL,
    badge_text VARCHAR(20) NOT NULL,
    font_family VARCHAR(50) DEFAULT 'Inter',
    layout_ratio VARCHAR(10) DEFAULT '3:4'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS flashcard_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    card_id VARCHAR(64) NOT NULL,
    user_id VARCHAR(64) NOT NULL,
    rating ENUM('Again', 'Hard', 'Good', 'Easy') NOT NULL,
    stability DECIMAL(8,2) DEFAULT 1.00,
    difficulty DECIMAL(8,2) DEFAULT 5.00,
    elapsed_days INT DEFAULT 0,
    scheduled_days INT DEFAULT 1,
    reps INT DEFAULT 1,
    lapses INT DEFAULT 0,
    state ENUM('New', 'Learning', 'Review', 'Relearning') DEFAULT 'Review',
    reviewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    next_review_at TIMESTAMP NULL,
    INDEX idx_review_card (card_id),
    INDEX idx_review_user (user_id),
    FOREIGN KEY (card_id) REFERENCES flashcards(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS study_sessions (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64) NOT NULL,
    deck_id VARCHAR(64) NOT NULL,
    cards_studied INT DEFAULT 0,
    study_time_seconds INT DEFAULT 0,
    again_count INT DEFAULT 0,
    hard_count INT DEFAULT 0,
    good_count INT DEFAULT 0,
    easy_count INT DEFAULT 0,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (deck_id) REFERENCES flashcard_decks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS flashcard_reports (
    id INT AUTO_INCREMENT PRIMARY KEY,
    card_id VARCHAR(64) NOT NULL,
    user_id VARCHAR(64),
    report_details TEXT NOT NULL,
    status ENUM('Pending', 'Reviewed', 'Resolved', 'Dismissed') DEFAULT 'Pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (card_id) REFERENCES flashcards(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 4. ARTIFICIAL INTELLIGENCE & LOGS
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS ai_providers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    provider_name VARCHAR(100) NOT NULL UNIQUE,
    provider_key VARCHAR(50) NOT NULL,
    model_name VARCHAR(100) NOT NULL,
    priority ENUM('Primary', 'Fallback', 'Secondary Fallback', 'Image Generator') DEFAULT 'Primary',
    is_active BOOLEAN DEFAULT TRUE,
    daily_quota_limit INT DEFAULT 1000,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ai_generation_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(64),
    provider_name VARCHAR(100) NOT NULL,
    model_name VARCHAR(100) NOT NULL,
    topic VARCHAR(255) NOT NULL,
    cards_requested INT DEFAULT 5,
    cards_generated INT DEFAULT 5,
    execution_time_ms INT DEFAULT 0,
    status ENUM('Success', 'Failed', 'Fallback Used') DEFAULT 'Success',
    error_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 5. QUIZZES & CHALLENGES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS quizzes (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    topic VARCHAR(191) NOT NULL,
    body_system VARCHAR(100) NOT NULL,
    difficulty ENUM('Beginner', 'Intermediate', 'Advanced', 'Medical Professional') DEFAULT 'Intermediate',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quiz_questions (
    id VARCHAR(64) PRIMARY KEY,
    quiz_id VARCHAR(64) NOT NULL,
    question TEXT NOT NULL,
    options_json JSON NOT NULL,
    correct_option_index INT NOT NULL,
    explanation TEXT NOT NULL,
    question_type VARCHAR(50) DEFAULT 'multiple-choice',
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS quiz_attempts (
    id VARCHAR(64) PRIMARY KEY,
    quiz_id VARCHAR(64) NOT NULL,
    user_id VARCHAR(64) NOT NULL,
    score INT NOT NULL,
    total_questions INT NOT NULL,
    percentage DECIMAL(5,2) NOT NULL,
    completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 6. CONTENT MANAGEMENT & BLOG
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS blog_categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_posts (
    id VARCHAR(64) PRIMARY KEY,
    slug VARCHAR(191) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    excerpt TEXT,
    content LONGTEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    author VARCHAR(100) DEFAULT 'Anatomy Lab AI Editorial Team',
    author_role VARCHAR(100) DEFAULT 'Medical Content Specialist',
    read_time VARCHAR(20) DEFAULT '5 min read',
    image_url VARCHAR(500),
    tags_json JSON,
    references_json JSON,
    topic_to_generate VARCHAR(191),
    status ENUM('Draft', 'Under Review', 'Approved', 'Published') DEFAULT 'Published',
    published_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_blog_slug (slug),
    INDEX idx_blog_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS faqs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category VARCHAR(100) DEFAULT 'General',
    display_order INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 7. COURSES & DIGITAL RESOURCES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS courses (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    level VARCHAR(50) DEFAULT 'Intermediate',
    duration VARCHAR(50) DEFAULT '8 Hours',
    instructor VARCHAR(100) DEFAULT 'Anatomy Lab AI Faculty',
    price VARCHAR(20) DEFAULT '$49',
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS digital_resources (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    format VARCHAR(50) DEFAULT 'PDF',
    action_route VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ---------------------------------------------------------------------
-- 8. ADMINISTRATION & CONTACT MESSAGES
-- ---------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(191) NOT NULL,
    category VARCHAR(100) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    status ENUM('New', 'Read', 'Replied', 'Archived') DEFAULT 'New',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS website_settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value TEXT NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Record Version
INSERT INTO db_version (version, description) VALUES ('1.0.0', 'Initial Anatomy Lab AI Production Schema');

SET FOREIGN_KEY_CHECKS = 1;
