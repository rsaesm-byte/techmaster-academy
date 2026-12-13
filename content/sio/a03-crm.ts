import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sio03 = montar({
  id: 'sio.m01.a03',
  titulo: 'CRM: relacionamento e funil de vendas',
  objetivo: 'Entender o CRM e calcular taxas de conversão entre as etapas de um funil.',
  pre: ['sio.m01.a01', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'De 200 contatos interessados, 50 viraram clientes. Qual a taxa de conversão?',
    '25%',
    [
      ['4%', 'Esse seria o resultado de 200 ÷ 50 invertido; divida os clientes pelos contatos.'],
      ['50%', 'Metade seria 100 clientes.'],
    ],
    'Clientes ÷ contatos × 100.',
  ),
  simples: {
    titulo: 'Conhecer o cliente e acompanhar a venda',
    texto:
      '**CRM** (Customer Relationship Management) é o sistema que guarda **tudo sobre o relacionamento** com clientes: contatos, conversas, propostas e compras.\n\nO **funil de vendas** mostra as etapas pelas quais um contato passa: **lead** (interessado) → **oportunidade** → **proposta** → **cliente**. A cada etapa, parte das pessoas sai.\n\nA **taxa de conversão** é o percentual que avança de uma etapa para a seguinte.',
    essencial: 'CRM organiza o relacionamento; o funil mede em que etapa as vendas se perdem.',
    guiado:
      'Para analisar um funil:\n1. Liste a quantidade em cada etapa.\n2. Calcule a conversão entre etapas vizinhas.\n3. Ache a etapa com a menor conversão.\n4. Investigue o motivo e teste uma melhoria.',
    tecnico:
      'O CRM integra marketing (captação), vendas (pipeline) e atendimento (pós-venda). Mede custo de aquisição de cliente (CAC), valor do tempo de vida (LTV) e churn (cancelamento). Segmentação agrupa clientes por perfil. Dados pessoais no CRM estão sujeitos à LGPD: finalidade, consentimento e minimização.',
  },
  analogia: {
    titulo: 'Funil de cozinha',
    texto:
      'Você despeja 1 litro por cima, mas só um pouco passa pelo gargalo estreito. No funil de vendas, muitos entram e poucos compram; o trabalho é descobrir onde está o estreitamento.',
    limites: 'Clientes não são líquido: cada pessoa tem motivos próprios para avançar ou não.',
  },
  demo: {
    titulo: 'Conversão entre etapas',
    instrucoes: 'Execute e troque o número de propostas para ver qual etapa piora.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const etapas = [\n  ["leads", 1000],\n  ["oportunidades", 300],\n  ["propostas", 120],\n  ["clientes", 30],\n];\nfor (let i = 1; i < etapas.length; i++) {\n  const taxa = (etapas[i][1] / etapas[i - 1][1]) * 100;\n  console.log(etapas[i - 1][0] + " → " + etapas[i][0] + ": " + taxa.toFixed(1) + "%");\n}',
    },
  },
  tecnica: {
    titulo: 'Lendo o funil',
    texto:
      'Olhe a conversão **entre etapas vizinhas**, não só o total. Uma queda grande em uma etapa aponta onde agir: qualificar melhor os leads, melhorar a proposta ou acelerar o contato.',
  },
  diagrama: {
    titulo: 'Funil de vendas',
    nos: [
      { forma: 'inicio', texto: 'Lead entra' },
      { forma: 'passo', texto: 'Qualificação e contato' },
      { forma: 'decisao', texto: 'Aceita a proposta?' },
      { forma: 'fim', texto: 'Sim: cliente; não: volta ao relacionamento' },
    ],
    descricao: 'Quem não compra continua no CRM para novos contatos.',
  },
  exemplo: {
    titulo: 'Churn mensal',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const inicio = 200;\nconst cancelaram = 10;\nconsole.log((cancelaram / inicio) * 100 + "% de churn");',
    },
    comentarios: [
      { linha: 1, texto: 'Clientes no começo do mês.' },
      { linha: 3, texto: 'Churn é o percentual que cancelou.' },
    ],
  },
  extra: {
    contexto:
      'Reter um cliente costuma custar menos do que conquistar um novo. O CRM guarda o histórico para que qualquer atendente conheça o cliente sem perguntar tudo de novo.',
    fundamentos:
      '**Lead:** contato com interesse.\n\n**Pipeline:** lista das oportunidades em andamento.\n\n**Churn:** percentual de clientes que saem.\n\n**LTV:** quanto um cliente deve gerar ao longo do relacionamento.\n\n**CAC:** custo para conquistar um cliente.',
    casos:
      '**Caso 1: lead esquecido.** Sem registro, o contato some; com o CRM, o vendedor recebe um alerta.\n\n**Caso 2: atendimento repetitivo.** O cliente explica o problema três vezes porque não há histórico.\n\n**Caso 3: dados sem consentimento.** Usar contatos sem base legal viola a LGPD.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((30 / 120) * 100);',
      ['25'],
      '30 de 120 é 25%.',
      [{ resposta: '0.25', feedback: 'Multiplicamos por 100 para virar percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'O que mostra a taxa de conversão entre duas etapas?',
      'O percentual dos que avançaram da etapa anterior para a seguinte',
      [
        ['O lucro da empresa', 'Lucro é outro indicador.'],
        ['O tempo médio de atendimento', 'Conversão é um percentual, não um tempo.'],
      ],
      'Quantos avançaram ÷ quantos estavam na etapa.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(10 / 200 * 100);',
      ['5'],
      '10 de 200 é 5%.',
      [{ resposta: '20', feedback: '200 ÷ 10 seria o contrário.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é churn?',
      'O percentual de clientes que cancelam em um período',
      [
        ['O número de leads novos', 'Isso mede captação.'],
        ['O valor médio da compra', 'Isso é o ticket médio.'],
      ],
      'Pense em clientes que saem.',
    ),
  ],
  desafio: programaJs(
    'Escreva conversoes(etapas): recebe uma lista de quantidades por etapa do funil (por exemplo [1000, 300, 120, 30]) e devolve a lista das taxas de conversão entre etapas vizinhas, em percentual com 1 casa decimal (Math.round(x * 10) / 10). Se uma etapa anterior for 0, a taxa é 0.',
    'function conversoes(etapas) {\n  // seu código aqui\n}',
    'function conversoes(etapas) {\n  const r = [];\n  for (let i = 1; i < etapas.length; i++) {\n    const a = etapas[i - 1];\n    r.push(a === 0 ? 0 : Math.round((etapas[i] / a) * 1000) / 10);\n  }\n  return r;\n}',
    'conversoes',
    [
      { argumentos: [[1000, 300, 120, 30]], esperado: [30, 40, 25] },
      { argumentos: [[200, 50]], esperado: [25] },
      { argumentos: [[10]], esperado: [] },
      { argumentos: [[0, 5]], esperado: [0] },
      { argumentos: [[3, 1]], esperado: [33.3] },
    ],
    [
      'Comece o laço na posição 1 e olhe para a anterior.',
      'Divida a etapa atual pela anterior e multiplique por 100.',
      'Evite dividir por zero.',
    ],
    'Calcular a conversão entre etapas vizinhas mostra exatamente onde o funil mais perde clientes.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Lead', 'Contato interessado'],
        ['Pipeline', 'Oportunidades em andamento'],
        ['Churn', 'Percentual de clientes que saem'],
        ['CAC', 'Custo para conquistar um cliente'],
      ],
      'Indicadores e termos comuns de CRM.',
    ),
    completar(
      'Complete: o percentual de clientes que cancelam é chamado de ___.',
      'indicador = "___"',
      [{ aceitas: ['churn'], feedback: 'Churn (taxa de cancelamento).' }],
      'Churn.',
    ),
  ],
  explique: {
    enunciado: 'Explique como um CRM e a análise do funil ajudam uma empresa a vender melhor.',
    modelo:
      'O CRM guarda o histórico de cada cliente e as oportunidades, evitando contatos esquecidos. A análise do funil mostra a conversão entre as etapas e revela onde se perdem mais vendas, para que a empresa corrija aquela etapa, respeitando a LGPD no uso dos dados.',
    rubrica: [
      'Explicou o papel do CRM',
      'Explicou a conversão entre etapas',
      'Falou de agir onde há mais perda',
    ],
  },
  resumo: [
    'CRM concentra o relacionamento com o cliente.',
    'O funil mostra as etapas da venda.',
    'Conversão = quem avançou ÷ quem estava na etapa.',
    'Dados de clientes seguem a LGPD.',
  ],
  cards: [
    ['O que é CRM?', 'Sistema de gestão do relacionamento com o cliente.'],
    ['O que é funil de vendas?', 'As etapas pelas quais um contato passa até comprar.'],
    ['Como calcular a conversão?', 'Quantos avançaram dividido pelos que estavam na etapa.'],
    ['O que é churn?', 'Percentual de clientes que cancelam.'],
  ],
  conexoes: {
    disciplinas: [
      'Governança de TI: LGPD e consentimento.',
      'Matemática e Estatística: percentuais e médias.',
      'Banco de Dados: cadastro e histórico de clientes.',
    ],
    profissional:
      'Analistas de CRM e de inteligência comercial acompanham o funil e propõem ações de captação e retenção.',
  },
});
