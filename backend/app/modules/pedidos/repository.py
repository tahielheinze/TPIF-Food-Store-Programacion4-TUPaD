from datetime import UTC, datetime

from sqlmodel import Session, col, select

from app.modules.pedidos.models import Pedido
from app.modules.pedidos.schemas import ResumenPedidos


class PedidoRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_by_id(self, pedido_id: int) -> Pedido | None:
        return self.session.get(Pedido, pedido_id)

    def list_todos(
        self, skip: int = 0, limit: int = 20, estado: str | None = None
    ) -> tuple[int, list[Pedido]]:
        query = select(Pedido)
        
        # Ignorar filtro si es nulo, vacio o comodin "TODOS"/"ALL"
        if estado and estado.strip().upper() not in ["TODOS", "ALL", ""]:
            query = query.where(Pedido.estado == estado.strip().upper())

        total = len(self.session.exec(query).all())
        items = self.session.exec(
            query.order_by(col(Pedido.created_at).desc()).offset(skip).limit(limit)
        ).all()

        return total, list(items)

    def list_by_usuario(
        self, usuario_id: int, skip: int = 0, limit: int = 20, estado: str | None = None
    ) -> tuple[int, list[Pedido]]:
        query = select(Pedido).where(Pedido.usuario_id == usuario_id)
        if estado and estado.strip().upper() not in ["TODOS", "ALL", ""]:
            query = query.where(Pedido.estado == estado.strip().upper())

        total = len(self.session.exec(query).all())
        items = self.session.exec(
            query.order_by(col(Pedido.created_at).desc()).offset(skip).limit(limit)
        ).all()

        return total, list(items)

    def add(self, pedido: Pedido) -> Pedido:
        self.session.add(pedido)
        return pedido

    def get_resumen(self) -> ResumenPedidos:
        pedidos = list(self.session.exec(select(Pedido)).all())

        total_pedidos = len(pedidos)
        pendientes = sum(1 for p in pedidos if p.estado == "PENDIENTE")
        en_preparacion = sum(1 for p in pedidos if p.estado == "EN_PREPARACION")
        entregados = sum(1 for p in pedidos if p.estado == "ENTREGADO")
        cancelados = sum(1 for p in pedidos if p.estado == "CANCELADO")

        today_date = datetime.now(UTC).date()
        pedidos_hoy = sum(
            1 for p in pedidos
            if p.created_at and (p.created_at.date() if hasattr(p.created_at, 'date') else p.created_at) == today_date
        )

        ingresos_totales = sum(p.total for p in pedidos if p.estado == "ENTREGADO")

        return ResumenPedidos(
            total_pedidos=total_pedidos,
            pendientes=pendientes,
            en_preparacion=en_preparacion,
            entregados=entregados,
            cancelados=cancelados,
            pedidos_hoy=pedidos_hoy,
            ingresos_totales=ingresos_totales
        )