#!/usr/bin/env bash
# Pruebas completas del proyecto: las ejecuta el CI y también `make test`.
# Ver specs/005-integracion-continua. No hay comprobaciones escritas aquí: viven
# en las pruebas (<servicio>/tests/ y tests/). Para añadir pruebas, escribidlas
# allí; este guion no cambia.
#
#   DESDE_CERO=1  construye las imágenes sin caché (lo usa el CI)
#   PROYECTO=...  nombre del proyecto de Compose (por defecto, llamachat-ci)
set -euo pipefail
cd "$(dirname "$0")/.."

# Proyecto Compose aparte, para no tocar el que tengáis arrancado
proyecto="${PROYECTO:-llamachat-ci}"
# Los servicios de prueba tienen el perfil `test`: solo se usan con --profile test,
# para que `up` no los arranque a la vez que la aplicación
compose() {
  docker compose -p "$proyecto" -f compose.yaml -f ci/compose.ci.yaml "$@"
}
limpiar() {
  estado=$?
  if ((estado != 0)); then compose logs --no-color || true; fi
  compose --profile test down --volumes --remove-orphans --rmi local || true
  exit "$estado"
}
trap limpiar EXIT

echo "== Anotaciones de tipos y sintaxis de Python 3.13: ruff (ruff.toml)"
docker run --rm -v "$PWD":/io -w /io ghcr.io/astral-sh/ruff:0.17.6 check --no-cache

# Unitarias: cada carpeta <servicio>/tests/ necesita su servicio <servicio>-unit en
# compose.yaml. Si falta, se para aquí: sus pruebas no se ejecutarían
shopt -s nullglob
servicios=$(compose --profile test config --services)
for carpeta in */tests/; do
  servicio=${carpeta%/tests/}
  if ! grep -qx "$servicio-unit" <<<"$servicios"; then
    echo "Falta el servicio $servicio-unit en compose.yaml: $carpeta no se ejecutaría" >&2
    exit 1
  fi
done

make proto
compose --profile test build ${DESDE_CERO:+--no-cache}
compose up -d

for unitarias in $(grep -- '-unit$' <<<"$servicios"); do
  echo "== Pruebas unitarias: ${unitarias%-unit}"
  compose --profile test run --rm --no-deps "$unitarias"
done

echo "== Pruebas de aceptación: la aplicación entera"
compose --profile test run --rm --no-deps tests
