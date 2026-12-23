# Genera los mismos módulos para Python local y las imágenes.
PYTHON ?= python3
PROTO_PYTHON := .venv-proto/bin/python
PROTO_MODULES := generated/account_pb2.py generated/account_pb2_grpc.py

.PHONY: proto
proto: generated/.stamp

# Si se ha borrado uno de los dos módulos, vuelve a generar el par.
ifneq ($(words $(wildcard $(PROTO_MODULES))),2)
.PHONY: proto-incompleto
generated/.stamp: proto-incompleto
endif

.venv-proto/.ready: proto/requirements.txt
	$(PYTHON) -m venv .venv-proto
	$(PROTO_PYTHON) -m pip install -r proto/requirements.txt
	touch $@

generated/.stamp: proto/account.proto proto/Makefile .venv-proto/.ready
	mkdir -p generated
	rm -f $@
	$(PROTO_PYTHON) -m grpc_tools.protoc -Iproto --python_out=generated --grpc_python_out=generated proto/account.proto
	touch $@
