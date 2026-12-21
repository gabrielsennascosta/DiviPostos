from fastapi import FastAPI, HTTPException
from modelos import Posto, InformePreco
from pathlib import Path
from datetime import datetime, timezone
from fastapi.middleware.cors import CORSMiddleware


import json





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


app = FastAPI(title="DiviPostos API")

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

@app.get("/postos/{posto_id}")
def retornarPosto(posto_id: int) -> Posto:
    return buscar_posto_ou_404(posto_id)

@app.post("/postos/{posto_id}/precos")
def atualizarPreco(posto_id: int, precos: InformePreco) -> Posto:
    posto = buscar_posto_ou_404(posto_id)
    setattr(posto.precos, precos.combustivel, precos.preco)
    posto.atualizadoEm = datetime.now(timezone.utc)
    
    return posto
    