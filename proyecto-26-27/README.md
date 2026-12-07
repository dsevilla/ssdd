# Llamachat: esqueleto inicial

Borrador docente: frontend FastAPI con Jinja y Bootstrap y backend FastAPI en
contenedores separados. Es una maqueta inicial, no una implementación de chat.

```bash
docker compose up --build
```

Abrir http://localhost:8080 para ver el login y la maqueta de chat;
http://localhost:8080/backend-info comprueba la llamada al backend y
http://localhost:8081/docs muestra la API inicial. Para parar: `docker compose down`.

El login, chat, registro, créditos, sesiones, Redis y proveedor LLM están
pendientes. La página de chat es accesible sin autenticación para revisar la
maqueta. Bootstrap se carga desde una CDN y requiere conexión; debe resolverse
su distribución local antes de utilizar el proyecto sin red. La selección de
formularios y el contrato para sustituir el frontend quedan pendientes.

## Especificaciones y agentes

El proyecto incluye la infraestructura de Spec Kit y habilidades locales para
Codex en `.agents/skills/`, copiadas de una inicialización de Spec Kit 1.4.8.
La [constitución](.specify/memory/constitution.md) y la
[visión inicial](specs/001-vision/spec.md) son borradores que el profesorado
completará. En Codex, abrir una sesión desde este directorio y utilizar las
habilidades `$speckit-specify`, `$speckit-clarify`, `$speckit-plan` y
`$speckit-tasks` cuando corresponda.

Para otros agentes, consultar https://github.github.com/spec-kit/integrations/;
la integración concreta y su sintaxis dependen del agente. Las specs son archivos
Markdown compartibles. El estado local `.specify/feature.json` no se versiona:
al retomar una funcionalidad hay que comprobar qué directorio está seleccionado.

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
