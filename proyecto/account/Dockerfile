# Imagen base con la versión de Python del proyecto y un sistema reducido.
FROM python:3.13-slim
WORKDIR /app

# Compose usa proyecto/ como contexto: las rutas COPY parten de ese directorio.
# Instalar primero las dependencias permite reutilizar esta capa si solo cambia el código.
COPY account/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# El contrato .proto es compartido con el backend. protoc genera en /app los
# módulos Python de mensajes (account_pb2.py) y del servicio (account_pb2_grpc.py).
# -I fija dónde buscar contratos; las dos opciones --*_out fijan el destino.
COPY proto/ /app/proto/
RUN python -m grpc_tools.protoc -I/app/proto --python_out=/app --grpc_python_out=/app /app/proto/account.proto

# El servidor importa esos módulos generados y se inicia al arrancar el contenedor.
COPY account/server.py .
CMD ["python", "server.py"]
