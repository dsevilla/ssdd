# Esqueleto inicial de Llamachat

Esta especificación describe la versión entregada para comenzar el proyecto;
refina la [visión](../001-vision/spec.md). Es una reconstrucción docente de
las decisiones de partida, no una transcripción de una sesión anterior con IA.

## Objetivo

Disponer de una base pequeña en contenedores que permita reconocer la interfaz,
los servicios y dos formas de comunicación antes de completar la aplicación.

## Alcance y comprobaciones

- **INI-RF-01**: una maqueta web muestra login y chat. El formulario valida
  datos de ejemplo, pero no autentica; el chat es accesible para ver la maqueta.
  Comprobar ambas vistas y el formulario desde el navegador.
- **INI-RF-02**: el frontend y el backend se ejecutan por separado y el primero
  puede consultar una ruta de información del segundo. Comprobar `/backend-info`.
- **INI-RF-03**: el backend puede llamar mediante gRPC al `Ping` del servicio
  de cuentas. Comprobar `/api/account/ping`; no implica gestión de cuentas.
  El contrato también declara `VerifyCredentials`, cuya implementación inicial
  responde `UNIMPLEMENTED`; completar el login corresponde a una práctica posterior.
- **INI-RF-04**: un proveedor simulado separado acepta mensajes mediante HTTP y
  devuelve una respuesta predecible. Comprobar `/health` y una petición a
  `/v1/chat/completions` como se indica en el README. Su contrato es un
  subconjunto docente, no compatibilidad completa con OpenAI.
- **INI-RF-05**: los servicios anteriores pueden construirse y arrancarse con
  Docker Compose. Comprobar `docker compose up --build` y el estado de servicios.
- **INI-RF-06**: un gestor de peticiones independiente arranca y ofrece una
  comprobación de salud. Todavía no gestiona peticiones ni comprueba créditos.
  Sus responsabilidades y contratos se concretarán durante las prácticas.
- **INI-RF-07**: un servicio de compras independiente arranca y ofrece una
  comprobación de salud. La creación y consulta de compras están pendientes de
  implementar y responden explícitamente que aún no están disponibles.

El chat todavía no conecta los servicios. Login real, sesiones, usuarios,
conversaciones persistentes, créditos, proveedor real y despliegue en Kubernetes
son trabajo posterior. La API externa compatible con OpenAI y las claves de
usuario también están pendientes. No se incluyen las bases de accounting ni conversaciones.
Esta spec no fija el diseño de esas ampliaciones.
