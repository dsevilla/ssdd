# Construir, publicar y desplegar Llamachat en k3d. Se usa y se explica en P4.
#
#   cp ../docs/kubernetes/despliegue.mk .     y, al final del Makefile: include despliegue.mk
#
#   make publish V=p4-sesion    construye y publica todas las imágenes con esa etiqueta
#                               y la escribe en los manifiestos de k8s/
#   make deploy                 aplica k8s/ y espera a que todo esté disponible
#   make publish-backend V=…    lo mismo que publish, con un solo servicio
#   make -n publish deploy V=…  solo enseña las órdenes, sin ejecutarlas

# Cambiadlos aquí si vuestro registro, clúster o namespace se llaman de otra forma
REGISTRO ?= k3d-llamachat.localhost:5111/llamachat
KUBECTL  ?= kubectl --context k3d-llamachat -n llamachat

# Sin V, la etiqueta es el commit. Con código sin confirmar no vale: la misma etiqueta
# nombraría dos imágenes distintas y Kubernetes no vería el cambio. De k8s/ no se mira
# nada, porque `publish` escribe ahí.
V ?= $(if $(shell git status --porcelain -- . ':!k8s'),$(error Hay cambios sin confirmar: haced commit o dad una etiqueta nueva con V=...),$(shell git rev-parse --short HEAD))

# Los servicios que tienen en k8s/ una imagen de nuestro registro
SERVICIOS = $(sort $(shell sed -n 's|.*image: *$(REGISTRO)/\([a-z-]*\):.*|\1|p' k8s/*.yaml))
# Si el Dockerfile copia rutas como «backend/app.py», se construye desde proyecto/;
# si no, desde el directorio del servicio
contexto = $(if $(shell grep '^COPY $(1)/' $(1)/Dockerfile),-f $(1)/Dockerfile .,$(1))

.PHONY: build publish deploy
build: $(SERVICIOS:%=build-%)
publish: $(SERVICIOS:%=publish-%)

build-%: proto
	docker build -t $(REGISTRO)/$*:$(V) $(call contexto,$*)

publish-%: build-%
	docker push $(REGISTRO)/$*:$(V)
	sed -i.bak 's|$(REGISTRO)/$*:[^ "]*|$(REGISTRO)/$*:$(V)|' k8s/*.yaml && rm k8s/*.bak

# Un Job terminado no se puede modificar: se borra para que `apply` lo vuelva a crear
deploy:
	$(KUBECTL) delete jobs --field-selector status.successful=1
	$(KUBECTL) apply -f k8s/
	$(KUBECTL) get deployments -o name | xargs -n 1 $(KUBECTL) rollout status --timeout=180s
