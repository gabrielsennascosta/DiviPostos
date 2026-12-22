import tabelas
from pathlib import Path
from sqlmodel import SQLModel, create_engine
from typing import Annotated
from fastapi import Depends
from sqlmodel import Session

PASTA = Path(__file__).parent
engine = create_engine(f"sqlite:///{PASTA / 'divipostos.db'}", echo=False)

def criar_tabelas():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session # entrega a sessão para a rota e fecha depois
SessionDep = Annotated[Session, Depends(get_session)]
