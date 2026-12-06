import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs03 = montar({
  id: 'web.m02.a03',
  titulo: 'CSS: cores, tipografia e contraste',
  objetivo:
    'Escolher formatos de cor, fontes e espaçamento de texto com legibilidade e contraste adequados.',
  pre: ['web.m02.a02'],
  min: 30,
  diag: mc(
    'Por que o contraste entre texto e fundo importa?',
    'Porque garante que o texto seja legível para mais pessoas',
    [
      ['Porque deixa a página mais rápida ao carregar as fontes', 'Contraste não muda velocidade.'],
      [
        'Porque o navegador exige um contraste mínimo para abrir a página',
        'Não é uma exigência técnica do navegador.',
      ],
    ],
    'Contraste é acessibilidade e boa leitura.',
    0,
  ),
  simples: {
    titulo: 'Cor e texto que se leem bem',
    texto:
      '**Cores:** nomes (`red`), hex (`#1d4ed8`), `rgb(29 78 216)` e **`hsl(224 76% 48%)`** (matiz, saturação, luminosidade, mais intuitivo para criar variações). Há também transparência: `rgb(0 0 0 / 50%)`.\n\n**Contraste (WCAG):** razão mínima de **4,5:1** para texto normal e **3:1** para texto grande (nível AA). Não use só a cor para informar algo (erro, link): some ícone, texto ou sublinhado.\n\n**Tipografia:**\n- `font-family` com **alternativas**: `system-ui, sans-serif`.\n- `font-size` em rem; `line-height` de **1,4 a 1,6** para texto corrido.\n- Largura de linha entre **45 e 75 caracteres** (`max-width: 65ch`).\n- `font-weight`, `letter-spacing`, `text-transform` com moderação.\n- **Fontes web** com `@font-face` e `font-display: swap` evitam texto invisível no carregamento.',
    essencial:
      'Cores em hsl são fáceis de variar; garanta contraste 4,5:1; use line-height 1,4-1,6 e linhas de até 75 caracteres.',
    guiado:
      'Checklist de texto:\n1. Contraste AA.\n2. Fonte com alternativas.\n3. line-height confortável.\n4. Linha de 45 a 75 caracteres.',
    tecnico:
      'A razão de contraste é (L1 + 0,05) / (L2 + 0,05), com L a **luminância relativa** (0 a 1). Fontes variáveis reduzem arquivos. `prefers-color-scheme` ajusta ao tema do sistema. Evite texto em imagens e, em temas escuros, reduza o branco puro. `text-wrap: balance` melhora títulos. Teste com ferramentas de contraste e com simuladores de daltonismo.',
  },
  analogia: {
    titulo: 'Sinalização de trânsito',
    texto:
      'Uma placa precisa ser lida de longe, com cor e tamanho adequados, em qualquer luz. Texto na tela também: contraste e tamanho garantem a leitura em qualquer situação.',
    limites: 'Uma placa tem condições fixas; usuários variam em visão, tela e luz ambiente.',
  },
  demo: {
    titulo: 'Legibilidade',
    instrucoes:
      'Mude cores, line-height e largura da coluna e veja como a leitura melhora ou piora.',
    simulacao: {
      tipo: 'editor',
      html: '<article>\n  <h1>Título legível</h1>\n  <p>Um texto confortável tem contraste suficiente, altura de linha generosa e uma coluna que não é larga demais para os olhos.</p>\n</article>',
      css: 'body { margin: 0; padding: 24px; font: 18px/1.6 system-ui, sans-serif; background: #f8fafc; color: #1e293b; }\narticle { max-width: 65ch; }\nh1 { color: hsl(224 76% 38%); }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Boas práticas',
    texto:
      '- Contraste: 4,5:1 (3:1 para texto grande).\n- line-height: 1,4 a 1,6.\n- Coluna: até ~65ch.\n- Não dependa só da cor.',
  },
  diagrama: {
    titulo: 'Texto legível',
    nos: [
      { forma: 'inicio', texto: 'Escolher cores' },
      { forma: 'passo', texto: 'Verificar a razão de contraste' },
      { forma: 'passo', texto: 'Ajustar tamanho e line-height' },
      { forma: 'fim', texto: 'Limitar a largura da coluna' },
    ],
    descricao: 'Contraste, tamanho e largura fecham a leitura.',
  },
  exemplo: {
    titulo: 'Texto base',
    codigo: {
      linguagem: 'css',
      fonte:
        'body {\n  font: 1rem/1.6 system-ui, sans-serif;\n  color: #1e293b;\n  background: #f8fafc;\n}\n\np {\n  max-width: 65ch;\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Tamanho em rem, line-height 1,6 e fontes com alternativa.' },
      { linha: 3, texto: 'Cor escura sobre fundo claro: bom contraste.' },
      { linha: 8, texto: 'Limita a linha a cerca de 65 caracteres.' },
    ],
  },
  guiado: [
    prever(
      'Qual é o line-height computado, em número, de texto com font: 1rem/1.5?',
      'body {\n  font: 1rem/1.5 sans-serif;\n}',
      ['1.5', '1,5'],
      'O valor sem unidade multiplica o tamanho da fonte.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que usar font-family com alternativas?',
      'Para usar outra fonte se a primeira faltar',
      [
        ['Para o texto aparecer em várias fontes ao mesmo tempo', 'Só uma fonte é usada por vez.'],
        [
          'Para impedir que o usuário mude o tamanho da letra',
          'A alternativa não controla o tamanho.',
        ],
      ],
      'Fontes de reserva (fallback).',
      0,
    ),
  ],
  indep: [
    prever(
      'Que cor representa hsl(0 100% 50%)?',
      'p {\n  color: hsl(0 100% 50%);\n}',
      ['vermelho', 'red'],
      'Matiz 0 é vermelho, com saturação e luminosidade fortes.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual é o contraste mínimo AA para texto normal?',
      '4,5 para 1, para texto de tamanho normal',
      [
        [
          '2 para 1, bastante para qualquer tamanho de texto',
          '2:1 é baixo demais para texto normal.',
        ],
        [
          '21 para 1, que é o máximo possível entre preto e branco',
          '21:1 é o máximo, e não o mínimo.',
        ],
      ],
      'WCAG AA.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva razaoContraste(l1, l2): devolva (maior + 0.05) / (menor + 0.05) das luminâncias, arredondada para 2 casas decimais.',
    'function razaoContraste(l1, l2) {\n  // seu código aqui\n}',
    'function razaoContraste(l1, l2) {\n  const maior = Math.max(l1, l2);\n  const menor = Math.min(l1, l2);\n  return Math.round(((maior + 0.05) / (menor + 0.05)) * 100) / 100;\n}',
    'razaoContraste',
    [
      { argumentos: [1, 0], esperado: 21 },
      { argumentos: [0.5, 0.5], esperado: 1 },
      { argumentos: [0.2, 1], esperado: 4.2 },
    ],
    ['Descubra qual é a maior e a menor.', 'Math.round(x * 100) / 100 arredonda a 2 casas.'],
    'Ferramentas de contraste fazem essa conta para você.',
  ),
  rec: [
    associar(
      'Associe a propriedade ao efeito.',
      [
        ['line-height', 'Espaço entre as linhas do texto'],
        ['max-width: 65ch', 'Limita a largura da linha'],
        ['font-display: swap', 'Mostra texto de reserva enquanto a fonte carrega'],
        ['hsl()', 'Cor por matiz, saturação e luminosidade'],
      ],
      'Tipografia e cor.',
    ),
    completar(
      'Complete para limitar a coluna a 65 caracteres.',
      'p {\n  max-width: 65___;\n}',
      [{ aceitas: ['ch'], feedback: 'ch mede a largura do caractere 0.' }],
      'Boa para controlar a leitura.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique três decisões de CSS que melhoram a legibilidade de um texto.',
    modelo:
      'Garanto contraste mínimo de 4,5:1, uso line-height entre 1,4 e 1,6 e limito a largura da linha a cerca de 65 caracteres. Também uso fontes com alternativas e não dependo só da cor para informar.',
    rubrica: ['Citou contraste', 'Citou line-height', 'Citou largura da linha'],
  },
  resumo: [
    'Contraste 4,5:1 para texto normal.',
    'line-height de 1,4 a 1,6.',
    'Linhas de 45 a 75 caracteres.',
    'Não dependa só da cor.',
  ],
  cards: [
    ['Contraste AA?', '4,5:1 (3:1 para texto grande).'],
    ['Largura ideal?', '45 a 75 caracteres.'],
    ['Fonte de reserva?', 'Lista no font-family.'],
    ['Cor intuitiva?', 'hsl.'],
  ],
  conexoes: {
    disciplinas: [
      'UX/UI Design: hierarquia visual e acessibilidade.',
      'Matemática: razões e luminância.',
      'HTML: texto semântico bem estruturado.',
    ],
    profissional: 'Interfaces legíveis reduzem erros e aumentam a retenção de usuários.',
  },
  extra: {
    contexto:
      'Cor e tipografia criam personalidade e, principalmente, **legibilidade**. Um texto bonito que ninguém consegue ler falha no objetivo. Contraste e tamanho adequados são requisitos de acessibilidade e melhoram a experiência de todos.',
    fundamentos:
      '**Formatos de cor:** `#rrggbb`, `rgb()`, **`hsl()`** (matiz, saturação, luminosidade; fácil de variar tons), `oklch()` (moderno), com **transparência** (`rgb(0 0 0 / 50%)`). `currentColor` usa a cor do texto.\n\n**Contraste (WCAG)**\n- Texto normal: razão mínima **4,5:1**; texto grande: **3:1**; elementos de interface: 3:1.\n- Verifique com ferramentas de contraste; não dependa só de cor para transmitir informação.\n\n**Tipografia**\n- `font-family` com **alternativas**: `font-family: "Inter", system-ui, sans-serif;`.\n- **`line-height`** 1.4–1.6 para texto corrido; **tamanho** base de 16 px (1rem) ou mais.\n- **Largura de linha** ideal: 45–75 caracteres.\n- `font-weight`, `letter-spacing`, `text-transform`.\n- **Hierarquia** clara: tamanhos e pesos diferentes para título, subtítulo, texto.\n\n**Fontes web:** `@font-face` ou serviços; use `font-display: swap` (texto aparece logo) e poucos pesos para ser leve.\n\n**Boas práticas:** poucas cores (primária, neutros, destaque); defina-as como **variáveis** (`--cor-primaria`); teste o modo escuro e em tela com brilho alto.',
    casos:
      '**Caso 1 — cinza claro sobre branco.**\nParece elegante, mas o contraste é 2:1. Escureça para atingir 4,5:1.\n\n**Caso 2 — erro só em vermelho.**\nAdicione ícone e texto ("Campo obrigatório"); daltônicos percebem.\n\n**Caso 3 — texto longo cansativo.**\nLinhas com 120 caracteres: limite com `max-width: 65ch` e use `line-height: 1.6`.',
  },
});
