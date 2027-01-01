import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a02',
  resumo:
    'Animações e transições em CSS: transition, keyframes, animation, duração, atraso, escalonamento, curvas de easing, cubic-bezier, transform e opacity, will-change, prefers-reduced-motion, desempenho, como pedir animações ao Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Duas ferramentas e três ideias',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No CSS, duas ferramentas cobrem quase tudo. A **`transition`** anima a **mudança entre dois estados** quando algo acontece (passar o mouse, focar, adicionar uma classe): você escreve a **propriedade**, a **duração** e a **curva**. Já **`@keyframes` + `animation`** definem uma **sequência com vários passos** (0%, 50%, 100%) que roda sozinha, repete ou alterna: um pulsar, um carregamento, uma entrada de tela. O "sentimento" do movimento vem de **duração**, **curva (easing)** e **atraso/escalonamento**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **transição** é a **porta de vai e vem** do restaurante: quando você empurra, ela vai do estado fechado ao aberto com suavidade. Uma **animação por keyframes** é um **número de circo com roteiro**: vários passos definidos, que pode repetir sozinho.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ideia', 'Efeito', 'Valores típicos'],
              linhas: [
                [
                  'Duração',
                  'velocidade',
                  '100 a 300 ms para respostas a cliques; mais longa só para entradas grandes',
                ],
                ['`ease-out`', 'começa rápido e freia', 'natural para entradas'],
                ['`ease-in`', 'acelera', 'saídas'],
                [
                  '`linear`',
                  'velocidade constante',
                  'mecânico; barras de progresso, rotações contínuas',
                ],
                ['`cubic-bezier(...)`', 'curva personalizada', 'identidade de movimento'],
                ['Atraso (`delay`)', 'espera antes de começar', 'sequências'],
                [
                  'Escalonamento (`stagger`)',
                  'atraso crescente por item',
                  'listas entrando em cascata',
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
          titulo: 'Transition',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.botao {\n  background: var(--cor-principal);\n  transform: translateY(0);\n  transition: transform 150ms ease-out, background-color 150ms ease-out;\n}\n.botao:hover,\n.botao:focus-visible {            /* o MESMO efeito no foco do teclado */\n  transform: translateY(-2px);\n}\n.botao:active {\n  transform: translateY(1px) scale(0.98);   /* "afunda" ao clicar */\n}',
              legenda:
                'A transição acontece **entre estados** (normal → hover → ativo). Evite `transition: all`: anime **só o que precisa**. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Keyframes e animation',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@keyframes pulsar {\n  0%   { transform: scale(1);    opacity: 1; }\n  50%  { transform: scale(1.08); opacity: 0.8; }\n  100% { transform: scale(1);    opacity: 1; }\n}\n\n.indicador-ao-vivo {\n  animation: pulsar 1400ms ease-in-out infinite;\n}\n\n@keyframes entrar {\n  from { opacity: 0; transform: translateY(8px); }\n  to   { opacity: 1; transform: translateY(0); }\n}\n.item {\n  animation: entrar 250ms var(--curva-entrada, ease-out) both;   /* "both": mantém o estado inicial e o final */\n  animation-delay: calc(var(--i) * 40ms);                        /* escalonamento: --i é o índice do item */\n}',
              legenda:
                'O **escalonamento** usa uma variável por item (`style="--i: 0"`, `--i: 1`...). O total precisa ser **curto**: 10 itens × 40 ms = 400 ms de cascata. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Anime o que é barato: transform e opacity',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Custo', 'Observação'],
              linhas: [
                [
                  '`transform` (mover, escalar, girar)',
                  'baixo (pode usar a placa de vídeo)',
                  'a melhor escolha',
                ],
                ['`opacity`', 'baixo', 'aparecer e sumir'],
                [
                  '`width`, `height`, `top`, `left`, `margin`',
                  'alto (recalcula o layout)',
                  'evite animar',
                ],
                ['`box-shadow`, `filter: blur()` grande', 'médio a alto', 'use com moderação'],
                ['`background` (cor)', 'médio', 'ok em elementos pequenos'],
              ],
              legenda:
                'Para mover, prefira `transform: translate()` a `left/top`. Para "abrir" um painel, prefira `transform`/`opacity` ao `height` (ou use técnicas modernas com cuidado).',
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
          titulo: 'Respeitando quem não quer movimento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n    scroll-behavior: auto !important;\n  }\n}',
              legenda:
                'Algumas pessoas têm **desconforto, tontura ou enxaqueca** com movimento na tela e configuram o sistema para reduzi-lo. Respeitar `prefers-reduced-motion` é **parte da qualidade**, não um extra. Uma alternativa mais fina é manter só **fades** e retirar movimentos grandes. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir animações ao Claude',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Diga onde e quando',
                  texto: '"No botão de enviar, ao passar o mouse e ao focar."',
                },
                { titulo: 'Diga o que muda', texto: '"Sobe 2 px e escurece 8%."' },
                {
                  titulo: 'Defina duração e curva',
                  texto: '"150 ms, ease-out" (ou o token `--duracao-curta`).',
                },
                {
                  titulo: 'Defina o que fazer com movimento reduzido',
                  texto: '"Sem movimento; só mudança de cor."',
                },
                { titulo: 'Restrinja as propriedades', texto: '"Anime só transform e opacity."' },
                {
                  titulo: 'Peça o foco de teclado junto com o hover',
                  texto: 'Mesmo efeito, mesma regra.',
                },
                { titulo: 'Teste em um aparelho modesto', texto: 'Fluidez em celulares simples.' },
              ],
            },
          ],
        },
        {
          titulo: 'Um pedido bem especificado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Anime a lista de chamados desta página (HTML e CSS apenas):\n\n- Cada item entra com fade + subida de 8px, 250ms, ease-out (use --duracao-media e --curva-entrada).\n- Escalonamento de 40ms por item, com no máximo 400ms no total (limite o atraso a 10 itens).\n- Ao passar o mouse ou focar, o item sobe 2px em 150ms.\n- Anime somente transform e opacity. Nada de animar altura ou margem.\n- Com prefers-reduced-motion: sem subida; apenas fade de 100ms.\n- Não use bibliotecas. Comente os trechos que controlam tempo e curva.',
              legenda:
                'Quanto mais o pedido traz **números, propriedades e regras de exceção**, menos o Claude **adivinha**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Movimento bem feito é **comunicação**: mostra de onde algo veio, para onde foi e o que mudou. Em revisões de interface, as perguntas típicas são "**isso tem função?**", "**cabe em menos tempo?**" e "**funciona sem movimento?**". Saber especificar e revisar animações é uma competência de **front-end com olhar de design**.',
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
              texto: '**`transition: all`:** anima propriedades que você não previu.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Animar `width`, `height`, `top` ou `left`:** causa recálculo de layout e engasga em aparelhos modestos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Duração longa em ações frequentes:** 600 ms em um clique repetido irrita.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tudo se mexendo ao mesmo tempo:** sem hierarquia, a atenção se perde.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Animação infinita sem necessidade:** consome bateria e distrai.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar `prefers-reduced-motion`.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Só hover, sem foco de teclado:** exclui quem navega pelo teclado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`will-change` em excesso** reserva memória e pode piorar. Use só em elementos que vão realmente animar, e retire depois.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tabela de chamados animava a **altura** de cada linha ao expandir. Em celulares simples, a rolagem travava. A correção foi animar apenas **`opacity` e `transform`** de um painel posicionado, e trocar a altura por um **salto imediato**, com um fade rápido no conteúdo. A sensação de fluidez voltou, e a **interface ficou mais acessível** a quem prefere menos movimento.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o navegador desenha a animação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O navegador passa por etapas: **estilo → layout → pintura → composição**. Animar `width` obriga a refazer o **layout** e a pintura a cada quadro; animar `transform` e `opacity` costuma exigir apenas a **composição**, feita na **placa de vídeo**, por isso é muito mais barato. O alvo clássico é **60 quadros por segundo**, ou seja, **um quadro a cada 16,7 ms**; em telas de 120 Hz, 8,3 ms. Se o trabalho de um quadro passa disso, ocorrem **quadros perdidos** (*jank*). As **curvas** são funções de tempo: `ease-out` desacelera ao final; `cubic-bezier(x1, y1, x2, y2)` define a curva com dois pontos de controle; valores de `y` fora de 0 a 1 criam **overshoot** (passar do ponto e voltar, efeito "elástico"). A função `linear()` moderna permite curvas mais complexas (como quiques), mas confira o **suporte dos navegadores** na documentação (MDN) antes de depender dela. A **API Web Animations** e bibliotecas de animação oferecem controle por código, e o CSS continua sendo a primeira escolha para interface.',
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
                ['transition', 'anima a mudança entre dois estados'],
                ['keyframes', 'sequência de passos; animation'],
                ['Easing', 'ease-out para entradas; ease-in para saídas'],
                ['Barato', 'transform e opacity'],
                ['Acessível', 'prefers-reduced-motion; foco = hover'],
                ['Pedido', 'onde, o que, quanto tempo, exceções'],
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
                  'Qual a diferença entre transition e keyframes?',
                  'transition anima entre dois estados; keyframes define uma sequência de vários passos',
                ],
                ['Quais propriedades animar para ter fluidez?', 'transform e opacity'],
                ['Qual curva é natural para entradas?', 'ease-out'],
                [
                  'Para que serve prefers-reduced-motion?',
                  'para reduzir ou remover o movimento para quem prefere menos animação',
                ],
                [
                  'Por que evitar transition: all?',
                  'porque anima propriedades não previstas e pode prejudicar o desempenho',
                ],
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
                'Próxima aula: **Efeitos que dão identidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
