FROM python:3.13-slim
WORKDIR /app
COPY account/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY proto/ /app/proto/
RUN python -m grpc_tools.protoc -I/app/proto --python_out=/app --grpc_python_out=/app /app/proto/account.proto
COPY account/server.py .
CMD ["python", "server.py"]
