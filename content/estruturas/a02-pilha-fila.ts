import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ed02 = montar({
  id: 'estruturas.m01.a02',
  titulo: 'Pilha e fila',
  objetivo: 'Usar pilha (LIFO) e fila (FIFO) e saber quando cada uma resolve o problema.',
  pre: ['estruturas.m01.a01'],
  min: 30,
  diag: mc(
    'Numa fila de banco, quem é atendido primeiro?',
    'Quem chegou primeiro',
    [
      ['Quem chegou por último', 'Isso é o comportamento de uma pilha, não de uma fila.'],
      ['Quem tem o menor número', 'A fila não ordena por valor, só por chegada.'],
    ],
    'Primeiro a entrar, primeiro a sair.',
  ),
  simples: {
    titulo: 'Duas regras de entrada e saída',
    texto:
      '**Pilha (LIFO)**: o último a entrar é o primeiro a sair. Operações: `push` (empilhar), `pop` (desempilhar), `peek` (espiar o topo).\n\n**Fila (FIFO)**: o primeiro a entrar é o primeiro a sair. Operações: `enqueue` (entrar), `dequeue` (sair).\n\nNo JavaScript, um array serve para as duas: `push`/`pop` para a pilha; `push`/`shift` para a fila.',
    essencial: 'Pilha: último a entrar sai primeiro. Fila: primeiro a entrar sai primeiro.',
    guiado:
      'Para escolher:\n1. Precisa desfazer na ordem inversa (voltar, desfazer)? Pilha.\n2. Precisa atender na ordem de chegada (tarefas, chamados)? Fila.\n3. Só mexe numa ponta (topo)? Pilha.\n4. Entra por uma ponta e sai pela outra? Fila.',
    tecnico:
      'Pilha e fila são **tipos abstratos de dados**: definem as operações, não a implementação. A pilha de chamadas de funções é uma pilha real. Em arrays, `shift()` custa O(n) porque reindexa; uma fila eficiente usa lista ligada ou dois índices (fila circular), com enqueue e dequeue em O(1).',
  },
  analogia: {
    titulo: 'Pratos e fila de caixa',
    texto:
      'Pratos empilhados: você pega o de cima, o último que foi posto (pilha). Fila do caixa: quem chegou antes passa antes (fila).',
    limites: 'Numa fila real as pessoas desistem no meio; na estrutura, só sai por uma ponta.',
  },
  demo: {
    titulo: 'Pilha contra fila',
    instrucoes: 'Execute: os mesmos itens saem em ordem inversa na pilha. Troque os itens.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = ["A", "B", "C"];\nconst pilha = [];\nconst fila = [];\nfor (const x of itens) {\n  pilha.push(x);\n  fila.push(x);\n}\nconsole.log("pilha:", pilha.pop(), pilha.pop(), pilha.pop());\nconsole.log("fila:", fila.shift(), fila.shift(), fila.shift());',
    },
  },
  tecnica: {
    titulo: 'Usos clássicos',
    texto:
      '**Pilha:** desfazer/refazer, histórico do navegador, pilha de chamadas, conferir parênteses, avaliar expressões.\n**Fila:** impressão, tarefas em segundo plano, mensagens (filas de mensageria), busca em largura em grafos.',
  },
  diagrama: {
    titulo: 'Pilha ou fila?',
    nos: [
      { forma: 'inicio', texto: 'Qual item deve sair primeiro?' },
      { forma: 'decisao', texto: 'O mais recente?' },
      { forma: 'passo', texto: 'Sim: pilha (LIFO)' },
      { forma: 'fim', texto: 'Não, o mais antigo: fila (FIFO)' },
    ],
    descricao: 'A pergunta é só: quem sai primeiro, o mais novo ou o mais velho?',
  },
  exemplo: {
    titulo: 'Fila de chamados',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const fila = [];\nfila.push("chamado 101");\nfila.push("chamado 102");\nconst proximo = fila.shift();\nconsole.log(proximo);',
    },
    comentarios: [
      { linha: 2, texto: 'Entra no fim da fila.' },
      { linha: 4, texto: 'Sai do começo: o mais antigo.' },
    ],
  },
  extra: {
    contexto:
      'Pilhas e filas aparecem em todo lugar: desfazer, histórico, impressão, mensagens. Elas diferem apenas pela regra de saída.',
    fundamentos:
      '**Operações e custos:** push, pop e peek da pilha são O(1). A fila ideal também tem enqueue e dequeue em O(1); com array e shift() o dequeue vira O(n).\n\n**Fila circular:** usa um vetor fixo e dois índices (início e fim) que dão a volta, sem deslocar itens.\n\n**Pilha de chamadas:** cada chamada de função empilha um quadro; recursão sem fim estoura a pilha (stack overflow).\n\n**Variações:** deque (as duas pontas) e fila de prioridade (sai o de maior prioridade, não o mais antigo).',
    casos:
      '**Caso 1: parênteses.** Um compilador confere chaves e parênteses com uma pilha.\n\n**Caso 2: histórico do navegador.** Voltar desempilha; abrir uma página nova empilha.\n\n**Caso 3: fila de impressão.** O primeiro documento enviado é impresso primeiro.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const p = [];\np.push(1);\np.push(2);\np.push(3);\np.pop();\nconsole.log(p.pop());',
      ['2'],
      'O primeiro pop remove o 3; o segundo devolve o 2.',
      [{ resposta: '3', feedback: 'O 3 já saiu no primeiro pop.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual estrutura combina com "desfazer" num editor de texto?',
      'Pilha',
      [
        ['Fila', 'A fila desfaria a ação mais antiga primeiro.'],
        ['Nenhuma: não dá para desfazer', 'A pilha de ações resolve exatamente isso.'],
      ],
      'O último que você fez é o primeiro a ser desfeito.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const f = [];\nf.push("a");\nf.push("b");\nf.push("c");\nf.shift();\nconsole.log(f.shift());',
      ['b'],
      'O shift remove "a" e depois devolve "b".',
      [{ resposta: 'c', feedback: 'Fila tira do começo, não do fim.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que usar shift() num array grande como fila pode ficar lento?',
      'Ele reindexa os itens restantes, custo O(n)',
      [
        ['Ele apaga o array inteiro', 'Só remove o primeiro item.'],
        ['Porque arrays não aceitam shift', 'Aceitam, mas o custo é alto.'],
      ],
      'Uma fila circular ou lista ligada evita esse custo.',
    ),
  ],
  desafio: programaJs(
    'Escreva balanceado(texto): devolve true se todos os parênteses ( ), colchetes [ ] e chaves { } estão fechados na ordem certa. Ignore os outros caracteres. Use uma pilha.',
    'function balanceado(texto) {\n  // seu código aqui\n}',
    'function balanceado(texto) {\n  const pares = { ")": "(", "]": "[", "}": "{" };\n  const pilha = [];\n  for (const c of texto) {\n    if ("([{".includes(c)) pilha.push(c);\n    else if (c in pares) {\n      if (pilha.pop() !== pares[c]) return false;\n    }\n  }\n  return pilha.length === 0;\n}',
    'balanceado',
    [
      { argumentos: ['(a[b]{c})'], esperado: true },
      { argumentos: ['(]'], esperado: false },
      { argumentos: ['(('], esperado: false },
      { argumentos: [''], esperado: true },
      { argumentos: [')('], esperado: false },
    ],
    [
      'Empilhe cada abertura.',
      'Ao ver um fechamento, desempilhe e compare.',
      'No fim a pilha deve estar vazia.',
    ],
    'Cada fechamento precisa casar com a abertura mais recente: isso é exatamente o LIFO.',
  ),
  rec: [
    associar(
      'Associe a estrutura ao uso.',
      [
        ['Pilha', 'Desfazer ações'],
        ['Fila', 'Atender chamados por ordem de chegada'],
        ['LIFO', 'Último a entrar, primeiro a sair'],
        ['FIFO', 'Primeiro a entrar, primeiro a sair'],
      ],
      'A regra de saída define a estrutura.',
    ),
    completar(
      'Complete: para tirar o item do topo da pilha use ___().',
      'const topo = pilha.___();',
      [{ aceitas: ['pop'], feedback: 'pop remove e devolve o último item.' }],
      'pop desempilha.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre pilha e fila e dê um uso real de cada uma.',
    modelo:
      'Na pilha o último a entrar é o primeiro a sair (LIFO), como no desfazer de um editor. Na fila o primeiro a entrar é o primeiro a sair (FIFO), como numa fila de chamados.',
    rubrica: ['Explicou LIFO', 'Explicou FIFO', 'Deu um exemplo de cada'],
  },
  resumo: [
    'Pilha: LIFO, push e pop.',
    'Fila: FIFO, enqueue e dequeue.',
    'Pilha para desfazer e conferir pares.',
    'Fila para atender na ordem de chegada.',
  ],
  cards: [
    ['O que é LIFO?', 'Último a entrar, primeiro a sair (pilha).'],
    ['O que é FIFO?', 'Primeiro a entrar, primeiro a sair (fila).'],
    ['Operações da pilha?', 'push, pop e peek.'],
    ['Onde há uma pilha escondida?', 'Na pilha de chamadas de funções.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: filas de pacotes em roteadores.',
      'Engenharia de Software: filas de mensagens entre serviços.',
      'Fundamentos: a pilha de chamadas e o estouro de pilha (stack overflow).',
    ],
    profissional:
      'Filas de tarefas (RabbitMQ, SQS) e histórico de navegação são pilhas e filas em produção.',
  },
});
