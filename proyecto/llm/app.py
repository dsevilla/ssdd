"""Proveedor simulado para practicar el recorrido de una petición de chat."""

from typing import Any

from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="Llamachat: proveedor simulado")


class Message(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    model: str
    messages: list[Message] = Field(min_length=1)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/v1/chat/completions")
def chat_completions(request: ChatRequest) -> dict[str, Any]:
    """Devuelve una respuesta predecible, sin ejecutar un modelo."""
    return {
        "model": request.model,
        "choices": [{
            "index": 0,
            "message": {
                "role": "assistant",
                "content": f"Respuesta simulada: {request.messages[-1].content}",
            },
            "finish_reason": "stop",
        }],
    }
