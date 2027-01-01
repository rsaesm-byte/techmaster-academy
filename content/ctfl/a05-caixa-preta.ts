import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct5 = montar({
  id: 'ctfl.m01.a05',
  titulo: 'Técnicas de caixa-preta: partição, valor limite, tabela e estados',
  objetivo:
    'Aplicar partição de equivalência, análise de valor limite (2 e 3 valores), tabela de decisão e transição de estado, como cobram as questões K3 do CTFL.',
  pre: ['ctfl.m01.a04'],
  min: 55,
  simples: {
    titulo: 'Projetar testes a partir da especificação, sem olhar o código',
    texto:
      'Técnicas de **caixa-preta** derivam testes do **comportamento especificado**. Quatro aparecem na prova:\n\n**1. Partição de equivalência:** divide os dados em grupos tratados igual; basta **um valor por partição**. Cobertura = partições testadas ÷ partições.\n\n**2. Valor limite:** testa as **bordas** das partições ordenadas. **2 valores**: o limite e o vizinho na partição vizinha. **3 valores**: o **vizinho abaixo, o limite e o vizinho acima** de cada borda.\n\n**3. Tabela de decisão:** combinações de **condições** e **ações**; cada coluna é uma regra. Cobertura = regras testadas ÷ regras viáveis.\n\n**4. Transição de estado:** estados, eventos, condições e ações; cobre **estados**, **transições válidas** ou **inválidas**.',
    essencial:
      'Partição: um valor por grupo. Limite: as bordas (2 ou 3 valores). Tabela: cada regra. Estado: estados e transições.',
    guiado:
      'Em questões K3: 1) desenhe as partições em uma reta 2) marque as bordas 3) conte valores e compare com a cobertura pedida 4) em tabelas, elimine regras impossíveis.',
    tecnico:
      'Em **valor limite com 2 valores** para 18 a 65: 17, 18, 65 e 66. Com **3 valores**: 17, 18, 19, 64, 65 e 66. Em **tabela de decisão**, a tabela completa tem 2 elevado ao número de condições booleanas (antes de combinar regras). Em **transição de estado**, testar **todos os estados** é menos exigente do que testar **todas as transições válidas**; as **inválidas** verificam o que o sistema faz com eventos não permitidos.',
  },
  analogia: {
    titulo: 'A balança do mercado',
    texto:
      'Para conferir uma balança que mede de 0 a 20 kg, você testa **um peso típico** em cada faixa e, principalmente, os pesos **nas bordas** (0, 20 e logo fora), onde erros de "maior ou igual" aparecem. Uma tabela de regras de desconto e o ciclo de uma compra (carrinho, pago, enviado) completam o kit.',
    limites:
      'Cada técnica resolve um tipo de regra; a prova pede que você escolha e aplique a técnica correta.',
  },
  demo: {
    titulo: 'Valores limite de 3 valores',
    instrucoes: 'Execute e altere o intervalo para ver os novos valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function limites3(min, max) {\n  return [min - 1, min, min + 1, max - 1, max, max + 1];\n}\nconsole.log(limites3(18, 65).join(","));\nconsole.log(limites3(1, 10).join(","));',
    },
  },
  tecnica: {
    titulo: 'Aplicando as técnicas',
    texto:
      '1. **Partição**: identifique intervalos e classes; escolha um valor de cada.\n2. **Limite**: para cada borda, 2 ou 3 valores, conforme pedido.\n3. **Tabela**: liste condições, calcule regras, remova impossíveis, defina ações.\n4. **Estados**: desenhe o diagrama, liste transições válidas e inválidas, escolha a cobertura.',
  },
  diagrama: {
    titulo: 'Da regra ao caso',
    nos: [
      { forma: 'inicio', texto: 'Regra: desconto depende da idade e do tipo de cliente' },
      { forma: 'passo', texto: 'Condições e ações identificadas' },
      { forma: 'passo', texto: 'Regras (colunas) listadas e reduzidas' },
      { forma: 'fim', texto: 'Um caso de teste por regra viável' },
    ],
    descricao: 'A tabela de decisão cobre combinações de condições.',
  },
  exemplo: {
    titulo: 'Tabela de decisão (fictícia)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Condições:          R1  R2  R3  R4\nCliente fidelidade   S   S   N   N\nCompra > R$ 100      S   N   S   N\nAções:\nDesconto 10%         X   -   -   -\nDesconto 5%          -   X   X   -\nSem desconto         -   -   -   X',
    },
    comentarios: [
      { linha: 2, texto: 'Primeira condição.' },
      { linha: 3, texto: 'Segunda condição.' },
      { linha: 5, texto: 'Ação da regra R1.' },
      { linha: 7, texto: 'Regra sem desconto.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre valor limite de 2 e de 3 valores.',
    modelo:
      'Com 2 valores, testa-se o limite e o vizinho na partição adjacente (17 e 18; 65 e 66). Com 3 valores, testa-se também o vizinho do outro lado do limite (17, 18, 19 e 64, 65, 66), o que encontra mais defeitos com mais casos.',
    rubrica: ['Descreveu 2 valores', 'Descreveu 3 valores', 'Deu o exemplo 18 a 65'],
  },
  resumo: [
    'Caixa-preta usa a especificação.',
    'Partição: um valor por grupo.',
    'Limite: 2 ou 3 valores por borda.',
    'Tabela de decisão: regras; estado: transições.',
  ],
  cards: [
    ['Valores 3 de 18 a 65?', '17, 18, 19, 64, 65 e 66.'],
    ['Regras para 3 condições booleanas?', '8, antes de reduzir.'],
    ['Cobertura de partições?', 'Partições testadas dividido pelo total.'],
    ['Transição inválida?', 'Evento não permitido naquele estado.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica: condições e intervalos.',
      'Testes de Software: casos de teste.',
      'Engenharia de Requisitos: regras de negócio.',
    ],
    profissional:
      'É o capítulo mais cobrado (11 questões) e concentra muitas das questões K3: pratique até ficar automático.',
  },
  diag: mc(
    'Um campo aceita idades de 18 a 65. Quais são as partições de equivalência?',
    'Menor que 18 (inválida), 18 a 65 (válida) e maior que 65 (inválida)',
    [
      ['Somente 18 e 65, os valores limite', 'Isso são limites, não partições.'],
      [
        'Uma única partição com todos os números inteiros',
        'Partições separam comportamentos diferentes.',
      ],
    ],
    'Uma válida e duas inválidas.',
    0,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const min = 18, max = 65;\nconsole.log([min - 1, min, max, max + 1].join(","));',
      ['17,18,65,66'],
      'Limites de 2 valores.',
      [{ resposta: '18,65', feedback: 'Faltam os vizinhos de fora.' }],
      [],
      'javascript',
    ),
    mc(
      'Um sistema tem 2 condições booleanas. Quantas regras tem a tabela de decisão completa?',
      'Quatro',
      [
        ['Duas, uma por condição', 'São combinações de condições.'],
        ['Seis, somando condições e ações', 'Não é essa a conta.'],
      ],
      '2 elevado a 2.',
      2,
    ),
  ],
  indep: [
    mc(
      'Em partição de equivalência, quantos valores testar por partição para cobri-la?',
      'Pelo menos um',
      [
        ['Todos os valores da partição', 'Isso é teste exaustivo.'],
        ['Exatamente dois, um em cada extremo', 'Isso lembra valor limite.'],
      ],
      'Um representa o grupo.',
      1,
    ),
    mc(
      'Na transição de estado, o que verifica uma transição inválida?',
      'Como o sistema reage a um evento não permitido naquele estado',
      [
        ['Se o sistema inicia corretamente', 'Não é o foco.'],
        ['Se todos os estados foram visitados', 'Isso é cobertura de estados.'],
      ],
      'Eventos fora do modelo.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva valoresLimite3(min, max). Devolva [min - 1, min, min + 1, max - 1, max, max + 1].',
    'function valoresLimite3(min, max) {\n  // seu código aqui\n}',
    'function valoresLimite3(min, max) {\n  return [min - 1, min, min + 1, max - 1, max, max + 1];\n}',
    'valoresLimite3',
    [
      { argumentos: [18, 65], esperado: [17, 18, 19, 64, 65, 66] },
      { argumentos: [1, 10], esperado: [0, 1, 2, 9, 10, 11] },
      { argumentos: [0, 5], esperado: [-1, 0, 1, 4, 5, 6] },
    ],
    ['São seis valores, três por borda.', 'Use min - 1, min, min + 1 e os equivalentes de max.'],
    'É a análise de valor limite de 3 valores.',
  ),
  rec: [
    associar(
      'Associe a técnica ao que ela cobre.',
      [
        ['Partição de equivalência', 'Uma classe de valores tratados igual'],
        ['Valor limite', 'As bordas entre partições'],
        ['Tabela de decisão', 'Combinações de condições e ações'],
        ['Transição de estado', 'Estados, eventos e transições'],
      ],
      'Cada técnica tem uma cobertura própria.',
    ),
    ordenar(
      'Ordene a aplicação de valor limite.',
      [
        'Identificar as partições ordenadas',
        'Achar as bordas',
        'Escolher 2 ou 3 valores por borda',
        'Definir o resultado esperado',
      ],
      'Partições, bordas, valores, esperado.',
    ),
  ],
});
