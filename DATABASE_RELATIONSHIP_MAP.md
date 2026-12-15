# Database Relationship Map & Entity-Relationship Model

This document maps all entity relationships, foreign key constraints, and deletion rules across **Anatomy Lab AI**.

---

## 1. Visual Entity Relationship Model

```
       ┌───────────────┐
       │     users     │
       └───────┬───────┘
               │ 1
               │
               │ N
       ┌───────▼───────┐             ┌─────────────────────┐
       │flashcard_decks├─── 1 ─── N ─┤    flashcards       │
       └───────────────┘             └──────────┬──────────┘
                                                │ N
                                                │
                                                │ 1
                                     ┌──────────▼──────────┐
                                     │ anatomy_structures  │
                                     └──────────┬──────────┘
                                                │ 1
                                                │
                                                │ N
                                     ┌──────────▼──────────┐
                                     │anatomical_          │
                                     │  illustrations      │
                                     └─────────────────────┘
```

---

## 2. Key Foreign Key Constraint Rules

| Parent Table | Child Table | Foreign Key Column | On Delete Action | On Update Action |
| :--- | :--- | :--- | :--- | :--- |
| `users` | `flashcard_decks` | `user_id` | `SET NULL` | `CASCADE` |
| `flashcard_decks` | `flashcards` | `deck_id` | `CASCADE` | `CASCADE` |
| `flashcards` | `flashcard_reviews` | `card_id` | `CASCADE` | `CASCADE` |
| `users` | `flashcard_reviews` | `user_id` | `CASCADE` | `CASCADE` |
| `anatomy_structures` | `anatomical_illustrations` | `structure_id` | `SET NULL` | `CASCADE` |
| `quizzes` | `quiz_questions` | `quiz_id` | `CASCADE` | `CASCADE` |
| `quizzes` | `quiz_attempts` | `quiz_id` | `CASCADE` | `CASCADE` |
| `users` | `quiz_attempts` | `user_id` | `CASCADE` | `CASCADE` |
| `users` | `user_profiles` | `user_id` | `CASCADE` | `CASCADE` |
