"""Esqueleto del futuro gestor de peticiones; aún no procesa conversaciones."""

from fastapi import FastAPI

app = FastAPI(title="Llamachat: gestor de peticiones inicial")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
