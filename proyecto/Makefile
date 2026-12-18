.DEFAULT_GOAL := setup
.PHONY: setup feature historial test

export FEATURE

setup:
	@python3 tools/restore-feature.py

feature:
	@python3 tools/restore-feature.py --select-env

historial:
	python3 tools/informe-historial.py

# Construye, arranca y prueba todo (unitarias y de aceptación); lo elimina al acabar
test:
	@bash ci/comprobar.sh
