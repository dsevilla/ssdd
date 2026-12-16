# Entrega final de Llamachat

Esta especificación es un esqueleto: cada grupo la refina a lo largo del curso
hasta fijar qué entrega y cómo se comprueba. Parte de la
[visión](../001-vision/spec.md) y del [punto de partida](../002-esqueleto-inicial/spec.md).

## Objetivo

Disponer de Llamachat funcionando de forma distribuida, con las specs, el código
y las pruebas que permiten reproducirlo, revisarlo y explicarlo.

## Criterios funcionales

- **FIN-RF-01**: una persona inicia sesión, conversa con el proveedor simulado,
  recupera su historial y cierra sesión. Refinar con los errores y límites.
- **FIN-RF-02**: un programa externo usa la API con su clave personal y no puede
  actuar como otro usuario. Refinar con altas, revocación y errores, según la
  [spec de la API](../004-api-externa/spec.md).
- **FIN-RF-03**: una compra simulada se solicita, se consulta y se procesa una
  sola vez aunque se repita la solicitud o caiga un procesador.
- **FIN-RF-04**: cada respuesta consume un crédito y no se gasta dos veces el
  último.
- **FIN-RF-09**: cada usuario consulta su historial de llamadas y no el de otro.
- **FIN-RF-10**: una respuesta repetida puede salir de la caché sin entregarse a
  otro usuario, y sin caché la aplicación sigue respondiendo.

## Criterios de ejecución

- **FIN-RF-05**: se cumplen los requisitos de ejecución distribuida de la visión
  (DIS-RF-01 a DIS-RF-07) en la plataforma elegida y justificada por el grupo.
- **FIN-RF-06**: se puede reproducir el despliegue completo a partir de los
  archivos del repositorio y sus instrucciones.
- **FIN-RF-11**: el [CI](../005-integracion-continua/spec.md) ejecuta las pruebas
  del grupo y está en verde.

## Evidencia

- **FIN-RF-07**: las specs refinadas, el código, las pruebas con sus resultados y
  los límites conocidos. Cada criterio anterior se relaciona con la prueba que
  lo comprueba.
- **FIN-RF-08**: cada integrante puede explicar y modificar su parte sin ayuda
  de un agente de IA.

## Pendiente

Formato de la demostración, plazos y forma de evaluación: se concretan con el
profesorado.
