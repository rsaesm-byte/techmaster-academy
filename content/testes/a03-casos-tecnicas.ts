import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const t03 = montar({
  id: 'testes.m01.a03',
  titulo: 'Casos de teste e técnicas de caixa-preta',
  objetivo:
    'Escrever casos e roteiros de teste claros, montar massa de dados e aplicar partição de equivalência e análise de valor limite.',
  pre: ['testes.m01.a02'],
  min: 35,
  simples: {
    titulo: 'Testar bem com poucos casos',
    texto:
      'Um **caso de teste** descreve: **pré-condição**, **passos**, **dados de entrada** e **resultado esperado**. Um **roteiro** agrupa casos em sequência. A **massa de dados** é o conjunto de informações usado na execução.\n\nComo não dá para testar tudo, usamos **técnicas de caixa-preta**, que olham só entradas e saídas:\n- **Partição de equivalência:** divida as entradas em grupos que o sistema trata igual (válidos e inválidos) e teste **um de cada grupo**.\n- **Valor limite:** teste as **bordas** de cada grupo.\n- **Tabela de decisão:** combine condições e ações para regras de negócio.\n- **Transição de estado:** para fluxos como "pedido novo → pago → enviado".\n\nBons casos são **claros**, **independentes**, **repetíveis** e ligados a um **requisito**.',
    essencial:
      'Caso de teste = pré-condição, passos, dados e resultado esperado. Use equivalência e valor limite para testar muito com pouco.',
    guiado:
      'Escreva o caso em 4 linhas: o que precisa estar pronto, o que fazer, com quais dados e o que esperar. Depois escolha os dados com a partição e o valor limite.',
    tecnico:
      'A **partição de equivalência** reduz milhares de entradas a poucas classes. O **valor limite de 2 valores** testa o limite e o vizinho fora; o de **3 valores** inclui também o vizinho dentro. A **tabela de decisão** lista todas as combinações de condições (2ⁿ) e a ação esperada em cada uma. Rastreie cada caso a um requisito para medir **cobertura**. Massa de dados deve ser **fictícia ou anonimizada**, por causa da LGPD.',
  },
  analogia: {
    titulo: 'Fila do brinquedo no parque',
    texto:
      'A placa diz "altura entre 1,20 m e 1,90 m". Você não mede todas as pessoas do parque: testa alguém **abaixo**, **dentro** e **acima**, e principalmente quem está **exatamente no limite** (1,19 m, 1,20 m, 1,90 m e 1,91 m), porque é ali que o funcionário erra.',
    limites:
      'Regras de negócio complexas combinam várias condições, e aí a tabela de decisão funciona melhor que só limites.',
  },
  demo: {
    titulo: 'Gerando os valores de teste',
    instrucoes: 'Execute, mude o intervalo para 1 a 10 e veja os novos valores limite.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function valoresLimite(min, max) {\n  return [min - 1, min, max, max + 1];\n}\nfunction valida(idade) {\n  return idade >= 18 && idade <= 65;\n}\nfor (const v of valoresLimite(18, 65)) {\n  console.log("idade " + v + " -> " + (valida(v) ? "aceita" : "recusada"));\n}',
    },
  },
  tecnica: {
    titulo: 'Passo a passo',
    texto:
      '1. Leia a regra e ache os **campos** e as **condições**.\n2. Faça a **partição** (válidos e inválidos).\n3. Acrescente os **limites** de cada partição.\n4. Escreva o **resultado esperado** para cada dado **antes** de executar.\n5. Anote a **massa de dados** e o **requisito** ligado.',
  },
  diagrama: {
    titulo: 'Do requisito ao caso de teste',
    nos: [
      { forma: 'inicio', texto: 'Requisito: idade de 18 a 65 anos' },
      { forma: 'passo', texto: 'Partições: abaixo de 18, de 18 a 65, acima de 65' },
      { forma: 'passo', texto: 'Valores limite: 17, 18, 65 e 66' },
      { forma: 'fim', texto: 'Casos com dados e resultado esperado, ligados ao requisito' },
    ],
    descricao: 'Poucos casos bem escolhidos cobrem a regra.',
  },
  exemplo: {
    titulo: 'Um caso de teste completo',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'ID: CT-014 (FICTÍCIO)   Requisito: RF-03\nPré-condição: cliente cadastrado e logado\nPassos: 1) abrir "Novo pedido"  2) informar idade 17  3) confirmar\nDados: idade = 17\nEsperado: mensagem "Idade mínima: 18 anos" e pedido não criado',
    },
    comentarios: [
      { linha: 1, texto: 'Identificador e requisito rastreável.' },
      { linha: 2, texto: 'O que precisa estar pronto.' },
      { linha: 3, texto: 'Passos numerados e repetíveis.' },
      { linha: 5, texto: 'Resultado esperado claro, definido antes da execução.' },
    ],
  },
  explique: {
    enunciado: 'Explique como escolher dados de teste para um campo numérico com intervalo válido.',
    modelo:
      'Divido em partições: abaixo do intervalo, dentro e acima. Escolho um valor de cada e os valores limite: o mínimo, o máximo e os vizinhos de fora. Defino o resultado esperado de cada um antes de executar e ligo os casos ao requisito.',
    rubrica: ['Citou partições', 'Citou valores limite', 'Definiu esperado antes de executar'],
  },
  resumo: [
    'Caso de teste: pré-condição, passos, dados, esperado.',
    'Partição reduz entradas a grupos; limite testa as bordas.',
    'Tabela de decisão combina condições.',
    'Massa de dados deve ser fictícia ou anonimizada.',
  ],
  cards: [
    ['Partes de um caso de teste?', 'Pré-condição, passos, dados e esperado.'],
    ['Valores limite de 18 a 65?', '17, 18, 65 e 66.'],
    ['Tabela de decisão?', 'Combina condições para achar as ações esperadas.'],
    ['Massa de dados?', 'Dados usados na execução; use fictícios.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica: condições e intervalos.',
      'Banco de Dados: montar massa com SQL.',
      'LGPD: anonimizar dados reais.',
    ],
    profissional:
      'Elaborar casos, roteiros e massa de dados é uma das atribuições citadas na vaga de analista de testes.',
  },
  diag: mc(
    'Para um campo que aceita idades de 18 a 65, quais valores formam a análise de valor limite?',
    '17, 18, 65 e 66',
    [
      [
        '1, 30, 50 e 100, espalhados no meio do intervalo',
        'Esses valores testam o meio, não as bordas.',
      ],
      ['18 e 65 somente, porque são os limites válidos', 'Faltam os valores logo fora: 17 e 66.'],
    ],
    'Bugs adoram as bordas: teste o limite e o vizinho de cada lado.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const min = 1, max = 10;\nconsole.log([min - 1, min, max, max + 1].join(","));',
      ['0,1,10,11'],
      'Os valores limite são o vizinho abaixo, o mínimo, o máximo e o vizinho acima.',
      [{ resposta: '1,10', feedback: 'Faltam os vizinhos de fora: 0 e 11.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual técnica divide as entradas em grupos que o sistema trata do mesmo jeito?',
      'Partição de equivalência',
      [
        [
          'Tabela de decisão, que combina condições e ações',
          'Tabela de decisão trata combinações de regras.',
        ],
        ['Transição de estado, que segue mudanças de situação', 'Essa olha estados e eventos.'],
      ],
      'Um valor de cada grupo representa o grupo todo.',
      1,
    ),
  ],
  indep: [
    mc(
      'Um campo aceita de 1 a 100. Quantos grupos de equivalência existem no mínimo?',
      'Três: abaixo de 1, de 1 a 100 e acima de 100',
      [
        ['Um só, porque o campo tem uma regra única', 'Valores inválidos formam grupos próprios.'],
        [
          'Cem, um para cada número aceito',
          'Partição agrupa valores tratados igual, não um por valor.',
        ],
      ],
      'Um grupo válido e dois inválidos.',
      2,
    ),
    mc(
      'O que torna um caso de teste bom?',
      'Passos repetíveis e resultado esperado definido antes',
      [
        [
          'Ser longo e cobrir vários requisitos em um só caso',
          'Casos longos e misturados dificultam achar a causa.',
        ],
        ['Depender do caso anterior para ter os dados prontos', 'Casos devem ser independentes.'],
      ],
      'Clareza e repetibilidade.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva valoresLimite(min, max). Devolva a lista [min - 1, min, max, max + 1].',
    'function valoresLimite(min, max) {\n  // seu código aqui\n}',
    'function valoresLimite(min, max) {\n  return [min - 1, min, max, max + 1];\n}',
    'valoresLimite',
    [
      { argumentos: [18, 65], esperado: [17, 18, 65, 66] },
      { argumentos: [1, 10], esperado: [0, 1, 10, 11] },
      { argumentos: [0, 0], esperado: [-1, 0, 0, 1] },
    ],
    ['Devolva uma lista de quatro números.', 'Use min - 1 e max + 1 para os vizinhos.'],
    'É a análise de valor limite de 2 valores.',
  ),
  rec: [
    associar(
      'Associe a técnica ao uso.',
      [
        ['Partição de equivalência', 'Reduzir entradas a poucos grupos'],
        ['Valor limite', 'Testar as bordas de cada grupo'],
        ['Tabela de decisão', 'Combinar condições e ações'],
        ['Transição de estado', 'Seguir estados e eventos'],
      ],
      'Cada técnica resolve um tipo de regra.',
    ),
    ordenar(
      'Ordene a construção de um caso de teste.',
      [
        'Ler o requisito',
        'Escolher os dados (partição e limites)',
        'Definir o resultado esperado',
        'Executar e registrar',
      ],
      'O esperado vem antes da execução.',
    ),
  ],
});
