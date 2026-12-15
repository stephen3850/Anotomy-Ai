# Anatomy Lab AI — Free Multi-Provider AI Setup Guide

This guide explains how to configure free-tier AI providers (**Google Gemini**, **Groq**, **OpenRouter**, **Cloudflare Workers AI**) for **Anatomy Lab AI**.

---

## 1. Provider Overview & Free-Tier Quotas

| Provider | Purpose | Free Quota | Model | Signup Link |
| :--- | :--- | :--- | :--- | :--- |
| **Google Gemini API** | Primary Text & JSON | 15 Requests/Min (Free) | `gemini-1.5-flash` | [aistudio.google.com](https://aistudio.google.com/) |
| **Groq API** | Fallback Text (Ultra-fast) | 30 Requests/Min (Free) | `llama3-8b-8192` | [console.groq.com](https://console.groq.com/) |
| **OpenRouter API** | Secondary Fallback | Free-tier Models | `meta-llama/llama-3-8b-instruct:free` | [openrouter.ai](https://openrouter.ai/) |
| **Cloudflare Workers AI** | Image Generation | 10,000 Neurons/day (Free) | `@cf/black-forest-labs/flux-1-schnell` | [dash.cloudflare.com](https://dash.cloudflare.com/) |

---

## 2. Step-by-Step API Key Configuration

### Step 1: Google Gemini API (Primary Text)
1. Visit [Google AI Studio](https://aistudio.google.com/) and click **Get API key**.
2. Copy your key and add it to your `.env` file:
   ```env
   GEMINI_API_KEY=AIzaSy...your_gemini_api_key
   GEMINI_MODEL=gemini-1.5-flash
   ```

### Step 2: Groq API (Primary Fallback)
1. Visit [Groq Console](https://console.groq.com/) and click **Create API Key**.
2. Add it to your `.env` file:
   ```env
   GROQ_API_KEY=gsk_...your_groq_api_key
   GROQ_MODEL=llama3-8b-8192
   ```

### Step 3: OpenRouter API (Secondary Fallback)
1. Visit [OpenRouter Keys](https://openrouter.ai/keys) and create a free API key.
2. Add it to your `.env` file:
   ```env
   OPENROUTER_API_KEY=sk-or-v1-...your_openrouter_api_key
   OPENROUTER_MODEL=meta-llama/llama-3-8b-instruct:free
   ```

### Step 4: Cloudflare Workers AI (Image Generator)
1. Visit [Cloudflare Dashboard](https://dash.cloudflare.com/) -> **Workers & Pages** -> **AI**.
2. Copy your **Account ID** and create an **API Token** with Workers AI read/write permission.
3. Add to your `.env` file:
   ```env
   CLOUDFLARE_ACCOUNT_ID=your_account_id
   CLOUDFLARE_API_TOKEN=your_api_token
   CLOUDFLARE_IMAGE_MODEL=@cf/black-forest-labs/flux-1-schnell
   ```

---

## 3. Automatic Provider Fallback Strategy

```
[Request Flashcards]
       │
       ▼
1. Gemini API ──(Success)──> Return Structured Deck
       │ (Quota / Error)
       ▼
2. Groq API ────(Success)──> Return Structured Deck
       │ (Quota / Error)
       ▼
3. OpenRouter ──(Success)──> Return Structured Deck
       │ (All Unavailable)
       ▼
Demonstration Engine Fallback
```

---

## 4. Testing Gateway Connections

Log into your Anatomy Lab AI **Admin Dashboard** (`/admin`), switch to the **AI Gateway Settings** tab, and click **Test Connection** for any provider.
