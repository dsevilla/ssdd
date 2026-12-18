"""Cada servicio de la aplicación está vivo y lo dice en /health."""

import httpx
import pytest

from conftest import SERVICIOS


@pytest.mark.req("INI-RF-05")
@pytest.mark.parametrize("servicio", sorted(SERVICIOS))
def test_el_servicio_responde_en_health(servicio: str) -> None:
    respuesta = httpx.get(f"{SERVICIOS[servicio]}/health", timeout=5)
    assert respuesta.status_code == 200
    assert respuesta.json() == {"status": "ok"}
