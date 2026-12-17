# Del primer clúster a Llamachat

Este ejemplo independiente acompaña a P2 y sirve de apoyo para P3. Usa Docker,
k3d y kubectl instalados en el mismo equipo. No contiene el despliegue de
Llamachat: vuestro grupo lo diseñará a partir del esqueleto y sus specs.

## P2: crear y observar

Si ya tenéis el clúster de P2, **no lo creéis de nuevo**: comprobad su nombre y
contexto y continuad desde «Desplegar la web». Los siguientes comandos usan el
nombre de ejemplo `llamachat`; cambiadlo si vuestro grupo eligió otro. Crear un
clúster modifica la configuración local de kubectl y consume recursos de Docker.

```bash
k3d cluster create llamachat --agents 0 --wait -p '30080:30080@server:0'
k3d node create trabajador --cluster llamachat --role agent
kubectl config get-contexts
kubectl --context k3d-llamachat get nodes -o wide
```

`--agents 0` crea inicialmente solo el servidor; después añadimos un agente para observar ambos nodos. k3d registra el contexto `k3d-llamachat` para el clúster `llamachat`: comprobadlo con `kubectl config get-contexts` y adaptadlo si elegisteis otro nombre.

La opción `-p` publica el puerto 30080 en vuestro equipo; se usará en P5 y por
sí sola no expone ningún servicio. Esperad a que ambos nodos estén `Ready`. El servidor administra el clúster;
el agente es otro nodo que puede ejecutar cargas. Un pod es la unidad que
Kubernetes coloca en un nodo; no hay una copia de la aplicación por nodo salvo
que el despliegue lo indique.

## Desplegar la web

Desde la raíz del repositorio (el directorio que contiene `proyecto/`), leed [ejemplo-web.yaml](ejemplo-web.yaml):

```bash
kubectl --context k3d-llamachat apply -f docs/kubernetes/ejemplo-web.yaml
kubectl --context k3d-llamachat -n ejemplo-p2 rollout status deployment/web
kubectl --context k3d-llamachat -n ejemplo-p2 get deployments,pods,services -o wide
kubectl --context k3d-llamachat -n ejemplo-p2 port-forward service/web 8082:80
```

En otra terminal, abrid <http://localhost:8082> o ejecutad
`curl http://localhost:8082`. El Deployment mantiene el número deseado de pods;
el Service ofrece una dirección estable dentro del clúster y selecciona sus
pods mediante etiquetas. `port-forward` abre el acceso local mientras siga
ejecutándose; detenedlo con Ctrl+C. El namespace separa los nombres de este
ejemplo de los de otros recursos.

Probad a aplicar el manifiesto por segunda vez. Después, observad qué ocurre si
elimináis el pod de **este ejemplo**: buscad su nombre con `get pods` y ejecutad
`kubectl --context k3d-llamachat -n ejemplo-p2 delete pod NOMBRE_DEL_POD`.
Volved a listar los pods y explicad por qué aparece otro. Para retirar solo el
ejemplo, usad `kubectl --context k3d-llamachat delete -f docs/kubernetes/ejemplo-web.yaml`;
esto elimina también su namespace y los recursos que hayáis añadido dentro.
No elimina el clúster.

## P3: aplicar lo aprendido

El proyecto tiene imágenes propias, así que primero hay que construirlas y
hacerlas accesibles a los nodos. Por ejemplo, desde la raíz del proyecto:

```bash
docker build -t llamachat/frontend:p3 frontend
k3d image import -c llamachat llamachat/frontend:p3
```

Repetid el proceso para los componentes que decidáis desplegar; los Dockerfiles
de backend y cuentas usan como contexto la raíz del proyecto, como indica
`compose.yaml`. El nombre y etiqueta que escribáis en vuestros manifiestos deben
coincidir con los de la imagen importada. k3d mantiene las imágenes en los
nodos del clúster, por lo que construirlas en Docker no basta por sí solo.
Cuando cambiéis código, reconstruid e importad de nuevo; una etiqueta nueva por
versión ayuda a saber qué imagen está ejecutando cada pod.

Refinad una spec breve del primer mensaje y su respuesta, identificando
criterios de aceptación. Diseñad después los Deployments y Services necesarios,
las direcciones entre servicios y el acceso local a la vista. El backend debe
poder llegar al proveedor simulado por su Service; `localhost` dentro de un
contenedor se refiere al propio contenedor, no a otro servicio. El gestor de
peticiones está vacío y su papel se concretará más adelante.

Comprobad el estado con `kubectl get`, `kubectl describe` y `kubectl logs`.
Demostrad el recorrido desde la interfaz, aplicad de nuevo los manifiestos y
registrad en Git la spec, decisiones, conversaciones relevantes con IA,
comprobaciones e implementación. Si falla algo, distinguid un fallo de descarga
de imagen, arranque de contenedor o comunicación entre servicios antes de
cambiar los manifiestos. No hay persistencia ni autenticación real en esta etapa.

## P7: observar y tolerar la caída de Redis

Ejecutad las órdenes de esta sección desde la raíz del repositorio.

[observabilidad.yaml](observabilidad.yaml) despliega Prometheus y Jaeger;
[redis-sentinel.yaml](redis-sentinel.yaml), un Redis con primario, réplica y
tres Sentinel. Son infraestructura de apoyo: leedlos antes de aplicarlos. La
instrumentación y el cambio en la conexión a Redis son trabajo de vuestro código.

```bash
kubectl --context k3d-llamachat -n "$NS" apply -f docs/kubernetes/observabilidad.yaml
kubectl --context k3d-llamachat -n "$NS" port-forward service/prometheus 9090:9090
kubectl --context k3d-llamachat -n "$NS" port-forward service/jaeger 16686:16686
```

Prometheus solo consulta los pods con la etiqueta `metrics: "true"` que declaran
el puerto 8000, en el namespace indicado en su configuración. Los servicios
envían las trazas a `http://jaeger:4318/v1/traces`.

El nuevo Redis sustituye al de P4 y usa los nombres `redis` y `redis-sentinel`.
Antes de aplicarlo, retirad vuestro Deployment y Service `redis`: un Service ya
creado no puede pasar a no tener IP propia. Se pierden las sesiones y la caché.

```bash
kubectl --context k3d-llamachat -n "$NS" delete deployment/redis service/redis
kubectl --context k3d-llamachat -n "$NS" apply -f docs/kubernetes/redis-sentinel.yaml
kubectl --context k3d-llamachat -n "$NS" rollout status statefulset/redis
```

La aplicación ya no se conecta a `redis:6379`: pregunta a los Sentinel
(`redis-sentinel-0.redis-sentinel:26379` y los otros dos) por el primario de
`mymaster`. Para provocar un cambio de primario:

```bash
kubectl --context k3d-llamachat -n "$NS" exec redis-0 -- redis-cli client pause 30000 all
kubectl --context k3d-llamachat -n "$NS" exec redis-sentinel-0 -- \
  redis-cli -p 26379 sentinel get-master-addr-by-name mymaster
```

La copia entre primario y réplica es asíncrona: al cambiar de primario se pueden
perder las últimas escrituras. Con un solo nodo k3d, todos los pods comparten
máquina y no protegen de su caída.
