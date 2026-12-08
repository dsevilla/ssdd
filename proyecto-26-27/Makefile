.DEFAULT_GOAL := setup
.PHONY: setup feature up down

export FEATURE

setup:
	@python3 tools/restore-feature.py

feature:
	@python3 tools/restore-feature.py --select-env

up: setup
	docker compose up --build

down:
	docker compose down
