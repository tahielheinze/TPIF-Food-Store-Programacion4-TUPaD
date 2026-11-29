from collections.abc import Sequence
from datetime import UTC, datetime

from sqlmodel import Session, func, select

from app.core.base_repository import BaseRepository
from app.modules.pedidos.models import Pedido
from app.modules.pedidos.schemas import ResumenPedidos


class PedidoRepository(BaseRepository[Pedido]):
    def __init__(self, session: Session):
        super().__init__(Pedido, session)

    def list_by_usuario(
        self,
        usuario_id: int,
        skip: int = 0,
        limit: int = 20,
        estado: str | None = None
    ) -> tuple[int, Sequence[Pedido]]:
        query = select(Pedido).where(Pedido.usuario_id == usuario_id)
        if estado:
            query = query.where(Pedido.estado == estado)

        count_query = select(func.count()).select_from(query.subquery())
        total = self.session.exec(count_query).one()

        items_query = query.order_by(Pedido.created_at.desc()).offset(skip).limit(limit)
        items = self.session.exec(items_query).all()
        return total, items

    def list_todos(
        self,
        skip: int = 0,
        limit: int = 20,
        estado: str | None = None
    ) -> tuple[int, Sequence[Pedido]]:
        query = select(Pedido)
        if estado:
            query = query.where(Pedido.estado == estado)

        count_query = select(func.count()).select_from(query.subquery())
        total = self.session.exec(count_query).one()

        items_query = query.order_by(Pedido.created_at.desc()).offset(skip).limit(limit)
        items = self.session.exec(items_query).all()
        return total, items

    def get_resumen(self) -> ResumenPedidos:
        todos = self.session.exec(select(Pedido)).all()
        pendientes = sum(1 for p in todos if p.estado == "PENDIENTE")
        en_preparacion = sum(1 for p in todos if p.estado == "EN_PREPARACION")
        entregados = sum(1 for p in todos if p.estado == "ENTREGADO")
        cancelados = sum(1 for p in todos if p.estado == "CANCELADO")

        ingresos = sum(p.total for p in todos if p.estado == "ENTREGADO")

        hoy_inicio = datetime.now(UTC).replace(
            hour=0, minute=0, second=0, microsecond=0
        )
        pedidos_hoy = sum(
            1 for p in todos if p.created_at.astimezone(UTC) >= hoy_inicio
        )

        return ResumenPedidos(
            pendientes=pendientes,
            en_preparacion=en_preparacion,
            entregados=entregados,
            cancelados=cancelados,
            pedidos_hoy=pedidos_hoy,
            ingresos_entregados=ingresos
        )