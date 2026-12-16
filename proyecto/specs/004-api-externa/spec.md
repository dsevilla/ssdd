# API REST externa con clave de usuario

Refina los escenarios de acceso por API de la [visión](../001-vision/spec.md).
Cada grupo concreta el contrato antes de implementarlo.

## Problema y alcance

Una persona puede conversar desde la web, con una sesión iniciada, o integrar
Llamachat en su propio programa sin abrir la web. En el segundo caso necesita
una dirección HTTP accesible desde fuera del sistema y una clave de API asociada
a su cuenta. Ambos accesos llegan a las mismas capacidades y al mismo saldo.

La API que Llamachat ofrece a sus clientes y la interfaz HTTP hacia el LLM son
**dos contratos distintos**. Ambas pueden parecerse a OpenAI, pero sus
subconjuntos, credenciales y pruebas se describen por separado. El proveedor
simulado del esqueleto no es la API externa de Llamachat.

## Requisitos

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
- **API-R4**: la petición usa el mismo usuario y saldo que el acceso web. Cada
  respuesta completada cuesta un crédito y sin saldo se responde `402`
- **API-R4b**: el usuario consulta su historial en la web y con
  `GET /v1/history` usando su clave. Este *endpoint* es propio de Llamachat
- **API-R5**: un programa en otro equipo de la red puede usar la API mediante una
  dirección y un puerto documentados, sin acceso a las herramientas de
  administración del despliegue. Reenviar un puerto para diagnosticar no
  sustituye esta comprobación. No se exige publicarla en Internet
- **API-R6**: hay un cliente de ejemplo (`curl` o Python) que recibe dirección y
  clave por configuración, sin claves reales en el código
- **API-R7**: se autentican la sesión web y la entrada externa de la API; dentro
  del sistema no se exige autenticación entre servicios

## Comprobación

Petición válida, clave ausente, inválida y revocada, y asociación correcta con
dos usuarios. Cuando haya saldo, comprobar además que no lo comparten y que sin
crédito se rechaza.

```bash
curl "$LLAMACHAT_URL/v1/chat/completions" \
  -H "Authorization: Bearer $LLAMACHAT_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"simulado","messages":[{"role":"user","content":"Hola"}]}'
```

El grupo precisa los nombres de modelo, la estructura de los errores, la
política de claves y la retención del historial.

Referencias de formato:
[OpenAI Chat Completions](https://platform.openai.com/docs/api-reference/chat/create)
y [autenticación](https://platform.openai.com/docs/api-reference/authentication).
