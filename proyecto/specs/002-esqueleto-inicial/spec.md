# Qué funciona al recibir Llamachat

En P1, seguid el [arranque del README](../../README.md). Antes de conectar
el chat, comprobad por separado la web, la comunicación entre servicios y el
modelo simulado. La [visión](../001-vision/spec.md) sitúa los cambios posteriores.

## Inventario inicial

| Requisito | Qué podéis probar | Límite de partida |
| --- | --- | --- |
| **INI-RF-05** | Con Docker Compose elegís qué servicios construir y arrancar en un equipo. Comprobad la selección con `docker compose ps` | `frontend` arranca también `backend` y `account` |
| **INI-RF-01** | Abrid el formulario de acceso y probad datos inválidos | Solo valida el formato. Podéis abrir `/chat` sin autenticaros y aún no envía mensajes |
| **INI-RF-02** | Abrid `/backend-info` en la web. El frontend consulta al backend por HTTP | Son procesos separados. La ruta solo pide información |
| **INI-RF-03** | Pedid `/api/account/ping` al backend. Recibiréis `{"message":"ping"}` de cuentas por gRPC | `VerifyCredentials` ya está declarado y responde `UNIMPLEMENTED` |
| **INI-RF-04** | Probad `/health` y el [ejemplo HTTP del simulador](../../README.md#proveedor-llm-simulado). A «Hola» responde «Respuesta simulada: Hola» | `llm` ofrece un subconjunto de OpenAI en `/v1/chat/completions`. Es interno |
| **INI-RF-06** | El gestor de peticiones `broker` responde a `GET /health` | Todavía no llama al modelo ni comprueba créditos |
| **INI-RF-07** | El servicio de compras `purchases` responde a `GET /health` | Crear o consultar compras devuelve HTTP `501` hasta P6 |
| **INI-RF-09** | Ejecutad `make test` y consultad el resumen de [integración continua](../005-integracion-continua/spec.md) | Solo cubre los casos que ya tienen prueba |

**INI-RF-10** (opcional). Con `compose.llm.yaml` podéis [repetir la petición
con un modelo en CPU](../../README.md#proveedor-llm-real-en-cpu-opcional).
Usa la misma API. La primera descarga queda en un volumen que se conserva entre
arranques, fuera de la imagen y de Git. Las pruebas y el CI usan el simulador.

## Convenciones que mantenéis al ampliar el código

- **INI-RF-08**. Cada servicio tiene directorio, código, dependencias y
  Dockerfile propios. Compose construye y conecta los servicios. Empaquetad
  contratos, modelos y acceso a datos reutilizables como bibliotecas que cada
  imagen incorpora explícitamente. Documentad los pasos del Dockerfile, incluido
  el contexto de construcción. En el esqueleto, `make` prepara la spec y
  genera los módulos gRPC. `make proto` solo genera los módulos desde
  `proto/account.proto`, antes de construir imágenes o ejecutar Python
  fuera de Docker. Los Dockerfile copian los módulos de `generated/`
- **INI-RF-11**. Anotad parámetros, retornos y variables de tipo no deducible
  en servicios, pruebas y herramientas. Usad genéricos completos
  (`list[dict[str, str]]`) y sintaxis de Python 3.13 (`X | None`, `def f[T](...)`).
  Reservad `Any` explícito para JSON sin esquema. `make lint` ejecuta las reglas
  `ANN` y `UP` de `ruff.toml`

En el servidor gRPC síncrono de cuentas, mantened la firma tipada de
`VerifyCredentials`: `request` es un `VerifyCredentialsRequest`,
`context` es un `grpc.ServicerContext` y el resultado normal es un
`VerifyCredentialsReply`. Los tipos de mensaje se generan desde `account.proto`.

En el [frontend](../../frontend/README.md) (INI-RF-02), la petición de acceso
y el resultado de validación tienen tipos explícitos. La lógica del formulario
vive en esos tipos o en una clase dedicada. Las rutas FastAPI delegan en un
objeto que reciben como dependencia. Mantened documentadas las clases,
métodos y rutas, y explicad la estructura, ejecución y límites en su README.
