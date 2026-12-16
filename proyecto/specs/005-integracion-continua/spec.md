# Integración continua

El repositorio comprueba los cambios automáticamente al subirlos o proponerlos,
sin depender de que alguien se acuerde ni de su equipo.

## Comprobaciones de partida

- **CI-RF-01**: se ejecuta al subir cambios y en las solicitudes de fusión
- **CI-RF-02**: construye las imágenes de todos los servicios desde cero
- **CI-RF-03**: ejecuta las pruebas del repositorio y falla si alguna falla
- **CI-RF-04**: arranca los servicios y comprueba su salud y la llamada gRPC
  `Ping`
- **CI-RF-05**: no necesita secretos ni servicios externos de pago, usa solo el
  proveedor simulado y elimina lo que arranca

## Lo que amplía cada grupo

- **CI-RF-06**: cada incremento añade al CI las pruebas de sus criterios de
  aceptación
- **CI-RF-07**: el grupo dice en su spec qué comprueba el CI y qué solo se ha
  comprobado a mano

Un CI en verde solo demuestra lo que sus pruebas comprueban. No despliega ni
publica nada.
