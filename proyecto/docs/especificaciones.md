# Trabajar con specs e IA

Partid de la [visión](../specs/001-vision/spec.md) y del
[esqueleto inicial](../specs/002-esqueleto-inicial/spec.md). Cada práctica añade
un incremento: describid qué se quiere conseguir, cómo se comprobará y qué
decisiones tomáis para implementarlo. Una spec breve que el grupo entiende y
puede revisar es más útil que una extensa que nadie mantiene.

## Un ciclo posible con Spec Kit

Las habilidades incluidas para Codex ofrecen un recorrido; otras herramientas
pueden usar las mismas specs Markdown con una integración diferente:

1. **`$speckit-specify`**: describid la necesidad y sus límites. Revisad la
   spec propuesta, sus requisitos y criterios; concretad las dudas importantes.
2. **`$speckit-plan`**: acordad cómo abordar el cambio, qué componentes toca y
   qué decisiones son necesarias. Contrastad el plan con el código existente.
3. **`$speckit-tasks`**: dividid el plan en tareas pequeñas y comprobables,
   relacionadas con los requisitos. Ajustad el reparto dentro del grupo.
4. Implementad y comprobad el incremento. Revisad las propuestas de la IA,
   corregid inconsistencias y versionad la spec, el plan, las tareas, las
   conversaciones relevantes y la implementación junto a sus comprobaciones.

Las plantillas son ayudas: sus ejemplos no obligan a inventar historias,
métricas o entidades. Pedid al agente que mantenga los documentos concisos y
conserve solo lo pertinente; las decisiones técnicas acordadas para la práctica
pueden figurar como restricciones y desarrollarse en el plan. Revisad la spec
con una lista corta: necesidad, alcance, límites, requisitos verificables,
casos relevantes y relación con las specs anteriores. El checklist registra
vuestra revisión; marcarlo no demuestra por sí solo que el código funcione.

## Retomar una funcionalidad

Spec Kit usa un estado local en `.specify/feature.json` para seleccionar la
funcionalidad activa. Ese archivo está ignorado por Git; la carpeta de la spec
sí debe estar versionada. Tras clonar o descargar el proyecto, ejecutad `make`:
si falta el estado, selecciona vuestra spec con número mayor (de la `006` en
adelante) o, si aún no tenéis ninguna, la del esqueleto (`002`); si hay una selección válida, la conserva. `make up` también lo ejecuta.
El comando muestra qué carpeta ha quedado seleccionada.

Elegir la de número mayor es una aproximación: si estabais trabajando en una
anterior y hay otra más reciente en la copia, Git no permite deducirlo a partir
del estado local ignorado. La funcionalidad seleccionada y la rama Git son
conceptos distintos. Comprobad la rama con `git branch --show-current`.

Para continuar explícitamente con `specs/006-primer-chat`, un ejemplo es:

```bash
make feature FEATURE=specs/006-primer-chat
```

La carpeta indicada debe contener `spec.md`. El comando **no crea tareas ni
cambia la rama**. También podéis indicar la carpeta explícitamente al agente.
Si el estado existente es inválido o hay varias specs con el mismo número mayor,
`make` evita sobrescribirlo y pide seleccionar una. Consultad el `README` y las
habilidades instaladas: los comandos pueden variar con la versión o el agente.
