from datetime import UTC, datetime

from fastapi import HTTPException, status

from app.modules.pedidos.models import DetallePedido, Pedido
from app.modules.pedidos.schemas import (
    PedidoCreate,
    PedidoRead,
    PedidosPaginados,
    ResumenPedidos,
)
from app.modules.pedidos.unit_of_work import PedidoUnitOfWork

TRANSICIONES_PERMITIDAS: dict[str, list[str]] = {
    "PENDIENTE": ["EN_PREPARACION", "CANCELADO"],
    "EN_PREPARACION": ["ENTREGADO", "CANCELADO"],
    "ENTREGADO": [],
    "CANCELADO": []
}


class PedidoService:
    def __init__(self, uow: PedidoUnitOfWork | None = None):
        self.uow = uow or PedidoUnitOfWork()

    def create_pedido(self, usuario_id: int, data: PedidoCreate) -> PedidoRead:
        ids_productos = [item.producto_id for item in data.items]
        if len(ids_productos) != len(set(ids_productos)):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No se pueden repetir productos en el mismo pedido"
            )

        with self.uow as uow:
            nuevo_pedido = Pedido(
                usuario_id=usuario_id,
                estado="PENDIENTE",
                forma_pago=data.forma_pago,
                direccion_entrega=data.direccion_entrega,
                notas=data.notas,
                total=0.0
            )
            uow.pedidos.add(nuevo_pedido)
            uow.session.flush()

            total_acumulado = 0.0

            for item_in in data.items:
                prod = uow.productos.get_by_id(item_in.producto_id)
                if not prod or not prod.activo:
                    raise HTTPException(
                        status_code=status.HTTP_404_NOT_FOUND,
                        detail=f"El producto con ID {item_in.producto_id} no existe o esta inactivo"
                    )
                if not prod.disponible:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"El producto {prod.nombre} no se encuentra disponible"
                    )
                if prod.stock < item_in.cantidad:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"Stock insuficiente para el producto {prod.nombre}"
                    )

                prod.stock -= item_in.cantidad
                uow.productos.add(prod)

                subtotal = prod.precio_base * item_in.cantidad
                total_acumulado += subtotal

                detalle = DetallePedido(
                    pedido_id=nuevo_pedido.id,
                    producto_id=prod.id,
                    cantidad=item_in.cantidad,
                    nombre_producto=prod.nombre,
                    precio_unitario=prod.precio_base,
                    subtotal=subtotal
                )
                uow.session.add(detalle)

            nuevo_pedido.total = total_acumulado
            uow.pedidos.add(nuevo_pedido)
            return PedidoRead.model_validate(nuevo_pedido)

    def get_pedidos(
        self,
        usuario_id: int,
        role: str,
        skip: int = 0,
        limit: int = 20,
        estado: str | None = None
    ) -> PedidosPaginados:
        with self.uow as uow:
            if role == "admin":
                total, items = uow.pedidos.list_todos(skip=skip, limit=limit, estado=estado)
            else:
                total, items = uow.pedidos.list_by_usuario(
                    usuario_id=usuario_id, skip=skip, limit=limit, estado=estado
                )
            return PedidosPaginados(
                total=total,
                items=[PedidoRead.model_validate(p) for p in items]
            )

    def get_pedido_by_id(self, pedido_id: int, usuario_id: int, role: str) -> PedidoRead:
        with self.uow as uow:
            pedido = uow.pedidos.get_by_id(pedido_id)
            if not pedido:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Pedido no encontrado"
                )
            if role != "admin" and pedido.usuario_id != usuario_id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="No posee permisos para visualizar este pedido"
                )
            return PedidoRead.model_validate(pedido)

    def cambiar_estado(self, pedido_id: int, nuevo_estado: str) -> PedidoRead:
        with self.uow as uow:
            pedido = uow.pedidos.get_by_id(pedido_id)
            if not pedido:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Pedido no encontrado"
                )

            estado_actual = pedido.estado
            permitidos = TRANSICIONES_PERMITIDAS.get(estado_actual, [])

            if nuevo_estado not in permitidos:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Transicion invalida de {estado_actual} a {nuevo_estado}"
                )

            if nuevo_estado == "CANCELADO" and estado_actual != "CANCELADO":
                for item in pedido.items:
                    prod = uow.productos.get_by_id(item.producto_id)
                    if prod:
                        prod.stock += item.cantidad
                        uow.productos.add(prod)

            pedido.estado = nuevo_estado
            pedido.updated_at = datetime.now(UTC)
            uow.pedidos.add(pedido)
            return PedidoRead.model_validate(pedido)

    def cancelar_cliente(self, pedido_id: int, usuario_id: int) -> PedidoRead:
        with self.uow as uow:
            pedido = uow.pedidos.get_by_id(pedido_id)
            if not pedido:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Pedido no encontrado"
                )
            if pedido.usuario_id != usuario_id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="No posee permisos para cancelar este pedido"
                )
            if pedido.estado != "PENDIENTE":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Solo se pueden cancelar pedidos en estado PENDIENTE"
                )

            for item in pedido.items:
                prod = uow.productos.get_by_id(item.producto_id)
                if prod:
                    prod.stock += item.cantidad
                    uow.productos.add(prod)

            pedido.estado = "CANCELADO"
            pedido.updated_at = datetime.now(UTC)
            uow.pedidos.add(pedido)
            return PedidoRead.model_validate(pedido)

    def get_resumen(self) -> ResumenPedidos:
        with self.uow as uow:
            return uow.pedidos.get_resumen()