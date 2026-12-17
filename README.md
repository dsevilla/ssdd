# ssdd

Código para la asignatura Sistemas Distribuidos de la UMU, curso 26-27.

- [`proyecto/`](proyecto/README.md): esqueleto de Llamachat y sus
  especificaciones, el punto de partida de las prácticas

- [`docs/kubernetes/`](docs/kubernetes/README.md): guía y manifiestos de apoyo para las prácticas

El material de clase se publica en <https://dsevilla.github.io/ssdd/>.

## Crear el repositorio del grupo

Cada grupo trabaja en una **copia privada** de este repositorio, no en un fork:
un fork de un repositorio público es público. Hace falta `git` y
[GitHub CLI](https://github.com/cli/cli#installation) (`gh`), identificado con
vuestra cuenta. Git se usa por **SSH**, no por HTTPS: al identificaros, `gh`
sube vuestra clave pública o genera una nueva.

```bash
gh auth login --hostname github.com --git-protocol ssh --web
gh auth status
ssh -T git@github.com
```

Una persona del grupo crea la copia:

```bash
git clone --single-branch --branch 26-27 git@github.com:dsevilla/ssdd.git llamachat
cd llamachat
git remote rename origin upstream
git branch -m main
gh repo create llamachat-grupoNN --private --source=. --remote=origin --push
```

Después, en *Settings → Collaborators* del repositorio nuevo, añade a la otra
persona del grupo. No hace falta dar acceso al profesorado. Las instrucciones
completas están en la primera práctica.

## Modelo de lenguaje

El proyecto trae un proveedor **simulado**, que responde al instante y es el que
usan las pruebas y el CI. Opcionalmente, Compose con `compose.llm.yaml` (desde `proyecto/`) lo
sustituye por un modelo real pequeño en CPU, Qwen2.5 1.5B. La primera vez
descarga 1,1 GB en un volumen de Docker, que se conserva entre arranques.
Requisitos, volumen y opciones, en el [README del proyecto](proyecto/README.md).

## El historial forma parte de la entrega

Cuenta que la práctica funcione y también cómo y cuándo se ha hecho: a lo largo
del cuatrimestre y por las dos personas.

- *Commits* pequeños, cada uno con su autor, y `push` al menos al final de cada
  sesión. Si trabajáis en un solo equipo, añadid `Co-authored-by`
- No reescribáis lo ya subido (nada de `push --force`)
- Al entregar, desde `proyecto/`, `make historial` crea en `entrega/` un informe
  y un `historial.bundle` con vuestros *commits*: se entregan los dos
- En la entrevista abriréis vuestro repositorio en GitHub (*commits* y
  *Activity*) y se contrastará con lo entregado
