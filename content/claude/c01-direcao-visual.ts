import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl09 = montar({
  id: 'claude.m03.a01',
  titulo: 'Direção visual: como pedir um design com identidade própria ao Claude',
  objetivo:
    'Escrever um briefing visual que leve o Claude a criar interfaces com cara própria: sensação, paleta, tipografia, formas, movimento e tokens de design, sem cair no visual genérico de template.',
  pre: ['claude.m01.a02'],
  min: 45,
  diag: mc(
    'Qual pedido tende a gerar um visual genérico?',
    '"Faça uma tela bonita e moderna"',
    [
      [
        '"Interface de cooperativa de café, tons terrosos, tipografia serifada, cantos retos"',
        'Esse pedido traz sensação, paleta e formas.',
      ],
      [
        '"Painel denso e técnico, fundo escuro, números em fonte monoespaçada"',
        'Também é específico e dá direção.',
      ],
    ],
    'Sem direção, o modelo escolhe o resultado mais comum.',
    0,
  ),
  simples: {
    titulo: 'Quem não descreve, recebe o comum',
    texto:
      'Quando você pede "uma tela bonita", o Claude escolhe o caminho mais provável, e o resultado se parece com milhares de outros. Para ter **identidade própria**, você precisa dar **direção**, do mesmo jeito que faria com um designer.\n\nUm bom **briefing visual** responde seis perguntas:\n- **Sensação:** como a pessoa deve se sentir (calma, urgente, lúdica, séria)?\n- **Referências em palavras:** descreva o estilo (revista impressa, painel de cabine, papel e tinta) sem copiar a marca de ninguém.\n- **Paleta:** 1 cor principal, 1 de apoio, neutros e o que evitar.\n- **Tipografia:** uma família para títulos e outra para texto, com o clima de cada uma.\n- **Formas:** cantos retos ou arredondados, linhas finas ou blocos, sombras ou planos.\n- **Movimento:** rápido e seco, ou suave e lento.\n\nO segredo é transformar tudo isso em **tokens de design**: variáveis nomeadas (`--cor-principal`, `--raio`, `--espaco`) que o Claude usa em todo o sistema. Mudou o token, mudou o sistema inteiro.',
    essencial:
      'Direção vira identidade: sensação, paleta, tipografia, formas e movimento. Guarde tudo em tokens e reutilize.',
    guiado:
      'Para pedir um visual único:\n1. Descreva a sensação e o público.\n2. Dê paleta, tipografia e formas.\n3. Peça os tokens de design primeiro.\n4. Só depois peça as telas, usando os tokens.\n5. Ajuste um token por vez.',
    tecnico:
      'Pesquisas de tendências de 2026 apontam o mesmo caminho: estilos próprios e "ownable" (que só você tem), tipografia ousada, tokens de design como base de sistemas escalonáveis e movimento com propósito. Fontes: Webflow, Elementor e Lovable (artigos de tendências, conferidos em 30/12/2026); são opiniões de mercado, não regras. Ao pedir ao Claude, **não copie** layout, marca ou ilustrações de terceiros: descreva a sensação e crie o seu. Peça sempre o **porquê** de cada escolha (contraste, legibilidade) e confira o contraste de cor, que continua sendo requisito de acessibilidade.',
  },
  analogia: {
    titulo: 'Briefing para um designer',
    texto:
      'Se você entrega a um designer só "faça bonito", ele devolve o que sabe fazer no automático. Se entrega sensação, público, cores e exemplos de estilo em palavras, ele devolve algo que parece seu.',
    limites:
      'O Claude responde rápido e sem cansar, então você pode pedir várias direções e comparar; mas a escolha final e o gosto continuam seus.',
  },
  demo: {
    titulo: 'Do briefing aos tokens',
    instrucoes: 'Execute e troque as cores e o raio.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tokens = { "cor-principal": "#c2410c", "cor-fundo": "#fff7ed", "raio": "4px", "fonte-titulo": "Georgia, serif" };\nconst css = ":root {\\n" + Object.entries(tokens).map(([k, v]) => "  --" + k + ": " + v + ";").join("\\n") + "\\n}";\nconsole.log(css);',
    },
  },
  tecnica: {
    titulo: 'Peça tokens antes das telas',
    texto:
      'Comece com: "Crie só os tokens de design (cores, tipografia, espaçamento, raio, sombras, movimento) para o clima X. Explique cada escolha." Aprove e só então peça as telas "usando exclusivamente esses tokens".',
  },
  diagrama: {
    titulo: 'Do briefing ao sistema',
    nos: [
      { forma: 'inicio', texto: 'Briefing: sensação, público' },
      { forma: 'passo', texto: 'Tokens de design' },
      { forma: 'passo', texto: 'Telas usando só os tokens' },
      { forma: 'decisao', texto: 'Tem a sua cara?' },
      { forma: 'fim', texto: 'Ajuste um token por vez' },
    ],
    descricao: 'Mudar tokens muda tudo com coerência.',
  },
  exemplo: {
    titulo: 'Prompt de direção visual',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Crie os tokens de design (CSS custom properties) para o painel de uma oficina mecânica.\n\nSensação: confiável, direta, com cheiro de graxa e papel de ordem de serviço.\nPúblico: mecânicos e atendentes, em tablet, com luz forte.\nPaleta: 1 cor principal quente, 1 apoio frio, neutros de papel; contraste mínimo 4,5:1.\nTipografia: títulos em fonte condensada forte; texto em sem serifa legível.\nFormas: cantos retos, linhas de 2px, sombra dura sem desfoque.\nMovimento: curto e seco (até 200 ms).\n\nEvite: degradês roxos, cantos muito arredondados, ícones genéricos.\nExplique cada escolha em uma frase.',
    },
    comentarios: [
      { linha: 1, texto: 'Peça os tokens primeiro, não a tela.' },
      { linha: 3, texto: 'Sensação: a base de toda decisão.' },
      { linha: 5, texto: 'Paleta com contraste mínimo, para acessibilidade.' },
      { linha: 9, texto: 'Movimento também é identidade.' },
      { linha: 11, texto: 'Dizer o que evitar ajuda, junto com o que fazer.' },
    ],
  },
  extra: {
    contexto:
      'Identidade visual é o que faz um sistema ser lembrado; com tokens, ela fica coerente e fácil de mudar.',
    fundamentos:
      '**Token de design:** variável nomeada de cor, espaço ou movimento.\n\n**Briefing visual:** descrição de sensação, paleta, tipografia, formas e movimento.\n\n**Contraste:** diferença entre texto e fundo; precisa ser legível.',
    casos:
      '**Caso 1: app interno.** Visual sóbrio e denso.\n\n**Caso 2: jogo.** Neon e movimento forte.\n\n**Caso 3: site de serviço.** Calmo e acolhedor.',
  },
  guiado: [
    mc(
      'Qual é o primeiro passo para um visual com identidade própria?',
      'Descrever sensação, público, paleta, tipografia e formas',
      [
        ['Pedir "mais bonito" várias vezes', 'Sem direção o resultado continua genérico.'],
        ['Copiar o site de uma marca famosa', 'Copiar não dá identidade e não é permitido.'],
      ],
      'Direção antes de execução.',
      0,
    ),
    mc(
      'Por que pedir tokens de design antes das telas?',
      'Porque mudar um token ajusta o sistema inteiro com coerência',
      [
        ['Porque telas são proibidas', 'Telas vêm depois, usando os tokens.'],
        ['Porque tokens deixam o site mais rápido', 'O ganho é coerência e manutenção.'],
      ],
      'Tokens são a base do sistema.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o console mostra?',
      'const t = { "cor": "red", "raio": "4px" };\nconsole.log(Object.entries(t).map(([k, v]) => "--" + k + ": " + v + ";").join(" "));',
      ['--cor: red; --raio: 4px;'],
      'Cada par vira "--nome: valor;" e eles são unidos por espaço.',
      [{ resposta: '--cor: red;', feedback: 'Há também o segundo token, --raio.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa pedir "evite degradês roxos"?',
      'Dizer o que não quer reduz o visual genérico, junto com o que quer',
      [
        [
          'É inútil: o modelo ignora o que evitar',
          'Ajuda, especialmente junto com a direção positiva.',
        ],
        ['Garante que nenhuma cor roxa aparecerá', 'Reduz a chance, mas confira o resultado.'],
      ],
      'Direção positiva e negativa.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva gerarTokens(tokens): tokens é um objeto { nome: valor } (ambos textos). Devolva o texto CSS ":root {\\n" seguido de uma linha "  --nome: valor;" para cada par, na ordem do objeto, cada linha terminada por "\\n", e fechando com "}". Objeto vazio devolve ":root {\\n}".',
    'function gerarTokens(tokens) {\n  // seu código aqui\n}\n',
    'function gerarTokens(tokens) {\n  let css = ":root {\\n";\n  for (const [nome, valor] of Object.entries(tokens)) {\n    css += "  --" + nome + ": " + valor + ";\\n";\n  }\n  return css + "}";\n}\n',
    'gerarTokens',
    [
      {
        argumentos: [{ 'cor-principal': '#c2410c', raio: '4px' }],
        esperado: ':root {\n  --cor-principal: #c2410c;\n  --raio: 4px;\n}',
      },
      { argumentos: [{}], esperado: ':root {\n}' },
      { argumentos: [{ espaco: '8px' }], esperado: ':root {\n  --espaco: 8px;\n}' },
    ],
    [
      'Comece com ":root {\\n".',
      'Percorra Object.entries(tokens).',
      'Cada linha: "  --nome: valor;\\n"; feche com "}".',
    ],
    'É exatamente o que um gerador de tema faz: transforma dados em variáveis CSS reutilizáveis.',
  ),
  rec: [
    associar(
      'Associe o elemento do briefing ao que ele define.',
      [
        ['Sensação', 'Como a pessoa deve se sentir'],
        ['Paleta', 'Cor principal, apoio e neutros'],
        ['Formas', 'Cantos, linhas e sombras'],
        ['Tokens', 'Variáveis reutilizadas no sistema todo'],
      ],
      'Partes do briefing visual.',
    ),
    completar(
      'Complete: variável CSS e seu uso.',
      '--cor-principal: #c2410c;\ncolor: ___(--cor-principal);',
      [{ aceitas: ['var'] }],
      'A função var() lê um token (variável CSS).',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria ao Claude um visual único para um sistema seu.',
    modelo:
      'Começo descrevendo a sensação, o público e as restrições de acessibilidade. Dou paleta, tipografia, formas e movimento, e digo o que evitar. Peço primeiro os tokens de design com a justificativa de cada escolha, aprovo, e só então peço as telas usando apenas esses tokens. Ajusto um token por vez.',
    rubrica: [
      'Citou sensação, público ou briefing',
      'Citou tokens antes das telas',
      'Citou ajustar aos poucos ou evitar o genérico',
    ],
  },
  resumo: [
    'Sem direção, o resultado é o mais comum.',
    'Briefing: sensação, paleta, tipografia, formas, movimento.',
    'Tokens de design guardam a identidade.',
    'Não copie marcas: descreva e crie a sua.',
  ],
  cards: [
    [
      'O que é um briefing visual?',
      'Descrição de sensação, paleta, tipografia, formas e movimento.',
    ],
    ['O que é um token de design?', 'Variável nomeada reutilizada no sistema.'],
    ['Por que tokens antes das telas?', 'Dão coerência e mudam tudo de uma vez.'],
    ['Posso copiar o visual de uma marca?', 'Não: descreva a sensação e crie o seu.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: briefing claro.',
      'Front-end: variáveis CSS.',
      'Acessibilidade: contraste.',
    ],
    profissional: 'Identidade visual forte valoriza qualquer produto.',
  },
});
