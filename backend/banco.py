import tabelas
from pathlib import Path
from sqlmodel import SQLModel, create_engine

PASTA = Path(__file__).parent
engine = create_engine(f"sqlite:///{PASTA / 'divipostos.db'}", echo=True)

def criar_tabelas():
    SQLModel.metadata.create_all(engine)