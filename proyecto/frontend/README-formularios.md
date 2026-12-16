# Ejemplo: Pydantic y WTForms

`LoginData` define tipos y reglas con Pydantic; `form_from_model`
crea campos WTForms para que una macro Jinja los dibuje con Bootstrap.
Pydantic valida los datos al enviar el formulario y sus errores se muestran en
la plantilla. La ruta solo demuestra validación: no autentica, crea sesiones ni
modifica datos. No usarla como implementación de login.

La conversión solo admite `str` y `EmailStr` y el widget `password`; otros tipos
fallan explícitamente. No traduce validadores de Pydantic a WTForms ni genera
un contrato compartido con el backend: el modelo vive solo en el frontend.
Antes de implementar autenticación hay que acordar y compartir un contrato real,
protección CSRF, sesiones, límites y comportamiento ante errores.

Con la imagen del frontend construida:

```bash
docker compose run --rm frontend python -m unittest discover -s tests -v
```
