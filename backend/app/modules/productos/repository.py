from collections.abc import Sequence

from sqlmodel import Session, func, select

from app.core.base_repository import BaseRepository
from app.modules.productos.models import Producto


class ProductoRepository(BaseRepository[Producto]):
    def __init__(self, session: Session):
        super().__init__(Producto, session)

    def search_paginados(
        self,
        skip: int = 0,
        limit: int = 20,
        search: str | None = None,
        categoria_id: int | None = None,
        disponible: bool | None = None
    ) -> tuple[int, Sequence[Producto]]:
        query = select(Producto).where(Producto.activo == True)

        if search:
            query = query.where(Producto.nombre.ilike(f"%{search}%"))
        if categoria_id is not None:
            query = query.where(Producto.categoria_id == categoria_id)
        if disponible is not None:
            query = query.where(Producto.disponible == disponible)

        count_query = select(func.count()).select_from(query.subquery())
        total = self.session.exec(count_query).one()

        items_query = query.offset(skip).limit(limit)
        items = self.session.exec(items_query).all()

        return total, items