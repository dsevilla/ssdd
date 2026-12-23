.DEFAULT_GOAL := setup
.PHONY: setup feature historial test lint

export FEATURE

setup: proto
	@python3 tools/restore-feature.py

feature:
	@python3 tools/restore-feature.py --select-env

historial:
	python3 tools/informe-historial.py

# Comprueba anotaciones de tipos y sintaxis moderna (ruff.toml); solo necesita Docker
lint:
	@docker run --rm -v "$$PWD":/io -w /io ghcr.io/astral-sh/ruff:0.17.6 check --no-cache

# Construye, arranca y prueba todo (unitarias y de aceptación); lo elimina al acabar
test:
	@bash ci/comprobar.sh

include proto/Makefile
