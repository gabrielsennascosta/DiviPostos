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





def carregar_postos():
    PASTA = Path(__file__).parent          # a pasta onde está este .py (backend/)
    caminho = PASTA / "postos_iniciais.json"
    listaPostos = []

    with open(caminho, encoding="utf-8") as arquivo:
        dados = json.load(arquivo)
        for dictPosto in dados:
            listaPostos.append(Posto.model_validate(dictPosto))
        return listaPostos

def buscar_posto_ou_404(id):
    for posto in POSTOS:
        if posto.id == id:
            return posto
    raise HTTPException(status_code=404, detail="Posto não encontrado")


POSTOS: list[Posto] = carregar_postos()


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
def listarPostos() -> list[Posto]:
    return POSTOS
"""
@app.get("/postos/{posto_id}")
def retornarPosto(posto_id: int) -> Posto:
    return buscar_posto_ou_404(posto_id)
"""
@app.get("/postos/{posto_id}")
def obter_posto(posto_id: int, session: SessionDep) -> Posto:
    posto_db = session.get(PostoDB, posto_id)

    if posto_db is None:
        raise HTTPException(status_code=404, detail="Posto não encontrado")
    
    return montar_posto(session, posto_db,)

@app.post("/postos/{posto_id}/precos")
def atualizarPreco(posto_id: int, precos: InformePreco) -> Posto:
    posto = buscar_posto_ou_404(posto_id)
    setattr(posto.precos, precos.combustivel, precos.preco)
    posto.atualizadoEm = datetime.now(timezone.utc)
    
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