from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class ItemPedidoCreate(BaseModel):
    producto_id: int = Field(ge=1)
    cantidad: int = Field(ge=1)


class PedidoCreate(BaseModel):
    forma_pago: str
    direccion_entrega: str = Field(min_length=5)
    notas: str | None = None
    items: list[ItemPedidoCreate] = Field(min_length=1)


class DetallePedidoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    producto_id: int
    nombre_producto: str
    precio_unitario: float
    cantidad: int
    subtotal: float


class PedidoRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    usuario_id: int
    estado: str
    forma_pago: str
    direccion_entrega: str
    notas: str | None = None
    total: float
    created_at: datetime | None = None
    updated_at: datetime | None = None
    items: list[DetallePedidoRead] = []


class PedidosPaginados(BaseModel):
    total: int
    items: list[PedidoRead]


class ResumenPedidos(BaseModel):
    total_pedidos: int
    pendientes: int
    en_preparacion: int
    entregados: int
    cancelados: int
    pedidos_hoy: int
    ingresos_totales: float


class CambioEstado(BaseModel):
    estado: str