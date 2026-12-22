from fastapi import FastAPI, HTTPException
from modelos import Posto, InformePreco, Precos
from pathlib import Path
from datetime import datetime, timezone
from fastapi.middleware.cors import CORSMiddleware
from banco import criar_tabelas, get_session, SessionDep
import json
from tabelas import PostoDB, PrecoDB
from contextlib import asynccontextmanager
from sqlmodel import Field, Session, SQLModel, create_engine, select


@asynccontextmanager
async def lifespan(app: FastAPI):
    criar_tabelas() # roda uma vez, quando a API sobe
    yield # a API funciona aqui
app = FastAPI(title="DiviPostos API", lifespan=lifespan)


def buscar_posto_ou_404(session: Session, posto_id: int) -> PostoDB:
    posto_db = session.get(PostoDB, posto_id)
    
    if posto_db is None:
        raise HTTPException(status_code=404, detail="Posto não encontrado")
    return posto_db




app.add_middleware(
 CORSMiddleware,
 allow_origins=["http://localhost:5500", "http://127.0.0.1:5500"],
 allow_methods=["*"],
 allow_headers=["*"],
)

@app.get("/")
def raiz():
    return {"mensagem": "Api funcionando!"}

@app.get("/saude")
def status():
    return {"status": "ok" }

@app.get("/postos")
def listar_postos(session: SessionDep) -> list[Posto]:
    lista_postos = []
    consulta_postos_db = select(PostoDB)
    postos_db = session.exec(consulta_postos_db).all() 
    for posto_db in postos_db:
        lista_postos.append(montar_posto(session, posto_db))
        
    return lista_postos

@app.get("/postos/{posto_id}")
def obter_posto(posto_id: int, session: SessionDep) -> Posto:
    
    posto_db = buscar_posto_ou_404(session, posto_id)
    return montar_posto(session, posto_db,)

@app.post("/postos/{posto_id}/precos")
def atualizar_preco(posto_id: int, informe: InformePreco, session: SessionDep) -> Posto:
    posto_db = buscar_posto_ou_404(session, posto_id)
    # Retorno dos precos atualizados para o banco de dados
    consulta_preco_db = select(PrecoDB).where(PrecoDB.posto_id == posto_db.id, PrecoDB.combustivel == informe.combustivel)
    preco_db = session.exec(consulta_preco_db).one_or_none() 
    if preco_db is None:
        preco_db = PrecoDB(
            posto_id=posto_id,
            combustivel=informe.combustivel,
            valor=informe.preco,
            atualizado_em=datetime.now(timezone.utc)
        )
        
    else:
        preco_db.valor = informe.preco
        preco_db.atualizado_em = datetime.now(timezone.utc)
        
    session.add(preco_db)
    session.commit()

    # Retorno do posto atualizado para o front
    posto = montar_posto(session, posto_db)
    return posto

def montar_posto(session, posto_db):
    """
    Se não há preços, o modelo tem precos.gasolina = None ... precos.diesel = None
    Além disso, a data também passa a ser None. Neste caso, o frontend deve tratar para que
    na mensagem da ultima atualização seja exibido "Sem informação sobre a ultima atualização"
    """
    consulta_preco_db = select(PrecoDB).where(PrecoDB.posto_id == posto_db.id)
    preco_db = session.exec(consulta_preco_db).all() 

    precos = Precos()
    for preco in preco_db:
        setattr(precos, preco.combustivel, preco.valor)
    mais_recente = None
    if len(preco_db) != 0:    
        mais_recente = max(p.atualizado_em for p in preco_db).replace(tzinfo=timezone.utc)
    posto = Posto(
        id=posto_db.id, 
        nome=posto_db.nome, 
        endereco=posto_db.endereco, 
        distanciaKm=posto_db.distancia_km, 
        precos=precos,
        atualizadoEm=mais_recente)
    
    return posto