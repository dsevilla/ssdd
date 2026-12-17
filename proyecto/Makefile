.DEFAULT_GOAL := setup
.PHONY: setup feature historial

export FEATURE

setup:
	@python3 tools/restore-feature.py

feature:
	@python3 tools/restore-feature.py --select-env

historial:
	python3 tools/informe-historial.py
