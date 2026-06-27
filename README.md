# The Glorious Gym — Render Deployment (v2)

Includes: Tips page, Join Now WhatsApp modal, floating WhatsApp button, contact form → Gmail via Nodemailer.

## Deploy on Render via GitHub

1. Push this folder to a GitHub repo
2. Go to render.com → **New** → **Web Service** → connect your repo
3. Render reads `render.yaml` automatically — confirm:
   - **Build:** `npm install && npm run build`
   - **Start:** `npm start`
4. Add Environment Variables in Render dashboard:

| Variable | Value |
|---|---|
| `EMAIL_USER` | Your Gmail address |
| `EMAIL_PASS` | Gmail App Password (see below) |

5. Click **Create Web Service** — live in ~3 minutes

## Gmail App Password Setup

1. Enable 2-Step Verification on your Google account
2. Go to myaccount.google.com → Security → **App passwords**
3. Generate one for "Mail" → copy the 16-character code
4. Use that as `EMAIL_PASS` (NOT your regular Gmail password)

## Local Testing

```bash
npm install
npm run build
EMAIL_USER=you@gmail.com EMAIL_PASS=yourapppassword npm start
```
