# Food Store — Trabajo Final Integrador (Programación 4)

Aplicacion Full Stack para gestion de pedidos de comida, construida con FastAPI, SQLModel y PostgreSQL en el Backend, y React, TypeScript, Zustand y TanStack Query en el Frontend.

---

## Recursos y Documentación

- 📹 **Video de Presentación:** [Enlace al video de demostración](#)
- 📝 **Documentación de la API:** Disponible en `/docs` (Swagger) y `/redoc` una vez ejecutado el backend.

---

## Requisitos Previos

* **Python:** 3.11 a 3.13 (SQLModel v0.0.22).
* **Node.js:** v20.19 o superior.
* **Gestor de Paquetes Frontend:** `pnpm` v9 o superior.
* **Base de Datos:** PostgreSQL 15+ (o SQLite local para pruebas rapidas).

---

## Arquitectura del Sistema

El sistema aplica una arquitectura desacoplada y dividida en capas para separar estrictamente la lógica de interfaz de usuario de la persistencia de datos y reglas transaccionales:

[ Frontend Web ]    ──────►      HTTP / REST (cookie HttpOnly)    ──────►      [ Backend REST API ]
React + TS + Vite                                                               FastAPI + SQLModel
(TanStack Query / Zustand)                                                  (Unit of Work + PostgreSQL)

- **Backend:** FastAPI, SQLModel (Pydantic v2), PostgreSQL (o SQLite), `python-jose` (JWT), `passlib/bcrypt`.
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS, TanStack Query/Form/Table, Zustand.

---

## Estructura del Proyecto

El proyecto se organiza en dos paquetes independientes:

```text
TPI_HeinzeTahielNoe_Unidad10/
├── backend/            # API REST FastAPI + SQLModel + Unit of Work
│   ├── app/
│   │   ├── core/       # Infraestructura compartida (Security, UoW, BaseRepository, Deps)
│   │   ├── db/         # Seed idempotente de base de datos
│   │   └── modules/    # Dominios (auth, usuarios, categorias, productos, pedidos)
│   ├── .env.example
│   └── requirements.txt
└── frontend/           # SPA React + TypeScript + Feature Folders
    ├── src/
    │   ├── features/   # Modulos por feature (auth, categorias, productos, usuarios, pedidos)
    │   ├── shared/     # UI base, Axios, TanStack Query y Layout
    │   ├── routes/     # ProtectedRoute y AppRouter
    │   └── store/      # Stores globales Zustand (authStore y cartStore)
    ├── .env.example
    └── package.json
```

---

## Características Principales

### Frontend Web (`/frontend`)
- **Autenticación:** Sesión gestionada mediante cookie `HttpOnly` y rutas protegidas por roles (`admin` / `user`).
- **Catálogo & Carrito:** Búsqueda en tiempo real, filtros, paginación en servidor, estados de carga (*skeletons*) y carrito persistente con Zustand.
- **Panel Administrador:** Métricas del negocio, ABM de productos y categorías con TanStack Table/Form, gestión de stock y control de usuarios.

### Backend REST API (`/backend`)
- **Patrón Unit of Work:** Gestión transaccional atómica en la capa de servicios (`commit`/`rollback` centralizado).
- **Reglas de Negocio:** 
  - Descuento automático de stock al crear el pedido e inmutabilidad de precios mediante copia de datos (`DetallePedido`).
  - Restitución de stock al cancelar pedidos en estado `PENDIENTE`.
  - Máquina de estados para el seguimiento del pedido (`PENDIENTE` ➔ `EN_PREPARACION` ➔ `ENTREGADO` / `CANCELADO`).
- **Mantenimiento:** Baja lógica (*soft delete*) en usuarios, productos y categorías.

---

## Instalación y Ejecución Backend

```text
1. Posicionarse en la carpeta del backend:
    cd backend

2. Crear y activar el entorno virtual de Python:
    python -m venv .venv
    .venv\Scripts\activate

3. Instalar dependencias:
    pip install -r requirements.txt

4. Configurar las variables de entorno desde la plantilla:
    copy .env.example .env

5. Ejecute el script de datos iniciales:
    python -m app.db.seed

6. Iniciar el servidor FastAPI con Uvicorn:
    uvicorn app.main:app --reload

API disponible en http://localhost:8000 | Swagger Docs en /docs.
```

---

## Instalación y Ejecución Frontend

```text
1. Posicionarse en la carpeta del frontend:
    cd Frontend

2. Instalar los paquetes fijados en package.json:
    pnpm install
    # o con npm:
    npm install

3. Copie el archivo .env.example a .env:
    copy .env.example .env

4. Verifique la compilacion de tipos de TypeScript:
    pnpm build

5. Inicie el servidor de desarrollo:
    pnpm dev
```

## Credenciales del Usuario Semilla (Seed)

- Rol Administrador:
    - Usuario: admin
    - Email: admin@foodstore.com
    - Contrasenia: Admin1234!