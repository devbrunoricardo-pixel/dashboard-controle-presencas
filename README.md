# Dashboard de Controle de Presença — Versão Demonstrativa

Dashboard em página única para exibição em painel/TV, com cards de presença de autoridades, relógio em tempo real e carrosséis de acontecimentos e avisos.

> **Aviso:** esta é uma **versão demonstrativa, com dados fictícios**, criada apenas para portfólio. Ela não contém nomes reais, fotos, brasões, vídeos nem qualquer dado interno da versão original, que foi desenvolvida para uso em ambiente de trabalho.

## Funcionalidades

- **Cards de presença** — dois cards fictícios ("Autoridade 1 (Chefia)" e "Autoridade 2 (Subchefia)"), com botão que alterna entre **Presente** (verde) e **Ausente** (vermelho) a cada clique.
- **Relógio em tempo real** — data e hora no padrão brasileiro, atualizadas a cada segundo.
- **Carrosséis automáticos** — painéis fictícios de acontecimentos, avisos e conteúdo institucional, feitos só com HTML/CSS (sem imagens ou vídeos), que alternam sozinhos em intervalos regulares.

## Tecnologias

- HTML
- CSS (Flexbox)
- JavaScript (manipulação do DOM, eventos de clique e `setInterval`)

## Como abrir

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em qualquer navegador moderno (duplo clique no arquivo já funciona — não é necessário servidor).

## Estrutura

- `index.html` — estrutura da página (cabeçalho, cards, relógio e carrosséis)
- `style.css` — estilos e layout das três colunas
- `script.js` — botão Presente/Ausente, relógio e lógica dos carrosséis
- `README.md` — este arquivo
