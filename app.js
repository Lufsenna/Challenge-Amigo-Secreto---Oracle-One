//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const listaAmigos = [];
const listaElement = document.getElementById("listaAmigos");
const resultadoElement = document.getElementById("resultado");

// Adiciona amigo à lista
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, digite um nome válido.");
        return;
    }

    if (listaAmigos.includes(nome)) {
        alert("Esse nome já foi adicionado.");
        input.value = "";
        return;
    }

    listaAmigos.push(nome);
    atualizarLista();
    input.value = "";
}

// Atualiza a lista visual no HTML
function atualizarLista() {
    listaElement.innerHTML = "";
    listaAmigos.forEach(nome => {
        const li = document.createElement("li");
        li.textContent = nome;
        listaElement.appendChild(li);
    });
}

// Sorteia apenas UM nome da lista
function sortearAmigo() {
    if (listaAmigos.length === 0) {
        alert("Adicione pelo menos 1 amigo para sortear.");
        return;
    }

    const sorteadoIndex = Math.floor(Math.random() * listaAmigos.length);
    const sorteado = listaAmigos[sorteadoIndex];

    mostrarResultado(sorteado);
}

// Mostra o sorteado no HTML
function mostrarResultado(sorteado) {
    resultadoElement.innerHTML = "";

    const li = document.createElement("li");
    li.textContent = `Sorteado: ${sorteado}`;
    li.classList.add("destaque-sorteado");

    resultadoElement.appendChild(li);
}
