from sqlmodel import Field, SQLModel
from datetime import datetime
from sqlalchemy import UniqueConstraint


class PostoDB(SQLModel, table=True):
    __tablename__ = 'posto'
    id: int | None = Field(default=None, primary_key=True)
    nome: str
    endereco: str
    distancia_km: float

class PrecoDB(SQLModel, table=True):
    __tablename__ = 'preco'
    __table_args__ = (
        UniqueConstraint("posto_id", "combustivel", name="uq_posto_combustivel"),
    )
    id: int | None = Field(default=None, primary_key=True)
    posto_id: int = Field(foreign_key="posto.id") 
    combustivel: str
    valor: float 
    atualizado_em: datetime


    
    