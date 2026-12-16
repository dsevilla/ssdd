#!/usr/bin/env python3
"""Restaurar la selección local de Spec Kit sin modificar la rama Git."""

import json
import os
import re
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPECS = ROOT / "specs"
STATE = ROOT / ".specify" / "feature.json"


def fail(message: str) -> None:
    print(f"Spec Kit: {message}", file=sys.stderr)
    raise SystemExit(1)


def feature_path(value: str) -> str:
    candidate = (ROOT / value).resolve()
    try:
        relative = candidate.relative_to(ROOT)
        candidate.relative_to(SPECS.resolve())
    except ValueError:
        fail("la funcionalidad debe estar dentro de specs/.")
    if not (candidate / "spec.md").is_file():
        fail(f"no existe spec.md en {value!r}; usa make feature FEATURE=specs/NNN-nombre.")
    return relative.as_posix()


def save(value: str) -> None:
    # Guardar de forma atómica para no dejar JSON incompleto si se interrumpe.
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=STATE.parent,
                                     prefix=".feature-", delete=False) as file:
        name = file.name
        json.dump({"feature_directory": value}, file, ensure_ascii=False, indent=2)
        file.write("\n")
    try:
        os.replace(name, STATE)
    finally:
        Path(name).unlink(missing_ok=True)


def main() -> None:
    if sys.argv[1:] == ["--select-env"]:
        choice = os.environ.get("FEATURE", "").strip()
        if not choice:
            fail("indica la carpeta con make feature FEATURE=specs/NNN-nombre.")
        value = feature_path(choice)
        save(value)
        print(f"Spec Kit: seleccionada {value}.")
        return
    if len(sys.argv) != 1:
        fail("uso: make setup, o make feature FEATURE=specs/NNN-nombre.")

    if STATE.exists():
        try:
            data = json.loads(STATE.read_text(encoding="utf-8"))
            value = data["feature_directory"]
            if not isinstance(value, str) or not value:
                raise ValueError("feature_directory vacío o inválido")
        except (OSError, ValueError, KeyError, TypeError) as exc:
            fail(f"no se puede leer {STATE}: {exc}. Usa make feature FEATURE=specs/NNN-nombre.")
        print(f"Spec Kit: conservada {feature_path(value)}.")
        return

    choices = []
    if SPECS.is_dir():
        for directory in SPECS.iterdir():
            match = re.match(r"^(\d+)-", directory.name)
            if match and directory.is_dir() and (directory / "spec.md").is_file():
                choices.append((int(match.group(1)), directory))
    if not choices:
        fail("no hay specs numeradas; crea una con Spec Kit primero.")
    # Las specs 001 a 005 vienen con el proyecto: mientras el grupo no tenga una
    # propia (006 en adelante), se parte de la del esqueleto
    propias = [number for number, _ in choices if number >= 6]
    latest = max(propias, default=2)
    winners = [path for number, path in choices if number == latest]
    if len(winners) != 1:
        fail(f"hay varias specs con el número {latest}; usa make feature FEATURE=specs/NNN-nombre.")
    value = feature_path(str(winners[0]))
    save(value)
    print(f"Spec Kit: restaurada {value} (la más reciente del grupo o la del esqueleto).")


if __name__ == "__main__":
    main()
