from fastapi import HTTPException, status

from app.modules.categorias.schemas import (
    CategoriaCreate,
    CategoriaRead,
    CategoriaUpdate,
)
from app.modules.categorias.unit_of_work import CategoriaUnitOfWork


class CategoriaService:
    def __init__(self, uow: CategoriaUnitOfWork | None = None):
        self.uow = uow or CategoriaUnitOfWork()

    def get_all_activas(self) -> list[CategoriaRead]:
        with self.uow as uow:
            categorias = uow.categorias.get_all_activas()
            return [CategoriaRead.model_validate(c) for c in categorias]

    def get_by_id(self, id: int) -> CategoriaRead:
        with self.uow as uow:
            categoria = uow.categorias.get_by_id(id)
            if not categoria or not categoria.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Categoria no encontrada"
                )
            return CategoriaRead.model_validate(categoria)

    def create(self, data: CategoriaCreate) -> CategoriaRead:
        with self.uow as uow:
            existente = uow.categorias.get_by_nombre(data.nombre)
            if existente:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="El nombre de la categoria ya existe"
                )
            from app.modules.categorias.models import Categoria
            nueva = Categoria(
                nombre=data.nombre,
                descripcion=data.descripcion,
                activo=True
            )
            uow.categorias.add(nueva)
            return CategoriaRead.model_validate(nueva)

    def update(self, id: int, data: CategoriaUpdate) -> CategoriaRead:
        with self.uow as uow:
            categoria = uow.categorias.get_by_id(id)
            if not categoria or not categoria.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Categoria no encontrada"
                )
            if data.nombre is not None and data.nombre != categoria.nombre:
                existente = uow.categorias.get_by_nombre(data.nombre)
                if existente:
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail="El nombre de la categoria ya existe"
                    )
                categoria.nombre = data.nombre
            if data.descripcion is not None:
                categoria.descripcion = data.descripcion
            uow.categorias.add(categoria)
            return CategoriaRead.model_validate(categoria)

    def delete_logico(self, id: int) -> None:
        with self.uow as uow:
            categoria = uow.categorias.get_by_id(id)
            if not categoria or not categoria.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Categoria no encontrada"
                )
            categoria.activo = False
            uow.categorias.add(categoria)