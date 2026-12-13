import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pj05 = montar({
  id: 'projetos.m01.a05',
  titulo: 'Métodos ágeis: Scrum e Kanban',
  objetivo:
    'Entender sprints, backlog e velocidade, e prever quantas sprints faltam para entregar.',
  pre: ['projetos.m01.a01'],
  min: 30,
  diag: mc(
    'O que caracteriza um método ágil?',
    'Entregas pequenas e frequentes, com adaptação contínua',
    [
      ['Planejar tudo no início e não mudar', 'Isso é o modelo preditivo (cascata).'],
      ['Não ter planejamento nenhum', 'Ágil planeja, mas em ciclos curtos.'],
    ],
    'Pense em ciclos curtos de entrega e feedback.',
  ),
  simples: {
    titulo: 'Entregar em pequenos ciclos',
    texto:
      'No **Scrum**, o trabalho é feito em **sprints** (ciclos de 1 a 4 semanas). Há três papéis: **Product Owner** (define prioridades), **Scrum Master** (ajuda o time) e **Time de Desenvolvimento**.\n\nO **backlog** é a lista priorizada do que falta fazer. A cada sprint, o time escolhe itens, entrega um **incremento** e revisa.\n\nNo **Kanban**, os itens andam por colunas (A fazer → Fazendo → Feito) com **limite de itens em andamento** para evitar sobrecarga.',
    essencial: 'Entregas curtas, feedback frequente e prioridades que mudam com o que se aprende.',
    guiado:
      'Uma sprint de Scrum:\n1. Planejamento: escolher itens do backlog.\n2. Execução com reunião diária de 15 minutos.\n3. Revisão: mostrar o que foi entregue.\n4. Retrospectiva: o que melhorar na próxima.',
    tecnico:
      'A velocidade é a quantidade de pontos entregues por sprint e serve para prever prazos (backlog restante ÷ velocidade média). Pontos medem esforço relativo, não horas. A definição de pronto garante qualidade. Kanban mede tempo de ciclo e vazão, e usa limites de trabalho em progresso (WIP). Escala: SAFe, LeSS. Métodos ágeis seguem o Manifesto Ágil (2001).',
  },
  analogia: {
    titulo: 'Reforma por cômodos',
    texto:
      'Em vez de demolir a casa inteira, você reforma um cômodo por vez e já usa o que ficou pronto. Se a família decide que a cozinha é mais urgente, muda a ordem. É assim que o backlog é repriorizado a cada sprint.',
    limites:
      'Em projetos com contratos fechados e requisitos fixos, métodos preditivos ainda fazem sentido.',
  },
  demo: {
    titulo: 'Previsão de sprints',
    instrucoes: 'Execute e mude as velocidades para ver a previsão variar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const velocidades = [18, 22, 20];\nconst restante = 130;\nconst media = velocidades.reduce((s, v) => s + v, 0) / velocidades.length;\nconsole.log("velocidade média:", media);\nconsole.log("sprints restantes:", Math.ceil(restante / media));',
    },
  },
  tecnica: {
    titulo: 'Scrum ou Kanban?',
    texto:
      '**Scrum** serve bem para desenvolvimento com metas por ciclo. **Kanban** combina com fluxo contínuo, como suporte e manutenção. Muitos times misturam os dois (**Scrumban**).',
  },
  diagrama: {
    titulo: 'Ciclo da sprint',
    nos: [
      { forma: 'inicio', texto: 'Planejamento da sprint' },
      { forma: 'passo', texto: 'Desenvolvimento com reunião diária' },
      { forma: 'passo', texto: 'Revisão com o cliente' },
      { forma: 'fim', texto: 'Retrospectiva e próxima sprint' },
    ],
    descricao: 'Cada ciclo gera um incremento utilizável e aprendizado.',
  },
  exemplo: {
    titulo: 'Limite de trabalho em andamento',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const fazendo = 4;\nconst limite = 3;\nconsole.log(fazendo > limite ? "terminar antes de começar outro" : "pode puxar item");',
    },
    comentarios: [
      { linha: 1, texto: 'Itens em andamento agora.' },
      { linha: 3, texto: 'Acima do limite, foque em concluir.' },
    ],
  },
  extra: {
    contexto:
      'Projetos de software costumam ter requisitos que mudam. Entregar em ciclos curtos reduz o risco de construir algo que ninguém queria.',
    fundamentos:
      '**Sprint:** ciclo curto de trabalho.\n\n**Backlog:** lista priorizada de itens.\n\n**Incremento:** parte do produto pronta para uso.\n\n**Velocidade:** pontos entregues por sprint.\n\n**WIP:** itens em andamento, que o Kanban limita.',
    casos:
      '**Caso 1: sprint sobrecarregada.** O time puxa 40 pontos com velocidade 25 e entrega pela metade.\n\n**Caso 2: backlog sem prioridade.** Tudo é "urgente"; o time perde foco.\n\n**Caso 3: Kanban sem limite.** Dezenas de itens "fazendo" e nenhum pronto.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(Math.ceil(130 / 20));',
      ['7'],
      '130 ÷ 20 = 6,5; arredondando para cima, 7 sprints.',
      [{ resposta: '6', feedback: 'Sobram itens: use Math.ceil para completar a última sprint.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve o limite de trabalho em andamento (WIP) no Kanban?',
      'Evitar sobrecarga e incentivar a conclusão dos itens',
      [
        ['Aumentar o número de tarefas simultâneas', 'É o contrário.'],
        ['Substituir o backlog', 'O backlog continua existindo.'],
      ],
      'Terminar antes de começar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log((18 + 22 + 20) / 3);',
      ['20'],
      'A soma é 60; dividindo por 3, 20.',
      [{ resposta: '60', feedback: 'Falta dividir por 3.' }],
      [],
      'javascript',
    ),
    mc(
      'Quem define as prioridades do backlog no Scrum?',
      'O Product Owner',
      [
        ['O Scrum Master', 'Ele ajuda o time a seguir o método.'],
        ['O servidor de testes', 'Não é uma pessoa nem um papel.'],
      ],
      'O dono do produto.',
    ),
  ],
  desafio: programaJs(
    'Escreva sprintsRestantes(restante, velocidades): devolve quantas sprints faltam, calculadas como o menor inteiro maior ou igual a restante dividido pela velocidade média. Se a lista de velocidades estiver vazia ou a média for 0, devolve null. Se restante for 0, devolve 0.',
    'function sprintsRestantes(restante, velocidades) {\n  // seu código aqui\n}',
    'function sprintsRestantes(restante, velocidades) {\n  if (velocidades.length === 0) return null;\n  const media = velocidades.reduce((s, v) => s + v, 0) / velocidades.length;\n  if (media === 0) return null;\n  return Math.ceil(restante / media);\n}',
    'sprintsRestantes',
    [
      { argumentos: [130, [18, 22, 20]], esperado: 7 },
      { argumentos: [40, [20]], esperado: 2 },
      { argumentos: [0, [10, 12]], esperado: 0 },
      { argumentos: [50, []], esperado: null },
      { argumentos: [50, [0, 0]], esperado: null },
    ],
    [
      'Trate a lista vazia e a média zero.',
      'Calcule a média das velocidades.',
      'Use Math.ceil(restante / media).',
    ],
    'Prever sprints a partir da velocidade média é a forma ágil de estimar prazos com dados reais do time.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Sprint', 'Ciclo curto de trabalho'],
        ['Backlog', 'Lista priorizada do que falta fazer'],
        ['Velocidade', 'Pontos entregues por sprint'],
        ['WIP', 'Itens em andamento'],
      ],
      'Vocabulário ágil.',
    ),
    completar(
      'Complete: o papel que define as prioridades no Scrum é o Product ___.',
      'papel = "Product ___"',
      [{ aceitas: ['owner', 'Owner'], feedback: 'Product Owner.' }],
      'Owner.',
    ),
  ],
  explique: {
    enunciado: 'Explique como a velocidade do time ajuda a prever o prazo de um projeto ágil.',
    modelo:
      'A velocidade é a média de pontos que o time entrega por sprint. Dividindo os pontos que faltam no backlog pela velocidade média e arredondando para cima, obtém-se quantas sprints restam. É uma previsão baseada em dados reais do time, que deve ser recalculada a cada sprint.',
    rubrica: [
      'Definiu velocidade',
      'Explicou a divisão do backlog pela velocidade média',
      'Mencionou recalcular ou usar dados reais',
    ],
  },
  resumo: [
    'Scrum trabalha em sprints; Kanban em fluxo contínuo.',
    'O backlog é priorizado pelo Product Owner.',
    'Velocidade ajuda a prever prazos.',
    'WIP limitado evita sobrecarga.',
  ],
  cards: [
    ['O que é sprint?', 'Ciclo curto de trabalho com uma entrega.'],
    ['O que é backlog?', 'Lista priorizada do que falta fazer.'],
    ['O que é velocidade?', 'Pontos entregues por sprint.'],
    ['Scrum ou Kanban?', 'Scrum em ciclos; Kanban em fluxo contínuo.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: Scrum e requisitos.',
      'Suporte: Kanban no atendimento.',
      'Matemática: médias e arredondamentos.',
    ],
    profissional:
      'Scrum Masters, Product Owners e líderes técnicos usam estas práticas para organizar times de desenvolvimento.',
  },
});
