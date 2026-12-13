import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cr01 = montar({
  id: 'carreira.m01.a01',
  titulo: 'Proposta de valor e modelo de negócio',
  objetivo:
    'Descrever um negócio com o Canvas e testar se a proposta de valor resolve um problema real.',
  pre: ['projetos.m01.a01'],
  min: 30,
  diag: mc(
    'O que é uma proposta de valor?',
    'A razão pela qual o cliente escolheria o seu produto: o problema que resolve e o benefício que traz',
    [
      ['O preço do produto', 'O preço é só uma parte do negócio.'],
      [
        'A lista de funcionalidades',
        'Funcionalidades só importam se resolvem um problema do cliente.',
      ],
    ],
    'Pense no problema do cliente.',
  ),
  simples: {
    titulo: 'Quem paga, por quê e como a empresa ganha',
    texto:
      'Um **modelo de negócio** explica como a empresa **cria**, **entrega** e **captura** valor. O **Business Model Canvas** resume isso em nove blocos: segmentos de clientes, proposta de valor, canais, relacionamento, fontes de receita, recursos-chave, atividades-chave, parcerias e estrutura de custos.\n\nO coração é a **proposta de valor**: qual problema de qual cliente você resolve e por que ele pagaria.',
    essencial:
      'Comece pelo cliente e pelo problema; o resto do negócio se organiza em torno disso.',
    guiado:
      'Para esboçar um negócio:\n1. Escolha um cliente específico.\n2. Descreva o problema dele.\n3. Escreva a proposta de valor em uma frase.\n4. Defina como chegar até ele (canais).\n5. Defina como ganha dinheiro e quais são os principais custos.',
    tecnico:
      'No Canvas, o lado direito trata do valor para o cliente (segmentos, relacionamento, canais, receita) e o esquerdo da operação (parcerias, atividades, recursos, custos). Modelos comuns em TI: venda de licença, assinatura (SaaS), freemium, marketplace com comissão, publicidade e serviços sob demanda. O encaixe problema-solução vem antes do encaixe produto-mercado.',
  },
  analogia: {
    titulo: 'Barraca de limonada',
    texto:
      'Cliente: quem passa na rua no calor. Problema: sede. Proposta: limonada gelada em 30 segundos. Receita: preço do copo. Custo: limão, açúcar, gelo. Se a barraca fica onde ninguém passa, de nada adianta a boa limonada: o canal importa.',
    limites: 'Negócios de tecnologia têm custos fixos maiores e escalam de outro jeito.',
  },
  demo: {
    titulo: 'Receita e custo por cliente',
    instrucoes: 'Execute e aumente o preço da assinatura para ver o lucro por cliente mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const preco = 49;\nconst custoPorCliente = 12;\nconst clientes = 200;\nconst receita = preco * clientes;\nconst custo = custoPorCliente * clientes;\nconsole.log("receita mensal:", receita);\nconsole.log("lucro bruto:", receita - custo);',
    },
  },
  tecnica: {
    titulo: 'Testar antes de construir',
    texto:
      'Antes de investir, converse com 5 a 10 pessoas do público. Pergunte sobre o **problema** e como resolvem hoje, não se elas "gostariam" da sua ideia. Uma ideia que ninguém tenta resolver por outros meios talvez não seja uma dor real.',
  },
  diagrama: {
    titulo: 'Da ideia ao negócio',
    nos: [
      { forma: 'inicio', texto: 'Identificar um problema real' },
      { forma: 'passo', texto: 'Escrever a proposta de valor' },
      { forma: 'decisao', texto: 'Clientes confirmam o problema?' },
      { forma: 'fim', texto: 'Sim: desenhar o modelo; não: repensar' },
    ],
    descricao: 'Validar o problema é mais barato do que corrigir um produto errado.',
  },
  exemplo: {
    titulo: 'Margem de contribuição',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const preco = 100;\nconst custoVariavel = 60;\nconst margem = ((preco - custoVariavel) / preco) * 100;\nconsole.log(margem + "% de margem");',
    },
    comentarios: [
      { linha: 2, texto: 'Custo que varia com cada unidade vendida.' },
      { linha: 3, texto: 'Margem = (preço − custo variável) ÷ preço.' },
    ],
  },
  extra: {
    contexto:
      'A maioria das ideias fracassa não por falta de tecnologia, mas por falta de cliente. Entender o problema antes de programar evita meses de trabalho perdido.',
    fundamentos:
      '**Proposta de valor:** problema do cliente + benefício.\n\n**Canvas:** nove blocos que descrevem o negócio.\n\n**Segmento:** grupo de clientes com necessidade parecida.\n\n**Fonte de receita:** como o negócio ganha dinheiro.\n\n**Custo fixo × variável:** o fixo não muda com a venda; o variável muda.',
    casos:
      '**Caso 1: solução em busca de problema.** Um app lindo para uma dor que ninguém sente.\n\n**Caso 2: cliente genérico.** "Todo mundo" é o público; ninguém se sente chamado.\n\n**Caso 3: preço sem custo.** Vende com prejuízo por não conhecer o custo variável.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(49 * 200);',
      ['9800'],
      '49 vezes 200 é 9800.',
      [{ resposta: '249', feedback: 'É multiplicação, não soma.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual bloco do Canvas descreve como a empresa ganha dinheiro?',
      'Fontes de receita',
      [
        ['Parcerias principais', 'Mostra com quem a empresa trabalha.'],
        ['Atividades-chave', 'Mostra o que a empresa precisa fazer.'],
      ],
      'Pense em preço e forma de pagamento.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(((100 - 60) / 100) * 100);',
      ['40'],
      '40 de 100 é 40%.',
      [{ resposta: '0.4', feedback: 'Multiplicamos por 100 para virar percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'O que se deve validar primeiro?',
      'Se o problema é real e importante para o cliente',
      [
        ['Se o logotipo está bonito', 'Aparência vem depois.'],
        ['Qual linguagem de programação usar', 'A tecnologia vem depois do problema.'],
      ],
      'Pense no que sustenta o negócio.',
    ),
  ],
  desafio: programaJs(
    'Escreva margem(preco, custoVariavel): devolve a margem de contribuição em percentual, ou seja, (preco − custoVariavel) ÷ preco × 100, arredondada para 1 casa decimal (Math.round(x * 10) / 10). Se o preço for 0, devolve 0.',
    'function margem(preco, custoVariavel) {\n  // seu código aqui\n}',
    'function margem(preco, custoVariavel) {\n  if (preco === 0) return 0;\n  return Math.round(((preco - custoVariavel) / preco) * 1000) / 10;\n}',
    'margem',
    [
      { argumentos: [100, 60], esperado: 40 },
      { argumentos: [49, 12], esperado: 75.5 },
      { argumentos: [10, 10], esperado: 0 },
      { argumentos: [0, 5], esperado: 0 },
      { argumentos: [30, 40], esperado: -33.3 },
    ],
    [
      'Trate o preço zero.',
      'Margem = (preço − custo) ÷ preço.',
      'Multiplique por 100 e arredonde a 1 casa.',
    ],
    'Saber a margem de cada venda é o primeiro passo para um negócio sustentável.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Proposta de valor', 'Problema resolvido e benefício ao cliente'],
        ['Segmento', 'Grupo de clientes com necessidade parecida'],
        ['Custo variável', 'Muda conforme a quantidade vendida'],
        ['Canvas', 'Modelo de nove blocos do negócio'],
      ],
      'Vocabulário de modelo de negócio.',
    ),
    completar(
      'Complete: a ferramenta de nove blocos para descrever um negócio é o Business Model ___.',
      'ferramenta = "Business Model ___"',
      [{ aceitas: ['canvas', 'Canvas'], feedback: 'Business Model Canvas.' }],
      'Canvas.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que validar o problema do cliente antes de construir o produto reduz o risco de um negócio.',
    modelo:
      'Construir leva tempo e dinheiro. Se o problema não é real ou importante para o cliente, o produto não terá quem pague, por melhor que seja. Conversar com clientes antes mostra se a dor existe e como ela é resolvida hoje, permitindo ajustar a proposta de valor com custo baixo.',
    rubrica: [
      'Relacionou validação a menor risco ou custo',
      'Citou a necessidade de um cliente real',
      'Mencionou ajustar a proposta de valor',
    ],
  },
  resumo: [
    'Modelo de negócio: criar, entregar e capturar valor.',
    'Comece pelo cliente e pelo problema.',
    'O Canvas resume o negócio em nove blocos.',
    'Valide antes de construir.',
  ],
  cards: [
    ['O que é proposta de valor?', 'O problema do cliente que você resolve e o benefício.'],
    ['O que é Canvas?', 'Modelo de nove blocos para descrever um negócio.'],
    ['O que é margem?', '(Preço − custo variável) ÷ preço.'],
    ['Primeiro passo?', 'Entender o problema do cliente.'],
  ],
  conexoes: {
    disciplinas: [
      'Gestão de Projetos: escopo e entregas.',
      'UX/UI Design: pesquisa com usuários.',
      'SI nas Organizações: processos e BI.',
    ],
    profissional:
      'Empreendedores, product managers e freelancers descrevem seu negócio por meio da proposta de valor e do modelo de receita.',
  },
});
