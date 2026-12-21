CREATE TABLE posto (
    id INTEGER PRIMARY KEY,
    nome TEXT NOT NULL,
    endereco TEXT NOT NULL,
    distancia_km REAL NOT NULL
);

CREATE TABLE preco (
    id INTEGER PRIMARY KEY,
    posto_id INTEGER NOT NULL REFERENCES posto(id),
    combustivel TEXT NOT NULL,
    valor REAL NOT NULL,
    atualizado_em TEXT NOT NULL,
    UNIQUE (id_posto, combustivel)
);

PRAGMA foreign_keys = ON;