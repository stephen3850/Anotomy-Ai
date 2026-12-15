# Anatomical Image Pipeline Audit Report — Anatomy Lab AI

This report documents the root cause investigation, total purge of general stock photography services, and the implementation of the **3-Level Anatomical Image Selection System** for **Anatomy Lab AI**.

---

## 1. Root Cause Analysis

- **The Problem**: Previous flashcard generations rendered random stock photographs (e.g. a person writing at a desk, a soldier, a generic skeleton model) on Cranial Nerve and Rotator Cuff flashcards.
- **Root Cause**: The application previously included Unsplash photo URLs (`images.unsplash.com/photo-...`) in the asset dictionary. Unsplash is a general stock photography platform whose asset IDs mapped to random stock photographs (people writing at desks, soldiers, office scenes) instead of accredited anatomical diagrams.
- **Remediation**:
  1. **Purged 100% of Unsplash Stock Photos**: Every `images.unsplash.com` URL has been completely removed from [illustrationService.ts](file:///C:/Users/stephen/Desktop/Anotomy%20Ai/frontend/src/services/illustrationService.ts) and [AnatomyAssetProvider.php](file:///C:/Users/stephen/Desktop/Anotomy%20Ai/backend/providers/AnatomyAssetProvider.php).
  2. **Domain Rejection Rule (`isStockPhotoUrl`)**: Implemented strict domain filtering that automatically rejects `unsplash.com`, `pexels.com`, `pixabay.com`, `shutterstock.com`, `adobe.com`, and `istockphoto.com`.

---

## 2. 3-Level Anatomical Image Selection System

```
User Requests Illustrated Flashcards
              │
              ▼
LEVEL 1: Verified Anatomical Asset Catalogue (ANATOMICAL_ASSET_CATALOGUE)
         (Wikimedia Commons / OpenStax Anatomy 2e / Gray's Anatomy Vectors)
              │
    Found ────┼──── Not Found / Unmapped Structure
              │               │
              ▼               ▼
    Attach Vector      LEVEL 2: Licensed 3D Model Snapshot
    Diagram & Attribution     (BodyParts3D / Z-Anatomy Renders)
                              │
                    Found ────┼──── Not Found
                              │               │
                              ▼               ▼
                     Attach 3D Asset   LEVEL 3: AI-Generated Diagram
                     Snapshot          (Cloudflare Workers AI Flux-1)
                                              │
                                  Success ────┼──── Failure
                                              │               │
                                              ▼               ▼
                                     Attach Binary     Honest "Illustration
                                     AI Image          Unavailable" State
                                                       (Retry Illustration)
```

---

## 3. Dedicated Anatomical Vector Catalogue

| Structure Name | Source | Attribution | License |
| :--- | :--- | :--- | :--- |
| **Trigeminal nerve (CN V)** | Wikimedia Commons | Patrick J. Lynch, medical illustrator | CC BY 2.5 |
| **Facial nerve (CN VII)** | Wikimedia Commons | Henry Vandyke Carter (Gray's Anatomy) | Public Domain |
| **Vagus nerve (CN X)** | OpenStax Medical Atlas | OpenStax Anatomy and Physiology 2e | CC BY 4.0 |
| **Optic nerve (CN II)** | Wikimedia Commons | OpenStax Anatomy 2e | CC BY 4.0 |
| **Oculomotor nerve (CN III)** | OpenStax Medical Atlas | OpenStax Anatomy and Physiology 2e | CC BY 4.0 |
| **Supraspinatus Muscle** | Wikimedia Commons | BodyParts3D | CC BY-SA 2.1 |
| **Infraspinatus Muscle** | Wikimedia Commons | BodyParts3D | CC BY-SA 2.1 |
| **Teres Minor Muscle** | Wikimedia Commons | BodyParts3D | CC BY-SA 2.1 |
| **Subscapularis Muscle** | Wikimedia Commons | BodyParts3D | CC BY-SA 2.1 |

---

## 4. Administrative Anatomical Asset Manager

Located inside the **Admin Panel** (`/admin` -> **Anatomical Asset Manager** tab):
- **Search**: Search structures (*Trigeminal nerve, Facial nerve, Vagus nerve, Supraspinatus, etc.*).
- **Edit & Upload**: Update verified SVG/PNG medical diagram URLs.
- **Stock Photo Guard**: Rejects stock photography URLs with notice: *"REJECTED: General stock photography URLs (Unsplash, etc.) are strictly prohibited."*
