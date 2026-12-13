import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sio01 = montar({
  id: 'sio.m01.a01',
  titulo: 'Tipos de sistemas de informação e níveis da empresa',
  objetivo:
    'Distinguir sistemas transacionais, gerenciais e de apoio à decisão e ligá-los aos níveis da empresa.',
  pre: [],
  min: 30,
  diag: mc(
    'Um caixa de supermercado registra cada venda na hora. Que tipo de sistema faz isso?',
    'Sistema de processamento de transações',
    [
      ['Sistema de apoio à decisão', 'Esse ajuda a decidir, não a registrar cada venda.'],
      ['Sistema especialista', 'Esse imita o raciocínio de um especialista.'],
    ],
    'Pense em quem registra o dia a dia da operação.',
  ),
  simples: {
    titulo: 'Quem usa a informação e para quê',
    texto:
      'Uma empresa tem três grandes níveis: **operacional** (executa o dia a dia), **tático** (acompanha e controla) e **estratégico** (decide o rumo).\n\nCada nível usa um tipo de sistema:\n- **TPS** (transações): registra vendas, pedidos e pagamentos.\n- **MIS** (gerencial): resume os dados em relatórios para a gerência.\n- **DSS** (apoio à decisão): simula cenários para decidir.\n- **ERP**: junta vários desses sistemas em um só.',
    essencial: 'Quanto mais alto o nível, mais resumida e voltada à decisão é a informação.',
    guiado:
      'Para classificar um sistema:\n1. Veja quem o usa (operador, gerente ou diretor).\n2. Veja se ele registra, resume ou ajuda a decidir.\n3. Escolha TPS, MIS ou DSS.',
    tecnico:
      'Os TPS alimentam os demais: os dados transacionais são agregados nos MIS e analisados nos DSS e em sistemas de suporte executivo (ESS). Há também sistemas de colaboração, gestão do conhecimento e automação de escritório. Transações exigem integridade (propriedades ACID); relatórios gerenciais priorizam agregação e leitura.',
  },
  analogia: {
    titulo: 'Restaurante',
    texto:
      'O garçom anota os pedidos (TPS). O gerente vê quanto cada prato vendeu no mês (MIS). O dono decide, com simulações, se abre uma segunda unidade (DSS). Cada um precisa de uma visão diferente dos mesmos fatos.',
    limites: 'Em empresas grandes os níveis se misturam e muitas pessoas usam mais de um sistema.',
  },
  demo: {
    titulo: 'Das transações ao relatório',
    instrucoes: 'Execute e acrescente uma venda para ver o total mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const vendas = [\n  { item: "café", valor: 6 },\n  { item: "pão", valor: 4 },\n  { item: "café", valor: 6 },\n];\nconst total = vendas.reduce((s, v) => s + v.valor, 0);\nconsole.log("transações:", vendas.length);\nconsole.log("total (relatório gerencial):", total);',
    },
  },
  tecnica: {
    titulo: 'Classificando um sistema',
    texto:
      'Pergunte: **o que ele faz com os dados?** Registrar é TPS; resumir é MIS; simular ou comparar alternativas é DSS. Sistemas modernos costumam fazer mais de uma dessas coisas.',
  },
  diagrama: {
    titulo: 'Do dado à decisão',
    nos: [
      { forma: 'inicio', texto: 'Evento de negócio (venda)' },
      { forma: 'passo', texto: 'TPS registra a transação' },
      { forma: 'passo', texto: 'MIS resume em relatório' },
      { forma: 'fim', texto: 'DSS apoia a decisão da diretoria' },
    ],
    descricao: 'Os dados sobem de nível ficando cada vez mais resumidos.',
  },
  exemplo: {
    titulo: 'Agrupando vendas por produto',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const vendas = [{ p: "A", v: 10 }, { p: "B", v: 5 }, { p: "A", v: 7 }];\nconst porProduto = {};\nfor (const x of vendas) porProduto[x.p] = (porProduto[x.p] ?? 0) + x.v;\nconsole.log(porProduto);',
    },
    comentarios: [
      { linha: 2, texto: 'Objeto que acumula o total de cada produto.' },
      { linha: 3, texto: 'Soma o valor de cada venda ao produto certo.' },
    ],
  },
  extra: {
    contexto:
      'Sistemas de informação não são só tecnologia: envolvem pessoas, processos e dados. Um sistema sem processo claro ou sem usuários treinados falha mesmo estando bem programado.',
    fundamentos:
      '**Dado × informação × conhecimento:** dado é o fato bruto, informação é o dado com contexto, conhecimento é o que se aprende e se usa para decidir.\n\n**Componentes de um SI:** hardware, software, dados, pessoas e processos.',
    casos:
      '**Caso 1: relatório sem uso.** O sistema gera 40 relatórios e ninguém lê; o problema é de processo, não de tecnologia.\n\n**Caso 2: dados duplicados.** O mesmo cliente cadastrado três vezes gera relatórios errados.\n\n**Caso 3: decisão sem dado.** A diretoria decide por intuição porque os dados estão em planilhas dispersas.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const v = [3, 4, 5];\nconsole.log(v.reduce((s, x) => s + x, 0));',
      ['12'],
      'Soma 3 + 4 + 5.',
      [{ resposta: '3', feedback: 'reduce acumula a soma de todos, não pega só o primeiro.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual sistema produz relatórios resumidos para a gerência?',
      'MIS (sistema de informação gerencial)',
      [
        ['TPS', 'O TPS registra as transações, não resume.'],
        [
          'Banco de dados físico',
          'Isso é a infraestrutura de armazenamento, não um tipo de sistema de gestão.',
        ],
      ],
      'Pense em resumo para o nível tático.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const dados = ["a", "b", "a"];\nconsole.log(dados.filter((d) => d === "a").length);',
      ['2'],
      'Há duas ocorrências de "a".',
      [{ resposta: '3', feedback: 'Só duas são "a"; a terceira é "b".' }],
      [],
      'javascript',
    ),
    mc(
      'Qual nível da empresa decide o rumo de longo prazo?',
      'Estratégico',
      [
        ['Operacional', 'Executa as tarefas diárias.'],
        ['Tático', 'Controla e acompanha o que foi planejado.'],
      ],
      'Pense em quem define metas para os próximos anos.',
    ),
  ],
  desafio: programaJs(
    'Escreva totalPorProduto(vendas): recebe uma lista de objetos { produto, valor } e devolve um objeto com a soma dos valores de cada produto.',
    'function totalPorProduto(vendas) {\n  // seu código aqui\n}',
    'function totalPorProduto(vendas) {\n  const r = {};\n  for (const v of vendas) r[v.produto] = (r[v.produto] ?? 0) + v.valor;\n  return r;\n}',
    'totalPorProduto',
    [
      {
        argumentos: [
          [
            { produto: 'A', valor: 10 },
            { produto: 'B', valor: 5 },
            { produto: 'A', valor: 7 },
          ],
        ],
        esperado: { A: 17, B: 5 },
      },
      { argumentos: [[]], esperado: {} },
      { argumentos: [[{ produto: 'X', valor: 3 }]], esperado: { X: 3 } },
    ],
    [
      'Comece com um objeto vazio.',
      'Para cada venda, some o valor ao total do produto (use ?? 0 para o primeiro).',
    ],
    'Agrupar e somar é a operação básica de qualquer relatório gerencial.',
  ),
  rec: [
    associar(
      'Associe o sistema à função.',
      [
        ['TPS', 'Registra transações do dia a dia'],
        ['MIS', 'Resume dados em relatórios para a gerência'],
        ['DSS', 'Ajuda a decidir com simulações'],
        ['ERP', 'Integra vários processos em um sistema'],
      ],
      'Cada sigla ocupa um papel diferente na empresa.',
    ),
    completar(
      'Complete: o sistema que registra cada venda é o ___ (sigla em inglês).',
      'sistema = "___"',
      [{ aceitas: ['tps', 'TPS'], feedback: 'TPS: Transaction Processing System.' }],
      'TPS.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que uma empresa precisa de sistemas diferentes para os níveis operacional, tático e estratégico.',
    modelo:
      'Cada nível toma decisões diferentes. O operacional precisa registrar o dia a dia com rapidez e exatidão; o tático precisa de resumos para acompanhar resultados; o estratégico precisa comparar cenários para definir o rumo. Por isso as informações se tornam mais resumidas à medida que sobem de nível.',
    rubrica: [
      'Diferenciou os três níveis',
      'Relacionou cada nível a um tipo de informação',
      'Explicou o resumo crescente da informação',
    ],
  },
  resumo: [
    'Três níveis: operacional, tático e estratégico.',
    'TPS registra, MIS resume, DSS apoia a decisão.',
    'Um SI combina tecnologia, pessoas e processos.',
    'Dado vira informação quando ganha contexto.',
  ],
  cards: [
    ['O que é TPS?', 'Sistema que registra as transações do dia a dia.'],
    ['O que é MIS?', 'Sistema que resume dados em relatórios gerenciais.'],
    ['O que é DSS?', 'Sistema de apoio à decisão, com simulação e análise.'],
    ['Dado × informação?', 'Dado é o fato bruto; informação é o dado com contexto.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: onde ficam as transações.',
      'Engenharia de Software: levantar requisitos dos usuários.',
      'Governança de TI: controle dos sistemas da empresa.',
    ],
    profissional:
      'Analistas de sistemas e de negócios traduzem as necessidades de cada nível da empresa em requisitos de sistemas.',
  },
});
