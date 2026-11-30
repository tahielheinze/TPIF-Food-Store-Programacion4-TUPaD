from fastapi import HTTPException, status

from app.modules.productos.models import Producto
from app.modules.productos.schemas import (
    ProductoCreate,
    ProductoRead,
    ProductoStockUpdate,
    ProductoUpdate,
)
from app.modules.productos.unit_of_work import ProductoUnitOfWork


class ProductoService:
    def __init__(self, uow: ProductoUnitOfWork | None = None):
        self.uow = uow or ProductoUnitOfWork()

    def get_paginados(
        self,
        skip: int = 0,
        limit: int = 20,
        search: str | None = None,
        categoria_id: int | None = None,
        disponible: bool | None = None,
    ) -> dict:
        with self.uow as uow:
            total, items = uow.productos.search_paginados(
                skip=skip,
                limit=limit,
                search=search,
                categoria_id=categoria_id,
                disponible=disponible,
            )
            return {
                "total": total,
                "items": [ProductoRead.model_validate(p) for p in items],
            }

    def get_by_id(self, producto_id: int) -> ProductoRead:
        with self.uow as uow:
            producto = uow.productos.get_by_id(producto_id)
            if not producto or not producto.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Producto no encontrado",
                )
            return ProductoRead.model_validate(producto)

    def create(self, data: ProductoCreate) -> ProductoRead:
        with self.uow as uow:
            categoria = uow.categorias.get_by_id(data.categoria_id)
            if not categoria or not categoria.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="La categoria seleccionada no existe o esta inactiva",
                )

            nuevo = Producto(**data.model_dump())
            uow.productos.add(nuevo)
            uow.commit()
            uow.session.refresh(nuevo)
            return ProductoRead.model_validate(nuevo)

    def update(self, producto_id: int, data: ProductoUpdate) -> ProductoRead:
        with self.uow as uow:
            producto = uow.productos.get_by_id(producto_id)
            if not producto or not producto.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Producto no encontrado",
                )

            if data.categoria_id is not None:
                cat = uow.categorias.get_by_id(data.categoria_id)
                if not cat or not cat.activo:
                    raise HTTPException(
                        status_code=status.HTTP_404_NOT_FOUND,
                        detail="La categoria seleccionada no existe",
                    )

            for field, val in data.model_dump(exclude_unset=True).items():
                setattr(producto, field, val)

            uow.productos.add(producto)
            uow.commit()
            uow.session.refresh(producto)
            return ProductoRead.model_validate(producto)

    def update_stock(self, producto_id: int, data: ProductoStockUpdate) -> ProductoRead:
        with self.uow as uow:
            producto = uow.productos.get_by_id(producto_id)
            if not producto or not producto.activo:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Producto no encontrado",
                )
            producto.stock = data.stock
            if producto.stock > 0:
                producto.disponible = True
            else:
                producto.disponible = False

            uow.productos.add(producto)
            uow.commit()
            uow.session.refresh(producto)
            return ProductoRead.model_validate(producto)

    def delete_logico(self, producto_id: int) -> None:
        with self.uow as uow:
            producto = uow.productos.get_by_id(producto_id)
            if not producto:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Producto no encontrado",
                )
            producto.activo = False
            producto.disponible = False
            uow.productos.add(producto)
            uow.commit()