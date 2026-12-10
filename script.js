// Botões de status: alternam entre "Presente" (verde) e "Ausente" (vermelho)
const botoes = document.querySelectorAll(".btn-status");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    botao.classList.toggle("ausente");
    botao.classList.toggle("presente");

    if (botao.classList.contains("presente")) {
      botao.textContent = "Presente";
    } else {
      botao.textContent = "Ausente";
    }
  });
});

// Relógio em tempo real (data e hora, padrão brasileiro)
function atualizarDataHora() {
  const elemento = document.getElementById("data-hora");
  if (!elemento) return;

  const agora = new Date();
  const formatoHora = agora.toLocaleTimeString("pt-BR");
  const opcoesData = { day: "numeric", month: "numeric", year: "numeric" };
  const formatoData = agora.toLocaleDateString("pt-BR", opcoesData);

  elemento.textContent = `${formatoData}\n${formatoHora}`;
}

atualizarDataHora();
setInterval(atualizarDataHora, 1000);

// Carrossel genérico: alterna o slide com a classe "active" em um intervalo fixo.
// Funciona com qualquer elemento de slide (painéis de texto nesta versão demonstrativa).
function iniciarCarrossel(seletorContainer, seletorSlides, tempoIntervalo) {
  const container = document.querySelector(seletorContainer);
  if (!container) return;

  const slides = container.querySelectorAll(seletorSlides);
  if (slides.length <= 1) return;

  let indiceAtual = 0;

  setInterval(() => {
    slides[indiceAtual].classList.remove("active");
    indiceAtual = (indiceAtual + 1) % slides.length;
    slides[indiceAtual].classList.add("active");
  }, tempoIntervalo);
}

// Carrosséis de acontecimentos (centro) e de avisos (direita): troca a cada 12 segundos
iniciarCarrossel("#carousel-center", ".slide", 12000);
iniciarCarrossel("#carousel-right", ".slide", 12000);

// Carrossel de painéis (esquerda, no lugar do carrossel de vídeos da versão original):
// nesta versão demonstrativa não há vídeos, apenas painéis fictícios em HTML/CSS.
iniciarCarrossel("#carousel-painel", ".painel-slide", 8000);
