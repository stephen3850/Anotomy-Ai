# Production Image Storage & Rendering Audit Report — Anatomy Lab AI

This report documents image storage paths, SVG/PNG rendering fixes, and media persistence for **Anatomy Lab AI** on Hostinger.

---

## 1. Root Cause Analysis of Blank Image Containers

- **Investigation**:
  - Image containers previously rendered blank/white because SVG vector diagrams from Wikimedia Commons used `object-cover` without a fixed viewbox, causing SVGs to scale off-screen or blend into transparent backgrounds.
  - No `onError` fallback was present to recover if a remote media URL encountered CORS or hotlink restrictions.

- **Applied Solution**:
  1. **SVG Container Styling**: Changed image styling to `max-h-full max-w-full object-contain` inside a white padded background container (`bg-white p-3 border rounded-2xl flex items-center justify-center h-48`).
  2. **Image Error Recovery**: Added `onError` fallback handlers in `VisualFlashcard.tsx` and `GeneratePage.tsx`. If an image URL fails to load, the card gracefully renders an honest **Illustration Unavailable** state with an interactive **Retry Illustration** button.

---

## 2. Persistent Storage Directories

- **Production Storage Path**: `./storage/images/`
- **Permissions**: `0755` (PHP write permission enabled)
- **HTTPS & Relative Paths**: All relative storage paths resolve via root relative URLs (`/storage/images/cf_img_xxx.png`).
