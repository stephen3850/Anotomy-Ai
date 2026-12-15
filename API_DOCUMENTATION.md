# REST API Documentation — Anatomy Lab AI

Base API URL: `/api/v1`

---

## Endpoints

### 1. Flashcard Generation

- **URL**: `/flashcards/generate`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "topic": "Brachial plexus",
    "bodySystem": "Nervous",
    "cardCount": 10,
    "difficulty": "Intermediate",
    "questionFormat": "Anatomical Identification",
    "generateIllustrations": true,
    "includeClinicalRelevance": true
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "deck": {
      "id": "deck-1710000000",
      "title": "Brachial plexus Flashcards",
      "cardCount": 10,
      "cards": [ ... ]
    }
  }
  ```

---

### 2. System Status & Health Check

- **URL**: `/`
- **Method**: `GET`
- **Response**:
  ```json
  {
    "status": "online",
    "message": "Anatomy Lab AI Backend REST API v1 Running",
    "timestamp": "2025-01-15T12:00:00Z"
  }
  ```
