import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cr02 = montar({
  id: 'carreira.m01.a02',
  titulo: 'Custos, margem e ponto de equilíbrio',
  objetivo: 'Calcular o ponto de equilíbrio e entender custos fixos e variáveis de um negócio.',
  pre: ['carreira.m01.a01'],
  min: 30,
  diag: mc(
    'Um negócio tem custo fixo de R$ 3.000 por mês e cada venda deixa R$ 30 de margem. Quantas vendas pagam o custo fixo?',
    '100 vendas',
    [
      ['30 vendas', 'Isso daria só R$ 900.'],
      ['3.000 vendas', 'Dividiu o custo fixo por 1, e não pela margem.'],
    ],
    'Custo fixo ÷ margem por venda.',
  ),
  simples: {
    titulo: 'Quando o negócio deixa de dar prejuízo',
    texto:
      '**Custo fixo** não muda com as vendas (aluguel, salários, servidores). **Custo variável** cresce a cada unidade (comissão, taxa de pagamento, insumos).\n\nA **margem de contribuição por unidade** é o preço menos o custo variável. O **ponto de equilíbrio** é a quantidade em que o total das margens paga todos os custos fixos:\n\n**ponto de equilíbrio = custo fixo ÷ margem por unidade**\n\nAcima dele há lucro; abaixo, prejuízo.',
    essencial: 'Ponto de equilíbrio = custo fixo ÷ (preço − custo variável).',
    guiado:
      'Para achar o ponto de equilíbrio:\n1. Some todos os custos fixos do mês.\n2. Calcule a margem de cada unidade.\n3. Divida o custo fixo pela margem.\n4. Arredonde para cima: não existe meia venda.',
    tecnico:
      'O ponto de equilíbrio em valor é custo fixo ÷ (margem ÷ preço). Alavancagem operacional: custos fixos altos ampliam lucros e prejuízos conforme o volume. Em assinaturas, analisam-se também CAC (custo de aquisição), LTV (valor do tempo de vida) e payback. A margem de segurança mede o quanto as vendas podem cair antes do prejuízo.',
  },
  analogia: {
    titulo: 'Aluguel da barraca',
    texto:
      'Você paga R$ 300 de aluguel da barraca no mês, haja venda ou não (custo fixo). Cada copo deixa R$ 3 de sobra depois do limão e do açúcar. Só depois de vender 100 copos o aluguel está pago; do copo 101 em diante é lucro.',
    limites: 'Na prática, alguns custos são semifixos e os preços variam.',
  },
  demo: {
    titulo: 'Ponto de equilíbrio',
    instrucoes: 'Execute e reduza o custo fixo para 2000 para ver o ponto de equilíbrio cair.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const custoFixo = 3000;\nconst preco = 50;\nconst custoVariavel = 20;\nconst margemUnit = preco - custoVariavel;\nconst pe = Math.ceil(custoFixo / margemUnit);\nconsole.log("margem por unidade:", margemUnit);\nconsole.log("ponto de equilíbrio:", pe, "vendas");',
    },
  },
  tecnica: {
    titulo: 'Usando o número',
    texto:
      'Compare o ponto de equilíbrio com a **demanda realista**. Se precisa de 500 vendas por mês e consegue 80, é preciso reduzir custos fixos, aumentar a margem ou mudar o modelo.',
  },
  diagrama: {
    titulo: 'Caminho até o lucro',
    nos: [
      { forma: 'inicio', texto: 'Somar custos fixos do mês' },
      { forma: 'passo', texto: 'Calcular a margem por unidade' },
      { forma: 'passo', texto: 'Dividir fixo ÷ margem' },
      { forma: 'fim', texto: 'Comparar com as vendas esperadas' },
    ],
    descricao: 'Vendas acima do ponto de equilíbrio geram lucro.',
  },
  exemplo: {
    titulo: 'Lucro em um mês',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const vendas = 150;\nconst margemUnit = 30;\nconst custoFixo = 3000;\nconsole.log("lucro:", vendas * margemUnit - custoFixo);',
    },
    comentarios: [{ linha: 4, texto: 'Margem total menos o custo fixo.' }],
  },
  extra: {
    contexto:
      'Muita gente olha só o faturamento e esquece os custos. Vender muito com margem pequena e custo fixo alto pode terminar em prejuízo.',
    fundamentos:
      '**Custo fixo:** independe do volume.\n\n**Custo variável:** cresce com cada unidade.\n\n**Margem de contribuição:** preço − custo variável.\n\n**Ponto de equilíbrio:** volume em que lucro = 0.\n\n**Margem de segurança:** quanto as vendas podem cair antes de dar prejuízo.',
    casos:
      '**Caso 1: preço baixo demais.** Margem de R$ 2 e custo fixo de R$ 4.000 exigem 2.000 vendas.\n\n**Caso 2: servidor caro.** Infraestrutura fixa alta só compensa com muitos clientes.\n\n**Caso 3: taxa esquecida.** A taxa do pagamento reduz a margem real.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(Math.ceil(3000 / 40));',
      ['75'],
      '3000 ÷ 40 = 75 exatos.',
      [{ resposta: '76', feedback: '75 já é inteiro; ceil só sobe se houver sobra.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual destes é um custo fixo?',
      'O aluguel do escritório',
      [
        ['A taxa por venda do cartão', 'Varia com cada venda.'],
        ['A comissão do vendedor por venda', 'Varia com as vendas.'],
      ],
      'Fixo = não muda com as vendas.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.ceil(100 / 30));',
      ['4'],
      '100 ÷ 30 = 3,33; arredondando para cima, 4.',
      [{ resposta: '3', feedback: 'Três vendas não cobrem o custo; é preciso uma quarta.' }],
      [],
      'javascript',
    ),
    mc(
      'Acima do ponto de equilíbrio, o negócio...',
      'Dá lucro',
      [
        ['Dá prejuízo', 'Prejuízo é abaixo do ponto de equilíbrio.'],
        ['Fica no zero a zero', 'Zero é exatamente no ponto.'],
      ],
      'Já cobriu os custos fixos.',
    ),
  ],
  desafio: programaJs(
    'Escreva pontoEquilibrio(custoFixo, preco, custoVariavel): devolve a quantidade mínima de vendas (inteiro, arredondado para cima) para cobrir o custo fixo. Se a margem por unidade (preco − custoVariavel) for menor ou igual a 0, devolve null.',
    'function pontoEquilibrio(custoFixo, preco, custoVariavel) {\n  // seu código aqui\n}',
    'function pontoEquilibrio(custoFixo, preco, custoVariavel) {\n  const margem = preco - custoVariavel;\n  if (margem <= 0) return null;\n  return Math.ceil(custoFixo / margem);\n}',
    'pontoEquilibrio',
    [
      { argumentos: [3000, 50, 20], esperado: 100 },
      { argumentos: [100, 40, 10], esperado: 4 },
      { argumentos: [0, 10, 5], esperado: 0 },
      { argumentos: [500, 10, 10], esperado: null },
      { argumentos: [500, 10, 15], esperado: null },
    ],
    [
      'Calcule a margem por unidade.',
      'Margem zero ou negativa nunca paga o custo fixo.',
      'Use Math.ceil para arredondar para cima.',
    ],
    'O ponto de equilíbrio mostra se a ideia é viável com a demanda realista.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Custo fixo', 'Não muda com as vendas'],
        ['Custo variável', 'Cresce com cada unidade'],
        ['Margem de contribuição', 'Preço menos custo variável'],
        ['Ponto de equilíbrio', 'Volume em que o lucro é zero'],
      ],
      'Conceitos de custos.',
    ),
    completar(
      'Complete: o ponto de equilíbrio é o custo fixo dividido pela ___ por unidade.',
      'pe = custoFixo / ___',
      [{ aceitas: ['margem'], feedback: 'Margem de contribuição por unidade.' }],
      'Margem.',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um negócio com alto faturamento ainda pode ter prejuízo.',
    modelo:
      'Faturamento é só a receita. O lucro depende da margem depois de pagar os custos variáveis e os fixos. Se a margem por venda é pequena ou o custo fixo é alto, é preciso vender muito para empatar; abaixo do ponto de equilíbrio, mesmo com muita venda, há prejuízo.',
    rubrica: [
      'Diferenciou faturamento de lucro',
      'Citou custos fixos e variáveis',
      'Mencionou ponto de equilíbrio ou margem',
    ],
  },
  resumo: [
    'Custo fixo não muda; variável cresce com as vendas.',
    'Margem = preço − custo variável.',
    'PE = custo fixo ÷ margem.',
    'Acima do PE há lucro.',
  ],
  cards: [
    ['O que é ponto de equilíbrio?', 'Volume em que receita cobre todos os custos.'],
    ['Como calcular?', 'Custo fixo dividido pela margem por unidade.'],
    ['O que é custo fixo?', 'Custo que não depende do volume.'],
    ['Por que arredondar para cima?', 'Não existe meia venda.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: razões e arredondamento.',
      'Infraestrutura: custo de servidores e nuvem.',
      'Gestão de Projetos: orçamento e custos.',
    ],
    profissional:
      'Empreendedores, analistas financeiros e product managers usam o ponto de equilíbrio para decidir preço e viabilidade.',
  },
});
