from typing import TYPE_CHECKING, List, Optional
from sqlmodel import Field, Relationship, SQLModel

if TYPE_CHECKING:
    from app.modules.pedidos.models import Pedido


class Usuario(SQLModel, table=True):
    __tablename__ = "usuario"

    id: Optional[int] = Field(default=None, primary_key=True)
    username: str = Field(unique=True, index=True)
    email: str = Field(unique=True)
    hashed_password: str
    full_name: str
    is_active: bool = Field(default=True)
    role: str = Field(default="user")

    # Relacion inversa para SQLAlchemy
    pedidos: List["Pedido"] = Relationship(back_populates="usuario")