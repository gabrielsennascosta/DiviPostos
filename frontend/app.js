/*  BLOCO 1 dia-2 */

const precos = [5.19, 4.99, 5.35, 5.09];
const postosPrecos = [{ nome: "postoA", preco: 5.19 }, { nome: "postoB", preco: 4.99 }, { nome: "postoC", preco: 5.35 }];

function min(p) {
    let minimo = p[0];
    for (const preco of p) {
        if (preco < minimo) {
            minimo = preco;
        }
    }
    return minimo;
}

function minMath(p) {
    let minimo = Math.min(...p);
    return minimo;
}

function precosAbaixoDe(n, p) {
    let precosAbaixo = p.filter((x) => x < n);
    return precosAbaixo;
}

function precosFormatados(p) {
    let pFormatado = p.map(valor => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));
    return pFormatado;
}

function ordenaPostosPreco(postP) {
    postP.sort((a, b) => a.preco - b.preco);
    return postP;
}

function precoMedio(postP) {
    const media = postP.reduce((soma, posto) => soma + posto.preco, 0) / postP.length;
    return media;
}

console.log(min(precos));
console.log(minMath(precos));
console.log(precosAbaixoDe(5.10, precos));
console.log(precosFormatados(precos));
ordenaPostosPreco(postosPrecos);
console.log("postosPrecos ordenado:", postosPrecos);
console.log("Preço médio: ");
console.log(precoMedio(postosPrecos));

/*  BLOCO 2 dia-2 */
const ROTULOS = {
    gasolina: "Preço da gasolina: ",
    alcool: "Preço do álcool: ",
    diesel: "Preço do diesel: "
};
const SELOS = {
    gasolina: "Gasolina mais barata",
    alcool: "Álcool mais barato",
    diesel: "Diesel mais barato"
};

const postos = [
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
];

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

    if (Number.isNaN(data.getTime())) {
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

function criarCardPosto(posto, postoMaisBarato, combustivelEscolhido) {

    const card = document.createElement("article");
    card.classList.add("card");
    if (posto === postoMaisBarato) {
        card.classList.add("mais-barato");
        card.dataset.selo = SELOS[combustivelEscolhido];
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
    for (const [tipo, rotulo] of Object.entries(ROTULOS)) {
        const tipoComb = document.createElement("li");
        tipoComb.classList.add("tipo_comb");
        tipoComb.textContent = rotulo;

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

function renderizarPostos(lista, combustivelEscolhido) {
    const postoMaisBarato = encontrarMaisBarato(lista, combustivelEscolhido); /*MUDAR PARA O COMBUSTIVEL DA ESCOLHA DO USUÁIO*/
    const listaPostos = document.querySelector("#lista-postos"); /*listaPostos é o container que contém os cards*/
    listaPostos.replaceChildren();

    for (const posto of lista) {
        listaPostos.append(criarCardPosto(posto, postoMaisBarato, combustivelEscolhido));
    }
}

function renderizarSelectPostos(lista) {
    const selecao = document.querySelector("#campo_posto");
    selecao.replaceChildren();
    for (const posto of lista) {
        const opcaoPosto = document.createElement("option");
        opcaoPosto.textContent = posto.nome;
        opcaoPosto.value = posto.id;
        selecao.append(opcaoPosto);
    }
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

/*Execução de funções*/
renderizarPostos(postos, "gasolina");
renderizarSelectPostos(postos);