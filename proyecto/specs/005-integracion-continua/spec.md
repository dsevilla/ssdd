# Integración continua (CI)

En P1 ejecutad `make test` y mirad el resumen. La comprobación ejecuta
`make proto` antes de construir las imágenes. GitHub repite las
comprobaciones en *Actions*. Un resultado en verde solo cubre los casos
probados. El CI no despliega ni publica la aplicación.

## Qué añadís desde P3

- **CI-RF-06**. Añadid pruebas para los criterios de cada incremento.
  Cambiad una prueba cuando cambie el requisito. Si el requisito sigue
  vigente y la prueba falla, investigad la causa
- **CI-RF-07**. Indicad en vuestra spec qué comprueba el CI y qué habéis
  comprobado solo a mano
- **CI-RF-10**. Marcad cada prueba de aceptación con el requisito que verifica.
  El resumen muestra cuántas pruebas se ejecutaron por requisito

Por ejemplo, [la prueba de compras](../../tests/test_esqueleto.py) lleva
`@pytest.mark.req("INI-RF-07")` y espera `501`. En P6 actualizad la prueba y
su marca. Para verificar [LLC-RF-03](../001-vision/spec.md#créditos-y-compras),
repetid la misma solicitud y comprobad que solo hay un abono.

## Dónde escribir las pruebas

- **CI-RF-08**. Usad pytest en ambas capas. En `<servicio>/tests/` van las
  unitarias, rápidas y sin red ni otros servicios. En `tests/` van las de
  aceptación, que solo conocen las direcciones HTTP de la aplicación y las
  reciben por variables de entorno. Única excepción, desde P6: para fijar un
  saldo o comprobar la concurrencia pueden usar la base de cuentas. Para que las unitarias de un servicio se
  ejecuten, dadle una fase `test` en su Dockerfile y un servicio
  `<servicio>-unit` en `compose.yaml`, como `frontend-unit`
- **CI-RF-09**. Escribid las comprobaciones en las pruebas. [El guion](../../ci/comprobar.sh)
  ya se ocupa del análisis, construcción, arranque, ejecución y limpieza:
  ejecuta todos los servicios `*-unit`, así que no hace falta editarlo

## Qué hace el CI inicial

- **CI-RF-01**. Se ejecuta en cada subida y solicitud de fusión
- **CI-RF-11**. Antes de construir, `make lint` ejecuta `ruff check` y falla
  si detecta infracciones de [INI-RF-11](../002-esqueleto-inicial/spec.md#convenciones-que-mantenéis-al-ampliar-el-código)
- **CI-RF-02**. Construye desde cero las imágenes de todos los servicios
- **CI-RF-03**. Como `make test`, ejecuta ambas capas completas y falla si falla
  alguna prueba o si hay una carpeta `<servicio>/tests/` sin su servicio
  `<servicio>-unit`, para que ninguna se quede sin ejecutar
- **CI-RF-04**. Arranca la aplicación y comprueba por HTTP, entre otros casos,
  la salud de los servicios y la llamada gRPC `Ping`
- **CI-RF-05**. Usa el simulador, funciona sin secretos ni servicios de pago
  y elimina lo que arranca
