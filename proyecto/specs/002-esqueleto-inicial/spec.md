# Esqueleto inicial de Llamachat

Esta especificación describe la versión entregada para comenzar el proyecto;
refina la [visión](../001-vision/spec.md). Es una reconstrucción docente de
las decisiones de partida, no una transcripción de una sesión anterior con IA.

## Objetivo

Disponer de una base pequeña, empaquetada de forma reproducible, que permita
reconocer la interfaz, los servicios y dos formas de comunicación antes de
completar la aplicación.

## Alcance y comprobaciones

- **INI-RF-01**: una maqueta web muestra login y chat. El formulario valida
  datos de ejemplo, pero no autentica; el chat es accesible para ver la maqueta.
  Comprobar ambas vistas y el formulario desde el navegador.
- **INI-RF-02**: el frontend y el backend se ejecutan por separado y el primero
  puede consultar una ruta de información del segundo. Comprobar `/backend-info`.
  El código del frontend cumple INI-RF-11 y además representa la petición
  de login y su resultado de validación con tipos explícitos;
  la lógica de formularios se agrupa en ellos o en una clase dedicada, y las
  rutas de FastAPI delegan en un objeto frontend proporcionado como dependencia.
  Sus clases, métodos y rutas se documentan en el código y un README del
  frontend explica su estructura, ejecución y limitaciones.
- **INI-RF-03**: el backend puede llamar mediante gRPC al `Ping` del servicio
  de cuentas. Comprobar `/api/account/ping`; no implica gestión de cuentas.
  El contrato también declara `VerifyCredentials`, cuya implementación inicial
  responde `UNIMPLEMENTED`; completar el login corresponde a una práctica posterior.
- **INI-RF-04**: un proveedor simulado separado acepta mensajes mediante HTTP y
  devuelve una respuesta predecible. Comprobar `/health` y una petición a
  `/v1/chat/completions` como se indica en el README. Su contrato es un
  subconjunto docente, no compatibilidad completa con OpenAI.
- **INI-RF-05**: los servicios se construyen y ejecutan en un solo equipo con
  Docker Compose. El grupo elige cuáles arrancar; `frontend` inicia también
  `backend` y `account` por sus dependencias. Comprobar la selección en la orden
  y el estado de los servicios. Es la forma inicial de ejecución, no el entorno
  final.
- **INI-RF-06**: un gestor de peticiones independiente arranca y ofrece una
  comprobación de salud. Todavía no gestiona peticiones ni comprueba créditos.
  Sus responsabilidades y contratos se concretarán durante las prácticas.
- **INI-RF-07**: un servicio de compras independiente arranca y ofrece una
  comprobación de salud. La creación y consulta de compras están pendientes de
  implementar y responden explícitamente que aún no están disponibles.

- **INI-RF-08**: cada servicio de aplicación tiene su propio directorio, con
  su código, dependencias y Dockerfile. Compose construye y conecta las imágenes
  de esos servicios. Los contratos, modelos o código de acceso a datos que se
  reutilicen se organizan como bibliotecas compartidas, no como contenedores;
  cada imagen incorpora explícitamente lo que necesita. Comprobar la estructura
  y la construcción de los servicios al evolucionar el proyecto. Los Dockerfile
  explican sus pasos para el alumnado, incluido el contexto de construcción y
  la generación de código gRPC donde se utiliza.
- **INI-RF-09**: el repositorio trae un CI básico con las comprobaciones de la
  [spec de integración continua](../005-integracion-continua/spec.md).
- **INI-RF-10**: opcionalmente, Compose con `compose.llm.yaml` sustituye el proveedor simulado por
  un modelo pequeño en CPU con la misma API. El modelo se descarga la primera vez
  en un volumen, fuera de la imagen y de Git, y se conserva entre arranques.
  Comprobar una petición a `/v1/chat/completions` como se indica en el README.
  Ni las pruebas ni el CI dependen de él
- **INI-RF-11**: todo el código Python del repositorio (servicios, pruebas y
  herramientas) lleva anotaciones de tipos completas: parámetros, valores
  devueltos y variables cuyo tipo no se deduce del valor; genéricos con
  parámetros (`list[dict[str, str]]`, no `list[dict]`) y la sintaxis de Python
  3.13 (`X | None`, `def f[T](...)`). `ruff.toml` fija las reglas `ANN` y `UP`
  y `make lint` las comprueba; se permite `Any` explícito solo donde el dato es
  JSON sin esquema. El código nuevo del grupo cumple la misma regla

El chat todavía no conecta los servicios. Login real, sesiones, usuarios,
conversaciones persistentes, créditos, ejecución distribuida
(instancias repartidas, recuperación y actualización, véase la visión) son
trabajo posterior. La API externa compatible con OpenAI y las claves de
usuario también están pendientes. No se incluyen las bases de accounting ni conversaciones.
Esta spec no fija el diseño de esas ampliaciones.
