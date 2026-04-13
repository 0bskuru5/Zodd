from fastapi import FastAPI
from app.models import User, Scan  # noqa: F401 — register models with Base
from app.routers import auth, admin, users

app = FastAPI(title="Zodd Security Platform", version="0.1.0")

app.include_router(auth.router)
app.include_router(users.router)
app.include_router(admin.router)


@app.get("/health")
def health():
    return {"status": "ok"}
