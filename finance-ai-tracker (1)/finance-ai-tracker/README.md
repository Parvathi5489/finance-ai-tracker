# Finance AI Tracker — Full Stack Assignment

This repository implements the assignment requirements:
- Google OAuth login (frontend via Google Identity Services; backend verifies ID token and issues JWT).
- AI-powered natural-language transaction parsing (OpenAI; regex fallback if no API key).
- Dashboard with summary cards, category pie chart, and monthly trend line chart.
- Full CRUD for transactions with per-user data isolation.
- MongoDB for persistence with Mongoose.
- TailwindCSS UI with light/dark mode toggle.
- RESTful backend with proper endpoints and JWT-based session.

## Monorepo Structure
```
finance-ai-tracker/
├── frontend/              # React + Vite + Tailwind + Recharts
├── backend/               # Node + Express + MongoDB + JWT + Google Verify
├── docs/                  # Screenshots, extra docs
├── README.md              # This file
├── .env.example           # Root env pointers
└── package.json           # Convenience scripts
```

## Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Google OAuth Client ID (Web) — add authorized origin to frontend dev server
- (Optional) OpenAI API key for better parsing

## Quick Start (Local)
1. **Clone & install**
   ```bash
   # backend
   cd backend
   cp .env.example .env
   npm install
   # set MONGODB_URI, JWT_SECRET, GOOGLE_CLIENT_ID, OPENAI_API_KEY in .env
   npm run dev
   ```
   The backend runs at `http://localhost:5000`.

2. **Start frontend**
   ```bash
   cd ../frontend
   cp .env.example .env
   npm install
   # set VITE_API_BASE to your backend URL and VITE_GOOGLE_CLIENT_ID
   npm run dev
   ```
   The frontend runs at `http://localhost:5173`.

3. **Login**
   - Click "Sign in with Google".
   - Backend verifies ID token, issues JWT; all further API calls use the JWT.

4. **Test AI Parse**
   - Try: `Coffee at Starbucks $6.50`, `Got paid $3500 salary today`, `Spent 45 dollars on gas at Shell`.

## Required API Endpoints (Implemented)
- `POST /auth/google` — verify Google ID token, issue JWT
- `POST /auth/refresh` — issue a fresh JWT
- `POST /auth/logout` — stateless logout
- `GET  /auth/profile` — current user
- `POST /api/transactions/parse`
- `POST /api/transactions`
- `GET  /api/transactions` (filters supported)
- `PUT  /api/transactions/:id`
- `DELETE /api/transactions/:id`
- `GET  /api/analytics/summary`
- `GET  /api/analytics/categories`
- `GET  /api/analytics/trends`

## Replit Notes
- Create **two Repls**: one for `backend`, one for `frontend`.
- In frontend `.env`, set `VITE_API_BASE` to your backend Replit URL.
- Add your Replit frontend URL to Google OAuth **Authorized JavaScript origins**.

## Environment Variables
- See `backend/.env.example` and `frontend/.env.example`.
- Root `.env.example` lists keys used across the app.

## Docs
Place screenshots in `docs/` before submitting.

---

**Tip**: If you don’t provide `OPENAI_API_KEY`, the parser gracefully falls back to a regex-based parser.
