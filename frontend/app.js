const API_URL = "http://127.0.0.1:8000"
/*  BLOCO 2 dia-2 */
const FRASES = {
    gasolina: { rotulo: "Preço da gasolina: ", selo: "Gasolina mais barata", msgatual: "Preço da gasolina" },
    alcool: { rotulo: "Preço do álcool: ", selo: "Álcool mais barato", msgatual: "Preço do álcool" },
    diesel: { rotulo: "Preço do diesel: ", selo: "Diesel mais barato", msgatual: "Preço do diesel" }
};
let combustivelSelecionado = "gasolina";

let postos = [];
/*const postos = [
    {
        id: 1,
        nome: "Posto A",
        endereco: "Rua Antônio Olímpio de Moraes, 123, Centro",
        distanciaKm: 1.5,
        precos: { gasolina: 4.70, alcool: 3.50, diesel: 4.20 },
        atualizadoEm: "2026-12-18T09:30:00"
    },
    {
        id: 2,
        nome: "Posto B",
        endereco: "Rua Bahia, 300, Centro",
        distanciaKm: 2.1,
        precos: { gasolina: 5.10, alcool: 3.20, diesel: null },
        atualizadoEm: "2026-12-18T07:30:00"
    },
    {
        id: 3,
        nome: "Posto C",
        endereco: "Rua Ceará, 210, Centro",
        distanciaKm: 1.2,
        precos: { gasolina: 4.95, alcool: 3.60, diesel: 4.00 },
        atualizadoEm: "2026-12-18T08:30:00"
    }
];*/

async function carregaPostos() {
    const postosPerto = document.querySelector("#lista-postos");
    try {
        const textoProcurando = document.createElement("p");
        textoProcurando.textContent = "Carregando postos...";
        postosPerto.append(textoProcurando);
        const resposta = await fetch(`${API_URL}/postos`);
        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status}`);
        }
        postos = await resposta.json();
        renderizarPostos(postos, combustivelSelecionado);
        renderizarSelectPostos(postos);
        textoProcurando.remove()

    }
    catch (erro) {
        console.error(erro);
        postosPerto.replaceChildren();
        const textoProcurando = document.createElement("p");
        textoProcurando.textContent = "Não foi possível carregar os postos. Tente recarregar a página.";
        postosPerto.append(textoProcurando);
    }
}

function formatarPreco(valor) {
    if (valor === null) {
        return "sem informação";
    }
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function tempoDesde(dataISO) {
    const data = new Date(dataISO);
    const dataAtual = Date.now();
    const diferenca = dataAtual - data;

    const totalMinutos = Math.floor(diferenca / (1000 * 60));
    const totalHoras = Math.floor(diferenca / (1000 * 60 * 60));
    const totalDias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    if (Number.isNaN(data.getTime()) || dataISO === null) {
        return ('há tempo desconhecido');
    }
    if (totalHoras < 0) {
        return ("há poucos minutos");
    }

    if (totalHoras === 0 && totalMinutos < 20) {
        return ("há poucos minutos");
    }
    if (totalHoras === 0 && totalMinutos >= 20) {
        return (`há ${totalMinutos} minutos`);
    }
    if (totalDias === 0 && totalHoras >= 1) {
        if (totalHoras === 1) {
            return (`há ${totalHoras} hora`);
        }
        return (`há ${totalHoras} horas`);
    }
    if (totalDias !== 0) {
        if (totalDias === 1) {
            return (`há 1 dia`);
        }
        return (`há ${totalDias} dias`);
    }
}

function criarCardPosto(posto, postoMaisBarato, combustivel) {

    const card = document.createElement("article");
    card.classList.add("card");
    if (posto === postoMaisBarato) {
        card.classList.add("mais-barato");
        card.dataset.selo = FRASES[combustivel].selo;
    }

    const nomePosto = document.createElement("h3");
    nomePosto.textContent = posto.nome;
    card.append(nomePosto);

    const enderecoPosto = document.createElement("p");
    enderecoPosto.textContent = `Endereço: ${posto.endereco}`;
    card.append(enderecoPosto);

    const distPosto = document.createElement("p");
    distPosto.textContent = `Distância: ${posto.distanciaKm.toLocaleString("pt-BR")} km`;
    card.append(distPosto);

    const ul = document.createElement("ul");
    for (const [tipo, frases] of Object.entries(FRASES)) {
        const tipoComb = document.createElement("li");
        tipoComb.classList.add("tipo_comb");
        tipoComb.textContent = frases.rotulo;

        const preco = posto.precos[tipo];
        const spanPreco = document.createElement("span");
        if (preco !== null) {
            spanPreco.classList.add("preco");
        }
        else {
            spanPreco.classList.add("preco-desconhecido");
        }
        spanPreco.textContent = formatarPreco(preco);
        tipoComb.append(spanPreco);
        ul.append(tipoComb);
    }
    card.append(ul);

    const ultimaLinha = document.createElement("p");
    const textoAtualizado = document.createElement("small");
    textoAtualizado.textContent = `atualizado ${tempoDesde(posto.atualizadoEm)}`;
    ultimaLinha.append(textoAtualizado);
    card.append(ultimaLinha);
    return card;
}

function renderizarPostos(lista, combustivel) {
    const postoMaisBarato = encontrarMaisBarato(lista, combustivel);
    const listaPostos = document.querySelector("#lista-postos"); /*listaPostos é o container que contém os cards*/
    listaPostos.replaceChildren();


    for (const posto of ordenaLista(lista, combustivel)) {
        listaPostos.append(criarCardPosto(posto, postoMaisBarato, combustivel));
    }
}

function renderizarSelectPostos(lista) {
    const selecao = document.querySelector("#campo_posto");
    selecao.replaceChildren();
    const selecionar = document.createElement("option");
    selecionar.textContent = "Selecione...";
    selecionar.value = "";
    selecao.append(selecionar);
    for (const posto of lista) {
        const opcaoPosto = document.createElement("option");
        opcaoPosto.textContent = posto.nome;
        opcaoPosto.value = posto.id;
        selecao.append(opcaoPosto);
    }
}

function ordenaLista(lista, combustivel) {
    const listaCopiada = [...lista];
    function comparacaoSort(a, b) {
        const aNotNull = Number.isFinite(a.precos[combustivel]);
        const bNotNull = Number.isFinite(b.precos[combustivel]);

        if (aNotNull && bNotNull) { return (a.precos[combustivel] - b.precos[combustivel]) }
        if (!aNotNull && bNotNull) { return (1) }
        if (aNotNull && !bNotNull) { return -1 }
        return 0;
    }
    return (listaCopiada.sort(comparacaoSort));
}

/*Convenções:
encontrarMaisBarato(lista, combustivel)
Retorna: o objeto posto vencedor (da lista recebida), ou null se não houver nenhum
- preços null: preços null não entram na lógica de seleção do melhor posto
- empate de preço: retorna o objeto posto mais próximo do usuário
- empate de preço e distância: retorna o posto que vier primeiro da ordenação da lista filtrada
- lista vazia ou sem nenhum preço para o combustível: retorna null
*/
function encontrarMaisBarato(lista, combustivel) {

    const listaFiltrada = lista.filter(posto => posto.precos[combustivel] !== null && Number.isFinite(posto.precos[combustivel]));
    if (listaFiltrada.length === 0) { return null; }
    // Ordenação da lista quanto ao preço
    listaFiltrada.sort((a, b) => a.precos[combustivel] - b.precos[combustivel]);
    const menorPreco = listaFiltrada[0].precos[combustivel];

    const listaFinalistas = listaFiltrada.filter(posto => posto.precos[combustivel] === menorPreco);
    listaFinalistas.sort((a, b) => a.distanciaKm - b.distanciaKm);
    return listaFinalistas[0];

}

/*Lógica da seleção do combustível para comparação*/
const combustivelComparar = document.querySelector("#campo-combustivel-comparar");
combustivelComparar.addEventListener("change", (evento) => {
    combustivelSelecionado = combustivelComparar.value;
    renderizarPostos(postos, combustivelSelecionado);
})

/*Lógica do formulario*/
function lerFormulario() {
    /* lê o posto, o combustível e o preço
        converte o que precisa ser número
        retorna { id, combustivel, preco }*/

    const idPostoAtualizado = Number(document.querySelector("#campo_posto").value);
    const tipoCombustivelAtualizado = document.querySelector("#campo_combustivel").value;
    const precoCombustivelAtualizado = Number(document.querySelector("#campo_preco").value);

    return { id: idPostoAtualizado, combustivel: tipoCombustivelAtualizado, preco: precoCombustivelAtualizado };
}

async function eventoSubmit(evento) {
    evento.preventDefault();
    const dadosAtualizados = lerFormulario();

    /*Botão enviando...*/
    const botao = document.querySelector("#botao-submit");
    const textoInicial = botao.textContent;
    botao.disabled = true;
    botao.textContent = "Enviando...";

    try {
        const resposta = await fetch(`${API_URL}/postos/${dadosAtualizados.id}/precos`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ combustivel: dadosAtualizados.combustivel, preco: dadosAtualizados.preco }),
        });
        if (!resposta.ok) {
            const erro = await resposta.json(); // o FastAPI explica o erro em erro.detail
            console.error(resposta.status, erro.detail);
            throw new Error(`Erro HTTP ${resposta.status}`);
        }

        const postoAtualizado = await resposta.json();
        const indicePosto = postos.findIndex(p => p.id === postoAtualizado.id);

        if (postos[indicePosto] === undefined) {
            console.error("Posto não encontrado");
            return;
        }

        postos[indicePosto] = postoAtualizado;

        renderizarPostos(postos, combustivelSelecionado);
        formAtualizar.reset();
        mensagemAtualizado(postoAtualizado, dadosAtualizados);
    }
    catch (erro) {
        console.error(erro);
        mensagemFalhaAtualizado();
    }
    finally {
        botao.disabled = false;
        botao.textContent = textoInicial;
    }
}

const formAtualizar = document.querySelector("#form-atualizar");
formAtualizar.addEventListener("submit", eventoSubmit);

function mensagemAtualizado(posto, dadosAtualizados) {
    document.querySelector(".msg-atualizado")?.remove();
    const msg = document.createElement("p");
    msg.classList.add("msg-atualizado");
    const rotulo = FRASES[dadosAtualizados.combustivel].msgatual;
    msg.textContent = `${rotulo} do ${posto.nome} atualizado para ${formatarPreco(posto.precos[dadosAtualizados.combustivel])}`;
    formAtualizar.append(msg);
    setTimeout(() => msg.textContent = "", 5000);
}

function mensagemFalhaAtualizado() {
    document.querySelector(".msg-atualizado")?.remove();
    const msg = document.createElement("p");
    msg.classList.add("msg-atualizado");
    msg.textContent = "Erro: Atualização não recebida";
    formAtualizar.append(msg);
    setTimeout(() => msg.textContent = "", 5000);
}


carregaPostos();