import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a07',
  resumo:
    'Tipografia expressiva e texto em movimento: escala fluida com clamp, fontes variáveis, pares tipográficos, contorno de texto, degradê em texto, sombra dura, texto cinético, cascata de letras, legibilidade, licenças de fontes, como pedir ao Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A forma mais barata de dar identidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **tipografia** é o jeito mais barato de dar identidade a um sistema: uma boa escolha de fontes muda o clima inteiro **sem uma imagem sequer**. Publicações de tendências de 2026 citam **tipografia ousada e expressiva**, texto **cinético** (em movimento) e estilos próprios. As ferramentas que você pode pedir ao Claude: **escala fluida**, **fontes variáveis**, **pares tipográficos**, **efeitos de texto** e **texto cinético**. A regra de fundo: **expressão nos títulos, clareza no corpo do texto**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Tipografia é a **voz** do sistema. A mesma frase dita por um locutor de rádio, por um sussurro ou por um grito muda de sentido. **Títulos** são a hora de variar a voz; o **texto corrido** deve ser uma voz clara e confortável, para ser ouvida por muito tempo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'O que faz', 'Exemplo de pedido'],
              linhas: [
                [
                  'Escala fluida (`clamp`)',
                  'o tamanho cresce com a tela, sem saltos',
                  '"título com clamp(2rem, 6vw, 4.5rem)"',
                ],
                [
                  'Fonte variável',
                  'um arquivo com eixos (peso, largura) que se animam',
                  '"o peso do título vai de 300 a 800 ao passar o mouse"',
                ],
                [
                  'Par tipográfico',
                  'título com personalidade + texto neutro',
                  '"título em fonte larga pesada, texto em sans neutra"',
                ],
                [
                  'Contorno',
                  'letra só com linha (`-webkit-text-stroke`)',
                  '"título gigante só com contorno"',
                ],
                [
                  'Degradê no texto',
                  '`background-clip: text`',
                  '"título com degradê de âmbar a coral"',
                ],
                ['Sombra dura', 'sombra sem desfoque, estilo "gráfico"', '"sombra dura de 4 px"'],
                [
                  'Texto cinético',
                  'letras em movimento',
                  '"as letras do título entram em cascata"',
                ],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Escala fluida e fontes variáveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                'h1 {\n  font-family: var(--fonte-titulo);\n  font-size: clamp(2rem, 1rem + 5vw, 4.5rem);   /* mínimo, ideal, máximo */\n  line-height: 1.05;\n  letter-spacing: -0.02em;                      /* títulos grandes pedem espaçamento menor */\n}\np { font-size: 1.05rem; line-height: 1.65; max-width: 65ch; }   /* linhas de ~65 caracteres leem melhor */\n\n/* Fonte variável: o eixo "wght" (peso) pode variar continuamente */\n.titulo-vivo {\n  font-family: "FonteVariavel", system-ui, sans-serif;   /* nome de exemplo */\n  font-weight: 300;\n  transition: font-weight 300ms var(--curva-entrada);\n}\n.titulo-vivo:hover { font-weight: 800; }',
              legenda:
                '`clamp(mín, ideal, máx)` evita **saltos** entre tamanhos. **Fontes variáveis** permitem **transições suaves de peso** com um único arquivo. `FonteVariavel` é um nome de exemplo: use uma fonte que você tenha licença para usar. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Efeitos de texto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.contorno {\n  color: transparent;\n  -webkit-text-stroke: 2px var(--cor-principal);      /* só a linha da letra */\n  font-size: clamp(3rem, 12vw, 9rem);\n  font-weight: 900;\n}\n\n.degrade {\n  background: linear-gradient(90deg, #f2b134, #ff6b5a);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;                                  /* o degradê aparece nas letras */\n}\n\n.sombra-dura { text-shadow: 4px 4px 0 #000; }          /* sombra sem desfoque */',
              legenda:
                'Em texto com **contorno** ou **degradê**, garanta **espessura e tamanho suficientes** e **contraste**. Use em **títulos curtos**, nunca em parágrafos. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Texto cinético: letras em cascata',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "function dividirLetras(elemento) {\n  const texto = elemento.textContent;\n  elemento.setAttribute('aria-label', texto);          // leitores de tela leem o texto inteiro\n  elemento.textContent = '';\n  [...texto].forEach((letra, i) => {\n    const span = document.createElement('span');\n    span.textContent = letra === ' ' ? '\\u00A0' : letra;\n    span.setAttribute('aria-hidden', 'true');          // o span solto não é lido letra por letra\n    span.style.setProperty('--i', i);\n    elemento.appendChild(span);\n  });\n}\ndividirLetras(document.querySelector('.titulo-cascata'));",
              legenda:
                'No CSS, cada `span` usa `animation-delay: calc(var(--i) * 30ms)`. O **`aria-label`** e o **`aria-hidden`** evitam que um leitor de tela leia "T... í... t... u...". Use só em **títulos curtos** e respeite o movimento reduzido. Exemplo ilustrativo.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Escolhendo um par tipográfico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Clima', 'Título', 'Texto'],
              linhas: [
                ['Técnico e sóbrio', 'sans larga ou monoespaçada em peso alto', 'sans neutra'],
                [
                  'Editorial e elegante',
                  'serifada de contraste alto',
                  'serifada de leitura ou sans neutra',
                ],
                ['Lúdico', 'arredondada ou manuscrita', 'sans arredondada legível'],
                ['Retrô-futurista', 'monoespaçada ou pixelada', 'monoespaçada legível'],
                ['Institucional', 'sans humanista', 'sans humanista'],
              ],
              legenda:
                'Use **no máximo duas famílias**. Variação vem do **peso, tamanho e caixa**, não de mais fontes.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Fontes do sistema (`system-ui`, `ui-monospace`, `ui-serif`) **não pesam nada** e combinam com o aparelho. Fontes personalizadas devem ter **licença** e ser carregadas com `font-display: swap`.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir tipografia',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o clima em palavras',
                  texto: '"Sala de controle", "revista", "carta manuscrita".',
                },
                {
                  titulo: 'Escolha o par título e texto',
                  texto: 'Mencione o caráter, não uma marca ou um arquivo que você não possa usar.',
                },
                { titulo: 'Defina a escala', texto: 'Tamanhos com `clamp` e altura de linha.' },
                {
                  titulo: 'Escolha um efeito de texto (no máximo)',
                  texto: 'Contorno, degradê ou cinético, só no título.',
                },
                {
                  titulo: 'Exija legibilidade',
                  texto: 'Tamanho mínimo do corpo, contraste, largura de linha.',
                },
                {
                  titulo: 'Cuide do carregamento',
                  texto: '`font-display: swap` e poucas variantes.',
                },
                {
                  titulo: 'Plano B',
                  texto: 'Fonte do sistema se a personalizada falhar; sem movimento se reduzido.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de pedido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie o cabeçalho (hero) de uma página de produto, só HTML e CSS (dados fictícios):\n\n- Clima: revista de tecnologia, ousada.\n- Título: fonte grande e pesada (use uma fonte do sistema se não tiver outra livre), em caixa alta,\n  tamanho com clamp(2.5rem, 1rem + 8vw, 7rem), entrelinha 1.0, espaçamento -0.02em.\n- Uma palavra do título com contorno de 2px (sem preenchimento); o resto sólido.\n- Subtítulo em sans neutra, 1.15rem, largura máxima de 55ch.\n- Contraste mínimo de 4.5:1 no subtítulo; o contorno precisa de contraste 3:1 com o fundo.\n- Entrada das letras do título em cascata de 25ms (máximo 400ms), desligada em prefers-reduced-motion.\n- Mantenha o texto acessível (aria-label no título, spans com aria-hidden).',
              legenda:
                'O pedido **dosa a expressão** (uma palavra contornada), fixa **números** e exige **acessibilidade**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tipografia é um dos pontos em que designers **mais percebem a diferença** entre trabalho cuidadoso e automático. Conhecer termos como **entrelinha, espaçamento, escala, peso e contraste tipográfico** permite **briefar e revisar** melhor, e acelera conversas com designers e clientes.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Expressão no corpo do texto:** efeitos e fontes decorativas em parágrafos cansam a leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Fontes demais:** três ou quatro famílias viram bagunça.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Contorno fino em tamanho pequeno:** a letra some.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Degradê com baixo contraste** entre as pontas e o fundo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Texto cinético sem `aria-label`:** o leitor de tela soletra as letras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Fonte sem licença** copiada de outro site: risco legal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tamanho de corpo muito pequeno** (abaixo de cerca de 16 px) ou linhas muito longas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Fontes pesadas atrasam o carregamento e podem "piscar"** (troca de fonte após carregar). Use poucas variantes, `font-display: swap` e uma fonte de reserva parecida.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma página usava um título com degradê e contorno **em todos os subtítulos** e quatro famílias de fonte. A leitura ficou cansativa, e o desempenho caiu. A equipe reduziu a **duas famílias**, manteve o **efeito só no título principal** e usou sólido nos demais. A página ficou **mais legível, mais leve e mais reconhecível**: menos efeitos deram **mais** identidade.',
            },
          ],
        },
        {
          titulo: 'Por dentro: métricas de fonte e carregamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada fonte tem **métricas** (altura dos caracteres, ascendentes e descendentes) que definem como o texto ocupa a linha. Trocar a fonte de reserva pela personalizada **desloca o layout** se as métricas forem diferentes (contribuindo para o **CLS**); propriedades como `size-adjust`, `ascent-override` e `descent-override` ajudam a **casar** a reserva com a fonte final. **Fontes variáveis** substituem vários arquivos (um por peso) por um só, com **eixos** registrados (`wght`, `wdth`, `slnt`, `ital`, `opsz`) e personalizados. O **subconjunto de caracteres** (*subsetting*) reduz o peso cortando glifos que você não usa (mantenha os acentos do português!). A **legibilidade** depende de tamanho, entrelinha (1,4 a 1,7 para corpo), largura de linha (45 a 75 caracteres), contraste e familiaridade das formas. Por fim, a **licença** de uma fonte define onde e como pode ser usada (web, aplicativo, impressão): leia os termos, prefira fontes de **licença aberta** e guarde o comprovante.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Corpo x título', 'clareza no corpo, expressão no título'],
                ['clamp', 'escala fluida sem saltos'],
                ['Fonte variável', 'um arquivo, eixos animáveis'],
                ['Efeitos', 'contorno, degradê, sombra dura: só em títulos'],
                ['Cinético', 'aria-label e movimento reduzido'],
                ['Licença', 'use fontes que pode usar'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'O que faz clamp() no font-size?',
                  'define tamanho mínimo, ideal e máximo, crescendo com a tela sem saltos',
                ],
                [
                  'O que é uma fonte variável?',
                  'um arquivo de fonte com eixos, como peso e largura, que podem variar continuamente',
                ],
                [
                  'Onde aplicar efeitos expressivos de texto?',
                  'em títulos curtos, e não em parágrafos',
                ],
                [
                  'Como tornar texto cinético acessível?',
                  'com aria-label no elemento e aria-hidden nos spans das letras',
                ],
                ['Por que limitar a duas famílias de fonte?', 'para manter coerência e leveza'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Cor, gradientes, modo escuro e atmosfera**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
