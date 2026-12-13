import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sio05 = montar({
  id: 'sio.m01.a05',
  titulo: 'Processos de negócio, fluxos e gargalos',
  objetivo: 'Mapear um processo em etapas, medir tempos e achar o gargalo que limita a capacidade.',
  pre: ['sio.m01.a01', 'sio.m01.a02'],
  min: 30,
  diag: mc(
    'Em uma linha de três etapas que levam 2, 5 e 3 minutos, qual etapa limita a velocidade?',
    'A de 5 minutos',
    [
      ['A de 2 minutos', 'É a mais rápida, não limita.'],
      ['A de 3 minutos', 'Ainda é mais rápida que a de 5.'],
    ],
    'O fluxo vai na velocidade da etapa mais lenta.',
  ),
  simples: {
    titulo: 'Como o trabalho flui',
    texto:
      'Um **processo de negócio** é uma sequência de etapas que transforma uma entrada em um resultado: por exemplo, pedido do cliente → separação → faturamento → entrega.\n\nMapear o processo (em fluxograma ou notação **BPMN**) ajuda a ver quem faz cada etapa, quanto tempo leva e onde as coisas esperam.\n\nO **gargalo** é a etapa mais lenta: ela limita quantos itens o processo entrega por hora.',
    essencial: 'Mapeie, meça o tempo de cada etapa e melhore primeiro o gargalo.',
    guiado:
      'Para melhorar um processo:\n1. Desenhe as etapas e os responsáveis.\n2. Meça o tempo de cada etapa.\n3. Ache a mais lenta (o gargalo).\n4. Melhore essa etapa (automatizar, dividir, reforçar).\n5. Meça de novo: o gargalo pode mudar de lugar.',
    tecnico:
      'A capacidade de um processo em série é a da etapa mais lenta (1 ÷ tempo da etapa). Melhorar outra etapa não aumenta a vazão. Conceitos: tempo de ciclo, tempo de espera, retrabalho e automação (RPA). BPMN usa eventos, tarefas e portões (decisões). A lei de Little relaciona itens em andamento, vazão e tempo de passagem.',
  },
  analogia: {
    titulo: 'Fila do caixa',
    texto:
      'Se há dez caixas, mas só um empacotador, a fila anda na velocidade dele. Contratar mais caixas não ajuda; o gargalo está no empacotamento.',
    limites:
      'Em processos reais várias etapas podem ser paralelas, e o gargalo varia com a demanda.',
  },
  demo: {
    titulo: 'Achando o gargalo',
    instrucoes: 'Execute e reduza o tempo da etapa mais lenta; o gargalo muda.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const etapas = [\n  { nome: "separar", min: 2 },\n  { nome: "faturar", min: 5 },\n  { nome: "entregar", min: 3 },\n];\nconst pior = etapas.reduce((a, b) => (b.min > a.min ? b : a));\nconsole.log("gargalo:", pior.nome);\nconsole.log("pedidos por hora:", 60 / pior.min);',
    },
  },
  tecnica: {
    titulo: 'Melhoria com cuidado',
    texto:
      'Antes de automatizar, **simplifique**: automatizar um processo ruim só acelera o erro. Remova etapas sem valor, reduza esperas e retrabalho e só então automatize.',
  },
  diagrama: {
    titulo: 'Fluxo de um pedido',
    nos: [
      { forma: 'inicio', texto: 'Pedido recebido' },
      { forma: 'passo', texto: 'Separar itens' },
      { forma: 'decisao', texto: 'Itens completos?' },
      { forma: 'fim', texto: 'Sim: faturar e entregar' },
    ],
    descricao: 'Se faltar item, o fluxo volta para compra ou reposição.',
  },
  exemplo: {
    titulo: 'Tempo total e espera',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const trabalho = [2, 5, 3];\nconst espera = [0, 4, 6];\nconst soma = (a) => a.reduce((s, x) => s + x, 0);\nconsole.log("trabalho:", soma(trabalho), "espera:", soma(espera));',
    },
    comentarios: [
      { linha: 1, texto: 'Minutos de trabalho efetivo em cada etapa.' },
      { linha: 2, texto: 'Minutos que o pedido ficou parado.' },
    ],
  },
  extra: {
    contexto:
      'Muitas vezes o pedido passa mais tempo esperando do que sendo trabalhado. Mapear o fluxo revela essas esperas, invisíveis no dia a dia.',
    fundamentos:
      '**Processo:** sequência de etapas com entrada e saída.\n\n**Gargalo:** etapa que limita a vazão.\n\n**Tempo de ciclo:** tempo para completar uma unidade.\n\n**BPMN:** notação padrão para desenhar processos.\n\n**RPA:** robôs de software que repetem tarefas de tela.',
    casos:
      '**Caso 1: aprovação parada.** Um pedido espera dois dias pela assinatura de uma pessoa.\n\n**Caso 2: retrabalho.** Formulário incompleto volta três vezes ao solicitante.\n\n**Caso 3: automatizar o errado.** Um robô preenche rápido uma etapa que nem deveria existir.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(60 / 5);',
      ['12'],
      'Uma etapa de 5 minutos entrega 12 itens por hora.',
      [{ resposta: '5', feedback: '60 minutos divididos por 5 dá 12.' }],
      [],
      'javascript',
    ),
    mc(
      'Melhorar uma etapa que não é o gargalo aumenta a vazão do processo?',
      'Não, a vazão continua limitada pelo gargalo',
      [
        ['Sim, sempre', 'O fluxo segue a etapa mais lenta.'],
        ['Só se for a primeira etapa', 'A posição na fila não muda isso.'],
      ],
      'Lembre da fila com um só empacotador.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.max(2, 5, 3));',
      ['5'],
      'O maior tempo é 5.',
      [{ resposta: '10', feedback: '10 seria a soma; Math.max pega o maior.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é BPMN?',
      'Uma notação padrão para desenhar processos de negócio',
      [
        ['Um tipo de banco de dados', 'BPMN é uma notação gráfica.'],
        ['Uma linguagem de programação', 'Serve para modelar, não para programar.'],
      ],
      'Pense em fluxogramas padronizados.',
    ),
  ],
  desafio: programaJs(
    'Escreva gargalo(etapas): recebe uma lista de objetos { nome, minutos } e devolve o nome da etapa com maior tempo. Em caso de empate, devolve a primeira. Lista vazia devolve null.',
    'function gargalo(etapas) {\n  // seu código aqui\n}',
    'function gargalo(etapas) {\n  if (etapas.length === 0) return null;\n  let pior = etapas[0];\n  for (const e of etapas) if (e.minutos > pior.minutos) pior = e;\n  return pior.nome;\n}',
    'gargalo',
    [
      {
        argumentos: [
          [
            { nome: 'separar', minutos: 2 },
            { nome: 'faturar', minutos: 5 },
            { nome: 'entregar', minutos: 3 },
          ],
        ],
        esperado: 'faturar',
      },
      { argumentos: [[]], esperado: null },
      {
        argumentos: [
          [
            { nome: 'a', minutos: 4 },
            { nome: 'b', minutos: 4 },
          ],
        ],
        esperado: 'a',
      },
    ],
    [
      'Trate a lista vazia primeiro.',
      'Guarde a etapa mais lenta vista até agora.',
      'Troque só quando o tempo for estritamente maior, para manter a primeira no empate.',
    ],
    'Achar o gargalo diz onde investir esforço para aumentar a capacidade do processo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Gargalo', 'Etapa que limita a vazão'],
        ['Tempo de ciclo', 'Tempo para completar uma unidade'],
        ['BPMN', 'Notação para desenhar processos'],
        ['RPA', 'Robôs que repetem tarefas de tela'],
      ],
      'Vocabulário de processos.',
    ),
    completar(
      'Complete: a etapa mais lenta de um processo em série é o ___.',
      'etapa = "___"',
      [{ aceitas: ['gargalo'], feedback: 'O gargalo limita a vazão.' }],
      'Gargalo.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que acelerar uma etapa que não é o gargalo não melhora o desempenho do processo inteiro.',
    modelo:
      'Em um processo em série, a vazão é limitada pela etapa mais lenta. Acelerar outra etapa só faz os pedidos chegarem mais depressa à fila do gargalo, sem aumentar quantos saem por hora. É preciso melhorar primeiro o gargalo e depois medir de novo, pois o limite pode se deslocar.',
    rubrica: [
      'Explicou que a vazão é limitada pela etapa mais lenta',
      'Mostrou que acelerar outra etapa não aumenta a saída',
      'Mencionou medir de novo ou o gargalo se deslocar',
    ],
  },
  resumo: [
    'Processo é uma sequência de etapas com entrada e saída.',
    'O gargalo limita a vazão do processo.',
    'Simplifique antes de automatizar.',
    'Meça de novo depois de melhorar.',
  ],
  cards: [
    ['O que é processo de negócio?', 'Sequência de etapas que gera um resultado.'],
    ['O que é gargalo?', 'A etapa mais lenta, que limita a vazão.'],
    ['O que é BPMN?', 'Notação padrão para modelar processos.'],
    ['Quando automatizar?', 'Depois de simplificar o processo.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: requisitos vêm dos processos.',
      'Governança de TI: processos e SLA.',
      'Matemática: taxas e capacidade.',
    ],
    profissional:
      'Analistas de processos e de negócios mapeiam fluxos, medem tempos e propõem melhorias e automações.',
  },
});
