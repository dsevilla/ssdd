"""Esqueleto del servicio de compras; las operaciones se desarrollarán en P6."""

from fastapi import FastAPI, HTTPException

app = FastAPI(title="Llamachat: servicio de compras inicial")


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/purchases")
def create_purchase():
    raise HTTPException(status_code=501, detail="Compra pendiente de implementar")


@app.get("/purchases/{purchase_id}")
def get_purchase(purchase_id: str):
    raise HTTPException(status_code=501, detail="Consulta pendiente de implementar")
