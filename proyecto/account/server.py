from concurrent import futures
import logging
import os

import grpc
import account_pb2
import account_pb2_grpc


class AccountService(account_pb2_grpc.AccountServiceServicer):
    def Ping(
        self,
        request: account_pb2.PingRequest,
        context: grpc.ServicerContext,
    ) -> account_pb2.PingReply:
        return account_pb2.PingReply(message=request.message)

    def VerifyCredentials(
        self,
        request: account_pb2.VerifyCredentialsRequest,
        context: grpc.ServicerContext,
    ) -> account_pb2.VerifyCredentialsReply:
        """Declara el método que el grupo implementará en P4."""
        # TODO: el grupo completará la consulta y verificación de credenciales.
        context.abort(grpc.StatusCode.UNIMPLEMENTED, "Verificación pendiente")


def main() -> None:
    logging.basicConfig(level=logging.INFO)
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=4))
    account_pb2_grpc.add_AccountServiceServicer_to_server(AccountService(), server)
    port = os.environ.get("GRPC_PORT", "50051")
    if server.add_insecure_port(f"[::]:{port}") == 0:
        raise RuntimeError(f"No se puede abrir el puerto {port}")
    server.start()
    logging.info("Servicio gRPC escuchando en %s", port)
    server.wait_for_termination()


if __name__ == "__main__":
    main()
