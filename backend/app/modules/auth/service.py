from fastapi import HTTPException, Response, status

from app.core.config import settings
from app.core.security import create_access_token, get_password_hash, verify_password
from app.modules.auth.schemas import TokenResponse
from app.modules.auth.unit_of_work import AuthUnitOfWork
from app.modules.usuarios.models import Usuario
from app.modules.usuarios.schemas import UsuarioCreate, UsuarioRead


class AuthService:
    def __init__(self, uow: AuthUnitOfWork | None = None):
        self.uow = uow or AuthUnitOfWork()

    def login(
        self,
        username: str,
        password: str,
        response: Response | None = None
    ) -> TokenResponse:
        with self.uow as uow:
            usuario = uow.auth.get_by_username(username)
            if not usuario or not verify_password(password, usuario.hashed_password):
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Credenciales invalidas",
                )
            if not usuario.is_active:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Usuario inactivo",
                )

            access_token = create_access_token(
                subject=str(usuario.id)
            )

            if response:
                response.set_cookie(
                    key=settings.COOKIE_NAME,
                    value=access_token,
                    httponly=True,
                    samesite="lax",
                    secure=False,
                )

            return TokenResponse(access_token=access_token, token_type="bearer")

    def register(self, data: UsuarioCreate) -> UsuarioRead:
        with self.uow as uow:
            if uow.auth.get_by_username(data.username):
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="El nombre de usuario ya se encuentra registrado",
                )
            if uow.auth.get_by_email(data.email):
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="El correo electronico ya se encuentra registrado",
                )

            hashed_pw = get_password_hash(data.password)
            nuevo_usuario = Usuario(
                username=data.username,
                email=data.email,
                hashed_password=hashed_pw,
                full_name=data.full_name,
                role=getattr(data, "role", "cliente"),
                is_active=True,
            )
            uow.auth.add(nuevo_usuario)
            uow.commit()
            uow.session.refresh(nuevo_usuario)
            return UsuarioRead.model_validate(nuevo_usuario)