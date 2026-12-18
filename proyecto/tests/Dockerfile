# Imagen de las pruebas de aceptación: no lleva el código de ningún servicio,
# solo las llama por HTTP desde la red de Compose.
FROM python:3.13-slim
WORKDIR /tests

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .

CMD ["python", "-m", "pytest"]
