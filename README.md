# Tkachenko CV

A containerized portfolio and CV for Kirill Tkachenko, with a React frontend, a Node.js/TypeScript API, MongoDB match summaries, and Caddy as the reverse proxy.

## Project layout

```text
backend/      Express API, Claude integration, and MongoDB model
frontend/     React + TypeScript CV and AI job matcher
caddy/        Reverse proxy configuration
docker-compose.yml
.env.example
README.md
```

## Run locally with Docker Compose

Requirements: Docker Desktop (or Docker Engine with Compose) and an Anthropic API key.

In PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and set `ANTHROPIC_API_KEY` to your own key. Do not commit `.env`.

```powershell
docker compose up --build -d
docker compose ps
```

Open [https://localhost](https://localhost). Caddy uses a local certificate for localhost, which browsers may ask you to trust.

Useful endpoints:

- `/api/health` — API and database health
- `/ai-match` — AI job description fit analysis
- `/api/match` — match API (POST JSON `{ "jobDescription": "..." }`)

Stop the containers with `docker compose down`. Persistent MongoDB and Caddy data are stored in named Docker volumes.

## Build services independently

```powershell
cd backend
npm ci
npm run build

cd ..\frontend
npm ci
npm run build
```

The frontend development server proxies `/api` to `http://localhost:4000`; start the backend separately when developing outside Docker.

## Runtime configuration

`.env.example` documents:

- `ANTHROPIC_API_KEY` — server-side Claude API key
- `DOMAIN_NAME` — Caddy site address (`localhost` by default)
- `ALLOWED_ORIGIN` — allowed browser origin

MongoDB is attached only to the internal Docker network and is not published to the host. Its WiredTiger cache is capped at 0.25 GB for small servers.
