from fastapi import FastAPI

app = FastAPI(title="Llamachat: backend inicial")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/api/info")
def info():
    return {"mensaje": "Backend inicial disponible"}
