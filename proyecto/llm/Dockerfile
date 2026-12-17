# Imagen reducida de Python y directorio de trabajo del proveedor simulado.
FROM python:3.13-slim
WORKDIR /app

# El contexto es llm/. La instalación se reutiliza si solo cambia app.py.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY app.py .

# Uvicorn carga app desde app.py y escucha en todas las interfaces del contenedor.
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]
