Got it — here's a more human, natural version:

---

# AI SEO Audit Tool

I built this because I wanted to combine my SEO knowledge with my dev skills into something actually useful. You paste a website URL, hit a button, and get back a full SEO report — scores, issues, and an AI-written fix list.

---

## What it does

- Crawls any website and checks SEO basics
- Pulls performance scores from Google
- Uses AI to write a simple improvement plan
- Shows everything in a clean dashboard with charts

---

## Files and what they do

**Backend**
- `server.ts` — the main server, handles the `/api/audit` request
- `crawler.ts` — visits the URL and reads the HTML (title, headings, images, etc.)
- `seoChecks.ts` — my custom SEO rules (is there a title? meta description? HTTPS?)
- `pageSpeed.ts` — asks Google how fast the page loads
- `aiReport.ts` — sends all the data to OpenAI and gets back a written report
- `types.ts` — TypeScript interfaces shared across files

**Frontend**
- `App.tsx` — the input form and main layout
- `AuditResults.tsx` — shows the chart, checklist, and AI recommendations
- `types.ts` — same interfaces mirrored for the frontend

---

## Before you run it — you need 2 API keys and add that in .env file 

### OpenAI key (for the AI report)
1. Go to https://platform.openai.com/api-keys
2. Sign in and click **Create new secret key**
3. Copy it — looks like `sk-...`
4. Add a payment method at https://platform.openai.com/account/billing (very cheap, fractions of a cent per audit)

### Google PageSpeed key (for performance scores)
1. Go to https://console.cloud.google.com
2. In the left menu click **Library**
3. Search **PageSpeed Insights API** and click **Enable**
4. Go to **Credentials** → **Create credentials** → **API key**
5. Click the key → under API restrictions → select **PageSpeed Insights API** → Save
6. Copy the key

---

## How to run it

### Backend
```bash
cd backend
npm install
```

Create a file called `.env` inside the `backend` folder:
```
OPENAI_API_KEY=paste_your_openai_key_here
GOOGLE_PAGESPEED_API_KEY=paste_your_google_key_here
PORT=3001
```

Then start it:
```bash
npm run dev
```

You'll see `Server running on port 3001` — keep this terminal open.

### Frontend (open a new terminal)
```bash
cd frontend
npm install
npm run dev
```

Go to `http://localhost:5173` in your browser.

---

## How to use it

1. Both terminals must be running
2. Type a website URL in the box
3. Click **Run Audit**
4. Wait about 15-30 seconds (Google's speed test takes a moment)
5. Results show up below — scores, checklist, and the AI report

---
