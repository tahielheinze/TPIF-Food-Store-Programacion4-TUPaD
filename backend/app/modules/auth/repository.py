from sqlmodel import Session, select

from app.modules.usuarios.models import Usuario


class AuthRepository:
    def __init__(self, session: Session):
        self.session = session

    def get_by_username(self, username: str) -> Usuario | None:
        statement = select(Usuario).where(Usuario.username == username)
        return self.session.exec(statement).first()

    def get_by_email(self, email: str) -> Usuario | None:
        statement = select(Usuario).where(Usuario.email == email)
        return self.session.exec(statement).first()

    def add(self, usuario: Usuario) -> Usuario:
        self.session.add(usuario)
        return usuario