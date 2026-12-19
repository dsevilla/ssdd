# Trabajar con specs e IA

Partid de la [visión](../specs/001-vision/spec.md) y del
[esqueleto inicial](../specs/002-esqueleto-inicial/spec.md). Cada práctica añade
un incremento: describid qué se quiere conseguir, cómo se comprobará y qué
decisiones tomáis para implementarlo. Una spec breve que el grupo entiende y
puede revisar es más útil que una extensa que nadie mantiene.

## Un ciclo posible con Spec Kit

Las habilidades incluidas para Codex ofrecen un recorrido; otras herramientas
pueden usar las mismas specs Markdown con una integración diferente:

1. **`$speckit-specify`**: antes de implementar, identificad las specs de partida
   y describid qué queréis cambiar y sus límites. Revisad la spec propuesta,
   sus requisitos y criterios; concretad las dudas importantes con
   **`$speckit-clarify`**.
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

## Seguir un requisito hasta su comprobación

La **trazabilidad** consiste en poder encontrar las tareas, el código y las
pruebas relacionados con un requisito, y saber qué requisito motiva cada
comprobación. Por ejemplo, para un primer chat podéis concretar parte de
`LLC-RF-02` y `LLC-RF-04` en un requisito propio `P3-R1`: enviar «hola»
desde la vista y mostrar «Respuesta simulada: hola». Una tarea conecta los
servicios y una prueba de aceptación marcada con `@pytest.mark.req("P3-R1")`
comprueba ese criterio. El nombre y el contrato los decide el grupo.

La relación ayuda a detectar criterios sin comprobar y a encontrar qué revisar
si cambia una regla. Anotad además si la prueba se ha ejecutado y su resultado:
el identificador enlaza los archivos, pero no demuestra que la prueba pase ni
que el requisito esté completamente cubierto.

## Usar OpenCode con las habilidades incluidas

El proyecto ya contiene las habilidades de Spec Kit en `.agents/skills/`.
Según la [documentación de habilidades de OpenCode](https://opencode.ai/docs/skills/),
OpenCode también descubre esa ubicación: no hace falta volver a inicializar
Spec Kit ni copiar o renombrar las habilidades para utilizarlas.

1. Instalad [OpenCode](https://opencode.ai/docs/) siguiendo las instrucciones
   de vuestro sistema y abrid una terminal en `proyecto`, donde están `.specify/`
   y `.agents/skills/`. Ejecutad `make` para preparar la selección local de spec
   y después `opencode` para abrir la sesión interactiva.
2. En la sesión, usad `/connect` para configurar un proveedor y `/models` para
   seleccionar un modelo, siguiendo la [guía de proveedores](https://opencode.ai/docs/providers/).
   Comprobad condiciones, límites y posibles costes del proveedor elegido; tener
   instalado OpenCode no garantiza acceso gratuito a un modelo.
3. En la conversación, pedid expresamente la habilidad y describid el cambio.
   Por ejemplo, con OpenCode 2 podéis escribir:

   ```text
   @speckit-specify Queremos que el usuario pueda enviar un mensaje al chat
   y recibir una respuesta del simulador. Usa las specs existentes como punto
   de partida y pregunta por los límites que falten.
   ```

   Revisad la spec y pedid después `@speckit-clarify`, `@speckit-plan` y
   `@speckit-tasks` cuando corresponda. En otras versiones podéis pedir en
   lenguaje natural «usa la habilidad speckit-specify» y verificar que el
   agente la carga. Estas peticiones se escriben **dentro de OpenCode**, no en
   la shell. Revisad archivos, decisiones y pruebas igual que con Codex.

Si no encuentra la habilidad, comprobad que abristeis `proyecto`, que existe
`.agents/skills/speckit-specify/SKILL.md` y que la configuración del agente
permite usar habilidades. Pedidle que lea también
`.specify/memory/constitution.md` si no la encuentra; no volváis a inicializar
el proyecto para solucionar el problema.

### Otra opción: integración específica de Spec Kit

La [integración de OpenCode de Spec Kit](https://github.github.com/spec-kit/integrations/opencode.html)
instala comandos propios como `/speckit.specify`, `/speckit.clarify`,
`/speckit.plan` y `/speckit.tasks` en `.opencode/commands/`. Es distinta del
uso de las habilidades `@speckit-*` descrito arriba y no viene instalada en el
esqueleto. Si el grupo quiere añadirla, debe instalar primero la CLI `specify`,
consultar la documentación de su versión y revisar los cambios compartidos en
Git; la documentación actual propone `specify integration install opencode`
para un proyecto existente. No ejecutéis `specify init` sobre este proyecto ya
inicializado. Los nombres, opciones y archivos generados pueden variar entre
versiones de Spec Kit.

## Retomar una funcionalidad

Spec Kit usa un estado local en `.specify/feature.json` para seleccionar la
funcionalidad activa. Ese archivo está ignorado por Git; la carpeta de la spec
sí debe estar versionada. Tras clonar o descargar el proyecto, ejecutad `make`:
si falta el estado, selecciona vuestra spec con número mayor (de la `006` en
adelante) o, si aún no tenéis ninguna, la del esqueleto (`002`); si hay una selección válida, la conserva.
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
