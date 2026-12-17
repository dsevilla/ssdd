"""Rutas HTTP del frontend y objeto que implementa sus operaciones."""

import os
from pathlib import Path
from typing import Annotated, cast

import httpx
from fastapi import Depends, FastAPI, HTTPException, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from wtforms import Form

from forms import LoginForm, LoginValidation

type JSONValue = None | bool | int | float | str | list[JSONValue] | dict[str, JSONValue]

BASE: Path = Path(__file__).parent


class Frontend:
    """Interfaz inicial y conexión de ejemplo con el backend."""

    def __init__(self, base: Path) -> None:
        """Carga las plantillas relativas al directorio del frontend."""
        self.templates: Jinja2Templates = Jinja2Templates(directory=base / "templates")

    async def login(self, request: Request) -> HTMLResponse:
        """Muestra el formulario de ejemplo vacío."""
        return self.templates.TemplateResponse(
            request=request, name="login.html",
            context={"form": LoginForm(), "errors": {}, "valid": False},
        )

    async def login_example(self, request: Request) -> HTMLResponse:
        """Valida el formulario y muestra el resultado, sin autenticar."""
        form: Form = LoginForm(await request.form())
        validation: LoginValidation = LoginValidation.from_form(form)
        return self.templates.TemplateResponse(
            request=request, name="login.html",
            context={"form": form, "errors": validation.errors, "valid": validation.is_valid},
            status_code=200 if validation.is_valid else 422,
        )

    async def chat(self, request: Request) -> HTMLResponse:
        """Muestra la maqueta de chat, todavía sin autenticación."""
        return self.templates.TemplateResponse(request=request, name="chat.html")

    async def backend_info(self) -> JSONValue:
        """Consulta la información del backend; devuelve HTTP 503 si falla."""
        url: str = f"{os.environ.get('BACKEND_URL', 'http://backend:8000')}/api/info"
        try:
            async with httpx.AsyncClient(timeout=3) as client:
                response: httpx.Response = await client.get(url)
                response.raise_for_status()
                return cast(JSONValue, response.json())
        except (httpx.HTTPError, ValueError) as exc:
            raise HTTPException(status_code=503, detail="Backend no disponible") from exc


class FrontendDependency:
    """Proporciona el mismo estado del frontend a las rutas que lo necesitan."""

    def __init__(self, base: Path) -> None:
        """Crea una instancia de frontend para este proceso."""
        self.frontend: Frontend = Frontend(base)

    async def __call__(self) -> Frontend:
        """Entrega a FastAPI la instancia creada al arrancar el módulo."""
        return self.frontend


frontend_dependency: FrontendDependency = FrontendDependency(BASE)
type FrontendDep = Annotated[Frontend, Depends(frontend_dependency)]

app: FastAPI = FastAPI(title="Llamachat: frontend inicial")
app.mount("/static", StaticFiles(directory=BASE / "static"), name="static")


@app.get("/", response_class=HTMLResponse)
async def login(request: Request, frontend: FrontendDep) -> HTMLResponse:
    """Atiende la página inicial delegando en el frontend."""
    return await frontend.login(request)


@app.post("/login", response_class=HTMLResponse)
async def login_example(request: Request, frontend: FrontendDep) -> HTMLResponse:
    """Atiende el envío del formulario de ejemplo."""
    return await frontend.login_example(request)


@app.get("/chat", response_class=HTMLResponse)
async def chat(request: Request, frontend: FrontendDep) -> HTMLResponse:
    """Atiende la página de la maqueta de chat."""
    return await frontend.chat(request)


@app.get("/health")
async def health() -> dict[str, str]:
    """Indica que el proceso responde, sin comprobar sus dependencias."""
    return {"status": "ok"}


@app.get("/backend-info")
async def backend_info(frontend: FrontendDep) -> JSONValue:
    """Delega la consulta de información del backend en el frontend."""
    return await frontend.backend_info()
