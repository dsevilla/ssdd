# Python del proyecto sobre una imagen reducida; /app será el directorio de trabajo.
FROM python:3.13-slim AS base
WORKDIR /app

# El contexto es frontend/. Copiar primero las dependencias permite reutilizar
# su instalación cuando solo cambian la aplicación, las plantillas o los estilos.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Se necesitan también templates/, static/ y tests/, además del código Python.
COPY . .

# Fase `test`: la imagen base más pytest, para ejecutar las pruebas unitarias del
# servicio (`make test`). Se construye solo si se pide (`target: test` en Compose).
FROM base AS test
# httpx2 es el cliente que usa TestClient de Starlette (con httpx avisa de que está en desuso)
RUN pip install --no-cache-dir "pytest>=8,<10" "httpx2>=2,<3"
CMD ["python", "-m", "pytest", "tests", "-v"]

# Fase final, la que se construye por defecto: la imagen que se ejecuta, sin pytest.
FROM base
# Uvicorn carga app desde app.py y escucha dentro del contenedor; Compose publica el puerto.
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
