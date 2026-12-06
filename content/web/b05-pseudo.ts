import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs05 = montar({
  id: 'web.m02.a05',
  titulo: 'CSS: pseudo-classes e pseudo-elementos',
  objetivo:
    'Estilizar estados e posições com :hover, :focus-visible, :nth-child e criar conteúdo decorativo com ::before e ::after.',
  pre: ['web.m02.a04'],
  min: 30,
  diag: mc(
    'Qual pseudo-classe é mais indicada para mostrar o foco do teclado?',
    'Focus-visible, que aparece quando o foco vem do teclado',
    [
      ['Hover, que só funciona quando o mouse passa por cima', 'Hover não cobre o teclado.'],
      ['First-child, que escolhe o primeiro filho do elemento', 'Não tem relação com foco.'],
    ],
    'Foco visível é essencial para acessibilidade.',
    0,
  ),
  simples: {
    titulo: 'Estados e partes dos elementos',
    texto:
      '**Pseudo-classes** (um dois-pontos) escolhem **estados ou posições**:\n- `:hover`, `:focus`, `:focus-visible`, `:active`, `:disabled`, `:checked`.\n- `:first-child`, `:last-child`, `:nth-child(2n)`, `:not(.x)`.\n- `:is()`, `:where()`, `:has()` (o "pai que tem").\n\n**Pseudo-elementos** (dois dois-pontos) criam ou escolhem **partes**:\n- `::before` e `::after` com `content` (decoração).\n- `::first-line`, `::first-letter`, `::placeholder`, `::selection`.\n\n```\n.item::before { content: "✔ "; color: green; }\n```\n\n**Cuidados:** nunca remova o `outline` sem substituto; `content` é decorativo (leitores de tela podem lê-lo), então não coloque informação essencial ali; o toque não tem hover, então não dependa dele.',
    essencial:
      'Pseudo-classes escolhem estados e posições; pseudo-elementos criam partes. Nunca esconda o foco do teclado.',
    guiado:
      'Para um botão acessível:\n1. :hover para o mouse.\n2. :focus-visible para o teclado.\n3. :active para o clique.\n4. :disabled para estados.',
    tecnico:
      '`:nth-child(an+b)` aceita fórmulas (`odd`, `even`, `3n`). `:has()` permite estilizar o pai conforme os filhos (suporte já amplo, confira). `::before` precisa de `content` para existir. Para estados com JS, use classes ou atributos `aria-*` (`[aria-expanded="true"]`). `@media (hover: hover)` limita efeitos de hover a dispositivos que o têm.',
  },
  analogia: {
    titulo: 'Interruptores e luzes',
    texto:
      'Um botão tem estados, como uma luz: apagada, acesa, piscando. As pseudo-classes descrevem cada um para você pintar de acordo.',
    limites: 'Luzes têm poucos estados; elementos podem combinar vários (focado e desabilitado).',
  },
  demo: {
    titulo: 'Estados e listras',
    instrucoes: 'Passe o mouse, use Tab para focar e veja as listras alternadas da lista.',
    simulacao: {
      tipo: 'editor',
      html: '<button>Enviar</button>\n<ul>\n  <li>Um</li><li>Dois</li><li>Três</li><li>Quatro</li>\n</ul>',
      css: 'body { font-family: system-ui; padding: 20px; }\nbutton { padding: 10px 16px; border: 0; border-radius: 8px; background: #1d4ed8; color: white; }\nbutton:hover { background: #1e40af; }\nbutton:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }\nli:nth-child(even) { background: #e2e8f0; }\nli::before { content: "• "; color: #1d4ed8; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Referência rápida',
    texto:
      '- :nth-child(odd/even/3n)\n- :not(.x)\n- ::before/::after com content\n- :focus-visible no lugar de remover outline',
  },
  diagrama: {
    titulo: 'Estado do botão',
    nos: [
      { forma: 'inicio', texto: 'Elemento em repouso' },
      { forma: 'passo', texto: 'Mouse sobre: :hover' },
      { forma: 'passo', texto: 'Teclado em foco: :focus-visible' },
      { forma: 'fim', texto: 'Clique: :active' },
    ],
    descricao: 'Cada estado tem seu estilo.',
  },
  exemplo: {
    titulo: 'Botão com estados',
    codigo: {
      linguagem: 'css',
      fonte:
        'button:hover {\n  background: #1e40af;\n}\nbutton:focus-visible {\n  outline: 3px solid #f59e0b;\n}\nli:nth-child(even) {\n  background: #e2e8f0;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Mouse sobre o botão.' },
      { linha: 4, texto: 'Foco do teclado visível.' },
      { linha: 7, texto: 'Linhas pares com fundo diferente.' },
    ],
  },
  guiado: [
    prever(
      'Quais itens recebem o estilo?',
      'li:nth-child(odd) {\n  color: red;\n}\n/* lista com 4 itens */',
      ['1 e 3', '1,3', 'primeiro e terceiro'],
      'odd são as posições 1 e 3.',
      [{ resposta: '2 e 4', feedback: 'Isso seria even.' }],
      [],
      'css',
    ),
    mc(
      'Para que serve ::before com content?',
      'Para criar conteúdo decorativo antes do elemento',
      [
        ['Para trocar o texto original do HTML de forma permanente', 'Não altera o HTML.'],
        ['Para carregar um arquivo externo dentro do elemento', 'Não carrega arquivos.'],
      ],
      'Decoração por CSS.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual seletor escolhe o último item da lista?',
      'ul li:___ {\n  font-weight: bold;\n}',
      ['last-child'],
      'last-child escolhe o último filho.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que não remover o outline sem substituto?',
      'Usuários de teclado perderiam a indicação de onde estão',
      [
        ['Porque o navegador deixa de carregar a página inteira', 'Não impede o carregamento.'],
        [
          'Porque o outline é obrigatório em todos os botões',
          'Pode ser personalizado, mas não removido sem alternativa.',
        ],
      ],
      'O foco visível é requisito de acessibilidade.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva nthChild(total, formula): devolva as posições (1 a total) escolhidas por "odd", "even", "3n" (múltiplos de 3) ou por um número, como "2".',
    'function nthChild(total, formula) {\n  // seu código aqui\n}',
    'function nthChild(total, formula) {\n  const r = [];\n  for (let i = 1; i <= total; i++) {\n    if (formula === "odd" && i % 2 === 1) r.push(i);\n    else if (formula === "even" && i % 2 === 0) r.push(i);\n    else if (formula === "3n" && i % 3 === 0) r.push(i);\n    else if (formula === String(i)) r.push(i);\n  }\n  return r;\n}',
    'nthChild',
    [
      { argumentos: [6, 'odd'], esperado: [1, 3, 5] },
      { argumentos: [6, 'even'], esperado: [2, 4, 6] },
      { argumentos: [7, '3n'], esperado: [3, 6] },
      { argumentos: [4, '2'], esperado: [2] },
    ],
    ['Percorra de 1 até total.', 'Compare a fórmula com cada caso.'],
    'Assim o navegador filtra a posição de cada filho.',
  ),
  rec: [
    associar(
      'Associe o seletor ao que escolhe.',
      [
        [':hover', 'Mouse sobre o elemento'],
        [':focus-visible', 'Foco do teclado'],
        [':nth-child(even)', 'Posições pares'],
        ['::after', 'Parte criada depois do conteúdo'],
      ],
      'Pseudo-classes e pseudo-elementos.',
    ),
    completar(
      'Complete para decorar antes do item.',
      '.item::___ {\n  content: "✔ ";\n}',
      [{ aceitas: ['before'], feedback: 'before cria conteúdo antes.' }],
      'Precisa de content.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre pseudo-classe e pseudo-elemento.',
    modelo:
      'Pseudo-classe usa um dois-pontos e escolhe um estado ou posição, como :hover e :nth-child. Pseudo-elemento usa dois dois-pontos e cria ou escolhe uma parte do elemento, como ::before e ::first-line.',
    rubrica: [
      'Definiu pseudo-classe com estado ou posição',
      'Definiu pseudo-elemento como parte',
      'Deu exemplos',
    ],
  },
  resumo: [
    'Pseudo-classes: estados e posições.',
    'Pseudo-elementos: partes e decoração.',
    'Nunca esconda o foco do teclado.',
    'Não dependa de hover no toque.',
  ],
  cards: [
    ['Pseudo-classe usa?', 'Um dois-pontos.'],
    ['Pseudo-elemento usa?', 'Dois dois-pontos.'],
    ['Foco do teclado?', ':focus-visible.'],
    ['Listras?', ':nth-child(even).'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: estados controlados por classes e aria.',
      'HTML: elementos nativos já têm estados.',
      'UX/UI Design: feedback visual de cada estado.',
    ],
    profissional: 'Estados bem tratados tornam interfaces acessíveis e agradáveis.',
  },
  extra: {
    contexto:
      'Pseudo-classes (`:hover`, `:focus`) deixam a interface reagir ao usuário; pseudo-elementos (`::before`) criam decoração sem HTML extra. São a diferença entre uma página estática e uma que "responde" a mouse, teclado e toque.',
    fundamentos:
      '**Pseudo-classes (um estado do elemento, com `:`)**\n- Interação: `:hover` (mouse em cima), `:focus` (foco de teclado), **`:focus-visible`** (foco só quando faz sentido, ideal para anéis de foco), `:active` (pressionado).\n- Estrutura: `:first-child`, `:last-child`, `:nth-child(2n)` (pares), `:not(.x)`.\n- Formulários: `:checked`, `:disabled`, `:required`, **`:invalid`**, `:placeholder-shown`.\n- Links: `:link`, `:visited` (restrições de privacidade).\n- Moderno: `:is()`, `:where()`, `:has()` (seleciona o pai conforme o filho).\n\n**Pseudo-elementos (parte virtual, com `::`)**\n- `::before` e `::after` inserem conteúdo gerado: precisam de `content: ""`.\n- `::first-line`, `::first-letter`, `::selection` (cor da seleção), `::placeholder`, `::marker` (marcador de listas).\n\n**Usos comuns:** ícones decorativos, linhas sublinhadas animadas, "tooltips", ajustes de lista.\n\n**Acessibilidade**\n- **Nunca remova o contorno de foco** sem substituir (`outline: none` isolado é um erro); estilize `:focus-visible`.\n- `:hover` **não existe no toque**: não esconda informação importante nele.\n- Conteúdo em `::before/::after` pode não ser lido; não coloque texto essencial ali.',
    casos:
      '**Caso 1 — zebra na tabela.**\n`tr:nth-child(even) { background: #f5f5f5; }`.\n\n**Caso 2 — anel de foco.**\n`:focus-visible { outline: 3px solid #1a73e8; outline-offset: 2px; }` ajuda quem usa teclado.\n\n**Caso 3 — marca "obrigatório".**\n`label.requerido::after { content: " *"; color: #c00; }` sem alterar o HTML.',
  },
});
