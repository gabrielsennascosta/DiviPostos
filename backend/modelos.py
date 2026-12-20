from datetime import datetime
from pydantic import BaseModel

class Precos(BaseModel):
    gasolina: float | None = None
    alcool: float | None = None
    diesel: float | None = None

class Posto(BaseModel):
    id: int
    nome: str
    endereco: str
    distanciaKm: float
    precos: Precos
    atualizadoEm: datetime


if __name__ == "__main__":
    PostoA = Posto.model_validate({"id": 1,
            "nome": "Posto A",
            "endereco": "Rua Antônio Olímpio de Moraes, 123, Centro",
            "distanciaKm": 1.5,
            "precos": {
                "gasolina": 4.7,
                "alcool": 3.5,
                "diesel": 4.2
            },
            "atualizadoEm": "2026-12-18T09:30:00"})

    PostoB = Posto.model_validate({
            "id": 2,
            "nome": "Posto B",
            "endereco": "Rua Bahia, 300, Centro",
            "distanciaKm": 2.1,
            "precos": {
                "gasolina": 5.1,
                "alcool": 3.2,
                "diesel": None
            },
            "atualizadoEm": "2026-12-18T07:30:00"
        })

    print(PostoA.precos)
    print(PostoB.precos)

