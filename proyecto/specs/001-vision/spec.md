# Llamachat desde la web y desde un programa

## Escenarios principales

1. **Conversar.** Ana entra en la web y envía un mensaje al modelo de lenguaje.
   Otro día recupera el mensaje y la respuesta. Bruno no puede verlos.
2. **Gestionar créditos.** Ana consulta su saldo y pide una compra simulada. La
   compra se acepta, se puede consultar y se refleja en el saldo cuando se
   procesa.
3. **Usar la API.** Desde un programa en otro equipo de la red envía una
   conversación con su clave personal. Con una clave inválida o revocada se
   rechaza. Véase la [API externa](../004-api-externa/spec.md).
4. **Mantener la sesión.** Tras reiniciar un servicio, o cuando responde otra
   réplica, la sesión sigue siendo válida mientras no caduque ni se cierre.

## Qué cambia en cada práctica

Buscad vuestra práctica. Los 65 identificadores de las cinco especificaciones
(specs) enlazan reglas con pruebas. Los de la 002 describen lo que ya recibís.

| Práctica | Ya funciona | Qué cambiáis ahora | Qué se comprobará al final |
| --- | --- | --- | --- |
| P1 | [Esqueleto y pruebas](../002-esqueleto-inicial/spec.md) | Preparad vuestra copia, arrancad los servicios y ejecutad `make test` | El grupo puede reproducir el arranque |
| P2 | Arranque local con Compose | Desplegad la web, el backend y el simulador en el clúster | Los servicios se encuentran por nombre |
| P3 | El simulador responde por separado | Validad el mensaje en el backend y llamad desde ahí al simulador | La web muestra la respuesta y rechaza mensajes en blanco |
| P4 | El chat está abierto a cualquiera | Verificad en el backend las credenciales de cuentas de prueba y compartid la sesión en Redis | Otra réplica acepta la sesión y respeta el cierre |
| P5 | Acceso y sesión. Cuentas (`account`) responde a `Ping` | Llevad las cuentas de prueba a su servicio y verificadlas por gRPC | El acceso sigue igual y, si falla cuentas, quien ya había entrado sigue conversando |
| P6 | Chat y sesión. El gestor `broker` solo ofrece `/health` | Trasladad la llamada al modelo al `broker`, guardad conversaciones y después añadid la [API con clave](../004-api-externa/spec.md) | Cada usuario recupera solo lo suyo y puede usar un cliente externo |
| P7 | Web y API identifican al usuario | Añadid saldo, historial de llamadas, compras y caché compartida | Web y API gastan del mismo saldo y repetir una compra solo produce un abono |
| P8 | Servicios con estado compartido | Observad las réplicas, provocad fallos y ensayad la recuperación y la actualización | Podéis identificar qué réplica falló y revertir una versión |
| P9 | Sistema integrado | Reproducid el despliegue y reunid las [evidencias de entrega](../003-entrega-final/spec.md) | Cada integrante explica y modifica su parte |

A partir de P3, escribid antes de programar qué cambiará y cómo lo
comprobaréis. Numerad vuestras specs a partir de la `006`. Por ejemplo, si enviáis solo
espacios, el backend debe rechazar el mensaje antes de llamar al modelo.
Añadid la prueba siguiendo la [guía de CI](../005-integracion-continua/spec.md).

## Requisitos de producto

### Acceso e identidad

- **LLC-RF-01**: varios usuarios acceden y abren sus propias conversaciones
- **LLC-RF-08**: el acceso web usa usuario y contraseña. La sesión sigue valiendo
  tras un reinicio y en cualquier réplica
- **LLC-RF-15**: la identidad se obtiene de una sesión validada o de una clave
  de API válida, nunca de un identificador elegido por el cliente
- **LLC-RF-16**: un usuario autenticado puede obtener y revocar o sustituir su
  clave de API, distinta de la sesión web y de cualquier clave del proveedor

**Concretad** cómo guardar y verificar contraseñas, sesiones y claves,
cuándo caducan y qué errores devolver.

### Conversaciones

- **LLC-RF-02**: el usuario envía mensajes, recibe respuestas y recupera sus
  conversaciones
- **LLC-RF-04**: hay una interfaz web de conversación, de alcance limitado, que
  se puede sustituir por otra respetando los contratos acordados
- **LLC-RF-12**: la aplicación crea, recupera y guarda conversaciones, sin
  identificadores duplicados aunque haya varias réplicas

**Concretad** el modelo de datos, el contrato de acceso a ellos,
sus pruebas y los contratos de la interfaz.

### Créditos y compras

En P7 distinguís dos operaciones. Una compra añade saldo cuando se procesa.
Solo se descuenta un crédito cuando el modelo genera una respuesta nueva.

- **LLC-RF-03**: cada usuario tiene un saldo, que se renueva mediante una compra
  simulada procesada de forma asíncrona. La compra se solicita y se consulta por
  HTTP, y repetir la misma solicitud no la aplica dos veces
- **LLC-RF-17**: cada respuesta nueva que completa el modelo cuesta un crédito,
  por web o por API. Un [acierto de caché](#proveedor-y-caché) cuesta cero.
  Sin saldo no se entrega respuesta. El saldo nunca es negativo. Cuando hay
  cobro, el descuento y el registro son atómicos. Si el proveedor falla
  antes de responder, no se cobra
- **LLC-RF-18**: cada usuario puede consultar su historial de llamadas (fecha,
  origen, coste, mensajes y respuesta), y solo el suyo

**Concretad** cómo se procesa una compra, cómo se protege el saldo
ante peticiones simultáneas y fallos, y cuánto se conserva el historial.

### Proveedor y caché

- **LLC-RF-10**: el proveedor del modelo (LLM) usa un subconjunto de la API
  de OpenAI. Su contrato es independiente de la [API externa](../004-api-externa/spec.md)
- **LLC-RF-20**: se puede sustituir el proveedor simulado por un modelo real en
  CPU (se proporciona `compose.llm.yaml`) solo con configuración, sin cambiar
  código. El tiempo de espera al proveedor es configurable (`LLM_TIMEOUT`), y un
  proveedor lento o caído no provoca cobros de más
- **LLC-RF-19**: las respuestas del modelo se guardan en una caché compartida.
  Una respuesta guardada no se entrega a otro usuario ni a una petición que
  habría dado otra distinta, y sin caché la aplicación sigue respondiendo.

  Cuando se reutiliza una respuesta guardada (**acierto**), el modelo no
  recibe otra petición ni consume tokens. El saldo se mantiene y la llamada
  figura en el historial con coste cero

**Concretad** qué identifica una entrada y cuánto dura. Comprobad el coste
por web y por API.

## Restricciones de la asignatura sobre los servicios

- **LLC-RF-09**: la comunicación interna de control, como el login y las
  operaciones de cuentas, usa gRPC, inicialmente sin *streaming*
- **LLC-RF-11**: un servicio de cuentas se encarga de contraseñas y saldo, y un
  servicio de compras procesa las compras
- **LLC-RF-13**: las conversaciones y el *accounting* (usuarios, saldo, compras)
  se almacenan por separado. Solo cuentas y compras acceden a *accounting*
- **LLC-RF-14**: los servicios de backend pueden funcionar con varias réplicas y
  estado compartido. Las sesiones no viven en los procesos que atienden las
  peticiones
- La red interna del sistema se considera inaccesible desde fuera y no se exige
  autenticación entre sus servicios

**Concretad** el reparto de responsabilidades entre servicios, sus
contratos y el almacén de cada dato.

## Qué debe prever vuestra spec ante un fallo

- El saldo se agota durante una conversación
- El proveedor falla o tarda en responder
- Una compra se repite o no llega a completarse
- El almacén de sesiones o el servicio de cuentas no responden

## Ejecución distribuida

Llamachat debe poder ejecutarse repartido en varias máquinas, no solo en una.
La plataforma de despliegue obligatoria es **Kubernetes**.

- **DIS-RF-01**: cada servicio puede tener varias instancias, repartidas entre
  máquinas, y las peticiones se reparten entre ellas
- **DIS-RF-02**: si una instancia cae, otra la sustituye sin intervención manual
  y se puede comprobar cuál ha caído
- **DIS-RF-03**: los servicios se localizan por nombre, no por direcciones fijas
- **DIS-RF-04**: la configuración y los secretos están fuera de la imagen del
  servicio y pueden cambiar sin reconstruirla
- **DIS-RF-05**: los datos sobreviven a la sustitución de una instancia
- **DIS-RF-06**: una nueva versión puede desplegarse sin cortar el servicio y
  puede revertirse
- **DIS-RF-07**: se puede observar cada instancia por separado (estado, logs,
  métricas y trazas)

Explicad en vuestra spec cómo cumple vuestro despliegue estas siete
garantías. Desde P3, comprobad cada cambio en el clúster del grupo.

## Tecnologías de la asignatura

Usad Python 3.13 o posterior, HTTP y gRPC, una API de tipo OpenAI,
PostgreSQL o MongoDB para los datos y Redis para las sesiones y la caché.
