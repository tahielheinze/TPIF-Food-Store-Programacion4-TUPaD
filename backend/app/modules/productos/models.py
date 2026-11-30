from sqlmodel import Field, Relationship, SQLModel

from app.modules.categorias.models import Categoria


class Producto(SQLModel, table=True):
    __tablename__ = "producto"

    id: int | None = Field(default=None, primary_key=True)
    categoria_id: int = Field(foreign_key="categoria.id")
    nombre: str = Field(index=True)
    descripcion: str | None = Field(default=None)
    precio_base: float = Field(gt=0)
    imagen_url: str | None = Field(default=None)
    stock: int = Field(default=0, ge=0)
    disponible: bool = Field(default=True)
    activo: bool = Field(default=True)

    categoria: Categoria | None = Relationship()