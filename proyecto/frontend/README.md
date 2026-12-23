# Frontend inicial de Llamachat

Este servicio ofrece una maqueta web con FastAPI, plantillas Jinja y Bootstrap.
Permite explorar el login y el chat y consultar el backend; todavía no autentica
usuarios ni envía mensajes al proveedor de IA.

## Puesta en marcha

Desde `proyecto/`, construid y arrancad el frontend con sus dependencias:

```bash
make proto
docker compose up --build frontend
```

Abrid <http://localhost:8080/>. Compose también inicia `backend` y `account`;
para detener los servicios, ejecutad `docker compose down` desde el mismo
directorio. Bootstrap se descarga de una CDN y necesita conexión.

| Ruta | Función inicial |
| --- | --- |
| `GET /` | Muestra el formulario de login vacío |
| `POST /login` | Valida el ejemplo y muestra el resultado; no autentica |
| `GET /chat` | Muestra la maqueta de chat sin exigir una sesión |
| `GET /health` | Comprueba que el frontend responde, sin verificar el backend |
| `GET /backend-info` | Consulta `/api/info` del backend; devuelve 503 si falla |

## Cómo se organiza

- `app.py` declara las rutas de FastAPI y la clase `Frontend`, que reúne las
  plantillas y las operaciones de la interfaz
- `forms.py` contiene el modelo de login, la generación del formulario y su
  resultado de validación
- `templates/` contiene las páginas Jinja y los componentes reutilizables;
  `static/` contiene los estilos
- `tests/` contiene comprobaciones del formulario y las rutas

Las funciones decoradas con `@app.get` o `@app.post` son los puntos de entrada
HTTP. Cada una que necesita `Frontend` declara un argumento `frontend` de tipo
`FrontendDep`: este combina el tipo `Frontend` con `Depends(frontend_dependency)`.
FastAPI llama a `FrontendDependency` y entrega el objeto a la ruta. Por ejemplo,
`GET /backend-info` delega en `frontend.backend_info()`, que hace la petición
HTTP. La URL del backend se configura con `BACKEND_URL` y, por defecto, es
`http://backend:8000` dentro de la red de Compose.

La dependencia devuelve la misma instancia en cada petición **del mismo
proceso**; no es una sesión de usuario ni un estado compartido entre procesos o
réplicas. `Frontend` conserva el entorno de plantillas. El objeto no mantiene
usuarios ni conversaciones. La respuesta del backend se trata como JSON, sin
validar aquí un esquema específico.

## Formulario de ejemplo

`LoginRequest` define el correo y la contraseña con Pydantic;
`FormFactory.from_model` crea campos WTForms para que Jinja los dibuje.
`LoginValidation.from_form` valida los datos y devuelve un resultado con
`is_valid`, la petición validada y errores por campo. Una entrada incorrecta
produce HTTP 422; una válida muestra la confirmación sin repetir la contraseña.

La fábrica admite únicamente `str`, `EmailStr` y el widget `password`; no
traduce validadores de Pydantic a WTForms. El modelo vive solo en el frontend y
no es un contrato de autenticación con el backend. La selección definitiva de
formularios y el contrato para sustituir el frontend quedan pendientes. Antes
de implementar login real hay que acordar el contrato, la protección CSRF, las
sesiones, los límites y el tratamiento de errores.

## Pruebas

Desde `proyecto/`, con un solo comando (construye la imagen con la fase `test` del
Dockerfile, que añade pytest, y ejecuta estas pruebas):

```bash
docker compose --profile test run --rm frontend-unit
```

`make test` ejecuta estas y las de aceptación de toda la aplicación.

Las pruebas comprueban la validación, el HTML y la respuesta cuando el backend no
está disponible. El [README del proyecto](../README.md) explica el arranque del
resto de servicios y el CI.
