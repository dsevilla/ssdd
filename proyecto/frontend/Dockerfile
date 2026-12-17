# Python del proyecto sobre una imagen reducida; /app será el directorio de trabajo.
FROM python:3.13-slim
WORKDIR /app

# El contexto es frontend/. Copiar primero las dependencias permite reutilizar
# su instalación cuando solo cambian la aplicación, las plantillas o los estilos.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Se necesitan también templates/, static/ y tests/, además del código Python.
COPY . .
# Uvicorn carga app desde app.py y escucha dentro del contenedor; Compose publica el puerto.
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
