"""Esqueleto del servicio de compras; las operaciones se desarrollarán en P6."""

from typing import Any

from fastapi import FastAPI, HTTPException

app = FastAPI(title="Llamachat: servicio de compras inicial")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/purchases")
def create_purchase() -> dict[str, str]:
    raise HTTPException(status_code=501, detail="Compra pendiente de implementar")


@app.get("/purchases/{purchase_id}")
def get_purchase(purchase_id: str) -> dict[str, Any]:
    raise HTTPException(status_code=501, detail="Consulta pendiente de implementar")
