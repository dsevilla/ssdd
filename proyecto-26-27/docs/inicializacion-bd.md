# Preparar la base de datos

En la práctica de datos cada grupo elegirá PostgreSQL o MongoDB y preparará la
base en Kubernetes. La imagen de partida no incluye servidor ni scripts de
inicialización: el grupo concretará el modelo de usuarios, conversaciones y
créditos, sus índices y la conexión desde el servicio de cuentas.

**Con PostgreSQL**, será necesario decidir la base, las credenciales, las tablas,
restricciones e índices. Pueden declararse con migraciones o mediante código de
inicialización de la aplicación. La primera creación y los cambios de esquema
en una base con datos ya existentes son problemas distintos: documentad cómo se
realizan ambos y qué ocurre si se repite el procedimiento.

**Con MongoDB**, hay que decidir la base, colecciones, validaciones e índices.
Algunas colecciones pueden crearse al insertar datos; eso no garantiza que
existan los índices o validaciones deseados. Con Beanie, la inicialización de
los modelos puede preparar índices declarados: documentad qué crea vuestra
versión y cómo gestionáis los cambios posteriores, sin borrar datos existentes.

En Kubernetes, una opción es un **Job** de inicialización o migración. También
puede considerarse un `initContainer` o inicialización de la aplicación, teniendo
en cuenta que pueden ejecutarse varias veces y en varias réplicas. Un sidecar
permanece ejecutándose junto a la aplicación y no es necesario para una tarea que
solo deba terminar antes del arranque. Justificad vuestra elección y resolved
el orden de arranque, la repetición, los fallos y los permisos. No supongáis que
un contenedor que termina una vez vuelve a ejecutarse cuando se actualiza un
esquema ya existente.

En ambos casos, separad la configuración y las credenciales del código, usad
almacenamiento persistente y comprobad creación, reinicio y conservación de los
datos. Las migraciones, copias y seguridad deberán concretarse en la spec del
grupo; no se proporcionan aquí contraseñas ni datos reales.
