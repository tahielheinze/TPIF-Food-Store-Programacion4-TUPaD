from sqlmodel import Session, SQLModel, select

from app.core.database import create_all_tables, engine
from app.core.security import get_password_hash
from app.modules.categorias.models import Categoria
from app.modules.productos.models import Producto
from app.modules.usuarios.models import Usuario


def run_seed() -> None:
    SQLModel.metadata.drop_all(engine)
    create_all_tables()

    with Session(engine) as session:
        # 1. Crear Usuario Admin
        admin = session.exec(
            select(Usuario).where(Usuario.username == "admin")
        ).first()

        if not admin:
            admin = Usuario(
                username="admin",
                email="admin@foodstore.com",
                full_name="Administrador del Sistema",
                hashed_password=get_password_hash("Admin1234!"),
                role="admin",
                is_active=True,
            )
            session.add(admin)
            session.commit()

        # 2. Crear Categorias
        cat_hamb = Categoria(nombre="Hamburguesas", descripcion="Hamburguesas artesanales", activo=True)
        cat_piz = Categoria(nombre="Pizzas", descripcion="Pizzas a la piedra", activo=True)
        cat_beb = Categoria(nombre="Bebidas", descripcion="Gaseosas y aguas", activo=True)

        session.add(cat_hamb)
        session.add(cat_piz)
        session.add(cat_beb)
        session.commit()
        session.refresh(cat_hamb)
        session.refresh(cat_piz)
        session.refresh(cat_beb)

        if cat_hamb.id is None or cat_piz.id is None or cat_beb.id is None:
            raise ValueError("Error al generar IDs de categorias")

        # 3. Crear Productos
        prods = [
            Producto(
                categoria_id=cat_hamb.id,
                nombre="Hamburguesa Doble Cheese",
                descripcion="Carne doble con queso cheddar",
                precio_base=8500.0,
                imagen_url="https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
                stock=50,
                disponible=True,
                activo=True
            ),
            Producto(
                categoria_id=cat_hamb.id,
                nombre="Hamburguesa Bacon Crisp",
                descripcion="Con tocino crocante y salsa barbacoa",
                precio_base=9200.0,
                imagen_url="https://images.unsplash.com/photo-1550547660-d9450f859349",
                stock=40,
                disponible=True,
                activo=True
            ),
            Producto(
                categoria_id=cat_piz.id,
                nombre="Pizza Mozzarella",
                descripcion="Queso mozzarella y aceitunas verdes",
                precio_base=11000.0,
                imagen_url="https://images.unsplash.com/photo-1513104890138-7c749659a591",
                stock=30,
                disponible=True,
                activo=True
            ),
            Producto(
                categoria_id=cat_piz.id,
                nombre="Pizza Fugazzeta",
                descripcion="Mucha cebolla y queso mozzarella",
                precio_base=12500.0,
                imagen_url="https://images.unsplash.com/photo-1574071318508-1cdbab80d002",
                stock=25,
                disponible=True,
                activo=True
            ),
            Producto(
                categoria_id=cat_beb.id,
                nombre="Gaseosa Cola 500ml",
                descripcion="Bebida refrescante",
                precio_base=2200.0,
                imagen_url="https://images.unsplash.com/photo-1622483767028-3f66f32aef97",
                stock=100,
                disponible=True,
                activo=True
            ),
            Producto(
                categoria_id=cat_beb.id,
                nombre="Agua Mineral 500ml",
                descripcion="Sin gas",
                precio_base=1800.0,
                imagen_url="https://images.unsplash.com/photo-1710661235383-f0ce5e151739",
                stock=100,
                disponible=True,
                activo=True
            )
        ]

        for p in prods:
            session.add(p)
        session.commit()


if __name__ == "__main__":
    run_seed()