from fastapi import APIRouter, Depends, Query, status

from app.core.deps import require_role
from app.modules.usuarios.models import Usuario
from app.modules.usuarios.schemas import (
    UsuarioCreate,
    UsuarioRead,
    UsuarioUpdate,
)
from app.modules.usuarios.service import UsuarioService

router = APIRouter(prefix="/usuarios", tags=["Usuarios"])


def get_usuario_service() -> UsuarioService:
    return UsuarioService()


@router.get("", response_model=list[UsuarioRead])
def listar_usuarios(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    current_admin: Usuario = Depends(require_role("admin")),
    service: UsuarioService = Depends(get_usuario_service),
):
    return service.get_all(skip=skip, limit=limit)


@router.post("", response_model=UsuarioRead, status_code=status.HTTP_201_CREATED)
def crear_usuario(
    data: UsuarioCreate,
    service: UsuarioService = Depends(get_usuario_service),
):
    return service.create(data)


@router.get("/{id}", response_model=UsuarioRead)
def obtener_usuario(
    id: int,
    current_admin: Usuario = Depends(require_role("admin")),
    service: UsuarioService = Depends(get_usuario_service),
):
    return service.get_by_id(id)


@router.put("/{id}", response_model=UsuarioRead)
def actualizar_usuario(
    id: int,
    data: UsuarioUpdate,
    current_admin: Usuario = Depends(require_role("admin")),
    service: UsuarioService = Depends(get_usuario_service),
):
    return service.update(id, data)