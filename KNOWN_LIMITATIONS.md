# Known Limitations & Hostinger Shared Hosting Notes — Anatomy Lab AI

This document details current operational limitations, browser dependencies, and Hostinger shared web hosting configuration notes.

---

## 1. Hosting & Server Infrastructure

- **Hostinger Shared Hosting Constraints**: Standard Hostinger cPanel shared hosting accounts do not allow long-running persistent Node.js background processes or custom FFmpeg server binaries.
- **Solution Implemented**:
  - The video generator uses in-browser HTML Canvas + Web Audio + MediaRecorder API to compile playable WebM/MP4 short clips directly on the client.
  - Bulk flashcard generation uses lightweight bounded PHP batch jobs compatible with Hostinger HTTP execution timeouts.

---

## 2. External API Dependencies

- **Gemini API Rate Limits**: Free tier Gemini API keys permit up to 15 Requests Per Minute (RPM).
- **Demonstration Fallback**: When API keys are exhausted or unconfigured, the application seamlessly switches to the Demonstration Engine.

---

## 3. Browser Compatibility Notes

- **Text-to-Speech Pronunciation**: Relies on browser-native `window.speechSynthesis`. Voice availability varies across operating systems and browsers.
- **MediaRecorder Format**: Chromium browsers output WebM/VP9 videos, whereas Safari outputs MP4/H.264 clips.
