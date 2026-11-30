from pydantic import BaseModel, ConfigDict, Field


class ProductoCreate(BaseModel):
    nombre: str
    descripcion: str | None = None
    precio_base: float = Field(gt=0)
    stock: int = Field(default=0, ge=0)
    imagen_url: str | None = None
    categoria_id: int = Field(ge=1)
    disponible: bool = True


class ProductoUpdate(BaseModel):
    nombre: str | None = None
    descripcion: str | None = None
    precio_base: float | None = Field(default=None, gt=0)
    stock: int | None = Field(default=None, ge=0)
    imagen_url: str | None = None
    categoria_id: int | None = Field(default=None, ge=1)
    disponible: bool | None = None
    activo: bool | None = None


class ProductoStockUpdate(BaseModel):
    stock: int = Field(ge=0)


class ProductoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    categoria_id: int
    nombre: str
    descripcion: str | None = None
    precio_base: float
    imagen_url: str | None = None
    stock: int
    disponible: bool
    activo: bool


class ProductosPaginados(BaseModel):
    total: int
    items: list[ProductoRead]