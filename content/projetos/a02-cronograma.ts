import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pj02 = montar({
  id: 'projetos.m01.a02',
  titulo: 'Cronograma e caminho crítico',
  objetivo: 'Calcular a duração mínima de um projeto a partir das dependências entre tarefas.',
  pre: ['projetos.m01.a01'],
  min: 30,
  diag: mc(
    'A tarefa B só começa depois de A (3 dias), e C (5 dias) é independente. B dura 4 dias. Quanto dura o projeto?',
    '7 dias',
    [
      ['12 dias', 'Somou tudo, mas C roda em paralelo.'],
      ['5 dias', 'Ignorou a sequência A → B.'],
    ],
    'A → B leva 3 + 4; C corre ao lado em 5.',
  ),
  simples: {
    titulo: 'Quem espera por quem',
    texto:
      'Algumas tarefas só começam depois de outras (**dependências**); outras podem rodar **em paralelo**.\n\nO **caminho crítico** é a sequência de tarefas dependentes mais **longa**: ela define o prazo mínimo do projeto. Atrasar qualquer tarefa dele atrasa tudo.\n\nTarefas fora do caminho crítico têm **folga**: podem atrasar um pouco sem afetar o prazo final.',
    essencial: 'O prazo do projeto é o do caminho mais longo entre as tarefas dependentes.',
    guiado:
      'Para achar o caminho crítico:\n1. Liste as tarefas, durações e dependências.\n2. Para cada tarefa, calcule o fim mais cedo: duração + maior fim entre as dependências.\n3. O maior fim entre todas é o prazo.\n4. Siga as dependências de trás para frente: esse é o caminho crítico.',
    tecnico:
      'O método do caminho crítico (CPM) calcula início e fim mais cedo (passagem para frente) e mais tarde (passagem para trás); folga = início mais tarde − início mais cedo. Dependências comuns: término-início (a mais usada), início-início, término-término. Técnicas de compressão: paralelizar (fast tracking) e reforçar recursos (crashing). O grafo de dependências deve ser acíclico.',
  },
  analogia: {
    titulo: 'Jantar em família',
    texto:
      'O arroz leva 20 minutos, o feijão 40 e a salada 10; tudo cozinha ao mesmo tempo. O jantar só fica pronto quando o feijão termina: ele é o caminho crítico. Adiantar a salada não muda a hora do jantar.',
    limites: 'Em projetos reais as tarefas dependem de pessoas e de recursos compartilhados.',
  },
  demo: {
    titulo: 'Fim mais cedo de cada tarefa',
    instrucoes: 'Execute e aumente a duração de C para 10 para ver o prazo total mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const t = {\n  A: { dur: 3, deps: [] },\n  B: { dur: 4, deps: ["A"] },\n  C: { dur: 5, deps: [] },\n  D: { dur: 2, deps: ["B", "C"] },\n};\nconst fim = {};\nfunction fimDe(id) {\n  if (fim[id] !== undefined) return fim[id];\n  const inicio = Math.max(0, ...t[id].deps.map(fimDe));\n  return (fim[id] = inicio + t[id].dur);\n}\nfor (const id in t) console.log(id, "termina no dia", fimDe(id));',
    },
  },
  tecnica: {
    titulo: 'Reduzindo prazo',
    texto:
      'Só vale a pena encurtar tarefas do **caminho crítico**. Depois de encurtar, recalcule: outro caminho pode virar o crítico.',
  },
  diagrama: {
    titulo: 'Cálculo do prazo',
    nos: [
      { forma: 'inicio', texto: 'Listar tarefas e dependências' },
      { forma: 'passo', texto: 'Calcular o fim mais cedo de cada uma' },
      { forma: 'passo', texto: 'Pegar o maior fim' },
      { forma: 'fim', texto: 'Esse é o prazo mínimo do projeto' },
    ],
    descricao: 'As tarefas independentes não somam: elas correm em paralelo.',
  },
  exemplo: {
    titulo: 'Folga de uma tarefa',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const prazo = 9;\nconst caminhoDaTarefa = 6;\nconsole.log("folga:", prazo - caminhoDaTarefa, "dias");',
    },
    comentarios: [
      { linha: 1, texto: 'Prazo total do projeto.' },
      { linha: 3, texto: 'Quanto a tarefa pode atrasar sem afetar o fim.' },
    ],
  },
  extra: {
    contexto:
      'Somar todas as durações superestima o prazo; ignorar dependências o subestima. O caminho crítico mostra onde a gerência deve concentrar atenção.',
    fundamentos:
      '**Dependência:** relação "só começa depois de".\n\n**Caminho crítico:** caminho mais longo, sem folga.\n\n**Folga:** atraso possível sem mudar o prazo.\n\n**Marco:** evento sem duração, como "entrega aprovada".\n\n**Gantt:** gráfico de barras do cronograma.',
    casos:
      '**Caso 1: tarefa crítica atrasada.** Dois dias de atraso na integração empurram a entrega em dois dias.\n\n**Caso 2: folga mal usada.** A equipe de design gasta a folga e a tarefa vira crítica.\n\n**Caso 3: dependência esquecida.** O teste foi agendado antes de o ambiente existir.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(Math.max(0, 3 + 4, 5));',
      ['7'],
      'O maior entre 0, 7 e 5 é 7.',
      [{ resposta: '12', feedback: 'Math.max pega o maior, não soma.' }],
      [],
      'javascript',
    ),
    mc(
      'Atrasar uma tarefa com folga de 3 dias em 2 dias atrasa o projeto?',
      'Não, a folga absorve o atraso',
      [
        ['Sim, sempre', 'Dentro da folga, o prazo final não muda.'],
        ['Só se ela for a primeira', 'A posição não importa, e sim a folga.'],
      ],
      'Folga é atraso permitido.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.max(2, 5, 3) + 1);',
      ['6'],
      'O maior é 5 e somamos 1.',
      [{ resposta: '11', feedback: 'Max devolve só o maior.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é o caminho crítico?',
      'A sequência dependente mais longa, que define o prazo mínimo',
      [
        ['A tarefa mais cara', 'Custo e duração são coisas diferentes.'],
        ['A tarefa mais difícil', 'Dificuldade não define o caminho crítico.'],
      ],
      'Pense em tempo total.',
    ),
  ],
  desafio: programaJs(
    'Escreva prazoMinimo(tarefas): tarefas é um objeto { id: { dur, deps: [ids] } } sem ciclos. Devolva a duração mínima do projeto, ou seja, o maior fim mais cedo entre as tarefas (fim = dur + maior fim entre as dependências). Objeto vazio devolve 0.',
    'function prazoMinimo(tarefas) {\n  // seu código aqui\n}',
    'function prazoMinimo(tarefas) {\n  const fim = {};\n  const calc = (id) => {\n    if (fim[id] !== undefined) return fim[id];\n    const ini = Math.max(0, ...tarefas[id].deps.map(calc));\n    fim[id] = ini + tarefas[id].dur;\n    return fim[id];\n  };\n  return Math.max(0, ...Object.keys(tarefas).map(calc));\n}',
    'prazoMinimo',
    [
      {
        argumentos: [
          {
            A: { dur: 3, deps: [] },
            B: { dur: 4, deps: ['A'] },
            C: { dur: 5, deps: [] },
          },
        ],
        esperado: 7,
      },
      {
        argumentos: [
          {
            A: { dur: 3, deps: [] },
            B: { dur: 4, deps: ['A'] },
            C: { dur: 5, deps: [] },
            D: { dur: 2, deps: ['B', 'C'] },
          },
        ],
        esperado: 9,
      },
      { argumentos: [{}], esperado: 0 },
      { argumentos: [{ X: { dur: 6, deps: [] } }], esperado: 6 },
    ],
    [
      'Calcule o fim de cada tarefa com uma função recursiva.',
      'O início de uma tarefa é o maior fim entre suas dependências (ou 0).',
      'Guarde os resultados para não recalcular.',
    ],
    'Este é o núcleo do método do caminho crítico: o prazo é o maior fim mais cedo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Caminho crítico', 'Sequência mais longa; define o prazo'],
        ['Folga', 'Atraso possível sem afetar o prazo'],
        ['Marco', 'Evento sem duração'],
        ['Gantt', 'Gráfico de barras do cronograma'],
      ],
      'Termos de cronograma.',
    ),
    completar(
      'Complete: tarefas que podem rodar ao mesmo tempo estão em ___.',
      'execucao = "___"',
      [{ aceitas: ['paralelo'], feedback: 'Em paralelo.' }],
      'Paralelo.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que o prazo de um projeto não é a soma das durações de todas as tarefas.',
    modelo:
      'Tarefas independentes podem ser feitas em paralelo, então só as que dependem uma da outra se somam. O prazo é definido pelo caminho dependente mais longo, o caminho crítico. Somar tudo superestimaria o prazo e esconderia onde está o risco de atraso.',
    rubrica: ['Citou o paralelismo', 'Explicou o caminho crítico', 'Relacionou ao risco de atraso'],
  },
  resumo: [
    'Dependências ordenam as tarefas.',
    'O caminho crítico define o prazo mínimo.',
    'Tarefas fora dele têm folga.',
    'Recalcule depois de mudar durações.',
  ],
  cards: [
    ['O que é caminho crítico?', 'A sequência dependente mais longa do projeto.'],
    ['O que é folga?', 'Atraso que a tarefa suporta sem mudar o prazo.'],
    ['O que é marco?', 'Evento importante sem duração.'],
    ['Como achar o prazo?', 'Maior fim mais cedo entre as tarefas.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de Dados: grafos e ordenação topológica.',
      'Lógica: recursão e memoização.',
      'Engenharia de Software: planejamento de releases.',
    ],
    profissional:
      'Gerentes de projetos usam o caminho crítico para priorizar tarefas e negociar prazos.',
  },
});
