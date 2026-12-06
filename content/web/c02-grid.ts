import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs07 = montar({
  id: 'web.m03.a02',
  titulo: 'CSS: Grid Layout',
  objetivo:
    'Criar grades em duas dimensões com grid-template-columns, fr, repeat, auto-fit, minmax e áreas nomeadas.',
  pre: ['web.m03.a01'],
  min: 30,
  diag: mc(
    'Quando o CSS Grid é mais indicado que o Flexbox?',
    'Quando o layout precisa de linhas e colunas ao mesmo tempo',
    [
      ['Quando só é preciso alinhar dois botões em uma linha', 'Aqui o flex resolve melhor.'],
      ['Quando o objetivo é trocar a cor de fundo da página', 'Não é um problema de layout.'],
    ],
    'Grid é bidimensional.',
    0,
  ),
  simples: {
    titulo: 'Linhas e colunas ao mesmo tempo',
    texto:
      'Com `display: grid` você define **colunas e linhas**:\n\n```\n.grade {\n  display: grid;\n  grid-template-columns: 1fr 2fr 1fr;\n  gap: 16px;\n}\n```\n\n- **`fr`:** fração do espaço livre.\n- **`repeat(3, 1fr)`:** três colunas iguais.\n- **`minmax(200px, 1fr)`:** largura entre mínimo e máximo.\n- **Grade responsiva sem media query:**\n```\ngrid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n```\n- **Posicionar itens:** `grid-column: 1 / 3` (do traço 1 ao 3) ou `span 2`.\n- **Áreas nomeadas:**\n```\ngrid-template-areas:\n  "topo topo"\n  "menu conteudo"\n  "rodape rodape";\n```\ne `grid-area: topo` no item.\n\n**Regra de bolso:** flex para **uma dimensão** (componentes), grid para a **página e grades**. Os dois combinam.',
    essencial:
      'Grid cria linhas e colunas: fr, repeat, minmax e auto-fit montam grades fluidas; áreas nomeadas desenham a página.',
    guiado:
      'Para uma galeria responsiva:\n1. display: grid.\n2. repeat(auto-fit, minmax(220px, 1fr)).\n3. gap entre as células.',
    tecnico:
      '`auto-fit` colapsa colunas vazias e `auto-fill` as mantém. O Grid cria **linhas implícitas** (`grid-auto-rows`). `subgrid` permite herdar as trilhas do pai. A ordem visual pode divergir da ordem do HTML: cuide da leitura por teclado e leitor de tela. `place-items` abrevia o alinhamento nas células.',
  },
  analogia: {
    titulo: 'Planta baixa',
    texto:
      'Antes de colocar os móveis, você desenha a planta com linhas e colunas. Cada móvel ocupa uma ou mais células. Grid é essa planta.',
    limites: 'Uma planta é rígida; o grid pode ser fluido com fr e minmax.',
  },
  demo: {
    titulo: 'Galeria responsiva',
    instrucoes:
      'Redimensione a janela (ou o painel): as colunas se ajustam sozinhas. Mude o 140px do minmax.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="grade">\n  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>\n</div>',
      css: 'body { font-family: system-ui; padding: 12px; }\n.grade { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }\n.grade div { background: #dbeafe; border: 2px solid #1d4ed8; border-radius: 10px; padding: 24px; text-align: center; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Escolha',
    texto:
      '- Uma dimensão, componente: flex.\n- Duas dimensões, página, galeria: grid.\n- Combinação: grid na página, flex nos componentes.',
  },
  diagrama: {
    titulo: 'Planejando a grade',
    nos: [
      { forma: 'inicio', texto: 'Desenhar linhas e colunas' },
      { forma: 'passo', texto: 'Definir colunas com fr, repeat e minmax' },
      { forma: 'passo', texto: 'Posicionar itens ou áreas' },
      { forma: 'fim', texto: 'Ajustar o gap e o alinhamento' },
    ],
    descricao: 'Primeiro o desenho, depois o código.',
  },
  exemplo: {
    titulo: 'Layout de página',
    codigo: {
      linguagem: 'css',
      fonte:
        '.pagina {\n  display: grid;\n  grid-template-columns: 220px 1fr;\n  grid-template-areas:\n    "topo topo"\n    "menu conteudo";\n  gap: 16px;\n}\n.topo { grid-area: topo; }',
    },
    comentarios: [
      { linha: 2, texto: 'Duas colunas: fixa e fluida.' },
      { linha: 3, texto: 'Áreas nomeadas desenham a página.' },
      { linha: 8, texto: 'O cabeçalho ocupa as duas colunas.' },
    ],
  },
  guiado: [
    prever(
      'Quantas colunas iguais tem a grade?',
      '.g {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}',
      ['3'],
      'repeat(3, 1fr) cria 3 colunas iguais.',
      [],
      [],
      'css',
    ),
    mc(
      'O que 1fr significa?',
      'Uma fração do espaço livre disponível',
      [
        ['Um pixel fixo, igual em qualquer tamanho de tela', 'fr é relativo ao espaço livre.'],
        ['Uma fonte com a mesma largura em todos os caracteres', 'Não é unidade de fonte.'],
      ],
      'Fração do espaço restante.',
      0,
    ),
  ],
  indep: [
    prever(
      'Se a grade é "1fr 2fr", a 2ª coluna é quantas vezes maior que a 1ª?',
      '.g {\n  grid-template-columns: 1fr 2fr;\n}',
      ['2'],
      '2fr tem o dobro de espaço de 1fr.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual valor faz a grade se adaptar sem media queries?',
      'repeat(auto-fit, minmax(220px, 1fr))',
      [
        ['repeat(3, 100px), com três colunas fixas de 100 pixels', 'Largura fixa não se adapta.'],
        [
          '1fr 1fr 1fr, com sempre três colunas de mesmo tamanho',
          'Três colunas fixas em qualquer tela.',
        ],
      ],
      'Colunas se ajustam ao espaço.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva colunasQueCabem(larguraContainer, minCol, gap): devolva quantas colunas de largura mínima minCol cabem com o gap entre elas (pelo menos 1). Fórmula: floor((largura + gap) / (minCol + gap)).',
    'function colunasQueCabem(larguraContainer, minCol, gap) {\n  // seu código aqui\n}',
    'function colunasQueCabem(larguraContainer, minCol, gap) {\n  return Math.max(1, Math.floor((larguraContainer + gap) / (minCol + gap)));\n}',
    'colunasQueCabem',
    [
      { argumentos: [1000, 200, 0], esperado: 5 },
      { argumentos: [1000, 300, 20], esperado: 3 },
      { argumentos: [100, 300, 10], esperado: 1 },
    ],
    ['Some o gap dos dois lados da conta.', 'Use Math.max para garantir ao menos 1.'],
    'É o raciocínio por trás do auto-fit com minmax.',
  ),
  rec: [
    associar(
      'Associe o recurso ao efeito.',
      [
        ['fr', 'Fração do espaço livre'],
        ['repeat()', 'Repete trilhas iguais'],
        ['minmax()', 'Define largura mínima e máxima'],
        ['grid-template-areas', 'Desenha a página com nomes'],
      ],
      'Recursos do Grid.',
    ),
    completar(
      'Complete para ativar o Grid.',
      '.g {\n  display: ___;\n}',
      [{ aceitas: ['grid'], feedback: 'Cria o contêiner grid.' }],
      'Filhos viram células.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar Grid e quando usar Flexbox.',
    modelo:
      'Uso Grid quando preciso de linhas e colunas ao mesmo tempo, como no layout da página e em galerias. Uso Flexbox para alinhar itens em uma dimensão, como barras e componentes. Os dois combinam bem.',
    rubrica: [
      'Associou Grid a duas dimensões',
      'Associou Flexbox a uma dimensão',
      'Citou combinação',
    ],
  },
  resumo: [
    'Grid: duas dimensões.',
    'fr, repeat e minmax montam grades fluidas.',
    'auto-fit adapta as colunas sem media query.',
    'Flex nos componentes, grid na página.',
  ],
  cards: [
    ['O que é fr?', 'Fração do espaço livre.'],
    ['Grade responsiva?', 'auto-fit + minmax.'],
    ['Áreas?', 'grid-template-areas.'],
    ['Duas dimensões?', 'Grid.'],
  ],
  conexoes: {
    disciplinas: [
      'HTML: estrutura da página em regiões.',
      'UX/UI Design: grids de layout e alinhamento.',
      'JavaScript: renderizar listas em grades.',
    ],
    profissional: 'Grid reduz muito código de layout e substitui hacks antigos.',
  },
  extra: {
    contexto:
      'Grid resolve o que o Flexbox não faz bem: layouts em **duas dimensões** (colunas e linhas), como a estrutura de uma página inteira ou galerias de cartões que se reorganizam sozinhas.',
    fundamentos:
      '**Contêiner:** `display: grid;`\n- **Colunas e linhas:** `grid-template-columns: 200px 1fr 1fr;`, `grid-template-rows: auto 1fr auto;`.\n- **`fr`:** fração do espaço livre. `repeat(3, 1fr)` = três iguais.\n- **`gap`** entre células.\n\n**Posicionar itens**\n- Por linhas: `grid-column: 1 / 3;` (ocupa colunas 1 e 2), `grid-column: span 2;`.\n- **Áreas nomeadas:** `grid-template-areas: "topo topo" "menu conteudo" "rodape rodape";` e `grid-area: menu;`. Muito legível para layouts de página.\n\n**Responsivo sem media queries**\n`grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));` cria **quantas colunas couberem**, com mínimo de 220 px.\n- `auto-fit` encolhe colunas vazias; `auto-fill` as mantém.\n\n**Alinhamento:** `justify-items`, `align-items`, `place-items`, `justify-content`, `align-content`.\n\n**Grid implícito:** itens extras criam linhas novas (`grid-auto-rows: minmax(100px, auto)`).\n\n**Subgrid:** o filho herda as trilhas do pai, alinhando conteúdo interno de cartões.\n\n**Escolha:** Grid para o **esqueleto** e galerias; Flexbox para alinhar itens **dentro** de componentes. Eles se combinam.',
    casos:
      '**Caso 1 — layout clássico.**\nCabeçalho, barra lateral, conteúdo e rodapé com `grid-template-areas`. No celular, uma única coluna.\n\n**Caso 2 — galeria responsiva.**\n`repeat(auto-fit, minmax(220px, 1fr))` mostra 4 colunas no desktop, 2 no tablet e 1 no celular sem uma única media query.\n\n**Caso 3 — item ocupando 2 colunas.**\n`.destaque { grid-column: span 2; }`.',
  },
});
