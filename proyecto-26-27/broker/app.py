"""Esqueleto del futuro gestor de peticiones; aún no procesa conversaciones."""

from fastapi import FastAPI

app = FastAPI(title="Llamachat: gestor de peticiones inicial")


@app.get("/health")
def health():
    return {"status": "ok"}
