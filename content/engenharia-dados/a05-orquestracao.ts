import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const en05 = montar({
  id: 'engenharia-dados.m01.a05',
  titulo: 'Orquestração: tarefas e dependências (DAG)',
  objetivo:
    'Representar tarefas e dependências como um grafo e calcular uma ordem válida de execução.',
  pre: ['engenharia-dados.m01.a04'],
  min: 45,
  diag: mc(
    'Por que a ordem das tarefas de um pipeline importa?',
    'Uma tarefa depende do resultado de outra',
    [
      ['Porque o computador gosta de ordem', 'Há dependência real entre as tarefas.'],
      ['Não importa a ordem', 'Se importa: não dá para carregar antes de extrair.'],
    ],
    'Dependências.',
  ),
  simples: {
    titulo: 'Quem vem antes de quem',
    texto:
      'Um pipeline tem várias tarefas: extrair, limpar, validar, carregar. Cada uma depende de outras. Esse desenho é um **DAG** (grafo dirigido sem ciclos): setas mostram o que precisa terminar antes.\n\nO **orquestrador** (como o Airflow) roda as tarefas na ordem certa, tenta de novo em falhas e agenda execuções.',
    essencial: 'DAG = tarefas e dependências sem ciclo. Orquestrador executa na ordem certa.',
    guiado:
      'Para achar uma ordem:\n1. Veja as tarefas sem dependências pendentes.\n2. Execute-as e remova-as das dependências dos outros.\n3. Repita até acabar.\n4. Se travar, existe ciclo.',
    tecnico:
      'A ordenação topológica produz uma ordem válida; pode haver várias. Tarefas independentes podem rodar em paralelo. Orquestradores também gerenciam agendamento, novas tentativas, alertas e backfills (reprocessar períodos passados).',
  },
  analogia: {
    titulo: 'Receita de bolo',
    texto:
      'Não se assa antes de misturar, e não se mistura antes de separar os ingredientes. Algumas etapas, como aquecer o forno, podem andar em paralelo.',
    limites: 'Na receita o cozinheiro percebe o erro; o orquestrador precisa do grafo declarado.',
  },
  demo: {
    titulo: 'Quem não depende de ninguém',
    instrucoes: 'Execute e mude as dependências.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const deps = {a: [], b: ["a"], c: ["a", "b"]};\nconsole.log(Object.keys(deps).filter(t => deps[t].length === 0));',
    },
  },
  tecnica: {
    titulo: 'Declare dependências explícitas',
    texto:
      'Não dependa da ordem em que as tarefas aparecem no arquivo. Declare cada dependência para o orquestrador paralelizar e detectar ciclos.',
  },
  diagrama: {
    titulo: 'Pipeline como DAG',
    nos: [
      { forma: 'inicio', texto: 'extrair' },
      { forma: 'passo', texto: 'limpar' },
      { forma: 'passo', texto: 'validar' },
      { forma: 'fim', texto: 'carregar' },
    ],
    descricao: 'Cada seta é uma dependência.',
  },
  exemplo: {
    titulo: 'Dependências em dicionário',
    codigo: {
      linguagem: 'python',
      fonte:
        'deps = {"carregar": ["validar"], "validar": ["extrair"], "extrair": []}\nprint(deps["validar"])',
    },
    comentarios: [
      { linha: 1, texto: 'Cada tarefa lista o que precisa antes.' },
      { linha: 2, texto: 'Consulta as dependências de validar.' },
    ],
  },
  extra: {
    contexto:
      'Orquestrar corretamente evita cargas sobre dados incompletos e facilita reexecutar só o que falhou.',
    fundamentos:
      '**DAG:** grafo dirigido sem ciclos.\n\n**Ordenação topológica:** ordem válida das tarefas.\n\n**Orquestrador:** executa, agenda e repete.\n\n**Backfill:** reprocessar o passado.',
    casos:
      '**Caso 1: ciclo.** a depende de b e b de a: impossível.\n\n**Caso 2: tarefa independente.** Pode rodar em paralelo.\n\n**Caso 3: falha no meio.** Só retomar o que falta.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'deps = {"a": [], "b": ["a"]}\nprint([t for t in deps if deps[t] == []])',
      ["['a']"],
      'Só a não depende de ninguém.',
      [{ resposta: "['b']", feedback: 'b depende de a.' }],
      [],
      'python',
    ),
    mc(
      'O que é um DAG?',
      'Grafo dirigido sem ciclos',
      [
        ['Uma planilha', 'Não é planilha.'],
        ['Um tipo de banco', 'É uma estrutura, não um banco.'],
      ],
      'Dirigido e sem ciclo.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'deps = {"x": [], "y": ["x"], "z": ["x"]}\nprint(sorted([t for t in deps if "x" in deps[t]]))',
      ["['y', 'z']"],
      'y e z dependem de x.',
      [{ resposta: "['x']", feedback: 'x não depende de si.' }],
      [],
      'python',
    ),
    mc(
      'O que acontece se há um ciclo de dependências?',
      'Nenhuma ordem válida existe',
      [
        ['O orquestrador escolhe qualquer ordem', 'Seria uma ordem inválida.'],
        ['As tarefas rodam em paralelo', 'Dependem uma da outra.'],
      ],
      'Uma espera a outra.',
    ),
  ],
  desafio: programaPy(
    'Escreva ordem_execucao(deps): deps é um dicionário tarefa -> lista de tarefas das quais ela depende (todas as tarefas aparecem como chave). Devolva uma lista com uma ordem válida: a cada rodada, pegue as tarefas ainda não executadas cujas dependências já foram executadas, em ordem alfabética, e execute-as. Se houver ciclo (nenhuma tarefa disponível e ainda restam tarefas), devolva uma lista vazia.',
    'def ordem_execucao(deps):\n    # seu código aqui\n    pass\n',
    'def ordem_execucao(deps):\n    feitas = []\n    restantes = sorted(deps.keys())\n    while len(restantes) > 0:\n        prontas = []\n        for t in restantes:\n            ok = True\n            for d in deps[t]:\n                if d not in feitas:\n                    ok = False\n            if ok:\n                prontas.append(t)\n        if len(prontas) == 0:\n            return []\n        for t in prontas:\n            feitas.append(t)\n        novos = []\n        for t in restantes:\n            if t not in prontas:\n                novos.append(t)\n        restantes = novos\n    return feitas\n',
    'ordem_execucao',
    [
      {
        argumentos: [
          { carregar: ['validar'], validar: ['limpar'], limpar: ['extrair'], extrair: [] },
        ],
        esperado: ['extrair', 'limpar', 'validar', 'carregar'],
      },
      { argumentos: [{ a: [], b: [], c: ['a', 'b'] }], esperado: ['a', 'b', 'c'] },
      { argumentos: [{ a: ['b'], b: ['a'] }], esperado: [] },
      { argumentos: [{}], esperado: [] },
      { argumentos: [{ x: [] }], esperado: ['x'] },
      {
        argumentos: [{ d: ['b', 'c'], b: ['a'], c: ['a'], a: [] }],
        esperado: ['a', 'b', 'c', 'd'],
      },
    ],
    [
      'Mantenha listas de tarefas feitas e restantes.',
      'Em cada rodada, ache as tarefas cujas dependências estão todas em feitas.',
      'Se nenhuma estiver pronta e ainda restam tarefas, devolva [].',
    ],
    'É a ordenação topológica, base do agendamento em orquestradores como o Airflow.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['DAG', 'Grafo dirigido sem ciclos'],
        ['Orquestrador', 'Executa tarefas na ordem das dependências'],
        ['Backfill', 'Reprocessar períodos passados'],
        ['Ciclo', 'Dependência circular sem solução'],
      ],
      'Orquestração.',
    ),
    completar(
      'Complete: verificar se um item está em uma lista.',
      'if d ___ feitas:',
      [{ aceitas: ['in'], feedback: 'in testa a presença.' }],
      'Presença.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um pipeline de dados é modelado como um DAG.',
    modelo:
      'As tarefas dependem umas das outras, então formam um grafo dirigido. Não pode haver ciclos, senão nenhuma tarefa poderia começar. Com o DAG declarado, o orquestrador descobre a ordem, roda em paralelo o que for independente e reexecuta só o que falhou.',
    rubrica: [
      'Disse que há dependências entre tarefas',
      'Disse que ciclos impossibilitam a execução',
      'Mencionou paralelismo ou reexecutar só o que falhou',
    ],
  },
  resumo: [
    'Tarefas e dependências formam um DAG.',
    'Ordem topológica respeita as dependências.',
    'Ciclo = sem ordem válida.',
    'Orquestrador agenda, repete e alerta.',
  ],
  cards: [
    ['O que é um DAG?', 'Grafo dirigido sem ciclos.'],
    ['O que é um orquestrador?', 'Executa tarefas na ordem certa.'],
    ['O que é backfill?', 'Reprocessar o passado.'],
    ['O que um ciclo causa?', 'Nenhuma ordem válida.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de dados: grafos.',
      'Engenharia de software: automação de build.',
      'Infra: agendamento e monitoramento.',
    ],
    profissional: 'Orquestrar pipelines é o dia a dia de quem trabalha com engenharia de dados.',
  },
});
