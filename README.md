# Projeto DiviPostos
## Autor:  Gabriel Senna
>Resumo:  Este projeto nasceu de uma vontade pessoal de aprender a desenvolver sites e aplicativos. Então, trata-se da primeira vez do autor desenvolvendo algo do tipo. A ideia é um app/site em que baseado na localização do usuário, é possível determinar um posto próximo com melhor preço. Os preços são atualizados pelos próprios usuários.

## Como rodar

O projeto tem duas partes que rodam ao mesmo tempo, cada uma no seu terminal:

- **API** (backend, Python + FastAPI): `http://127.0.0.1:8000`
- **Site** (frontend, HTML/CSS/JS): `http://localhost:5500`

### Pré-requisitos

- Python 3.10 ou mais novo (`python --version`)
- Git

### 1. Clonar o repositório

```powershell
git clone https://github.com/gabrielsennascosta/DiviPostos.git
cd DiviPostos
```

### 2. Preparar a API (só na primeira vez)

Na pasta `backend`:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

- No Git Bash, a ativação é `source .venv/Scripts/activate`.
- Se o PowerShell disser que a execução de scripts está desabilitada, use o Git Bash ou veja a política de execução do Windows (`Set-ExecutionPolicy`).
- Depois de ativar, o terminal deve começar com `(.venv)`.

### 3. Subir a base de dados (terminal 1)

Na pasta `backend`, ative o ambiente `(.venv)` no terminal. Isto é:

```powershell
.venv\Scripts\Activate.ps1
```
Em seguida, execute `popular_banco.py`:

```powershell
python popular_banco.py
```
Para recomeçar o banco, basta apagar `divipostos.db` na pasta `backend` e executar `popular_banco.py`.

### 4. Subir a API (terminal 1)

Na pasta `backend`, com o ambiente ativo (`(.venv)` no terminal):  

```powershell
fastapi dev main.py
```

Para conferir, abra `http://127.0.0.1:8000/saude`: deve aparecer `{"status":"ok"}`. A documentação interativa fica em `http://127.0.0.1:8000/docs`.

Nas próximas vezes, basta entrar em `backend`, ativar o ambiente (`.venv\Scripts\Activate.ps1`) e rodar `fastapi dev main.py`.

### 5. Subir o site (terminal 2)

Abra um **segundo terminal** e, a partir da raiz do projeto:

```powershell
cd frontend
python -m http.server 5500
```

### 6. Abrir no navegador

Acesse `http://localhost:5500`. Use exatamente esse endereço: a API só aceita pedidos vindos de `localhost:5500` e `127.0.0.1:5500` (CORS).

