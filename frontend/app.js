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
const postos = [
    {
        id: 1,
        nome: "Posto A",
        endereco: "Rua Antônio Olímpio de Moraes, 123, Centro",
        distanciaKm: 1.5,
        precos: { gasolina: 5.00, alcool: 3.50, diesel: 4.20 },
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

function criarCardsPostos(posto) {
    const combustiveis = ["gasolina", "álcool", "diesel"];
    const objtipos = ["gasolina", "alcool", "diesel"];

    const card = document.createElement("article");
    card.classList.add("card");

    const nomePosto = document.createElement("h3");
    nomePosto.textContent = posto.nome;
    card.append(nomePosto);

    const enderecoPosto = document.createElement("p");
    enderecoPosto.textContent = `Endereço: ${posto.endereco}`;
    card.append(enderecoPosto);

    const distPosto = document.createElement("p");
    distPosto.textContent = `Distância: ${posto.distanciaKm.toLocaleString("pt-BR")} km`;
    card.append(distPosto)

    const ul = document.createElement("ul");
    for (let i = 1; i <= 3; i++) {
        const tipoComb = document.createElement("li");
        tipoComb.classList.add("tipo_comb");
        if (i === 1) {
            tipoComb.textContent = "Preço da gasolina: "
        }
        else {
            tipoComb.textContent = `Preço do ${combustiveis[i - 1]}: `;
        }
        const precoC = document.createElement("span")
        if (posto.precos[objtipos[i - 1]] !== null) {
            precoC.classList.add("preco");
        }
        else {
            precoC.classList.add("precoDesconhecido");
        }
        precoC.textContent = formatarPreco(posto.precos[objtipos[i - 1]]);
        tipoComb.append(precoC);
        ul.append(tipoComb);
    }
    card.append(ul);

    const ultimaLinha = document.createElement("p");
    const ultAtual = document.createElement("small");
    ultAtual.textContent = `atualizado ${tempoDesde(posto.atualizadoEm)}`;
    ultimaLinha.append(ultAtual);
    card.append(ultimaLinha);


    return card;

}

function renderizarPostos(lista) {
    const listaPostos = document.querySelector("#lista-postos"); /*listaPostos é o container que contém os cards*/
    listaPostos.replaceChildren();

    for (const posto of lista) {
        listaPostos.append(criarCardsPostos(posto));
    }
}





/*Execução de funções*/
renderizarPostos(postos);
