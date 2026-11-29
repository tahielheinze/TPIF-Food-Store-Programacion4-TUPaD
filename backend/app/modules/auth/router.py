from fastapi import APIRouter, Depends, Response, status
from fastapi.security import OAuth2PasswordRequestForm

from app.core.deps import get_current_active_user
from app.modules.auth.service import AuthService
from app.modules.usuarios.models import Usuario
from app.modules.usuarios.schemas import UserCreate, UserPublic

router = APIRouter(prefix="/auth", tags=["Autenticacion"])


def get_auth_service() -> AuthService:
    return AuthService()


@router.post("/register", response_model=UserPublic, status_code=status.HTTP_201_CREATED)
def registrar_usuario(
    user_in: UserCreate,
    service: AuthService = Depends(get_auth_service)
):
    return service.register(user_in)


@router.post("/token")
def login(
    response: Response,
    form_data: OAuth2PasswordRequestForm = Depends(),
    service: AuthService = Depends(get_auth_service)
):
    return service.login(form_data.username, form_data.password, response)


@router.post("/logout")
def logout(
    response: Response,
    service: AuthService = Depends(get_auth_service)
):
    return service.logout(response)


@router.get("/me", response_model=UserPublic)
def obtener_perfil(
    current_user: Usuario = Depends(get_current_active_user)
):
    return UserPublic.model_validate(current_user)