# Llamachat en Kubernetes

Esta guía acompaña a P2 y sirve de apoyo para P3 y siguientes. Usa Docker, k3d y
kubectl instalados en el mismo equipo. No contiene los manifiestos de Llamachat:
vuestro grupo los escribe a partir del esqueleto y su `compose.yaml`. Como modelo
de un Deployment y un Service comentados, leed [ejemplo-web.yaml](ejemplo-web.yaml);
es una web de ejemplo que **no se aplica**.

## P2: crear y observar el clúster

Si ya tenéis el clúster de Llamachat, **no lo creéis de nuevo**: comprobad su
nombre y contexto y continuad desde «Imágenes de Llamachat». Los siguientes
comandos usan el nombre `llamachat`; cambiadlo si vuestro grupo eligió otro.
Crear un clúster modifica la configuración local de kubectl y consume recursos de
Docker.

```bash
k3d cluster create llamachat --agents 0 --wait
k3d node create trabajador --cluster llamachat --role agent
kubectl config get-contexts
kubectl --context k3d-llamachat get nodes -o wide
```

`--agents 0` crea inicialmente solo el servidor; después añadimos un agente para observar ambos nodos. k3d registra el contexto `k3d-llamachat` para el clúster `llamachat`: comprobadlo con `kubectl config get-contexts` y adaptadlo si elegisteis otro nombre.

Esperad a que ambos nodos estén `Ready`. El servidor administra el clúster;
el agente es otro nodo que puede ejecutar cargas. Un pod es la unidad que
Kubernetes coloca en un nodo; no hay una copia de la aplicación por nodo salvo
que el despliegue lo indique.

## P2: imágenes de Llamachat

Los nodos del clúster no ven las imágenes del Docker de vuestro equipo: hay que
construirlas e importarlas. Desde la raíz del proyecto:

```bash
make proto
docker build -t llamachat/frontend:p2 frontend
docker build -f backend/Dockerfile -t llamachat/backend:p2 .
docker build -t llamachat/llm:p2 llm
k3d image import -c llamachat llamachat/frontend:p2 llamachat/backend:p2 llamachat/llm:p2
```

Los Dockerfiles del backend y de cuentas usan como contexto la raíz del proyecto,
como indica `compose.yaml`. El nombre y la etiqueta que escribáis en vuestros
manifiestos deben coincidir con los de la imagen importada. Cuando cambiéis
código, reconstruid e importad de nuevo; una etiqueta nueva por versión ayuda a
saber qué imagen ejecuta cada pod.

## P2: manifiestos y acceso

Por cada servicio que queráis desplegar (frontend, backend y simulador `llm`),
escribid en `k8s/` un Deployment y un Service tomando de `compose.yaml` la imagen,
el puerto y las variables de entorno, y de [ejemplo-web.yaml](ejemplo-web.yaml)
la forma de los recursos. Dentro del clúster los servicios se encuentran por el
nombre de su Service, no por `localhost`, que dentro de un contenedor es el propio
contenedor. Cuentas, compras y el gestor de peticiones no hacen falta todavía.

```bash
NS=llamachat
kubectl --context k3d-llamachat apply -f k8s/
kubectl --context k3d-llamachat -n "$NS" rollout status deployment/frontend
kubectl --context k3d-llamachat -n "$NS" get deployments,pods,services -o wide
kubectl --context k3d-llamachat -n "$NS" port-forward service/frontend 8080:8000
```

Abrid <http://localhost:8080>; la página `/backend-info` muestra que el frontend
llega al backend. `port-forward` abre el acceso local mientras siga ejecutándose;
detenedlo con Ctrl+C. Aplicad los manifiestos por segunda vez y observad qué
ocurre. Después eliminad un pod del frontend (`get pods` da su nombre y
`delete pod NOMBRE_DEL_POD`), volved a listar los pods y explicad por qué aparece
otro. Conservad el clúster y los manifiestos para las prácticas siguientes; para
empezar de cero la aplicación, `kubectl --context k3d-llamachat delete namespace llamachat`
(no elimina el clúster).

## P3 y siguientes: volver a desplegar

Al cambiar código, reconstruid la imagen con una etiqueta nueva, importadla con
`k3d image import` y actualizad la etiqueta en el Deployment:

```bash
docker build -t llamachat/frontend:p3 frontend
k3d image import -c llamachat llamachat/frontend:p3
```

Comprobad el estado con `kubectl get`, `kubectl describe` y `kubectl logs`. Si
falla algo, distinguid un fallo de descarga de imagen, arranque de contenedor o
comunicación entre servicios antes de cambiar los manifiestos. No hay
persistencia ni autenticación real en estas etapas.

## P5: acceso a la API externa

Cuando tengáis desplegada la API externa y su Service `NodePort` en el puerto
30080, publicad ese puerto en el equipo que ejecuta k3d:

```bash
k3d cluster edit llamachat --port-add '30080:30080@server:0'
kubectl --context k3d-llamachat -n llamachat get service public-api
curl -i http://localhost:30080/health
```

El mapeo se añade al clúster existente, sin recrearlo. Esperad a que la API
responda; si ya añadisteis el mapeo, no lo repitáis. Para probar desde otro
equipo, usad la IP del equipo que ejecuta k3d y comprobad que la red y el
cortafuegos permiten la conexión. El puerto no sustituye la autenticación de la
API. Si el grupo usa otro nombre de clúster, namespace o Service, adaptadlo.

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
