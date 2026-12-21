from banco import engine, criar_tabelas
from tabelas import PostoDB, PrecoDB
from pathlib import Path
from sqlmodel import Session, select
from datetime import datetime
import json


def carregar_postos():
    PASTA = Path(__file__).parent          # a pasta onde está este .py (backend/)
    caminho = PASTA / "postos_iniciais.json"
    combustiveis = ['gasolina', 'alcool', 'diesel']

    total_postos = 0
    total_precos = 0

    with open(caminho, encoding="utf-8") as arquivo:
        dados = json.load(arquivo)
        
    with Session(engine) as session:
        if session.exec(select(PostoDB)).first() is not None:
            print("Aviso: os postos já foram carregados previamente.")
            return
        for posto in dados:
            novo_posto = PostoDB(
                id=posto['id'],
                nome=posto['nome'], 
                endereco=posto['endereco'],
                distancia_km=posto['distanciaKm']
            )
            session.add(novo_posto) # "quero gravar isto"
            total_postos += 1

            data_da_atualizacao = datetime.fromisoformat(posto['atualizadoEm'])
            for tipo_comb in combustiveis:
                preco = posto['precos'].get(tipo_comb)   # None se não existir
                if preco is not None:
                    novo_preco = PrecoDB(
                        posto_id=novo_posto.id,
                        combustivel=tipo_comb,
                        valor=preco,
                        atualizado_em=data_da_atualizacao
                    )
                    session.add(novo_preco)
                    total_precos += 1
        session.commit()
        print(f"Foram carregados {total_postos} postos e {total_precos} preços.")

if __name__ == "__main__":
    criar_tabelas()
    carregar_postos()
        