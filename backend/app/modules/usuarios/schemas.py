from pydantic import BaseModel, ConfigDict, EmailStr


class UsuarioCreate(BaseModel):
    username: str
    email: EmailStr
    password: str
    full_name: str | None = None
    role: str = "cliente"


class UsuarioUpdate(BaseModel):
    email: EmailStr | None = None
    full_name: str | None = None
    role: str | None = None
    is_active: bool | None = None


class UsuarioRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    email: EmailStr
    full_name: str | None = None
    role: str
    is_active: bool


# Aliases para garantizar compatibilidad con importaciones previas
UsuarioPublic = UsuarioRead
UserPublic = UsuarioRead