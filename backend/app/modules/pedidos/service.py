from fastapi import HTTPException, status

from app.modules.pedidos.models import DetallePedido, Pedido
from app.modules.pedidos.schemas import PedidoCreate, PedidoRead
from app.modules.pedidos.unit_of_work import PedidoUnitOfWork
from app.modules.usuarios.models import Usuario


class PedidoService:
    def __init__(self, uow: PedidoUnitOfWork | None = None):
        self.uow = uow or PedidoUnitOfWork()

    def crear_pedido(self, data: PedidoCreate, current_user: Usuario) -> PedidoRead:
        with self.uow as uow:
            total_pedido = 0.0
            items_detalle: list[DetallePedido] = []

            for item_in in data.items:
                producto = uow.productos.get_by_id(item_in.producto_id)
                if not producto or not producto.activo:
                    raise HTTPException(
                        status_code=status.HTTP_404_NOT_FOUND,
                        detail=f"Producto ID {item_in.producto_id} no encontrado o inactivo",
                    )
                if not producto.disponible:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"El producto '{producto.nombre}' no esta disponible",
                    )
                if producto.stock < item_in.cantidad:
                    raise HTTPException(
                        status_code=status.HTTP_400_BAD_REQUEST,
                        detail=f"Stock insuficiente para '{producto.nombre}'. Disponible: {producto.stock}",
                    )

                subtotal = producto.precio_base * item_in.cantidad
                total_pedido += subtotal

                producto.stock -= item_in.cantidad
                if producto.stock == 0:
                    producto.disponible = False
                uow.session.add(producto)

                detalle = DetallePedido(
                    producto_id=producto.id,
                    nombre_producto=producto.nombre,
                    precio_unitario=producto.precio_base,
                    cantidad=item_in.cantidad,
                    subtotal=subtotal,
                )
                items_detalle.append(detalle)

            nuevo_pedido = Pedido(
                usuario_id=current_user.id,
                forma_pago=data.forma_pago,
                direccion_entrega=data.direccion_entrega,
                notas=data.notas,
                total=total_pedido,
                estado="PENDIENTE",
                items=items_detalle,
            )

            uow.pedidos.add(nuevo_pedido)
            uow.commit()
            uow.session.refresh(nuevo_pedido)
            return PedidoRead.model_validate(nuevo_pedido)

    def list_by_usuario(
        self, usuario_id: int, skip: int = 0, limit: int = 20
    ) -> tuple[int, list[PedidoRead]]:
        with self.uow as uow:
            total, items = uow.pedidos.list_by_usuario(
                usuario_id=usuario_id, skip=skip, limit=limit
            )
            return total, [PedidoRead.model_validate(p) for p in items]

    def list_todos(
        self, skip: int = 0, limit: int = 20, estado: str | None = None
    ) -> tuple[int, list[PedidoRead]]:
        with self.uow as uow:
            total, items = uow.pedidos.list_todos(skip=skip, limit=limit, estado=estado)
            return total, [PedidoRead.model_validate(p) for p in items]

    def cambiar_estado(self, pedido_id: int, nuevo_estado: str) -> PedidoRead:
        with self.uow as uow:
            pedido = uow.pedidos.get_by_id(pedido_id)
            if not pedido:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Pedido no encontrado",
                )
            pedido.estado = nuevo_estado
            uow.pedidos.add(pedido)
            uow.commit()
            uow.session.refresh(pedido)
            return PedidoRead.model_validate(pedido)

    def cancelar_pedido(self, pedido_id: int, usuario_id: int) -> PedidoRead:
        with self.uow as uow:
            pedido = uow.pedidos.get_by_id(pedido_id)
            if not pedido:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Pedido no encontrado",
                )
            if pedido.usuario_id != usuario_id:
                raise HTTPException(
                    status_code=status.HTTP_403_FORBIDDEN,
                    detail="No tiene permiso para cancelar este pedido",
                )
            if pedido.estado != "PENDIENTE":
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"No se puede cancelar un pedido en estado '{pedido.estado}'",
                )

            pedido.estado = "CANCELADO"

            for item in pedido.items:
                prod = uow.productos.get_by_id(item.producto_id)
                if prod:
                    prod.stock += item.cantidad
                    prod.disponible = True
                    uow.productos.add(prod)

            uow.pedidos.add(pedido)
            uow.commit()
            uow.session.refresh(pedido)
            return PedidoRead.model_validate(pedido)

    def get_resumen(self):
        with self.uow as uow:
            return uow.pedidos.get_resumen()