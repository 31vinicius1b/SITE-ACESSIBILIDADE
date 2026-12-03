// Controle de tamanho da fonte (A+ e A-)
let tamanhoAtual = 16;

function alterarFonte(valor) {
  tamanhoAtual += valor;
  if (tamanhoAtual < 12) tamanhoAtual = 12;
  if (tamanhoAtual > 28) tamanhoAtual = 28;
  document.body.style.fontSize = tamanhoAtual + "px";
}

// Controle do Modal de Ajuda
function abrirModal() {
  document.getElementById("modal-fundo").classList.remove("oculto");
}

function fecharModal() {
  document.getElementById("modal-fundo").classList.add("oculto");
}

// Leitura em voz alta (iniciar, pausar e retomar)
let lendo = false;

function finalizarLeitura() {
  lendo = false;
}

function lerEmVozAlta() {
  if (lendo === true) {
    if (speechSynthesis.paused === true) {
      speechSynthesis.resume();
    } else {
      speechSynthesis.pause();
    }
    return;
  }

  let conteudo = document.querySelector("main");
  let texto = conteudo.innerText;
  let fala = new SpeechSynthesisUtterance(texto);

  fala.lang = "pt-BR";
  fala.onend = finalizarLeitura;

  speechSynthesis.cancel();
  speechSynthesis.speak(fala);

  lendo = true;
}