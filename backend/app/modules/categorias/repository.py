from sqlmodel import Session, col, select

from app.modules.categorias.models import Categoria


class CategoriaRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_by_id(self, categoria_id: int) -> Categoria | None:
        return self.session.get(Categoria, categoria_id)

    def get_by_nombre(self, nombre: str) -> Categoria | None:
        statement = select(Categoria).where(col(Categoria.nombre).ilike(nombre.strip()))
        return self.session.exec(statement).first()

    def get_all_activas(self) -> list[Categoria]:
        statement = select(Categoria).where(Categoria.activo == True)
        return list(self.session.exec(statement).all())

    def add(self, categoria: Categoria) -> Categoria:
        self.session.add(categoria)
        return categoria