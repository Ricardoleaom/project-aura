# Studio Aura — Landing Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

Landing page de um escritório fictício de arquitetura e design de interiores. Desenvolvi o projeto para praticar frontend com HTML, CSS e JavaScript puro.

O Studio Aura não é um cliente real. Usei o cenário como base para montar uma página completa, com identidade visual consistente e interações que eu queria aprender na prática.

## Objetivo do projeto

Este é um projeto de estudo, não um produto em produção.

Quis treinar:

- estruturação de uma landing page em seções
- CSS com variáveis e layout responsivo
- JavaScript vanilla organizado em funções
- animações com GSAP e ScrollTrigger
- validação de formulário no front
- noções de acessibilidade (ARIA, `prefers-reduced-motion`, navegação por teclado no menu)

Usei o Cursor como apoio durante o desenvolvimento — principalmente para acelerar partes repetitivas e explorar abordagens. As decisões de estrutura, ajustes de layout, lógica da Build Sequence e revisões finais foram feitas manualmente por mim.

## Funcionalidades

O que o projeto faz de fato hoje:

- Hero com vídeo de fundo em loop e CTA para o portfólio
- Build Sequence seção com vídeo controlado pelo scroll, frame a frame, com pin da tela e três blocos de texto que aparecem em momentos diferentes da timeline
- Processo três etapas do método de trabalho: Curadoria, Concepção e Materialização
- Portfólio com grid de imagens em proporções variadas
- Sobre, apresentando a fundadora com conteúdo fictício
- Depoimentos com três citações de clientes fictícios
- Formulário de contato com validação no front e link para WhatsApp
- Menu fixo que muda de estilo ao rolar, com versão mobile e suporte a Escape
- Animações de entrada para elementos que entram na viewport
- Fallback estático quando prefers-reduced-motion está ativo

## Tecnologias utilizadas

| Tecnologia | Uso no projeto |
|---|---|
| HTML5 | Estrutura semântica da página |
| CSS3 | Layout, tipografia, responsividade, variáveis CSS |
| JavaScript (ES6+) | Interações, validação, animações |
| [GSAP 3.12.7](https://gsap.com/) | Animações e timeline da Build Sequence |
| [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Pin, scrub e sincronização com scroll |
| Google Fonts | Playfair Display e Montserrat |

## Estrutura de pastas

```
AURA_DESIGN/
├── index.html              # Página principal
├── prd.md                  # Brief do projeto
├── README.md
└── src/
    ├── css/
    │   └── styles.css      # Estilos globais e por seção
    ├── js/
    │   └── main.js         # Navegação, reveals, Build Sequence, formulário
    └── assets/
        ├── interior-dark-video.mp4   # Vídeo da hero
        ├── video-camadas.mp4         # Vídeo da Build Sequence
        └── *.png                     # Imagens do portfólio e seções
```

## Como rodar localmente

O projeto é estático, então basta abrir a pasta raiz com um servidor local.

**Opção 1 — extensão Live Server**

Abra `index.html` com Live Server e acesse a URL que a extensão gerar.

**Opção 2 — npx serve**

```bash
npx serve .
```

Depois abra o endereço indicado no terminal (geralmente `http://localhost:3000`).

**Opção 3 — Python**

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`.

## O que aprendi

Alguns pontos que me marcaram nesse projeto:

- Organizar o JS em funções separadas (setupNav, setupReveal, setupBuildSequence) deixou o código muito mais fácil de debugar do que um script único
- Trabalhar com ScrollTrigger e vídeo foi mais trabalhoso do que esperava — tive que lidar com loadedmetadata, sincronizar currentTime com o scroll e tratar onLeave e onLeaveBack
- IntersectionObserver funcionou bem para os reveals simples sem precisar de biblioteca
- Usar variáveis CSS no :root ajudou a manter a paleta consistente em todas as seções
- Pensei mais em feedback claro pro usuário na validação do formulário, não só em adicionar required no HTML
- Documentar o design system antes de codar (design.md) reduziu bastante as decisões improvisadas no meio do CSS

Também aprendi a revisar o que a IA sugere antes de aceitar — nem tudo que vem pronto funciona bem no scroll real ou no mobile.

## Contato

Estou em transição de carreira e buscando minha primeira vaga como desenvolvedor(a) júnior.

- LinkedIn: https://www.linkedin.com/in/ricardo-leao-machado/

Projeto desenvolvido para fins de aprendizado e portfólio.
