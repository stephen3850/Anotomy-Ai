-- Anatomy Lab AI MySQL Database Schema
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(191) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    role ENUM('Student', 'Educator', 'Content Reviewer', 'Administrator') DEFAULT 'Student',
    plan ENUM('Free', 'Pro', 'Creator', 'Institutional') DEFAULT 'Free',
    generation_quota_used INT DEFAULT 0,
    generation_quota_limit INT DEFAULT 10,
    streak_days INT DEFAULT 0,
    last_active_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS anatomy_systems (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon VARCHAR(50)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS anatomy_structures (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(191) NOT NULL,
    latin_name VARCHAR(191),
    system_name VARCHAR(100) NOT NULL,
    region VARCHAR(100),
    description TEXT,
    location TEXT,
    primary_function TEXT,
    clinical_significance TEXT,
    innervation VARCHAR(255),
    blood_supply VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS flashcard_decks (
    id VARCHAR(64) PRIMARY KEY,
    user_id VARCHAR(64),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    topic VARCHAR(191) NOT NULL,
    body_system VARCHAR(100) NOT NULL,
    difficulty VARCHAR(50) DEFAULT 'Intermediate',
    card_count INT DEFAULT 0,
    is_public BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS flashcards (
    id VARCHAR(64) PRIMARY KEY,
    deck_id VARCHAR(64) NOT NULL,
    title VARCHAR(255),
    topic VARCHAR(191) NOT NULL,
    body_system VARCHAR(100) NOT NULL,
    category VARCHAR(100),
    difficulty VARCHAR(50),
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
    review_status ENUM('Draft', 'AI Generated', 'Under Review', 'Approved', 'Published') DEFAULT 'AI Generated',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (deck_id) REFERENCES flashcard_decks(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
