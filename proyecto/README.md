# Llamachat: esqueleto inicial

Punto de partida con frontend FastAPI, Jinja y Bootstrap, backend FastAPI,
servicio gRPC de cuentas y proveedor LLM simulado en contenedores separados.
Incluye también un gestor de peticiones y un servicio de compras inicialmente
vacíos. La interfaz es una maqueta: el recorrido del chat aún debe implementarse.

```bash
make
docker compose up --build frontend llm broker purchases
```

Abrir http://localhost:8080 para ver el login y la maqueta de chat;
http://localhost:8080/backend-info comprueba la llamada al backend y
http://localhost:8081/docs muestra la API inicial. Para parar: `docker compose down`.
`make` prepara el estado local de Spec Kit. Compose construye y arranca los
servicios indicados; `frontend` arranca también sus dependencias `backend` y
`account`. Consultad `compose.yaml` y elegid los servicios que necesitéis.

La estructura, las rutas y el formulario de ejemplo se explican en el
[README del frontend](frontend/README.md).

Para crear el clúster y llevar Llamachat a Kubernetes, consulta la
[guía de Kubernetes](../docs/kubernetes/README.md).

El login, chat, registro, créditos, sesiones y Redis están
pendientes. La página de chat es accesible sin autenticación para revisar la
maqueta. Bootstrap se carga desde una CDN y requiere conexión; debe resolverse
su distribución local antes de utilizar el proyecto sin red. La selección de
formularios y el contrato para sustituir el frontend quedan pendientes.

## Pruebas e integración continua

Hay dos capas de pruebas, las dos con [pytest](https://docs.pytest.org/):

- **Unitarias**, dentro de cada servicio (`<servicio>/tests/`): rápidas, sin red
  ni otros servicios. Hoy solo el frontend las tiene
- **De aceptación**, en [`tests/`](tests/): llaman por HTTP a la aplicación
  entera arrancada, como haría un usuario, sin mirar el código de ningún servicio

Se ejecutan juntas con un solo comando, que construye, arranca, prueba y lo elimina
todo al acabar:

```bash
make test
```

`make lint` comprueba aparte que todo el código Python lleva anotaciones de tipos
completas y la sintaxis de Python 3.13 (reglas `ANN` y `UP` de
[`ruff.toml`](ruff.toml)); `make test` también lo ejecuta antes de construir.

GitHub ejecuta ese mismo [`ci/comprobar.sh`](ci/comprobar.sh) en cada subida y
solicitud de fusión, según el workflow `.github/workflows/ci.yml` de la raíz del
repositorio. El resultado se ve en la pestaña *Actions*. Al final de la salida, un
resumen indica **qué requisitos de las specs** se han comprobado y con cuántas
pruebas (cada prueba se marca con `@pytest.mark.req("INI-RF-04")`).

Para ampliar las pruebas se escriben en `<servicio>/tests/` o en `tests/`:
`ci/comprobar.sh` no cambia. Qué comprueba el CI y qué debe añadir cada grupo:
[spec de integración continua](specs/005-integracion-continua/spec.md).

## Proveedor LLM simulado

El servicio `llm` escucha en el puerto 8000 de la red interna de Compose. No
ejecuta un modelo: devuelve una respuesta predecible con el contenido del último
mensaje. Para probarlo sin publicar el puerto, con Compose ya iniciado:

```bash
docker compose exec -T backend python - <<'PY'
import json
from urllib.request import Request, urlopen

data = json.dumps({"model": "simulado", "messages": [
    {"role": "user", "content": "Hola"}
]}).encode()
request = Request("http://llm:8000/v1/chat/completions", data=data,
                  headers={"Content-Type": "application/json"})
print(urlopen(request).read().decode())
PY
```

La respuesta contiene `choices[0].message.content` con `Respuesta simulada:
Hola`. `GET /health` comprueba el estado. Esta API reproduce únicamente un
subconjunto didáctico de chat completions: no ofrece streaming, autenticación ni
compatibilidad completa con OpenAI. El frontend y el backend aún no la llaman;
conectarlos es trabajo posterior.

## Proveedor LLM real en CPU (opcional)

```bash
docker compose -f compose.yaml -f compose.llm.yaml up --build frontend llm broker purchases
```

`compose.llm.yaml` sustituye el servicio `llm` simulado por el servidor de
`llama.cpp` con el modelo Qwen2.5 1.5B Instruct. Ofrece la misma API, así que
los demás servicios no cambian. La orden anterior para probar el proveedor sirve
igual, y `docker compose up --build llm` vuelve al simulado.

Necesitáis unos 2 GB de disco (imagen y modelo) y 1,5 GB de memoria libre. Sin
GPU, un párrafo puede tardar más de 20 segundos, y el modelo se equivoca a
menudo: sirve para ver el sistema funcionando, no para fiarse de él.

### El volumen del modelo

El modelo (1,1 GB) no está en la imagen ni en Git. Se descarga la **primera vez**
que arranca el servicio y se guarda en un **volumen** de Docker, `modelos`:

- un volumen es almacenamiento que gestiona Docker fuera del contenedor, así que
  **se conserva** al borrar o recrear el contenedor (`docker compose down`)
- la imagen queda pequeña y se puede cambiar de modelo sin reconstruirla
- mientras se descarga y carga, el servicio aún no responde: miradlo con
  `docker compose logs -f llm`

Para ver los volúmenes y borrar el del modelo, con el proyecto parado:

```bash
docker volume ls
docker volume rm proyecto_modelos
```

Se puede elegir otro modelo en formato GGUF con
`LLM_MODEL=repositorio:cuantización` delante de la orden de Compose anterior.
`LLM_TIMEOUT` indica los segundos que debe esperar vuestro código al proveedor
(90 con la configuración del proveedor real).

## Gestor de peticiones

El servicio `broker` es un esqueleto independiente que, por ahora, solo ofrece
`GET /health` en el puerto 8000 de la red interna. Se contempla que gestione
peticiones al proveedor y participe en la comprobación de créditos, pero su
reparto de responsabilidades y sus contratos están por definir. El backend
todavía no lo utiliza. Este gestor de aplicación no es un broker de mensajería;
el posible uso de NATS/JetStream para operaciones asíncronas se estudiará aparte.

## Compras y bases de datos

El servicio `purchases` está preparado en Compose con `/health`; los endpoints
de creación y consulta responden `501` mientras no estén implementados. En P6
se desarrollará la compra asíncrona con estado consultable y varias réplicas.

Se prevén dos almacenamientos diferenciados: uno para conversaciones y otro de
accounting compartido por los servicios de cuentas y compras. El broker podrá
acceder al de conversaciones. Ninguna base está incluida en Compose ni
inicializada en el esqueleto. Cuando se aborde
la práctica de datos, cada grupo preparará PostgreSQL o MongoDB y decidirá cómo
inicializar su estructura. La [guía de inicialización](docs/inicializacion-bd.md)
recoge los conceptos y posibles mecanismos sin proporcionar una solución cerrada.

## Especificaciones y agentes

El proyecto incluye la infraestructura de Spec Kit y habilidades locales para
Codex en `.agents/skills/`, copiadas de una inicialización de Spec Kit 1.4.8.
La [constitución](.specify/memory/constitution.md), la
[visión inicial](specs/001-vision/spec.md) y la
[spec de la versión entregada](specs/002-esqueleto-inicial/spec.md) son el
punto de partida, junto con lo que se comprueba en la
[entrega final](specs/003-entrega-final/spec.md), la
[API externa](specs/004-api-externa/spec.md) y la
[integración continua](specs/005-integracion-continua/spec.md). Cada grupo las
refina; sus specs nuevas empiezan en la `006`. En Codex, abrir una sesión desde este directorio y utilizar las
habilidades `$speckit-specify`, `$speckit-clarify`, `$speckit-plan` y
`$speckit-tasks` cuando corresponda.

La [guía breve de specs e IA](docs/especificaciones.md) explica el recorrido,
cómo utilizar las habilidades incluidas con OpenCode y cómo seleccionar de
nuevo una funcionalidad al retomar el trabajo.

Para otros agentes, consultar https://github.github.com/spec-kit/integrations/;
la integración concreta y su sintaxis dependen del agente. Las specs son archivos
Markdown compartibles. El estado local `.specify/feature.json` no se versiona:
`make` lo restaura al empezar y muestra qué directorio ha seleccionado. Se
conserva una selección local válida; si no existe, se elige la spec del grupo con
número mayor (de la `006` en adelante) o, si aún no hay, la del esqueleto
(`002`). Para cambiarla, `make feature FEATURE=specs/NNN-nombre`. Esa selección
es independiente de la rama Git; consultad la guía para sus límites.

En cada práctica, el grupo añade al repositorio su refinamiento de las specs,
las decisiones y comprobaciones, las conversaciones relevantes con la IA y la
implementación resultante. Se puede guardar una transcripción o un resumen fiel
que recoja las peticiones y decisiones relevantes; identificarlo como tal y
revisarlo antes de subirlo para evitar incluir secretos o datos personales.
Los documentos iniciales describen el punto de partida y no son conversaciones
históricas inventadas. La entrega consistirá en el repositorio y la
implementación final que permita comprobar el resultado.

## Servicio de cuentas: primer ejemplo gRPC

Compose incluye `account`, un servidor gRPC interno. El contrato compartido
[`proto/account.proto`](proto/account.proto) define `Ping` y declara
`VerifyCredentials`, pendiente de implementar; los
stubs de servidor y cliente se generan al construir las imágenes. Para comprobar
la llamada real desde el backend HTTP:

```bash
curl http://localhost:8081/api/account/ping
```

La respuesta esperada es `{"message":"ping"}`. Es un ejemplo de comunicación,
no autentica ni gestiona cuentas. La verificación de credenciales, las demás
operaciones de usuarios, perfiles y créditos, sus contratos y la base de datos se desarrollarán más
adelante. La conexión gRPC es interna y de desarrollo, sin TLS.
