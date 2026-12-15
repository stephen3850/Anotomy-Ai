# Anatomy Lab AI — AI-Powered Human Anatomy Flashcard Platform

**Anatomy Lab AI** is a complete, production-ready, scalable AI-powered human anatomy learning website designed for medical, nursing, and healthcare students.

---

## Key Features

- **AI Flashcard Generator**: Generate structured anatomy flashcards for any human anatomy or physiology topic (Brachial plexus, Coronary arteries, Cranial nerves, Nephron, etc.) using Gemini API.
- **Interactive Spaced Repetition (FSRS)**: Study flashcards with card flip physics, audio pronunciation, timer, and difficulty buttons (`Again`, `Hard`, `Good`, `Easy`) powered by the FSRS algorithm.
- **Canva-Style Visual Flashcard Studio**: Customize card layouts, colors, typography, watermark, and SVG anatomical pointers across 12 premium design templates.
- **Multi-Format Deck Exporter**: Export decks as PNG images, printable A4 PDF sheets, Anki CSV (`.csv`), and Quizlet TSV (`.tsv`).
- **Short-Form Video Generator**: Transform flashcard decks into vertical 9:16 short video clips for TikTok and Instagram Reels with animated countdowns.
- **Interactive 3D Anatomy Explorer**: 360° Three.js viewport for inspecting anatomical structures and generating flashcard decks.
- **Anatomy Encyclopedia & Quizzes**: Explore all 11 body systems and take practice quizzes with 1-click flashcard generation from missed questions.
- **Administration & Medical Review Queue**: Workflow transitions (`Draft` → `AI Generated` → `Under Review` → `Approved` → `Published`), API cost tracking, and reported inaccuracy management.

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, TanStack Query, Zustand, Three.js, React Three Fiber, Recharts, Lucide Icons.
- **Backend**: PHP 8.2 RESTful API, MySQL database, PDO prepared statements, Gemini API provider.
- **Hosting**: Hostinger Apache web server (`.htaccess` SPA rewrite rules).

---

## Quick Start (Frontend Development)

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`.

---

## Production Build

```bash
cd frontend
npm run build
```

Upload the generated `frontend/dist/` assets to Hostinger `public_html/`.
