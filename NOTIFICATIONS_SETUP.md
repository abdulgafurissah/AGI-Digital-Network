# Free Email + Open-WA WhatsApp Setup

When a visitor submits `/contact`, `POST /api/leads` automatically:
1. Saves the booking to **Admin Leads Inbox** (`/admin`)
2. Sends an **Email** (via your chosen 100% free API)
3. Sends a **WhatsApp** message (via Open-WA)

---

## 1. 100% Free Email API (Pick One)

### Option A: Brevo (Recommended — 300 emails/day free forever)
1. Create a free account at `https://www.brevo.com`.
2. Go to **SMTP & API -> API Keys** and generate an API key.
3. Add to `.env.local`:
```env
LEAD_NOTIFY_EMAIL=your-email@gmail.com
BREVO_SENDER_EMAIL=your-verified-sender@gmail.com
BREVO_API_KEY=xkeysib-...
```

### Option B: Web3Forms (100% free, zero setup)
1. Get a free access key at `https://web3forms.com` using your email.
2. Add to `.env.local`:
```env
LEAD_NOTIFY_EMAIL=your-email@gmail.com
WEB3FORMS_ACCESS_KEY=your-access-key
```

---

## 2. WhatsApp via Open-WA (`https://open-wa.org/`)

1. Start Open-WA locally or on your VPS and scan the WhatsApp QR code once:
```bash
npx @open-wa/wa-automate --port 8002 -k my-secret-key
```

2. Add to `.env.local`:
```env
OPENWA_API_URL=http://localhost:8002
OPENWA_API_KEY=my-secret-key
OPENWA_TO=233XXXXXXXXX
```
*(Use your WhatsApp number in international format without `+`, e.g., `233241234567`. If you use Open-WA's multi-session gateway, also set `OPENWA_SESSION_ID=...`.)*

3. Restart the Next.js server after editing `.env.local`.
