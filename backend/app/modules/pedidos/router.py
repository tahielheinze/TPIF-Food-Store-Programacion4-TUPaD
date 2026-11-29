from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.core.deps import get_current_active_user, require_role
from app.modules.pedidos.schemas import (
    CambioEstado,
    PedidoCreate,
    PedidoRead,
    PedidosPaginados,
    ResumenPedidos,
)
from app.modules.pedidos.service import PedidoService
from app.modules.usuarios.models import Usuario

router = APIRouter(prefix="/pedidos", tags=["Pedidos"])


def get_pedido_service() -> PedidoService:
    return PedidoService()


@router.post("", response_model=PedidoRead, status_code=status.HTTP_201_CREATED)
def crear_pedido(
    data: PedidoCreate,
    service: PedidoService = Depends(get_pedido_service),
    current_user: Usuario = Depends(get_current_active_user)
):
    if current_user.id is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Usuario invalido")
    return service.create_pedido(current_user.id, data)


@router.get("", response_model=PedidosPaginados)
def listar_pedidos(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    estado: str | None = Query(None),
    service: PedidoService = Depends(get_pedido_service),
    current_user: Usuario = Depends(get_current_active_user)
):
    if current_user.id is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Usuario invalido")
    return service.get_pedidos(
        usuario_id=current_user.id,
        role=current_user.role,
        skip=skip,
        limit=limit,
        estado=estado
    )


@router.get("/resumen", response_model=ResumenPedidos)
def obtener_resumen(
    service: PedidoService = Depends(get_pedido_service),
    current_admin: Usuario = Depends(require_role("admin"))
):
    return service.get_resumen()


@router.get("/{id}", response_model=PedidoRead)
def obtener_pedido(
    id: int,
    service: PedidoService = Depends(get_pedido_service),
    current_user: Usuario = Depends(get_current_active_user)
):
    if current_user.id is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Usuario invalido")
    return service.get_pedido_by_id(id, current_user.id, current_user.role)


@router.patch("/{id}/estado", response_model=PedidoRead)
def cambiar_estado_pedido(
    id: int,
    data: CambioEstado,
    service: PedidoService = Depends(get_pedido_service),
    current_admin: Usuario = Depends(require_role("admin"))
):
    return service.cambiar_estado(id, data.estado)


@router.patch("/{id}/cancelar", response_model=PedidoRead)
def cancelar_pedido(
    id: int,
    service: PedidoService = Depends(get_pedido_service),
    current_user: Usuario = Depends(get_current_active_user)
):
    if current_user.id is None:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Usuario invalido")
    return service.cancelar_cliente(id, current_user.id)