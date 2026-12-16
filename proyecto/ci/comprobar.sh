#!/usr/bin/env bash
# Comprobaciones del CI, que también se pueden ejecutar en local. Ver
# specs/005-integracion-continua. Añadid aquí las pruebas de cada incremento.
set -euo pipefail
cd "$(dirname "$0")/.."

# Proyecto Compose aparte, para no tocar el que tengáis arrancado
compose() { docker compose -p llamachat-ci -f compose.yaml -f ci/compose.ci.yaml "$@"; }
limpiar() {
  estado=$?
  if ((estado != 0)); then compose logs --no-color || true; fi
  compose down --volumes --remove-orphans || true
  exit "$estado"
}
trap limpiar EXIT

compose build --no-cache
compose up -d

# Pruebas del repositorio
compose exec -T frontend python -m unittest discover -s tests -v

# Salud de los servicios y llamada gRPC, desde la red de Compose
compose exec -T frontend python - <<'PY'
import json
import time
from urllib.request import urlopen

comprobaciones = [
    ("frontend", "http://localhost:8000/health", {"status": "ok"}),
    ("backend", "http://backend:8000/health", {"status": "ok"}),
    ("gRPC Ping", "http://backend:8000/api/account/ping", {"message": "ping"}),
    ("broker", "http://broker:8000/health", {"status": "ok"}),
    ("compras", "http://purchases:8000/health", {"status": "ok"}),
    ("llm", "http://llm:8000/health", {"status": "ok"}),
]
for nombre, url, esperado in comprobaciones:
    for _ in range(30):
        try:
            with urlopen(url, timeout=3) as respuesta:
                if json.load(respuesta) == esperado:
                    print(f"OK: {nombre}")
                    break
        except (OSError, ValueError):
            pass
        time.sleep(1)
    else:
        raise SystemExit(f"Fallo al comprobar {nombre}: {url}")
PY
