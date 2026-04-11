# Zodd — Security Orchestration Platform

An open-source platform that runs 7 security tools against a GitHub repo or uploaded files, stores results in PostgreSQL, and exposes a REST API for scan submission and retrieval.

---

## Tools

| Tool | Purpose |
|------|---------|
| OWASP ZAP | Web application scanning |
| MobSF | Mobile application analysis |
| Trivy | Container & dependency vulnerability scanning |
| Semgrep | Static code analysis |
| npm audit | Node.js dependency audit |
| Docker Bench | Docker host/config security checks |
| hadolint | Dockerfile linting |

---

## Stack

```
backend/    FastAPI REST API + Celery worker (Python 3.11)
frontend/   React dashboard (nginx)
postgres    Scan metadata & results
redis       Celery broker & result cache
zap         OWASP ZAP daemon (internal :8080)
mobsf       MobSF API server (internal :8000)
```

---

## Quick Start

**1. Clone and configure**

```bash
git clone https://github.com/your-org/zodd.git
cd zodd
cp .env.example .env
# Edit .env and fill in real values
```

**2. Start the stack**

```bash
docker compose up --build -d
```

Or use the helper script:

```bash
chmod +x scripts/start.sh
./scripts/start.sh
```

**3. Access**

- API: `http://localhost:8000`
- Dashboard: `http://localhost:80`
- API docs: `http://localhost:8000/docs`

---

## Environment Variables

Copy `.env.example` to `.env` and set the following:

| Variable | Description |
|----------|-------------|
| `POSTGRES_DB` | Database name |
| `POSTGRES_USER` | Database username |
| `POSTGRES_PASSWORD` | Database password |
| `DATABASE_URL` | Full SQLAlchemy connection string |
| `REDIS_URL` | Redis connection string for Celery |
| `SECRET_KEY` | FastAPI JWT/session signing key |
| `ZAP_API_KEY` | OWASP ZAP REST API key |
| `MOBSF_API_KEY` | MobSF REST API key |

---

## Project Structure

```
zodd/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py         # FastAPI app + /health endpoint
│       ├── config.py       # Settings from .env
│       ├── celery_app.py   # Celery instance
│       └── tasks.py        # Scan task definitions
├── frontend/
│   ├── Dockerfile          # Multi-stage Node → nginx build
│   └── nginx.conf          # Reverse proxy + SPA routing
├── scripts/
│   └── start.sh
├── docker-compose.yml
├── .env.example
└── .gitignore
```

---

## Services & Ports

| Service | Host Port | Notes |
|---------|-----------|-------|
| backend | 8000 | REST API |
| frontend | 80 | React dashboard |
| postgres | — | Internal only |
| redis | — | Internal only |
| zap | — | Internal only (:8080) |
| mobsf | — | Internal only (:8000) |

---

## Health Checks

All services define Docker health checks. The worker waits for postgres, redis, zap, and mobsf to be healthy before starting.

```bash
# Check service health
docker compose ps
```

---

## License

MIT
