from sqlmodel import Field, Relationship, SQLModel

from app.models.base import BaseModelWithAudit


class ProductoCategoria(SQLModel, table=True):
    __tablename__: str = "producto_categoria"

    producto_id: int = Field(foreign_key="producto.id", primary_key=True)
    categoria_id: int = Field(foreign_key="categoria.id", primary_key=True)
    es_principal: bool = Field(default=False)


class Categoria(BaseModelWithAudit, table=True):
    __tablename__: str = "categoria"

    nombre: str = Field(unique=True, index=True, max_length=100)
    descripcion: str | None = Field(default=None, max_length=255)

    productos: list["Producto"] = Relationship(
        back_populates="categorias",
        link_model=ProductoCategoria
    )


class Producto(BaseModelWithAudit, table=True):
    __tablename__: str = "producto"

    nombre: str = Field(index=True, max_length=150)
    descripcion: str | None = Field(default=None, max_length=500)
    precio: float = Field(gt=0)
    stock_cantidad: int = Field(default=0, ge=0)

    categorias: list[Categoria] = Relationship(
        back_populates="productos",
        link_model=ProductoCategoria
    )