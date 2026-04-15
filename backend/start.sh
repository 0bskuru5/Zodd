#!/bin/bash
export DATABASE_URL=postgresql://zodd:changeme@localhost:5432/zodd
export REDIS_URL=redis://localhost:6379/0
export SECRET_KEY=change-this-to-a-long-random-secret
export ZAP_API_KEY=change-this-zap-api-key
export MOBSF_API_KEY=change-this-mobsf-api-key
exec uvicorn app.main:app --host 0.0.0.0 --port 8000