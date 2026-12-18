# Integración continua

El repositorio comprueba los cambios automáticamente al subirlos o proponerlos,
sin depender de que alguien se acuerde ni de su equipo.

## Comprobaciones de partida

- **CI-RF-01**: se ejecuta al subir cambios y en las solicitudes de fusión
- **CI-RF-02**: construye las imágenes de todos los servicios desde cero
- **CI-RF-03**: ejecuta todas las pruebas del repositorio, de las dos capas, y
  falla si alguna falla. Es el mismo comando que se usa en local (`make test`)
- **CI-RF-04**: arranca la aplicación entera y la comprueba desde fuera por HTTP: la
  salud de los servicios y la llamada gRPC `Ping`, entre otras
- **CI-RF-05**: no necesita secretos ni servicios externos de pago, usa solo el
  proveedor simulado y elimina lo que arranca

## Las pruebas

- **CI-RF-08**: hay dos capas, las dos con pytest. Las **unitarias** viven en cada
  servicio (`<servicio>/tests/`), son rápidas y no usan red ni otros servicios.
  Las de **aceptación** viven en `tests/`, son de caja negra y tratan la aplicación
  como un todo: solo conocen sus direcciones HTTP, que se pasan por variables de
  entorno
- **CI-RF-09**: las comprobaciones están en las pruebas, no en `ci/comprobar.sh`.
  Ese guion solo analiza el código (CI-RF-11), construye, arranca, ejecuta las dos
  capas y lo elimina; añadir pruebas no lo cambia
- **CI-RF-11**: antes de construir, analiza el código Python con `ruff check`
  (`make lint`), que exige anotaciones de tipos completas y la sintaxis de Python
  3.13 (INI-RF-11). Falla si el código del grupo no las lleva
- **CI-RF-10**: cada prueba de aceptación indica el requisito de las specs que
  comprueba (`@pytest.mark.req("INI-RF-04")`) y al terminar se muestra qué
  requisitos se han comprobado y con cuántas pruebas

## Lo que amplía cada grupo

- **CI-RF-06**: cada incremento añade las pruebas de sus criterios de aceptación,
  en `<servicio>/tests/` si son unitarias o en `tests/` si recorren la aplicación.
  Cambiar una prueba es correcto si cambia el requisito, no para que el CI pase
- **CI-RF-07**: el grupo dice en su spec qué comprueba el CI y qué solo se ha
  comprobado a mano

Un CI en verde solo demuestra lo que sus pruebas comprueban. No despliega ni
publica nada.
