# Mews Rate Checker

Live room availability and rate checker powered by the Mews Booking Engine API.

## Deploy to Railway in 3 steps

### 1. Push to GitHub
Create a new GitHub repo and upload all these files (keep the folder structure).

### 2. Connect to Railway
1. Go to [railway.app](https://railway.app) and sign up (free, no credit card)
2. Click **New Project → Deploy from GitHub repo**
3. Select your repo — Railway auto-detects Node.js

### 3. Get your public URL
In your Railway project: **Settings → Networking → Generate Domain**

You'll get a URL like: `https://mews-rate-checker.up.railway.app`

---

## Environment variables (optional)

If you want to change the hotel token without editing code, set in Railway's Variables tab:

| Variable   | Value                                    |
|------------|------------------------------------------|
| `HOTEL_ID` | `d7de8bf1-aa38-4c24-86d8-836f8d91e7e3` |

---

## Local development

```bash
npm install
npm start
# Open http://localhost:3031
```

## Project structure

```
mews-rate-checker/
├── server.js          # Express server + Mews API proxy
├── package.json       # Dependencies
├── railway.json       # Railway deployment config
└── public/
    └── index.html     # Full frontend app
```
