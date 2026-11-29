from datetime import UTC, datetime

from sqlmodel import Field, Relationship, SQLModel

from app.models.base import BaseModelWithAudit


class UsuarioRol(SQLModel, table=True):
    __tablename__: str = "usuario_rol"

    usuario_id: int = Field(foreign_key="usuario.id", primary_key=True)
    rol_id: int = Field(foreign_key="rol.id", primary_key=True)
    asignado_por_id: int | None = Field(default=None, foreign_key="usuario.id")
    expires_at: datetime | None = Field(default=None)
    created_at: datetime = Field(
        default_factory=lambda: datetime.now(UTC),
        nullable=False
    )


class Rol(SQLModel, table=True):
    __tablename__: str = "rol"

    id: int | None = Field(default=None, primary_key=True)
    nombre: str = Field(unique=True, index=True, max_length=50)
    descripcion: str | None = Field(default=None, max_length=255)

    usuarios: list["Usuario"] = Relationship(
        back_populates="roles",
        link_model=UsuarioRol,
        sa_relationship_kwargs={
            "primaryjoin": "Rol.id == UsuarioRol.rol_id",
            "secondaryjoin": "Usuario.id == UsuarioRol.usuario_id",
        }
    )


class Usuario(BaseModelWithAudit, table=True):
    __tablename__: str = "usuario"

    nombre: str = Field(max_length=100)
    apellido: str = Field(max_length=100)
    email: str = Field(unique=True, index=True, max_length=150)
    celular: str | None = Field(default=None, max_length=30)
    password_hash: str = Field(max_length=255)

    roles: list[Rol] = Relationship(
        back_populates="usuarios",
        link_model=UsuarioRol,
        sa_relationship_kwargs={
            "primaryjoin": "Usuario.id == UsuarioRol.usuario_id",
            "secondaryjoin": "Rol.id == UsuarioRol.rol_id",
        }
    )