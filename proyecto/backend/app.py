from fastapi import FastAPI

app = FastAPI(title="Llamachat: backend inicial")


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/info")
def info() -> dict[str, str]:
    return {"mensaje": "Backend inicial disponible"}


@app.get("/api/account/ping")
async def account_ping() -> dict[str, str]:
    """Ejemplo de llamada interna; no implementa funciones de cuenta."""
    import os

    import grpc
    import account_pb2
    import account_pb2_grpc
    from fastapi import HTTPException

    target: str = os.environ.get("ACCOUNT_GRPC_TARGET", "account:50051")
    try:
        async with grpc.aio.insecure_channel(target) as channel:
            stub = account_pb2_grpc.AccountServiceStub(channel)
            result = await stub.Ping(account_pb2.PingRequest(message="ping"), timeout=3)
            return {"message": result.message}
    except grpc.aio.AioRpcError as exc:
        raise HTTPException(status_code=503, detail="Servicio de cuentas no disponible") from exc
