from typing import Annotated
from fastapi import APIRouter, Depends, Query, status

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
    current_user: Annotated[Usuario, Depends(get_current_active_user)],
    service: PedidoService = Depends(get_pedido_service),
):
    return service.crear_pedido(data, current_user)


@router.get("", response_model=PedidosPaginados)
def listar_mis_pedidos(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    current_user: Usuario = Depends(get_current_active_user),
    service: PedidoService = Depends(get_pedido_service),
):
    total, items = service.list_by_usuario(
        usuario_id=current_user.id, skip=skip, limit=limit
    )
    return PedidosPaginados(total=total, items=items)


@router.get("/admin", response_model=PedidosPaginados)
def listar_todos_los_pedidos(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    estado: str | None = Query(None),
    current_admin: Usuario = Depends(require_role("admin")),
    service: PedidoService = Depends(get_pedido_service),
):
    total, items = service.list_todos(skip=skip, limit=limit, estado=estado)
    return PedidosPaginados(total=total, items=items)


@router.get("/resumen", response_model=ResumenPedidos)
def obtener_resumen(
    current_admin: Usuario = Depends(require_role("admin")),
    service: PedidoService = Depends(get_pedido_service),
):
    return service.get_resumen()


@router.patch("/{id}/estado", response_model=PedidoRead)
def cambiar_estado_pedido(
    id: int,
    data: CambioEstado,
    current_admin: Usuario = Depends(require_role("admin")),
    service: PedidoService = Depends(get_pedido_service),
):
    return service.cambiar_estado(id, data.estado)


@router.patch("/{id}/cancelar", response_model=PedidoRead)
def cancelar_pedido(
    id: int,
    current_user: Usuario = Depends(get_current_active_user),
    service: PedidoService = Depends(get_pedido_service),
):
    return service.cancelar_pedido(id, current_user.id)