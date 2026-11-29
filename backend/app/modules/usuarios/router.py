from fastapi import APIRouter, Depends

from app.core.deps import require_role
from app.modules.usuarios.models import Usuario
from app.modules.usuarios.schemas import UserPublic
from app.modules.usuarios.service import UsuarioService

router = APIRouter(prefix="/admin/usuarios", tags=["Admin Usuarios"])


def get_usuario_service() -> UsuarioService:
    return UsuarioService()


@router.get("", response_model=list[UserPublic])
def listar_usuarios(
    service: UsuarioService = Depends(get_usuario_service),
    current_admin: Usuario = Depends(require_role(["admin"]))
):
    return service.get_all()


@router.post("/{id}/activar", response_model=UserPublic)
def activar_usuario(
    id: int,
    service: UsuarioService = Depends(get_usuario_service),
    current_admin: Usuario = Depends(require_role(["admin"]))
):
    return service.activar(id)


@router.post("/{id}/desactivar", response_model=UserPublic)
def desactivar_usuario(
    id: int,
    service: UsuarioService = Depends(get_usuario_service),
    current_admin: Usuario = Depends(require_role(["admin"]))
):
    return service.desactivar(id, current_admin.id)