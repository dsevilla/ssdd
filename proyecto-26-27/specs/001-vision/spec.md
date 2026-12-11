# Llamachat: visión inicial

Llamachat será una aplicación distribuida para que varios usuarios mantengan
conversaciones con un modelo de lenguaje. Dispondrá de una interfaz web y una
API de conversación con un alcance de compatibilidad con OpenAI que habrá que
concretar. Cada usuario dispondrá de créditos y podrá renovarlos mediante una
compra simulada.

El usuario accederá de dos formas: desde el chat web con su sesión, o desde un
programa externo mediante una API REST de conversación y una clave personal.
El usuario podrá obtener y revocar o sustituir esa clave. La API admitirá un
subconjunto documentado de OpenAI, inicialmente sin streaming; el grupo
proporcionará un cliente que permita comprobarlo desde otro equipo de la red,
sin exigir que ese cliente tenga acceso a `kubectl` o al kubeconfig.

Las conversaciones y el accounting utilizarán almacenamientos diferenciados.
Los servicios de cuentas y compras podrán acceder a la base de accounting, y se
contempla que el broker acceda a la de conversaciones. Los servicios de backend
deberán poder funcionar con varias réplicas; el diseño se refinará en las specs.

El login y las operaciones internas de cuentas utilizarán gRPC inicialmente
sin streaming. La compra simulada se solicitará y consultará mediante HTTP y se
procesará después; su estado, errores y protección frente a reintentos se
refinarán en la spec correspondiente. La interfaz hacia el proveedor de LLM
utilizará un subconjunto de tipo OpenAI, que también se concretará.

Para conversaciones, el grupo definirá un contrato de repositorio y lo probará
primero con un simulador y después con la base elegida: PostgreSQL o MongoDB.
Deberá poder explicar cómo evita identificadores duplicados entre réplicas. Las
conversaciones y compras pertenecen al usuario autenticado: la entrada web
validará su sesión y la API externa su clave, sin confiar en un identificador
elegido por el cliente. Se considera el clúster confiable desde fuera y no se
exige autenticación entre sus servicios.

El proyecto debe poder utilizar un proveedor LLM simulado y evolucionar para
admitir otros proveedores. El frontend debe poder sustituirse respetando los
contratos que se acuerden. La identidad, las conversaciones y los créditos se
desarrollarán progresivamente; las decisiones, requisitos y comprobaciones se
registrarán en el repositorio.

El [punto de partida](../002-esqueleto-inicial/spec.md) concreta lo que ya se
proporciona. Las prácticas posteriores refinarán esta visión en incrementos;
no se presupone que todas las capacidades estén implementadas inicialmente.
