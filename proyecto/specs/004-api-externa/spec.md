# API REST externa con clave de usuario

En P5, después de guardar conversaciones, concretad en una spec propia
cómo usará Llamachat un programa de otro equipo. En P6 añadiréis el cobro
y el historial de llamadas. En P8 demostraréis ambos accesos juntos.

## P5. Acceso con clave

El cliente envía su clave personal a **Llamachat**. El servicio `broker`
llama al **proveedor interno**. Aunque ambas peticiones usen la ruta
`/v1/chat/completions`, tienen destinos, credenciales y pruebas distintos.
El [ejemplo del simulador](../../README.md#proveedor-llm-simulado) solo
comprueba la segunda interfaz.

- **API-R1**: ofrecer una API REST con un subconjunto documentado compatible con
  OpenAI. Punto de partida: `POST /v1/chat/completions`, con `model` y
  `messages`, y una respuesta que incluya `choices[0].message.content`. No se
  exige compatibilidad completa ni *streaming*
- **API-R2**: la clave llega en `Authorization: Bearer <clave>` y se valida
  antes de ejecutar la operación. Sin clave, o con una inválida o revocada, se
  responde `401` sin llamar al proveedor
- **API-R3**: un usuario autenticado en la web obtiene, revoca o sustituye su
  clave. La clave completa solo se muestra al crearla y no aparece en el
  repositorio ni en los logs. El grupo justifica cómo la guarda y verifica
- **API-R5**: un programa en otro equipo de la red puede usar la API mediante una
  dirección y un puerto documentados, sin acceso a las herramientas de
  administración del despliegue. Reenviar un puerto para diagnosticar no
  sustituye esta comprobación. No se exige publicarla en Internet
- **API-R6**: hay un cliente de ejemplo (`curl` o Python) que recibe dirección y
  clave por configuración, sin claves reales en el código
- **API-R7**: se autentican la sesión web y la entrada externa de la API; dentro
  del sistema no se exige autenticación entre servicios

### Prueba desde otro equipo

Preparad dos usuarios, Ana y Bruno. Configurad `LLAMACHAT_URL` con la dirección de Llamachat y
`LLAMACHAT_API_KEY` con la clave de Ana. Probad también con la de Bruno.
Comprobad a quién se atribuye cada petición. Repetid sin clave, con una
inventada y con la de Ana tras revocarla. En los tres rechazos esperad
`401` y verificad que el proveedor no recibió la petición.

```bash
curl -i "$LLAMACHAT_URL/v1/chat/completions" \
  -H "Authorization: Bearer $LLAMACHAT_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"simulado","messages":[{"role":"user","content":"Hola"}]}'
```

Concretad los nombres de modelo, el formato de los errores y la política de claves.

## P6. Saldo e historial

- **API-R4**: la petición usa el mismo usuario y saldo que el acceso web. Aplicad
  [LLC-RF-17](../001-vision/spec.md#créditos-y-compras) y registrad con coste cero
  los [aciertos](../001-vision/spec.md#proveedor-y-caché). Sin saldo devolved `402`
- **API-R4b**: el usuario consulta su historial en la web y con
  `GET /v1/history` usando su clave. Este *endpoint* es propio de Llamachat

Cread otra clave para Ana y actualizad `LLAMACHAT_API_KEY`. Anotad su
saldo, pedid una respuesta nueva y comprobad
en la web el descuento de un crédito. Consultad la misma llamada por API.

```bash
curl -i "$LLAMACHAT_URL/v1/history" -H "Authorization: Bearer $LLAMACHAT_API_KEY"
```

Repetid la consulta con la clave de Bruno. Debe ver solo sus llamadas y conservar su
saldo. Volved a usar la clave de Ana, agotad su saldo y comprobad el `402` al pedir otra respuesta.
Concretad cuánto tiempo se conserva el [historial](../001-vision/spec.md#créditos-y-compras).

Referencias de formato:
[OpenAI Chat Completions](https://platform.openai.com/docs/api-reference/chat/create)
y [autenticación](https://platform.openai.com/docs/api-reference/authentication).
