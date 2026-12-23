# Imagen base con la versión de Python del proyecto y un sistema reducido.
FROM python:3.13-slim
WORKDIR /app

# Compose usa proyecto/ como contexto, de modo que COPY puede acceder también a proto/.
# Separar dependencias y código permite reutilizar la capa de instalación.
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# make proto prepara el código Python antes de construir esta imagen.
COPY generated/account_pb2.py generated/account_pb2_grpc.py ./

# Uvicorn carga app desde app.py y escucha en todas las interfaces del contenedor;
# la publicación del puerto hacia el equipo anfitrión se configura en Compose.
COPY backend/app.py .
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
