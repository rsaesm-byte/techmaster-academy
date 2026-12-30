import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const fl03 = montar({
  id: 'flutter.m01.a03',
  titulo: 'Layout: Row, Column, Expanded e telas adaptáveis',
  objetivo:
    'Montar layouts com Row e Column, distribuir o espaço com Expanded/flex e adaptar a tela a tamanhos diferentes.',
  pre: ['flutter.m01.a02'],
  min: 45,
  diag: mc(
    'Qual widget coloca os filhos lado a lado?',
    'Row',
    [
      ['Column', 'Column empilha na vertical.'],
      ['Stack', 'Stack sobrepõe um sobre o outro.'],
    ],
    'Row = horizontal.',
    0,
  ),
  simples: {
    titulo: 'Distribuindo o espaço da tela',
    texto:
      'Os widgets de layout dizem **onde** cada filho fica:\n- **Row:** lado a lado (eixo horizontal).\n- **Column:** um embaixo do outro (eixo vertical).\n- **Stack:** um sobre o outro.\n- **ListView:** lista que rola.\n- **Padding, SizedBox, Container:** espaços e caixas.\n\nDentro de uma Row ou Column, o **Expanded** faz um filho ocupar o espaço que sobrou, e o **flex** define a proporção: dois filhos com `flex: 1` e `flex: 2` dividem o espaço sobrante em um terço e dois terços.\n\nPara telas de tamanhos diferentes (celular, tablet), use `MediaQuery` ou `LayoutBuilder` e mude o desenho conforme a largura disponível.',
    essencial:
      'Row e Column organizam; Expanded com flex divide o espaço que sobra; LayoutBuilder adapta à largura.',
    guiado:
      'Para montar um layout:\n1. Desenhe as linhas e colunas no papel.\n2. Use Row/Column para estruturar.\n3. Use Expanded onde o item deve esticar.\n4. Teste em tela pequena e grande.',
    tecnico:
      'O espaço funciona assim: os filhos de tamanho fixo ocupam o que pedem; o que sobra é dividido entre os Expanded pelo `flex`. `mainAxisAlignment` alinha ao longo do eixo principal (início, centro, espaçado) e `crossAxisAlignment` no outro. O erro mais comum é o **overflow** (faixa amarela e preta): o conteúdo passou do espaço. Corrija com `Expanded`, `Flexible`, rolagem (`SingleChildScrollView`) ou reduzindo o conteúdo. Um `ListView` dentro de uma `Column` precisa de `Expanded`, senão a altura fica sem limite.',
  },
  analogia: {
    titulo: 'Dividir uma mesa',
    texto:
      'Você tem uma mesa de 100 cm. Quem já tem tamanho fixo (um prato de 30 cm) ocupa o seu lugar; o resto da mesa é repartido entre os convidados na proporção combinada, como dois pedaços de um e dois.',
    limites:
      'Na mesa dá para empurrar um prato; no Flutter a conta é exata e o que passa do espaço gera overflow.',
  },
  demo: {
    titulo: 'Repartindo o espaço',
    instrucoes: 'Execute e mude os flex.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const total = 300;\nconst fixo = 60;\nconst flex = [1, 2];\nconst sobra = total - fixo;\nconst soma = flex.reduce((a, b) => a + b, 0);\nconsole.log(flex.map((f) => (sobra * f) / soma));',
    },
  },
  tecnica: {
    titulo: 'Teste em duas larguras',
    texto:
      'Abra o app em uma tela pequena e em uma grande (ou gire o aparelho) antes de dar o layout por pronto. A maior parte dos problemas aparece na tela menor.',
  },
  diagrama: {
    titulo: 'Como o espaço é dividido',
    nos: [
      { forma: 'inicio', texto: 'Largura total da linha' },
      { forma: 'passo', texto: 'Subtrai os filhos de tamanho fixo' },
      { forma: 'passo', texto: 'Soma os flex dos Expanded' },
      { forma: 'fim', texto: 'Cada Expanded recebe sobra × flex ÷ soma' },
    ],
    descricao: 'Fixos primeiro, flex depois.',
  },
  exemplo: {
    titulo: 'Row com Expanded',
    codigo: {
      linguagem: 'java',
      fonte:
        'Row(\n  children: [\n    const Icon(Icons.person),\n    const SizedBox(width: 12),\n    Expanded(\n      child: Text(cliente.nome),\n    ),\n    Text(cliente.cidade),\n  ],\n)',
    },
    comentarios: [
      { linha: 1, texto: 'Row coloca os filhos lado a lado.' },
      { linha: 3, texto: 'Ícone de tamanho próprio.' },
      { linha: 4, texto: 'Espaço fixo de 12.' },
      { linha: 5, texto: 'Expanded ocupa o que sobrar: o nome pode ser longo.' },
    ],
  },
  extra: {
    contexto:
      'Todo app tem telas de lista, formulário e detalhe. Dominar Row, Column e Expanded resolve a maior parte delas.',
    fundamentos:
      '**Row/Column:** os eixos.\n\n**Expanded/flex:** divisão do espaço.\n\n**Overflow:** conteúdo maior que o espaço.\n\n**LayoutBuilder:** adapta à largura.',
    casos:
      '**Caso 1: linha de contato.** Ícone, nome, botão.\n\n**Caso 2: tela de login.** Column centralizada.\n\n**Caso 3: tablet.** Duas colunas em vez de uma.',
  },
  guiado: [
    mc(
      'O que o Expanded faz?',
      'Faz o filho ocupar o espaço que sobrou na Row ou Column',
      [
        ['Esconde o filho', 'Não esconde.'],
        ['Fixa o filho no topo', 'Não é posição.'],
      ],
      'Expanded estica.',
      0,
    ),
    mc(
      'Dois Expanded, flex 1 e flex 3, dividem o espaço sobrante como?',
      'Um quarto e três quartos',
      [
        ['Metade e metade', 'Metade seria flex iguais.'],
        ['Um terço e dois terços', 'Isso seria 1 e 2.'],
      ],
      'Proporção 1:3.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quanto recebe o segundo Expanded?',
      'const sobra = 300 - 60;\nconst flex = [1, 2];\nconst soma = 3;\nconsole.log((sobra * flex[1]) / soma);',
      ['160'],
      '240 divididos em três partes: o segundo recebe duas.',
      [{ resposta: '80', feedback: 'Esse é o valor do primeiro (240 × 1 ÷ 3).' }],
      [],
      'javascript',
    ),
    mc(
      'O que é overflow no Flutter?',
      'O conteúdo passou do espaço disponível',
      [
        ['Um erro de internet', 'Não tem relação com rede.'],
        ['Um widget sem estado', 'Isso é o Stateless.'],
      ],
      'Faixa amarela e preta.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva dividirEspaco(total, filhos): cada filho é { largura } (tamanho fixo) ou { flex } (proporção). Os fixos ocupam sua largura; o restante (total menos os fixos, nunca negativo) é dividido entre os de flex proporcionalmente. Devolva a lista das larguras finais, na ordem dos filhos.',
    'function dividirEspaco(total, filhos) {\n  // seu código aqui\n}\n',
    'function dividirEspaco(total, filhos) {\n  const fixos = filhos.reduce((s, f) => s + (f.largura ?? 0), 0);\n  const sobra = Math.max(0, total - fixos);\n  const soma = filhos.reduce((s, f) => s + (f.flex ?? 0), 0);\n  return filhos.map((f) => (f.largura !== undefined ? f.largura : soma === 0 ? 0 : (sobra * f.flex) / soma));\n}\n',
    'dividirEspaco',
    [
      { argumentos: [300, [{ largura: 60 }, { flex: 1 }, { flex: 2 }]], esperado: [60, 80, 160] },
      { argumentos: [100, [{ flex: 1 }, { flex: 1 }]], esperado: [50, 50] },
      { argumentos: [100, [{ largura: 150 }, { flex: 1 }]], esperado: [150, 0] },
      { argumentos: [120, [{ flex: 3 }]], esperado: [120] },
      { argumentos: [200, [{ largura: 50 }, { largura: 50 }]], esperado: [50, 50] },
    ],
    [
      'Some as larguras fixas e calcule a sobra com Math.max(0, ...).',
      'Some os flex de todos os filhos.',
      'Para cada filho: fixo devolve a largura; flex devolve sobra × flex ÷ soma.',
    ],
    'É a conta que o Flutter faz ao distribuir o espaço de uma Row.',
  ),
  rec: [
    associar(
      'Associe o widget ao comportamento.',
      [
        ['Row', 'Filhos lado a lado'],
        ['Column', 'Filhos empilhados'],
        ['Stack', 'Filhos sobrepostos'],
        ['ListView', 'Lista que rola'],
      ],
      'Widgets de layout.',
    ),
    completar(
      'Complete: fazer o texto ocupar o espaço que sobra.',
      '___(child: Text(nome))',
      [{ aceitas: ['Expanded'] }],
      'Expanded estica o filho.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique como o Flutter divide o espaço entre Expanded com flex diferentes.',
    modelo:
      'Primeiro os filhos de tamanho fixo ocupam o que pedem. O espaço que sobra é dividido entre os Expanded na proporção do flex: com flex 1 e 2, o primeiro recebe um terço e o segundo dois terços.',
    rubrica: [
      'Disse que os fixos ocupam primeiro',
      'Disse que a sobra é dividida',
      'Citou a proporção do flex',
    ],
  },
  resumo: [
    'Row horizontal, Column vertical.',
    'Expanded e flex dividem a sobra.',
    'Overflow: conteúdo maior que o espaço.',
    'Teste em telas diferentes.',
  ],
  cards: [
    ['O que é Row?', 'Widget que coloca filhos lado a lado.'],
    ['O que é flex?', 'Proporção do espaço sobrante.'],
    ['O que é overflow?', 'Conteúdo maior que o espaço.'],
    ['Para que serve LayoutBuilder?', 'Adaptar o desenho à largura.'],
  ],
  conexoes: {
    disciplinas: [
      'UX: hierarquia e responsividade.',
      'Web: flexbox em CSS é parecido.',
      'Vue.js: layouts com CSS.',
    ],
    profissional:
      'O flexbox do CSS e o Row/Column do Flutter usam a mesma ideia de eixos e proporções.',
  },
});
