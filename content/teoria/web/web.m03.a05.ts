import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'web.m03.a05',
  resumo:
    'Transições e animações em CSS: propriedades animáveis, timing functions, keyframes, transform e opacity para desempenho, microinterações, reduced motion e quando animar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Movimento com propósito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma interface que muda de estado sem nenhuma transição parece "brusca": o menu aparece do nada, o botão muda de cor de repente. **Animações bem usadas** guiam o olhar, mostram relações de causa e efeito e dão sensação de qualidade. Mal usadas, distraem, atrasam e causam desconforto (inclusive enjoo em algumas pessoas). A pergunta certa é sempre: **o movimento ajuda a entender algo?**',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Transição',
                  texto: 'Mudança suave entre dois estados quando uma propriedade muda.',
                },
                {
                  termo: 'Animação (`@keyframes`)',
                  texto: 'Sequência de estados controlada no tempo, sem depender de gatilho.',
                },
                { termo: 'Easing', texto: 'Curva de aceleração: como a velocidade varia.' },
                { termo: 'Composição', texto: 'Etapa em que o navegador move camadas na GPU.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Transição** vai do estado A ao B quando algo **muda** (hover, classe nova). **Animação** roda por conta própria, pode repetir, ter vários passos e ir e voltar.',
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
          titulo: 'Transições',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.botao {\n  background: var(--cor-acao);\n  transition: background-color .2s ease, transform .2s ease;\n}\n.botao:hover  { background: var(--cor-acao-escura); }\n.botao:active { transform: scale(.97); }',
              legenda:
                'Declare a transição no **estado base**, para que ela valha na ida e na volta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Função'],
              linhas: [
                ['`transition-property`', 'o que anima (evite `all`)'],
                ['`transition-duration`', 'duração (120 a 300ms na maioria das interfaces)'],
                ['`transition-timing-function`', 'curva: `ease`, `ease-out`, `cubic-bezier()`'],
                ['`transition-delay`', 'espera antes de começar'],
              ],
            },
          ],
        },
        {
          titulo: 'Animações com keyframes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@keyframes pulsar {\n  0%, 100% { transform: scale(1); opacity: 1; }\n  50%      { transform: scale(1.08); opacity: .8; }\n}\n.aviso { animation: pulsar 1.6s ease-in-out infinite; }',
              legenda: 'Define os passos e depois aplica com `animation`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Exemplo'],
              linhas: [
                ['`animation-name`', '`pulsar`'],
                ['`animation-duration`', '`1.6s`'],
                ['`animation-iteration-count`', '`infinite` ou um número'],
                ['`animation-direction`', '`alternate`: vai e volta'],
                ['`animation-fill-mode`', '`forwards`: mantém o estado final'],
              ],
            },
          ],
        },
        {
          titulo: 'Curvas de tempo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Curva', 'Sensação', 'Bom para'],
              linhas: [
                ['`ease-out`', 'começa rápido, termina suave', 'entrada de elementos'],
                ['`ease-in`', 'começa devagar, termina rápido', 'saída de elementos'],
                ['`ease-in-out`', 'suave nas duas pontas', 'movimentos longos'],
                ['`linear`', 'velocidade constante', 'barras de progresso e rotações contínuas'],
                ['`steps(n)`', 'saltos discretos', 'sprites e relógios'],
              ],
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
          titulo: 'Animar só o que é barato',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Propriedade', 'Custo', 'Observação'],
              linhas: [
                [
                  '`transform` (translate, scale, rotate)',
                  'baixo',
                  'vai para a GPU, sem recalcular layout',
                ],
                ['`opacity`', 'baixo', 'idem'],
                ['`filter`', 'médio', 'depende do tamanho da área'],
                [
                  '`width`, `height`, `top`, `left`, `margin`',
                  'alto',
                  'recalcula o layout a cada quadro',
                ],
                ['`box-shadow`, `background`', 'médio', 'repinta'],
              ],
              legenda:
                'Regra de ouro: **anime `transform` e `opacity`**; para o resto, pense duas vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em vez de animar `left: 0` até `left: 200px`, anime `transform: translateX(0)` até `translateX(200px)`. Visualmente igual, mas muito mais suave em celulares simples.',
            },
          ],
        },
        {
          titulo: 'Microinterações úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Interação', 'Efeito sugerido'],
              linhas: [
                ['botão pressionado', '`scale(.97)` por 100ms'],
                ['item adicionado à lista', 'fade + leve deslocamento'],
                ['validação de campo', 'pequeno "tremor" ou ícone, sempre com texto'],
                ['carregando', 'spinner ou esqueleto (*skeleton*) em vez de tela vazia'],
                ['abrir menu', 'deslizar e esmaecer em 150 a 250ms'],
              ],
            },
          ],
        },
        {
          titulo: 'Respeitando quem quer menos movimento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after {\n    animation-duration: .01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: .01ms !important;\n    scroll-behavior: auto !important;\n  }\n}',
              legenda: 'Reduz o movimento sem quebrar a lógica dos estados finais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Animações em loop, parallax, giros e deslocamentos grandes podem causar **desconforto vestibular**. Ofereça uma versão estática e jamais pisque algo mais de 3 vezes por segundo (risco para pessoas com epilepsia fotossensível).',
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
                '**`transition: all`.** Anima propriedades que você nem pensou e desperdiça processamento. Liste o que quer animar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Transições longas.** Passar de 300 a 500ms em interações comuns dá sensação de lentidão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Animar `height: auto`.** Não é interpolável de forma simples. Use `grid-template-rows: 0fr` para `1fr`, ou `interpolate-size`, ou calcule a altura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esconder conteúdo só com animação.** Elementos com `opacity: 0` continuam focáveis e lidos por leitores de tela; combine com `visibility`/`inert`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Animação infinita em muitos elementos** consome bateria. Pause quando a aba não estiver visível ou o elemento sair da tela.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes de produto tratam animações como parte da identidade da interface. É comum definir **tokens de movimento**, com durações e curvas padronizadas, para que todos os componentes se comportem de maneira coerente. Em avaliações de qualidade, uma animação que atrapalha o uso (travando, atrasando uma ação ou ignorando a preferência por menos movimento) conta como defeito, assim como um erro visual. Por isso, saber medir desempenho e respeitar as configurações de acessibilidade faz parte do ofício.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o pipeline de renderização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada quadro passa por etapas: **estilo**, **layout** (onde cada caixa fica), **pintura** (desenhar os pixels) e **composição** (juntar camadas). Mudar `width` obriga refazer layout, pintura e composição; mudar `color` pula o layout; mudar `transform` ou `opacity` de um elemento promovido a camada própria só exige composição, feita pela GPU. Por isso, essas duas propriedades produzem os 60 quadros por segundo suaves, enquanto animar o layout engasga em aparelhos modestos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use movimento para explicar mudanças de estado, não para decorar.',
                'Mantenha durações curtas e consistentes (tokens de duração).',
                'Sempre respeite `prefers-reduced-motion`.',
              ],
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
                ['Transição x animação', 'troca de estado x sequência por keyframes'],
                ['Barato', '`transform` e `opacity`'],
                ['Caro', '`width`, `height`, `top`, `left`'],
                ['Duração típica', '120 a 300ms'],
                ['`transition: all`', 'evitar'],
                ['Reduced motion', 'sempre respeitar'],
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
                  'Quando usar `@keyframes`?',
                  'quando precisa de vários passos ou de execução automática',
                ],
                [
                  'Por que animar `transform` em vez de `left`?',
                  'não recalcula o layout; roda na GPU',
                ],
                ['O que `ease-out` transmite?', 'desaceleração suave no final, boa para entradas'],
                ['O que faz `prefers-reduced-motion`?', 'indica que a pessoa quer menos movimento'],
                [
                  'Por que evitar `transition: all`?',
                  'anima o que não deveria e gasta processamento',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu o **módulo 3 de Web**. O último módulo trata de arquitetura de CSS, acessibilidade, CSS moderno, desempenho e do projeto final.',
                'Revise o portfólio aplicando Grid, temas e animações discretas.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
