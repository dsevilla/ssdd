# Cómo demostrar la entrega final

Preparad las pruebas a medida que avanzáis. En P8, para cada criterio,
indicad qué esperabais, qué ocurrió y dónde se puede repetir la comprobación.
Estos ejemplos de evidencia parten de las reglas de la [visión](../001-vision/spec.md).

## Cómo demostrar el aislamiento y el cobro

Usad dos cuentas de prueba, Ana y Bruno. Guardad la conversación de Ana y
anotad su saldo inicial para poder detectar cambios inesperados.

| Criterio | Regla | Evidencia que podéis mostrar |
| --- | --- | --- |
| **FIN-RF-01** | [LLC-RF-02](../001-vision/spec.md#conversaciones) y [LLC-RF-08](../001-vision/spec.md#acceso-e-identidad) | Ana inicia sesión, conversa con el simulador y recupera el diálogo desde otra réplica. Tras cerrar sesión, el acceso anterior deja de servir. Incluid errores y límites |
| **FIN-RF-02** | [API-R2, API-R3 y API-R5](../004-api-externa/spec.md) | Ana crea una clave y la usa desde otro equipo. Con ella no puede actuar como Bruno. Tras revocarla, la misma petición devuelve `401` |
| **FIN-RF-03** | [LLC-RF-03](../001-vision/spec.md#créditos-y-compras) | Consultad una compra, repetid la misma solicitud y provocad la caída de un procesador. Al recuperarse, el saldo refleja un solo abono |
| **FIN-RF-04** | [LLC-RF-17](../001-vision/spec.md#créditos-y-compras) y [API-R4](../004-api-externa/spec.md#p6-saldo-e-historial) | Con un crédito, enviad a la vez dos peticiones distintas sin acierto de caché, por web y por API. Solo una obtiene respuesta del modelo. Mostrad el único cargo y el saldo cero |
| **FIN-RF-09** | [LLC-RF-18](../001-vision/spec.md#créditos-y-compras) y [API-R4b](../004-api-externa/spec.md#p6-saldo-e-historial) | Localizad una llamada de Ana en su historial web y por API. Con la sesión y la clave de Bruno, verificad que ambas consultas funcionan y solo devuelven sus propias llamadas. Intentad también abrir como Bruno la conversación de Ana |
| **FIN-RF-10** | [LLC-RF-19](../001-vision/spec.md#proveedor-y-caché) | Repetid una petición de Ana, mostrad el acierto, el saldo sin cambios y el coste cero en el historial. Comprobad que Bruno no reutiliza esa entrada y que el sistema responde sin caché |

## Despliegue y pruebas

- **FIN-RF-05**. Mostrad cómo vuestro despliegue en **Kubernetes** cumple
  [DIS-RF-01 a DIS-RF-07](../001-vision/spec.md#ejecución-distribuida).
  Por ejemplo, identificad una réplica, provocad su caída y localizad su sustituta
- **FIN-RF-06**. Reproducid el despliegue completo siguiendo las instrucciones
  y usando los archivos del repositorio
- **FIN-RF-11**. Mostrad una ejecución correcta del [CI](../005-integracion-continua/spec.md)
  que incluya las pruebas del grupo

## Qué aporta el grupo

- **FIN-RF-07**. Enlazad cada criterio con la spec refinada, el código, la
  prueba y su resultado. Indicad los límites conocidos
- **FIN-RF-08**. Cada integrante puede explicar y modificar su parte sin ayuda
  de un agente de IA

El profesorado concretará el formato de la demostración, los plazos y la evaluación.
