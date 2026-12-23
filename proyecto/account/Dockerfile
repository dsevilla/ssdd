# Imagen base con la versión de Python del proyecto y un sistema reducido.
FROM python:3.13-slim
WORKDIR /app

# Compose usa proyecto/ como contexto: las rutas COPY parten de ese directorio.
# Instalar primero las dependencias permite reutilizar esta capa si solo cambia el código.
COPY account/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# make proto prepara el código Python antes de construir esta imagen.
COPY generated/account_pb2.py generated/account_pb2_grpc.py ./

# El servidor importa esos módulos generados y se inicia al arrancar el contenedor.
COPY account/server.py .
CMD ["python", "server.py"]
