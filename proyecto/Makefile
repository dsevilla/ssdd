.DEFAULT_GOAL := setup
.PHONY: setup feature up up-llm down historial

export FEATURE

setup:
	@python3 tools/restore-feature.py

feature:
	@python3 tools/restore-feature.py --select-env

up: setup
	docker compose up --build

up-llm: setup
	docker compose -f compose.yaml -f compose.llm.yaml up --build

down:
	docker compose down

historial:
	python3 tools/informe-historial.py
