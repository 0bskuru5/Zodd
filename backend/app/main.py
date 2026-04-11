from fastapi import FastAPI

app = FastAPI(title="Zodd Security Platform", version="0.1.0")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/")
def root():
    return {"message": "Zodd Security Platform API"}
