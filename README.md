# nealdes.ai

Personal site for Neal Desai. Built with Next.js (static export) + FastAPI, deployed as a single Render Web Service.

---

## Stack

- **Frontend:** Next.js 14 App Router, static export (`output: 'export'`)
- **Backend:** FastAPI + Uvicorn
- **Database:** PostgreSQL (Render managed)
- **Migrations:** Alembic
- **Deployment:** Single Render Web Service — FastAPI serves both API and static frontend

---

## Local Development

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL (local or remote)

### Setup

```bash
# Clone
git clone https://github.com/nbdinsights/nealdes.ai
cd nealdes.ai

# Backend
python -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt

# Frontend
cd frontend
npm install
cd ..

# Environment
cp .env.example .env
# Edit .env — set DATABASE_URL, ADMIN_TOKEN, etc.
```

### Run locally

**Frontend dev server:**
```bash
cd frontend
npm run dev
# → http://localhost:3000
```

**Backend:**
```bash
source .venv/bin/activate
# Run migrations
DATABASE_URL=<your-db-url> alembic upgrade head

# Start API
uvicorn backend.main:app --reload --port 8001
```

**Build frontend for production test:**
```bash
cd frontend
npm run build
# Output at frontend/out/
```

---

## Deployment — Render

### 1. Create the GitHub repo

```bash
gh repo create nbdinsights/nealdes.ai --public --source=. --push
```

### 2. Deploy to Render

Option A — via `render.yaml` (Blueprint):
1. Go to [render.com/dashboard](https://dashboard.render.com)
2. New → Blueprint → connect `nbdinsights/nealdes.ai`
3. Render reads `render.yaml` and creates the web service + Postgres database

Option B — manual web service:
1. New → Web Service → connect repo
2. **Runtime:** Python 3
3. **Build command:**
   ```
   pip install -r backend/requirements.txt && cd frontend && npm ci && npm run build && cp -r frontend/out backend/static
   ```
   > Note: from repo root, adjust path references accordingly
4. **Start command:** `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`
5. **Health check path:** `/api/health`

### 3. Set environment variables in Render

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Auto-set from linked Render Postgres |
| `ADMIN_TOKEN` | Set a secure random string |
| `RESEND_API_KEY` | Optional — for email forwarding of contact submissions |
| `CONTACT_RATE_LIMIT_PER_HOUR` | `3` (default) |
| `ALLOWED_ORIGINS` | `https://nealdes.ai` (set after domain is connected) |

### 4. Alembic migrations

Migrations run automatically on startup via `backend/main.py` lifespan hook. They can also be run manually:

```bash
DATABASE_URL=<render-db-url> alembic upgrade head
```

### 5. Custom domain

In Render dashboard → Settings → Custom Domains → add `nealdes.ai` + `www.nealdes.ai`. Update DNS at your registrar.

---

## Updating "Currently" Widget

The widget pulls live data from the database. Update it via the API:

```bash
curl -X PUT https://nealdes.ai/api/content/currently \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "reading": "Book you are reading",
    "building": "Thing you are building",
    "thinking": "Idea you are thinking about"
  }'
```

---

## Content Updates

See `content-inputs.md` for a guide to all placeholder content that needs to be replaced.

---

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/health` | None | Health check |
| `GET` | `/api/content/currently` | None | Get "Currently" widget data |
| `PUT` | `/api/content/currently` | Bearer token | Update "Currently" data |
| `POST` | `/api/contact` | None | Submit contact form |
