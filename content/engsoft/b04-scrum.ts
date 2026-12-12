import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const es09 = montar({
  id: 'engsoft.m02.a04',
  titulo: 'Scrum a fundo',
  objetivo: 'Conhecer papéis, eventos e artefatos do Scrum e calcular velocidade e burndown.',
  pre: ['engsoft.m02.a03'],
  min: 35,
  diag: mc(
    'No Scrum, quem decide a prioridade dos itens do Product Backlog?',
    'O Product Owner',
    [
      ['O Scrum Master', 'O Scrum Master facilita o processo, não decide prioridades.'],
      ['Os desenvolvedores, sozinhos', 'Eles estimam e constroem; a ordem de valor vem do PO.'],
    ],
    'Quem responde pelo valor do produto?',
  ),
  simples: {
    titulo: 'Papéis, eventos e artefatos',
    texto:
      '**Scrum** é um framework ágil que entrega o produto em ciclos curtos chamados **sprints** (1 a 4 semanas).\n\n**Papéis:**\n- **Product Owner (PO):** dono do valor; ordena o Product Backlog.\n- **Scrum Master:** facilita o Scrum e remove impedimentos.\n- **Desenvolvedores:** constroem o incremento.\n\n**Eventos:** Planejamento da Sprint, Daily (15 min), Revisão da Sprint (mostrar o produto) e Retrospectiva (melhorar o processo).\n\n**Artefatos:** Product Backlog, Sprint Backlog e Incremento, cada um com um compromisso (Meta do Produto, Meta da Sprint, Definição de Pronto).',
    essencial:
      'Sprints curtas. PO ordena o backlog; SM facilita; time constrói. Eventos: planejamento, daily, revisão, retrospectiva.',
    guiado:
      'Uma sprint, em ordem:\n1. Planejamento: escolhe itens e define a Meta da Sprint.\n2. Daily: todo dia, alinhar e achar impedimentos.\n3. Desenvolvimento: entregar itens "prontos".\n4. Revisão: mostrar o incremento às partes interessadas.\n5. Retrospectiva: o que melhorar na próxima.',
    tecnico:
      '**Velocidade** é a soma dos pontos dos itens concluídos por sprint e ajuda a prever, sem ser meta de produtividade. O **burndown** mostra o trabalho restante ao longo da sprint. **Pontos de história** estimam esforço relativo (Fibonacci). A **Definição de Pronto** é o acordo de qualidade. **Kanban** e **XP** são abordagens ágeis vizinhas e combináveis.',
  },
  analogia: {
    titulo: 'Reforma de casa por etapas',
    texto:
      'Em vez de entregar a casa só no fim, entrega-se um cômodo pronto a cada duas semanas. O dono (PO) escolhe o próximo cômodo, a equipe constrói e todos revisam o resultado antes de decidir o seguinte.',
    limites: 'Software muda mais fácil que alvenaria: o plano pode mudar a cada sprint.',
  },
  demo: {
    titulo: 'Velocidade da equipe',
    instrucoes: 'Execute: a média de pontos das últimas sprints prevê a próxima. Mude os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const sprints = [18, 22, 20, 24];\nconst velocidade = sprints.reduce((s, x) => s + x, 0) / sprints.length;\nconsole.log("Velocidade média:", velocidade);\nconst backlog = 100;\nconsole.log("Sprints para entregar 100 pontos:", Math.ceil(backlog / velocidade));',
    },
  },
  tecnica: {
    titulo: 'Definição de pronto',
    texto:
      'Um item só conta como feito se atender à **Definição de Pronto**: código revisado, testes passando, documentação mínima e integrado. Sem isso, a "velocidade" mede o que parece pronto, não o que está pronto.',
  },
  diagrama: {
    titulo: 'Uma sprint',
    nos: [
      { forma: 'inicio', texto: 'Planejamento da Sprint' },
      { forma: 'passo', texto: 'Daily todos os dias e desenvolvimento' },
      { forma: 'passo', texto: 'Revisão: mostrar o incremento' },
      { forma: 'fim', texto: 'Retrospectiva e nova sprint' },
    ],
    descricao: 'O ciclo se repete até o produto atingir sua meta.',
  },
  exemplo: {
    titulo: 'Sprint Backlog',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Meta da Sprint: cliente consegue pagar com Pix\n- Tela de pagamento (5 pontos)\n- Integração com o banco (8 pontos)\n- Testes de pagamento (3 pontos)\nTotal: 16 pontos',
    },
    comentarios: [
      { linha: 1, texto: 'A meta dá o foco; os itens são o plano para atingi-la.' },
      { linha: 5, texto: 'O total deve caber na velocidade do time.' },
    ],
  },
  guiado: [
    prever(
      'Qual é a velocidade média? (sprints: 10, 20, 30)',
      'sprints = [10, 20, 30]\nvelocidade = soma / quantidade',
      ['20'],
      '(10 + 20 + 30) / 3 = 20.',
      [{ resposta: '60', feedback: '60 é a soma; falta dividir por 3.' }],
    ),
    mc(
      'Qual evento serve para melhorar o processo do time?',
      'Retrospectiva da Sprint',
      [
        ['Revisão da Sprint', 'A revisão mostra o produto, não o processo.'],
        ['Daily', 'A daily alinha o dia a dia.'],
      ],
      'Retrospectiva olha para o jeito de trabalhar.',
    ),
  ],
  indep: [
    mc(
      'Qual é o papel do Scrum Master?',
      'Facilitar o Scrum e remover impedimentos',
      [
        ['Mandar nos desenvolvedores', 'O time é autogerenciado.'],
        ['Definir as prioridades do produto', 'Isso é do Product Owner.'],
      ],
      'Serve ao time e ao processo.',
    ),
    mc(
      'Para que serve a Daily?',
      'Alinhar o trabalho e achar impedimentos em até 15 minutos',
      [
        ['Apresentar o produto ao cliente', 'Isso é a Revisão.'],
        ['Planejar a próxima sprint inteira', 'Isso é o Planejamento.'],
      ],
      'Curta e diária.',
    ),
  ],
  desafio: programaJs(
    'Escreva burndown(total, concluidos): total é a quantidade de pontos da sprint e concluidos é a lista de pontos concluídos em cada dia. Devolva a lista de pontos restantes ao fim de cada dia. Ex.: total 20, concluidos [5, 0, 8] devolve [15, 15, 7].',
    'function burndown(total, concluidos) {\n  // seu código aqui\n}',
    'function burndown(total, concluidos) {\n  const saida = [];\n  let restante = total;\n  for (const c of concluidos) {\n    restante -= c;\n    saida.push(restante);\n  }\n  return saida;\n}',
    'burndown',
    [
      { argumentos: [20, [5, 0, 8]], esperado: [15, 15, 7] },
      { argumentos: [10, []], esperado: [] },
      { argumentos: [8, [8]], esperado: [0] },
      { argumentos: [13, [3, 3, 3, 4]], esperado: [10, 7, 4, 0] },
    ],
    ['Guarde o restante numa variável.', 'A cada dia, subtraia o concluído e registre.'],
    'O burndown é o trabalho restante dia a dia: a linha deve descer até zero.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Product Owner', 'Ordena o Product Backlog'],
        ['Sprint', 'Ciclo curto de entrega'],
        ['Retrospectiva', 'Melhorar o jeito de trabalhar'],
        ['Definição de Pronto', 'Acordo de qualidade para um item contar como feito'],
      ],
      'Vocabulário do Scrum.',
    ),
    completar(
      'Complete: o evento diário de até 15 minutos é a ___.',
      'evento: ___',
      [{ aceitas: ['daily', 'daily scrum'], feedback: 'A Daily (Daily Scrum).' }],
      'Daily.',
    ),
  ],
  explique: {
    enunciado: 'Explique os três papéis do Scrum e a diferença entre Revisão e Retrospectiva.',
    modelo:
      'O Product Owner ordena o backlog e responde pelo valor; o Scrum Master facilita o processo e remove impedimentos; os desenvolvedores constroem o incremento. Na Revisão mostra-se o produto pronto às partes interessadas; na Retrospectiva o time discute como melhorar o próprio processo.',
    rubrica: ['Descreveu os três papéis', 'Explicou a Revisão', 'Explicou a Retrospectiva'],
  },
  resumo: [
    'Sprint: ciclo de 1 a 4 semanas.',
    'PO, Scrum Master e desenvolvedores.',
    'Planejamento, daily, revisão e retrospectiva.',
    'Velocidade prevê, não cobra.',
  ],
  cards: [
    ['O que é sprint?', 'Ciclo curto que entrega um incremento.'],
    ['Product Backlog?', 'Lista ordenada do que o produto pode precisar.'],
    ['Velocidade?', 'Pontos concluídos por sprint.'],
    ['Burndown?', 'Gráfico do trabalho restante ao longo do tempo.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de software: requisitos viram histórias no backlog.',
      'Gestão: priorização por valor e risco.',
      'DevOps: entrega contínua casa com sprints curtas.',
    ],
    profissional:
      'Boa parte dos times de tecnologia usa Scrum ou Kanban; certificações como PSM e CSM são comuns.',
  },
});
