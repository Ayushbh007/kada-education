# Kada Education — Auth Backend (FastAPI + PostgreSQL)

Lightweight Python authentication service for Kada Education. Handles signup, login (with email or phone + password), login timestamp tracking, and link-based password resets.

## Why `backend/` Lives Here
- **Zero impact on Vercel:** Vercel only builds the SvelteKit frontend (`src/`, `static/`, `package.json`, `svelte.config.js`).
- **One repository:** Frontend and backend stay versioned together.
- **Simple deployment:** Render and Railway both let you set `backend` as the Root Directory when deploying from this repo.

## Database Tables
- `users`: `id`, `full_name`, `email` (unique), `phone`, `password_hash`, `created_at`, `last_login_at`
- `login_logs`: `id`, `user_id`, `email`, `phone`, `logged_in_at`, `ip_address`, `user_agent`
- `password_reset_tokens`: `id`, `user_id`, `token_hash` (SHA-256), `expires_at`, `used_at`, `created_at`

## Local Setup

```bash
cd backend
py -3.12 -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Interactive API docs will be available at `http://127.0.0.1:8000/docs`.

By default, `.env.example` uses local SQLite (`kada_auth.db`) so you can run it immediately. When no `RESEND_API_KEY` or `SMTP_HOST` is set, password reset links are printed to the server terminal.

## Production Deployment

1. **PostgreSQL (Neon or Supabase)**
   - Create a free database and copy its connection string.
   - Format it as `postgresql+psycopg://USER:PASSWORD@HOST/DBNAME?sslmode=require` (standard `postgres://` and `postgresql://` URLs are also auto-normalized).

2. **FastAPI Backend (Render or Railway)**
   - Connect this GitHub repo and set **Root Directory** to `backend`.
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
   - Environment variables:
     - `DATABASE_URL` — your Postgres URL
     - `JWT_SECRET` — a long random secret (e.g. `python -c "import secrets; print(secrets.token_urlsafe(48))"`)
     - `FRONTEND_URL` — your Vercel site URL (e.g. `https://kadaeducation.com`)
     - `CORS_ORIGINS` — comma-separated allowed origins
     - `EMAIL_FROM` — sender address (e.g. `Kada Education <no-reply@kadaeducation.com>`)
     - `RESEND_API_KEY` (recommended) **or** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`

3. **SvelteKit Frontend (Vercel)**
   - Add `AUTH_API_URL` pointing to your deployed backend URL (e.g. `https://kada-auth.onrender.com`).
   - Redeploy so `/login`, `/signup`, `/forgot-password`, `/reset-password`, and `/Compare/*` route protection use the live backend.
