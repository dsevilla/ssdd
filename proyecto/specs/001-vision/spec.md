# Llamachat: visión inicial

Llamachat será una aplicación distribuida para que varios usuarios mantengan
conversaciones con un modelo de lenguaje, desde la web o desde sus propios
programas, pagando cada respuesta con créditos que se renuevan mediante una
compra simulada.

Esta spec dice qué debe hacer el producto. No está cerrada: cada grupo la
refina en sus specs como parte de la implementación de las prácticas, concreta
lo que aquí se deja abierto, justifica sus decisiones y comprueba el resultado. Las capacidades se
desarrollan progresivamente; no están implementadas en el punto de partida.

## Escenarios principales

1. **Conversar.** Una persona accede, abre una conversación, envía un mensaje y
   recibe una respuesta. Otro día recupera la conversación con ambos, y nadie
   más puede verla.
2. **Gestionar créditos.** Consulta su saldo y pide una compra simulada. La
   compra se acepta, se puede consultar y se refleja en el saldo cuando se
   procesa.
3. **Usar la API.** Desde un programa en otro equipo de la red envía una
   conversación con su clave personal. Con una clave inválida o revocada se
   rechaza. Véase la [API externa](../004-api-externa/spec.md).
4. **Seguir dentro.** Tras reiniciar un servicio, o cuando responde otra
   réplica, la sesión sigue siendo válida mientras no caduque ni se cierre.

## Requisitos de producto

Dicen qué debe garantizar la aplicación, no cómo. Cada grupo lo concreta en sus
specs como parte de la implementación de las prácticas, con criterios que se
puedan comprobar.

### Acceso e identidad

- **LLC-RF-01**: varios usuarios acceden y abren sus propias conversaciones
- **LLC-RF-08**: el acceso web usa usuario y contraseña. La sesión sigue valiendo
  tras un reinicio y en cualquier réplica
- **LLC-RF-15**: la identidad se obtiene de una sesión validada o de una clave
  de API válida, nunca de un identificador elegido por el cliente
- **LLC-RF-16**: un usuario autenticado puede obtener y revocar o sustituir su
  clave de API, distinta de la sesión web y de cualquier clave del proveedor

*A concretar por el grupo:* cómo se guardan y verifican contraseñas, sesiones y
claves, cuándo caducan y qué errores se devuelven.

### Conversaciones

- **LLC-RF-02**: el usuario envía mensajes, recibe respuestas y recupera sus
  conversaciones
- **LLC-RF-04**: hay una interfaz web de conversación, de alcance limitado, que
  se puede sustituir por otra respetando los contratos acordados
- **LLC-RF-12**: la aplicación crea, recupera y guarda conversaciones, sin
  identificadores duplicados aunque haya varias réplicas

*A concretar por el grupo:* el modelo de datos, el contrato de acceso a ellos,
sus pruebas y los contratos de la interfaz.

### Créditos y compras

- **LLC-RF-03**: cada usuario tiene un saldo, que se renueva mediante una compra
  simulada procesada de forma asíncrona. La compra se solicita y se consulta por
  HTTP, y repetir la misma solicitud no la aplica dos veces
- **LLC-RF-17**: cada respuesta completada cuesta un crédito, por web o por API.
  Sin saldo no se entrega respuesta. El saldo nunca es negativo, y el cobro y el
  registro de la llamada no pueden quedar uno sin el otro. Si el proveedor falla
  antes de responder, no se cobra
- **LLC-RF-18**: cada usuario puede consultar su historial de llamadas (fecha,
  origen, coste, mensajes y respuesta), y solo el suyo

*A concretar por el grupo:* cómo se procesa una compra, cómo se protege el saldo
ante peticiones simultáneas y fallos, y cuánto se conserva el historial.

### Proveedor y caché

- **LLC-RF-10**: la interfaz hacia el proveedor de LLM usa un subconjunto de
  tipo OpenAI, distinto del que Llamachat ofrece a sus usuarios. Se puede usar
  un proveedor simulado y admitir otros
- **LLC-RF-20**: se puede sustituir el proveedor simulado por un modelo real en
  CPU (se proporciona `compose.llm.yaml`) solo con configuración, sin cambiar
  código. El tiempo de espera al proveedor es configurable (`LLM_TIMEOUT`), y un
  proveedor lento o caído no provoca cobros de más
- **LLC-RF-19**: las respuestas del modelo se guardan en una caché compartida.
  Una respuesta guardada no se entrega a otro usuario ni a una petición que
  habría dado otra distinta, y sin caché la aplicación sigue respondiendo

*A concretar por el grupo:* qué identifica una respuesta guardada, cuánto dura y
si un acierto consume crédito, con su justificación.

## Restricciones de la asignatura sobre los servicios

Vienen dadas y no describen lo que Llamachat hace para su usuario:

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

*A concretar por el grupo:* el reparto de responsabilidades entre servicios, sus
contratos y el almacén de cada dato.

## Situaciones que cada grupo debe definir

- El saldo se agota durante una conversación
- El proveedor falla o tarda en responder
- Una compra se repite o no llega a completarse
- El almacén de sesiones o el servicio de cuentas no responden

## Ejecución distribuida

Llamachat debe poder ejecutarse repartido en varias máquinas, no solo en una.
Cada grupo concreta estos requisitos, sin fijar todavía la plataforma:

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

La elección de la plataforma que cumpla estos requisitos es una decisión del
grupo, que debe justificarla en su spec: de ahí se deriva el despliegue.

## Tecnologías de la asignatura

Estas decisiones las fija la asignatura; no forman parte de lo que Llamachat
hace para su usuario: Python 3.13 o posterior como lenguaje; HTTP y gRPC como comunicación; una
API de tipo OpenAI; PostgreSQL o MongoDB como base de datos, y Redis para las
sesiones y la caché.

## Specs relacionadas

El [punto de partida](../002-esqueleto-inicial/spec.md) concreta lo que ya se
proporciona, la [entrega final](../003-entrega-final/spec.md) recoge qué se
comprueba al terminar, la [API externa](../004-api-externa/spec.md) detalla el
acceso desde programas y la
[integración continua](../005-integracion-continua/spec.md), qué se comprueba en
cada cambio.
