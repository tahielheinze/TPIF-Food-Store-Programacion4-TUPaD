from sqlmodel import Session, col, select

from app.modules.productos.models import Producto


class ProductoRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_by_id(self, producto_id: int) -> Producto | None:
        return self.session.get(Producto, producto_id)

    def search_paginados(
        self,
        skip: int = 0,
        limit: int = 20,
        search: str | None = None,
        categoria_id: int | None = None,
        disponible: bool | None = None,
    ) -> tuple[int, list[Producto]]:
        query = select(Producto).where(Producto.activo == True)

        if search:
            query = query.where(col(Producto.nombre).ilike(f"%{search}%"))

        if categoria_id is not None:
            query = query.where(Producto.categoria_id == categoria_id)

        if disponible is not None:
            query = query.where(Producto.disponible == disponible)

        total = len(self.session.exec(query).all())
        items = self.session.exec(query.offset(skip).limit(limit)).all()

        return total, list(items)

    def list_todos(
        self,
        skip: int = 0,
        limit: int = 20,
        search: str | None = None,
        categoria_id: int | None = None,
    ) -> tuple[int, list[Producto]]:
        return self.search_paginados(
            skip=skip, limit=limit, search=search, categoria_id=categoria_id
        )

    def add(self, producto: Producto) -> Producto:
        self.session.add(producto)
        return producto