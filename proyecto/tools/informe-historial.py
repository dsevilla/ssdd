#!/usr/bin/env python3
"""Informe del historial de Git del grupo, para la entrega y la entrevista.

    make historial                                  # en vuestro repositorio
    python3 tools/informe-historial.py g.bundle     # analizar un bundle entregado

Sin argumentos escribe entrega/informe-historial.txt y entrega/historial.bundle.
Con un bundle, muestra el informe por pantalla. Solo cuenta lo que no viene del
repositorio de la asignatura, y el bundle solo lleva eso: para abrirlo se
descarga antes ese repositorio.
"""

import collections
import datetime as dt
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import TypedDict

UPSTREAM = os.environ.get("UPSTREAM", "git@github.com:dsevilla/ssdd.git")
RAMA = "26-27"
GRANDE = 500  # líneas cambiadas a partir de las que un commit se señala


def run(args: list[str], cwd: str | Path | None = None) -> str | None:
    r = subprocess.run(args, cwd=cwd, capture_output=True, text=True, errors="replace")
    return r.stdout if r.returncode == 0 else None


class Commit(TypedDict):
    """Un commit del historial; `ficheros` lleva líneas añadidas, borradas y ruta."""

    h: str
    autor: str
    fa: dt.datetime
    fc: dt.datetime
    fusion: bool
    asunto: str
    coautores: str
    ficheros: list[tuple[int, int, str]]


def commits(repo: str | Path) -> tuple[list[Commit], list[str]]:
    avisos = []
    excluir = []
    if run(["git", "fetch", "-q", UPSTREAM, RAMA], repo) is not None:
        excluir = ["--not", "FETCH_HEAD"]
    else:
        avisos.append("NO se ha podido consultar el repositorio de la asignatura: "
                      "el informe incluye también sus commits")
    formato = "%x01%H%x00%an <%ae>%x00%aI%x00%cI%x00%P%x00%s%x00" \
              "%(trailers:key=Co-authored-by,valueonly,separator=; )%x00"
    salida = run(["git", "log", "--all", "--numstat", f"--format={formato}", *excluir], repo)
    if salida is None:
        sys.exit("No se puede leer el historial")
    lista = []
    for bloque in salida.split("\x01")[1:]:
        h, autor, fa, fc, padres, asunto, coautores, stat = bloque.split("\x00")
        ficheros = []
        for linea in stat.strip().splitlines():
            mas, menos, nombre = linea.split("\t", 2)
            ficheros.append((int(mas) if mas.isdigit() else 0,
                             int(menos) if menos.isdigit() else 0, nombre))
        lista.append(Commit(h=h, autor=autor, fa=dt.datetime.fromisoformat(fa),
                            fc=dt.datetime.fromisoformat(fc), fusion=len(padres.split()) > 1,
                            asunto=asunto, coautores=coautores.strip(), ficheros=ficheros))
    return sorted(lista, key=lambda c: c["fc"]), avisos


def github(repo: str | Path) -> list[str]:
    """Fecha de creación y envíos registrados por GitHub (horas del servidor)."""
    url = (run(["git", "remote", "get-url", "origin"], repo) or "").strip()
    m = re.search(r"github\.com[:/]([^/]+/[^/]+?)(\.git)?$", url)
    if not m:
        return ["(origin no está en GitHub)"]
    nombre = m.group(1)
    try:
        creado = run(["gh", "api", f"repos/{nombre}", "--jq", ".created_at"], repo)
        envios = run(["gh", "api", "--paginate", f"repos/{nombre}/activity?per_page=100",
                      "--jq", '.[] | [.timestamp, .activity_type, .actor.login, .ref, '
                              '.after[0:10]] | join("  ")'], repo)
    except FileNotFoundError:
        creado = envios = None
    if creado is None or envios is None:
        return [f"{nombre}: no se ha podido consultar (¿gh auth login?)"]
    return [f"Repositorio: https://github.com/{nombre}",
            f"Creado:      {creado.strip()}",
            f"Actividad:   https://github.com/{nombre}/activity", "",
            *envios.strip().splitlines()]


def informe(repo: str | Path, con_github: bool) -> str:
    lista, avisos = commits(repo)
    s = []

    def seccion(t: str) -> None:
        s.extend(["", t, "=" * len(t)])

    s.append(f"Informe de historial, generado el {dt.datetime.now().astimezone():%F %T %z}")
    s.append(f"HEAD: {(run(['git', 'rev-parse', 'HEAD'], repo) or '?').strip()}")
    pendientes = (run(["git", "status", "--porcelain"], repo) or "").splitlines()
    s.append(f"Ficheros sin confirmar: {len(pendientes)}")
    s.extend(f"AVISO: {a}" for a in avisos)

    autores = collections.defaultdict(list)
    for c in lista:
        autores[c["autor"]].append(c)
    seccion(f"Resumen por autor ({len(lista)} commits propios)")
    for autor, cs in sorted(autores.items(), key=lambda x: -len(x[1])):
        normales = [c for c in cs if not c["fusion"]]
        s.append(autor)
        s.append(f"  commits: {len(cs)} ({len(cs) - len(normales)} fusiones)")
        s.append(f"  primero: {min(c['fa'] for c in cs):%F}  último: {max(c['fa'] for c in cs):%F}"
                 f"  días con actividad: {len({c['fa'].date() for c in cs})}")
        s.append(f"  líneas: +{sum(f[0] for c in normales for f in c['ficheros'])}"
                 f" -{sum(f[1] for c in normales for f in c['ficheros'])}"
                 f"  ficheros distintos: {len({f[2] for c in normales for f in c['ficheros']})}")
        veces = collections.Counter(f[2] for c in normales for f in c["ficheros"])
        s.extend(f"    {n:3d}  {f}" for f, n in veces.most_common(10))

    seccion("Commits por semana y autor")
    semanas: collections.defaultdict[str, collections.Counter[str]] = (
        collections.defaultdict(collections.Counter)
    )
    for c in lista:
        a, w, _ = c["fa"].isocalendar()
        semanas[f"{a}-S{w:02d}"][c["autor"].split(" <")[0]] += 1
    s.extend(f"{sem}  " + ", ".join(f"{a}: {n}" for a, n in sorted(v.items()))
             for sem, v in sorted(semanas.items()))

    seccion("Para revisar en la entrevista")
    for c in lista:
        lineas = sum(f[0] + f[1] for f in c["ficheros"])
        motivos = []
        if not c["fusion"] and lineas > GRANDE:
            motivos.append(f"{lineas} líneas")
        if abs((c["fc"] - c["fa"]).total_seconds()) > 86400:
            motivos.append("fecha de autor y de commit difieren más de un día")
        if motivos:
            s.append(f"{c['h'][:10]}  {', '.join(motivos)}  {c['asunto']}")

    seccion("Registro de GitHub (envíos, con hora del servidor)")
    s.extend(github(repo) if con_github else
             ["(un bundle no lo incluye: ver el informe entregado o la web)"])

    seccion("Todos los commits")
    for c in lista:
        s.append(f"{c['h'][:10]}  {c['fa']:%F %H:%M}  {c['autor']}  {c['asunto']}")
        if c["coautores"]:
            s.append(f"    con: {c['coautores']}")
        s.extend(f"    +{mas} -{menos}  {nombre}" for mas, menos, nombre in c["ficheros"])
    return "\n".join(s) + "\n"


def main() -> None:
    if len(sys.argv) > 1:
        bundle = Path(sys.argv[1]).resolve()
        with tempfile.TemporaryDirectory() as tmp:
            run(["git", "init", "-q", "--bare", tmp])
            if run(["git", "fetch", "-q", UPSTREAM, f"{RAMA}:refs/asignatura"], tmp) is None:
                sys.exit("No se puede descargar el repositorio de la asignatura")
            cabezas = run(["git", "bundle", "list-heads", str(bundle)], tmp)
            if cabezas is None or run(["git", "fetch", "-q", str(bundle),
                                       "+refs/*:refs/*"], tmp) is None:
                sys.exit(f"No se puede abrir {bundle}")
            for linea in cabezas.splitlines():
                sha, ref = linea.split(" ", 1)
                if ref == "HEAD":
                    run(["git", "update-ref", "--no-deref", "HEAD", sha], tmp)
            sys.stdout.write(informe(tmp, con_github=False))
        return
    raiz = run(["git", "rev-parse", "--show-toplevel"])
    if raiz is None:
        sys.exit("Ejecutad la orden dentro de vuestro repositorio")
    destino = Path(raiz.strip()) / "entrega"
    destino.mkdir(exist_ok=True)
    (destino / "informe-historial.txt").write_text(informe(raiz.strip(), con_github=True))
    # Sin lo que ya tiene la asignatura, el bundle ocupa muy poco
    orden = ["git", "bundle", "create", str(destino / "historial.bundle"), "--all"]
    if run(["git", "fetch", "-q", UPSTREAM, RAMA], raiz.strip()) is not None:
        orden += ["^FETCH_HEAD"]
    if run(orden, raiz.strip()) is None:
        sys.exit("No se ha podido crear el bundle: ¿tenéis algún commit propio?")
    print(f"Creados informe-historial.txt y historial.bundle en {destino}")


if __name__ == "__main__":
    main()
