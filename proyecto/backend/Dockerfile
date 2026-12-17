# Imagen base con la versión de Python del proyecto y un sistema reducido.
FROM python:3.13-slim
WORKDIR /app

# Compose usa proyecto/ como contexto, de modo que COPY puede acceder también a proto/.
# Separar dependencias y código permite reutilizar la capa de instalación.
COPY backend/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# El backend es cliente gRPC de account: genera los módulos de mensajes y del
# servicio desde el mismo contrato. -I indica dónde buscarlo y --*_out el destino.
COPY proto/ /app/proto/
RUN python -m grpc_tools.protoc -I/app/proto --python_out=/app --grpc_python_out=/app /app/proto/account.proto

# Uvicorn carga app desde app.py y escucha en todas las interfaces del contenedor;
# la publicación del puerto hacia el equipo anfitrión se configura en Compose.
COPY backend/app.py .
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
