import os
from pathlib import Path

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from forms import LoginForm, validate_login

BASE = Path(__file__).parent
app = FastAPI(title="Llamachat: frontend inicial")
app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")
templates = Jinja2Templates(directory=BASE / "templates")


@app.get("/", response_class=HTMLResponse)
async def login(request: Request):
    return templates.TemplateResponse(
        request=request, name="login.html",
        context={"form": LoginForm(), "errors": {}, "valid": False},
    )


@app.post("/login", response_class=HTMLResponse)
async def login_example(request: Request):
    # Solo valida; no autentica, crea sesiones ni modifica datos.
    form = LoginForm(await request.form())
    data, errors = validate_login(form)
    return templates.TemplateResponse(
        request=request, name="login.html",
        context={"form": form, "errors": errors, "valid": data is not None},
        status_code=200 if data is not None else 422,
    )


@app.get("/chat", response_class=HTMLResponse)
async def chat(request: Request):
    return templates.TemplateResponse(request=request, name="chat.html")


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.get("/backend-info")
async def backend_info():
    url = f"{os.environ.get('BACKEND_URL', 'http://backend:8000')}/api/info"
    try:
        async with httpx.AsyncClient(timeout=3) as client:
            response = await client.get(url)
            response.raise_for_status()
            return response.json()
    except (httpx.HTTPError, ValueError) as exc:
        raise HTTPException(status_code=503, detail="Backend no disponible") from exc
