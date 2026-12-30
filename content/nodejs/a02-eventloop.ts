import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const nd02 = montar({
  id: 'nodejs.m01.a02',
  titulo: 'Assíncrono no Node: event loop, callbacks, Promises e async/await',
  objetivo:
    'Entender por que o Node faz muita coisa com uma única thread, como o event loop ordena as tarefas e como usar Promises e async/await.',
  pre: ['nodejs.m01.a01', 'javascript.m01.a01'],
  min: 45,
  diag: mc(
    'O que acontece quando o Node espera uma resposta do disco ou da rede?',
    'Ele continua atendendo outras tarefas e volta quando a resposta chegar',
    [
      ['Tudo fica parado até terminar', 'Isso só acontece com código síncrono.'],
      ['Ele cria um programa novo para cada espera', 'O Node usa um único laço de eventos.'],
    ],
    'Operações de I/O não bloqueiam o laço.',
    0,
  ),
  simples: {
    titulo: 'Um garçom que não fica parado esperando',
    texto:
      'O Node executa o seu código em **uma thread só**. Para não ficar parado esperando disco, rede ou banco, ele pede o trabalho ao sistema e segue em frente. Quando a resposta chega, o **event loop** (laço de eventos) chama a função que você deixou preparada.\n\nHá três formas de lidar com isso: **callback** (uma função chamada ao final), **Promise** (um valor que chega depois) e **async/await**, que deixa o código com cara de síncrono.\n\nA ordem importa: primeiro roda todo o código síncrono; depois as **microtarefas** (`.then`, `await`); só então as **macrotarefas** (`setTimeout`, I/O).',
    essencial:
      'Uma thread, event loop: sincrono primeiro, depois microtarefas (Promises), depois macrotarefas (timers e I/O).',
    guiado:
      'Ao ler código assíncrono:\n1. Marque o que é síncrono: roda já.\n2. Marque Promises e await: microtarefas.\n3. Marque setTimeout e I/O: macrotarefas.\n4. A ordem de execução é nessa sequência.',
    tecnico:
      'Como há uma thread só, uma conta pesada (um laço enorme) **bloqueia** o laço e trava todas as requisições: tarefas de CPU devem ir para `worker_threads` ou outro serviço. `await` só pode ser usado dentro de uma função `async`, e erros de uma Promise se tratam com `try/catch` (ou `.catch`). Use `Promise.all` para rodar várias operações em paralelo e esperar todas. Uma Promise rejeitada sem tratamento pode derrubar o processo nas versões atuais do Node.',
  },
  analogia: {
    titulo: 'Garçom atento',
    texto:
      'Um garçom leva o pedido à cozinha e atende outras mesas enquanto o prato fica pronto. Quando a cozinha avisa, ele entrega. Se ele parasse na cozinha esperando, o salão inteiro ficaria sem atendimento.',
    limites:
      'Um garçom só consegue atender bem se nenhuma tarefa dele for demorada; no Node, uma conta pesada trava todo mundo.',
  },
  demo: {
    titulo: 'A ordem do event loop',
    instrucoes: 'Execute: sincrono, depois microtarefas, depois macrotarefas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const tarefas = [\n  { nome: "timer", tipo: "macro" },\n  { nome: "promise", tipo: "micro" },\n  { nome: "log", tipo: "sync" },\n];\nconst peso = { sync: 0, micro: 1, macro: 2 };\nconst ordem = [...tarefas].sort((a, b) => peso[a.tipo] - peso[b.tipo]);\nconsole.log(ordem.map((t) => t.nome).join(" > "));',
    },
  },
  tecnica: {
    titulo: 'Não bloqueie o laço',
    texto:
      'Evite funções síncronas pesadas (como fs.readFileSync grande) no meio de uma requisição e mova contas longas para fora do processo principal.',
  },
  diagrama: {
    titulo: 'Ordem de execução',
    nos: [
      { forma: 'inicio', texto: 'Código síncrono roda inteiro' },
      { forma: 'passo', texto: 'Microtarefas: .then e await' },
      { forma: 'passo', texto: 'Macrotarefas: setTimeout e I/O' },
      { forma: 'fim', texto: 'O laço repete enquanto houver trabalho' },
    ],
    descricao: 'Cada volta do laço segue essa fila.',
  },
  exemplo: {
    titulo: 'async/await com erro tratado',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'async function carregarCliente(id) {\n  try {\n    const resposta = await fetch(`/clientes/${id}`);\n    if (!resposta.ok) throw new Error("não encontrado");\n    return await resposta.json();\n  } catch (erro) {\n    console.error("falhou:", erro.message);\n    return null;\n  }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'async permite usar await dentro da função.' },
      { linha: 3, texto: 'await espera o resultado sem travar o laço.' },
      { linha: 4, texto: 'throw cai no catch.' },
      { linha: 8, texto: 'Erros assíncronos se tratam com try/catch.' },
    ],
  },
  extra: {
    contexto:
      'Quase todo código Node de verdade é assíncrono: lê arquivos, chama APIs e consulta bancos. Entender a ordem evita bugs difíceis de achar.',
    fundamentos:
      '**Event loop:** o laço que despacha as tarefas.\n\n**Promise:** valor que chega depois.\n\n**async/await:** sintaxe para esperar Promises.\n\n**Microtarefa x macrotarefa:** duas filas, com prioridade diferente.',
    casos:
      '**Caso 1: duas consultas independentes.** Promise.all.\n\n**Caso 2: erro de rede.** try/catch.\n\n**Caso 3: relatório pesado.** Mover para outro processo.',
  },
  guiado: [
    mc(
      'Qual roda primeiro: um .then de Promise ou um setTimeout de 0 ms?',
      'O .then',
      [
        ['O setTimeout', 'Timers são macrotarefas e esperam as microtarefas.'],
        ['Os dois ao mesmo tempo', 'Há uma thread só.'],
      ],
      'Microtarefas antes das macrotarefas.',
      0,
    ),
    mc(
      'Para que serve Promise.all?',
      'Rodar várias operações em paralelo e esperar todas terminarem',
      [
        ['Cancelar uma Promise', 'Promise.all não cancela.'],
        ['Transformar código assíncrono em síncrono', 'Continua assíncrono.'],
      ],
      'Paralelismo de I/O.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a ordem impressa?',
      'const ordem = [];\nordem.push("A");\nPromise.resolve().then(() => ordem.push("B"));\nordem.push("C");\nconsole.log(ordem.join(""));',
      ['AC'],
      'Quando o log roda, o .then ainda não executou: só imprime "AC".',
      [
        {
          resposta: 'ABC',
          feedback: 'O .then só roda depois do código síncrono terminar, e o log está dentro dele.',
        },
      ],
      [],
      'javascript',
    ),
    mc(
      'Por que um laço de 5 segundos trava uma API Node?',
      'Porque o código roda em uma thread só e o laço a ocupa',
      [
        ['Porque o Node não suporta laços', 'Suporta; o problema é o bloqueio.'],
        ['Porque o npm fica lento', 'Não tem relação com o npm.'],
      ],
      'Thread única.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva ordemExecucao(tarefas): cada tarefa é { nome, tipo } com tipo "sync", "micro" ou "macro". Devolva a lista dos nomes na ordem em que o event loop executa: primeiro todas as "sync", depois as "micro", depois as "macro". Dentro de cada tipo, mantenha a ordem original.',
    'function ordemExecucao(tarefas) {\n  // seu código aqui\n}\n',
    'function ordemExecucao(tarefas) {\n  const saida = [];\n  for (const tipo of ["sync", "micro", "macro"]) {\n    for (const t of tarefas) if (t.tipo === tipo) saida.push(t.nome);\n  }\n  return saida;\n}\n',
    'ordemExecucao',
    [
      {
        argumentos: [
          [
            { nome: 'timer', tipo: 'macro' },
            { nome: 'promise', tipo: 'micro' },
            { nome: 'log', tipo: 'sync' },
          ],
        ],
        esperado: ['log', 'promise', 'timer'],
      },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'a', tipo: 'micro' },
            { nome: 'b', tipo: 'micro' },
            { nome: 'c', tipo: 'sync' },
            { nome: 'd', tipo: 'macro' },
            { nome: 'e', tipo: 'sync' },
          ],
        ],
        esperado: ['c', 'e', 'a', 'b', 'd'],
      },
      { argumentos: [[{ nome: 'x', tipo: 'macro' }]], esperado: ['x'] },
    ],
    [
      'Percorra os tipos na ordem sync, micro, macro.',
      'Para cada tipo, passe pela lista e guarde os nomes que combinam.',
      'A ordem original dentro do tipo se mantém.',
    ],
    'É um modelo simplificado do event loop do Node.',
  ),
  rec: [
    associar(
      'Associe o item à fila ou ao momento.',
      [
        ['console.log direto', 'Código síncrono'],
        ['.then de Promise', 'Microtarefa'],
        ['setTimeout', 'Macrotarefa'],
        ['await', 'Espera sem bloquear o laço'],
      ],
      'Ordem do event loop.',
    ),
    completar(
      'Complete: esperar o resultado de uma Promise.',
      'const dados = ___ buscar();',
      [{ aceitas: ['await'] }],
      'await dentro de uma função async.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o Node consegue atender muitas requisições com uma thread só.',
    modelo:
      'Porque a maior parte do tempo de uma API é espera por rede, disco ou banco. O Node pede o trabalho ao sistema, continua atendendo outras requisições e, quando a resposta chega, o event loop executa a função preparada. Só código que usa muita CPU atrapalha, pois ocupa a thread.',
    rubrica: [
      'Citou espera de I/O',
      'Citou o event loop ou callbacks',
      'Mencionou o limite de tarefas pesadas de CPU',
    ],
  },
  resumo: [
    'Uma thread e um event loop.',
    'Ordem: síncrono, microtarefas, macrotarefas.',
    'async/await melhora a leitura das Promises.',
    'Não bloqueie o laço com contas pesadas.',
  ],
  cards: [
    ['O que é o event loop?', 'O laço que despacha tarefas quando as respostas chegam.'],
    ['O que é uma Promise?', 'Um valor que será entregue depois.'],
    ['Para que serve Promise.all?', 'Esperar várias Promises em paralelo.'],
    ['Por que não bloquear o laço?', 'Trava todas as requisições.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: funções e Promises.',
      'Sistemas Operacionais: threads e I/O.',
      'Redes: chamadas HTTP demoradas.',
    ],
    profissional: 'Código assíncrono correto é o dia a dia de qualquer serviço Node.',
  },
});
