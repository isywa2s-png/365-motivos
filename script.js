// ==========================
// CONTADOR DE DIAS JUNTOS
// ==========================

const dataNamoro = new Date("2026-04-12");

const hoje = new Date();

const diferenca = hoje - dataNamoro;

const diasJuntos = Math.floor(
    diferenca / (1000 * 60 * 60 * 24)
);

document.getElementById("daysTogether").textContent = diasJuntos;


// ==========================
// PROGRESSO
// ==========================

let motivoAtual =
    parseInt(localStorage.getItem("motivoAtual")) || 0;

let ultimoAcesso =
    localStorage.getItem("ultimoAcesso") || "";

atualizarProgresso();


// ==========================
// BOTÃO
// ==========================

document
    .getElementById("openReasonBtn")
    .addEventListener("click", abrirMotivo);


// ==========================
// FUNÇÃO PRINCIPAL
// ==========================

function abrirMotivo() {

    const hojeString = new Date()
        .toISOString()
        .split("T")[0];

    const card =
        document.getElementById("reasonCard");

    const numero =
        document.getElementById("reasonNumber");

    const texto =
        document.getElementById("reasonText");

    card.classList.remove("hidden");

    // TODOS OS MOTIVOS JÁ FORAM LIDOS

    if (motivoAtual >= motivos.length) {

        numero.innerText = "❤️";

        texto.innerText =
            "Mesmo depois de todos esses motivos, ainda existem milhares de razões para eu te amar.";

        return;
    }

    // JÁ ABRIU HOJE

    if (ultimoAcesso === hojeString) {

        numero.innerText = "⏳";

        texto.innerText =
            "Você já leu o motivo de hoje. Volte amanhã para desbloquear mais uma razão do quanto eu te amo ❤️";

        return;
    }

    // MOSTRAR NOVO MOTIVO

    numero.innerText =
        `Motivo #${motivoAtual + 1} ❤️`;

    texto.innerText =
        motivos[motivoAtual];

    motivoAtual++;

    localStorage.setItem(
        "motivoAtual",
        motivoAtual
    );

    localStorage.setItem(
        "ultimoAcesso",
        hojeString
    );

    ultimoAcesso = hojeString;

    atualizarProgresso();
}


// ==========================
// BARRA DE PROGRESSO
// ==========================

function atualizarProgresso() {

    const porcentagem =
        (motivoAtual / 365) * 100;

    document
        .getElementById("progressFill")
        .style.width =
        porcentagem + "%";

    document
        .getElementById("progressText")
        .innerText =
        `${motivoAtual} de 365 motivos desbloqueados ❤️`;
}


// ==========================
// CORAÇÕES FLUTUANDO
// ==========================

const heartsContainer =
    document.querySelector(
        ".hearts-container"
    );

function criarCoracao() {

    const heart =
        document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(
        heart
    );

    setTimeout(() => {

        heart.remove();

    }, 10000);
}

setInterval(criarCoracao, 500);