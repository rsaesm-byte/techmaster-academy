import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct2 = montar({
  id: 'ctfl.m01.a02',
  titulo: 'Atividades, testware, papéis e habilidades do teste',
  objetivo:
    'Relacionar as atividades do processo de teste aos seus produtos de trabalho, reconhecer a rastreabilidade e explicar papéis, habilidades e independência.',
  pre: ['ctfl.m01.a01'],
  min: 40,
  simples: {
    titulo: 'Um processo com atividades, produtos e pessoas',
    texto:
      'O processo de teste tem **sete atividades**, que não são estritamente sequenciais:\n1. **Planejamento** (objetivos e abordagem).\n2. **Monitoramento e controle** (comparar real com o plano e agir).\n3. **Análise** ("o que testar": condições de teste a partir da base de teste).\n4. **Modelagem** ("como testar": casos, dados, ambiente).\n5. **Implementação** (preparar testware, organizar a execução, automatizar).\n6. **Execução** (rodar, comparar esperado x obtido, registrar defeitos).\n7. **Conclusão** (relatório final, lições aprendidas, arquivar).\n\nCada atividade gera **testware**: planos, condições, casos, dados, scripts, relatórios. A **rastreabilidade** liga requisitos a condições, casos, resultados e defeitos. Há dois papéis: **gestão de teste** (planejar, controlar) e **teste** (analisar, projetar, executar).',
    essencial:
      'Sete atividades: planejar, monitorar e controlar, analisar, modelar, implementar, executar e concluir. Testware documenta tudo; rastreabilidade liga requisito a resultado.',
    guiado:
      'Para cada questão: 1) identifique o verbo (definir, preparar, rodar, relatar) 2) associe à atividade 3) pense no testware que ela produz.',
    tecnico:
      'A **rastreabilidade** permite avaliar cobertura dos requisitos, impacto de mudanças e auditoria. **Habilidades** do testador: conhecimento de teste, **pensamento crítico**, comunicação, curiosidade e atenção ao detalhe. **Abordagem de equipe completa**: qualidade é responsabilidade de todos. **Independência do teste**: quanto mais separado do autor, maior a chance de achar defeitos diferentes, mas há custo de comunicação e risco de isolamento.',
  },
  analogia: {
    titulo: 'A obra de uma casa',
    texto:
      'Planejar é definir o projeto; analisar é listar o que verificar; modelar é criar o roteiro de inspeção; implementar é preparar ferramentas e ambiente; executar é inspecionar; concluir é entregar o relatório e guardar as lições. A planta, a lista e o relatório são o testware.',
    limites: 'Na prática as atividades se sobrepõem e se repetem a cada iteração.',
  },
  demo: {
    titulo: 'Rastreabilidade simples',
    instrucoes: 'Execute e veja quais requisitos ficaram sem teste.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const requisitos = ["RF1", "RF2", "RF3", "RF4"];\nconst casos = [\n  { id: "CT1", req: "RF1" },\n  { id: "CT2", req: "RF1" },\n  { id: "CT3", req: "RF3" },\n];\nconst cobertos = new Set(casos.map((c) => c.req));\nconsole.log("Sem teste: " + requisitos.filter((r) => !cobertos.has(r)).join(","));',
    },
  },
  tecnica: {
    titulo: 'Ligando atividade e produto',
    texto:
      '1. Planejamento → **plano de teste**.\n2. Análise → **condições de teste**.\n3. Modelagem → **casos e dados**.\n4. Implementação → **scripts e ambiente**.\n5. Execução → **resultados e relatos de defeito**.\n6. Conclusão → **relatório de conclusão**.',
  },
  diagrama: {
    titulo: 'Do requisito ao defeito',
    nos: [
      { forma: 'inicio', texto: 'Requisito (base de teste)' },
      { forma: 'passo', texto: 'Condição de teste (análise)' },
      { forma: 'passo', texto: 'Caso de teste (modelagem)' },
      { forma: 'fim', texto: 'Resultado e defeitos, rastreados ao requisito' },
    ],
    descricao: 'A rastreabilidade atravessa todos os produtos.',
  },
  exemplo: {
    titulo: 'Matriz de rastreabilidade (fictícia)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Requisito  Condição   Caso     Resultado   Defeito\nRF1        C1         CT1,CT2  passou      -\nRF2        C2         CT3      falhou      BUG-12\nRF3        C3         (nenhum) -           -\n=> RF3 está sem cobertura',
    },
    comentarios: [
      { linha: 2, texto: 'RF1 tem dois casos e passou.' },
      { linha: 3, texto: 'RF2 falhou e gerou relato.' },
      { linha: 4, texto: 'RF3 não tem caso: lacuna de cobertura.' },
    ],
  },
  explique: {
    enunciado: 'Explique para que serve a rastreabilidade no teste.',
    modelo:
      'A rastreabilidade liga requisitos a condições, casos, resultados e defeitos. Ela mostra a cobertura dos requisitos, permite avaliar o impacto de uma mudança e apoia auditorias e relatórios.',
    rubrica: ['Citou cobertura', 'Citou impacto de mudanças', 'Citou relatórios ou auditoria'],
  },
  resumo: [
    'Sete atividades e seus produtos (testware).',
    'Análise: o que testar. Modelagem: como testar.',
    'Rastreabilidade: requisito, caso, resultado, defeito.',
    'Independência tem vantagens e custos.',
  ],
  cards: [
    ['Análise x modelagem?', 'O que testar x como testar.'],
    ['Testware?', 'Produtos de trabalho do teste: planos, casos, scripts, relatórios.'],
    ['Papéis?', 'Gestão de teste e teste.'],
    ['Abordagem de equipe completa?', 'Qualidade é responsabilidade de todos.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Requisitos: rastreabilidade.',
      'Gestão de projetos: planejamento e controle.',
      'Testes de Software: casos e defeitos.',
    ],
    profissional:
      'Em entrevistas para analista de testes, descrever o processo e o testware mostra método.',
  },
  diag: mc(
    'Qual atividade de teste define "o que testar" a partir da base de teste?',
    'Análise de teste',
    [
      ['Execução de teste, que roda os casos', 'A execução roda casos já projetados.'],
      [
        'Conclusão de teste, que encerra o ciclo',
        'A conclusão registra lições e arquiva testware.',
      ],
    ],
    'Ela identifica condições de teste.',
    2,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const reqs = ["A", "B", "C"];\nconst testados = ["A", "C"];\nconsole.log(reqs.filter((r) => !testados.includes(r)).length);',
      ['1'],
      'Só o B ficou sem teste.',
      [{ resposta: '2', feedback: 'Apenas "B" falta.' }],
      [],
      'javascript',
    ),
    mc(
      'Em qual atividade se escolhe o ambiente e se prepara a ordem de execução dos testes?',
      'Implementação de teste',
      [
        ['Análise de teste, que define condições de teste', 'Análise define o que testar.'],
        ['Monitoramento e controle, que compara real e plano', 'Essa acompanha o progresso.'],
      ],
      'Preparar testware e ambiente.',
      0,
    ),
  ],
  indep: [
    mc(
      'Qual é uma vantagem e uma desvantagem de um teste mais independente?',
      'Mais chance de achar defeitos diferentes; mais custo de comunicação',
      [
        ['Menos custo; menos defeitos encontrados', 'Não é o efeito típico da independência.'],
        ['Mais velocidade; menos rastreabilidade', 'Não é o efeito típico.'],
      ],
      'Olhar externo ajuda, mas distancia.',
      1,
    ),
    mc(
      'O que significa a abordagem de equipe completa?',
      'Todos compartilham a responsabilidade pela qualidade',
      [
        ['Somente os testadores respondem pela qualidade', 'É o oposto da abordagem.'],
        [
          'O teste é feito só no final por uma equipe separada',
          'Contraria a ideia de colaboração contínua.',
        ],
      ],
      'Qualidade é de todos.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva requisitosSemTeste(requisitos, casos). requisitos é uma lista de ids; casos é uma lista de { id, req }. Devolva a lista de requisitos que não têm nenhum caso.',
    'function requisitosSemTeste(requisitos, casos) {\n  // seu código aqui\n}',
    'function requisitosSemTeste(requisitos, casos) {\n  const cobertos = new Set(casos.map((c) => c.req));\n  return requisitos.filter((r) => !cobertos.has(r));\n}',
    'requisitosSemTeste',
    [
      {
        argumentos: [
          ['RF1', 'RF2', 'RF3'],
          [
            { id: 'CT1', req: 'RF1' },
            { id: 'CT2', req: 'RF3' },
          ],
        ],
        esperado: ['RF2'],
      },
      { argumentos: [['A'], []], esperado: ['A'] },
      {
        argumentos: [
          ['A', 'B'],
          [
            { id: '1', req: 'A' },
            { id: '2', req: 'B' },
          ],
        ],
        esperado: [],
      },
    ],
    [
      'Monte um conjunto com os requisitos já cobertos.',
      'Filtre os requisitos que não estão no conjunto.',
    ],
    'Rastreabilidade mostra lacunas de cobertura.',
  ),
  rec: [
    associar(
      'Associe a atividade ao produto.',
      [
        ['Planejamento', 'Plano de teste'],
        ['Análise', 'Condições de teste'],
        ['Modelagem', 'Casos de teste e dados'],
        ['Conclusão', 'Relatório final e lições aprendidas'],
      ],
      'Cada atividade deixa um produto.',
    ),
    ordenar(
      'Ordene as atividades do processo (visão geral).',
      ['Planejamento', 'Análise e modelagem', 'Implementação e execução', 'Conclusão'],
      'Do plano ao encerramento.',
    ),
  ],
});
