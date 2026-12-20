from fastapi import FastAPI, HTTPException
from modelos import Posto, InformePreco
from pathlib import Path
from datetime import datetime, timezone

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
print(len(POSTOS))

app = FastAPI(title="DiviPostos API")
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
    
    

@app.get("/livros/{livro_id}")
def obter_livro(livro_id: int, formato: str = "curto"):
    return {"id": livro_id, "formato": formato}


