"""Configuración común de las pruebas de aceptación.

Estas pruebas tratan la aplicación como una caja negra: la llaman por HTTP, como
haría un usuario o un programa, sin importar el código de ningún servicio. Por eso
sirven igual contra Compose, contra Kubernetes o contra otra implementación: solo
cambian las direcciones, que se leen de variables de entorno.
"""

import os
import time
from collections import defaultdict
from collections.abc import Generator, Iterator

import httpx
import pytest
from pluggy import Result

# Dirección de cada servicio; por defecto, las de la red de Compose
SERVICIOS: dict[str, str] = {
    "frontend": os.environ.get("FRONTEND_URL", "http://frontend:8000"),
    "backend": os.environ.get("BACKEND_URL", "http://backend:8000"),
    "llm": os.environ.get("LLM_URL", "http://llm:8000"),
    "broker": os.environ.get("BROKER_URL", "http://broker:8000"),
    "purchases": os.environ.get("PURCHASES_URL", "http://purchases:8000"),
}
ESPERA_MAXIMA: float = float(os.environ.get("ESPERA_MAXIMA", "60"))


@pytest.fixture(scope="session", autouse=True)
def aplicacion_arrancada() -> None:
    """Espera a que todos los servicios respondan antes de empezar."""
    limite: float = time.monotonic() + ESPERA_MAXIMA
    pendientes: dict[str, str] = dict(SERVICIOS)
    while pendientes and time.monotonic() < limite:
        for nombre, url in list(pendientes.items()):
            try:
                if httpx.get(f"{url}/health", timeout=3).status_code == 200:
                    del pendientes[nombre]
            except httpx.HTTPError:
                pass
        if pendientes:
            time.sleep(1)
    if pendientes:
        pytest.exit(
            f"Servicios que no responden en /health: {', '.join(pendientes)}", 2
        )


def _cliente(nombre: str) -> Iterator[httpx.Client]:
    with httpx.Client(base_url=SERVICIOS[nombre], timeout=10) as cliente:
        yield cliente


@pytest.fixture
def frontend() -> Iterator[httpx.Client]:
    """Cliente HTTP del frontend, el que usaría un navegador."""
    yield from _cliente("frontend")


@pytest.fixture
def backend() -> Iterator[httpx.Client]:
    """Cliente HTTP del backend."""
    yield from _cliente("backend")


@pytest.fixture
def llm() -> Iterator[httpx.Client]:
    """Cliente HTTP del proveedor de modelo."""
    yield from _cliente("llm")


@pytest.fixture
def broker() -> Iterator[httpx.Client]:
    """Cliente HTTP del gestor de peticiones."""
    yield from _cliente("broker")


@pytest.fixture
def purchases() -> Iterator[httpx.Client]:
    """Cliente HTTP del servicio de compras."""
    yield from _cliente("purchases")


# Trazabilidad: al final se muestra qué requisitos se han comprobado y con qué
# pruebas, a partir de los marcadores @pytest.mark.req("ID") de cada prueba
_resultados: dict[str, list[tuple[str, str]]] = defaultdict(list)


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(
    item: pytest.Item,
    call: pytest.CallInfo[None],
) -> Generator[None, Result[pytest.TestReport]]:
    informe = (yield).get_result()
    if informe.when == "call" or (informe.when == "setup" and informe.failed):
        for marca in item.iter_markers("req"):
            _resultados[marca.args[0]].append((item.name, informe.outcome))


def pytest_terminal_summary(terminalreporter: pytest.TerminalReporter) -> None:
    if not _resultados:
        return
    terminalreporter.section("Requisitos comprobados")
    for requisito in sorted(_resultados):
        pruebas = _resultados[requisito]
        correctas = sum(1 for _, resultado in pruebas if resultado == "passed")
        estado = "OK " if correctas == len(pruebas) else "FALLA"
        terminalreporter.write_line(
            f"{estado} {requisito}: {correctas}/{len(pruebas)} pruebas"
        )
