from app.core.unit_of_work import UnitOfWork
from app.modules.auth.repository import AuthRepository


class AuthUnitOfWork(UnitOfWork):
    def __enter__(self):
        super().__enter__()
        self.auth = AuthRepository(self.session)
        return self