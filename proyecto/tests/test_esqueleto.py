"""Lo que el esqueleto inicial promete (specs/002-esqueleto-inicial).

Algunas pruebas describen cosas que todavía no existen: `test_la_compra_esta_pendiente`
comprueba el 501 de ahora y cambiará en P6, cuando la compra se implemente. Cambiar
una prueba así es correcto: cambia el requisito, no se trata de que el CI pase.
"""

import httpx
import pytest


@pytest.mark.req("INI-RF-01")
def test_el_login_se_muestra(frontend: httpx.Client) -> None:
    pagina = frontend.get("/")
    assert pagina.status_code == 200
    assert 'name="email"' in pagina.text


@pytest.mark.req("INI-RF-01")
def test_el_login_rechaza_datos_invalidos(frontend: httpx.Client) -> None:
    respuesta = frontend.post("/login", data={"email": "mal", "password": ""})
    assert respuesta.status_code == 422


@pytest.mark.req("INI-RF-01")
def test_el_chat_es_accesible(frontend: httpx.Client) -> None:
    assert frontend.get("/chat").status_code == 200


@pytest.mark.req("INI-RF-02")
def test_el_frontend_consulta_al_backend(frontend: httpx.Client) -> None:
    respuesta = frontend.get("/backend-info")
    assert respuesta.status_code == 200
    assert respuesta.json() == {"mensaje": "Backend inicial disponible"}


@pytest.mark.req("INI-RF-03")
def test_el_backend_llama_por_grpc_al_ping_de_cuentas(backend: httpx.Client) -> None:
    respuesta = backend.get("/api/account/ping")
    assert respuesta.status_code == 200
    assert respuesta.json() == {"message": "ping"}


@pytest.mark.req("INI-RF-04")
def test_el_proveedor_simulado_responde_de_forma_predecible(llm: httpx.Client) -> None:
    respuesta = llm.post(
        "/v1/chat/completions",
        json={"model": "simulado", "messages": [{"role": "user", "content": "hola"}]},
    )
    assert respuesta.status_code == 200
    assert (
        respuesta.json()["choices"][0]["message"]["content"]
        == "Respuesta simulada: hola"
    )


@pytest.mark.req("INI-RF-07")
def test_la_compra_esta_pendiente(purchases: httpx.Client) -> None:
    assert purchases.post("/purchases").status_code == 501
