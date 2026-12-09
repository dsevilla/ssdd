# Llamachat: visión inicial

Llamachat será una aplicación distribuida para que varios usuarios mantengan
conversaciones con un modelo de lenguaje. Dispondrá de una interfaz web y una
API de conversación con un alcance de compatibilidad con OpenAI que habrá que
concretar. Cada usuario dispondrá de créditos y podrá renovarlos mediante una
compra simulada.

Las conversaciones y el accounting utilizarán almacenamientos diferenciados.
Los servicios de cuentas y compras podrán acceder a la base de accounting, y se
contempla que el broker acceda a la de conversaciones. Los servicios de backend
deberán poder funcionar con varias réplicas; el diseño se refinará en las specs.

El proyecto debe poder utilizar un proveedor LLM simulado y evolucionar para
admitir otros proveedores. El frontend debe poder sustituirse respetando los
contratos que se acuerden. La identidad, las conversaciones y los créditos se
desarrollarán progresivamente; las decisiones, requisitos y comprobaciones se
registrarán en el repositorio.

El [punto de partida](../002-esqueleto-inicial/spec.md) concreta lo que ya se
proporciona. Las prácticas posteriores refinarán esta visión en incrementos;
no se presupone que todas las capacidades estén implementadas inicialmente.
