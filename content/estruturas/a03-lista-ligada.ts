import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ed03 = montar({
  id: 'estruturas.m01.a03',
  titulo: 'Lista ligada',
  objetivo: 'Entender nós que apontam para o próximo e comparar a lista ligada com o array.',
  pre: ['estruturas.m01.a02'],
  min: 30,
  diag: mc(
    'Num array, para inserir um item no começo, o que acontece com os outros?',
    'Todos precisam andar uma posição',
    [
      ['Nada, eles ficam onde estão', 'As posições são contíguas; abrir espaço desloca todos.'],
      ['Só o último muda', 'O deslocamento começa no ponto de inserção e vai até o fim.'],
    ],
    'Pense nas posições 0, 1, 2…',
  ),
  simples: {
    titulo: 'Uma corrente de nós',
    texto:
      'Numa **lista ligada**, cada item é um **nó** com dois campos: o **valor** e a **referência para o próximo** nó. O último aponta para `null`.\n\n```\n{ valor: 10, proximo: { valor: 20, proximo: null } }\n```\n\nInserir no começo é só criar um nó que aponta para o antigo primeiro: **O(1)**. Em troca, achar o item de posição *k* exige andar da cabeça até lá: **O(n)**.',
    essencial:
      'Lista ligada: nós com valor e próximo. Inserir no começo é O(1); acessar por posição é O(n).',
    guiado:
      'Para percorrer:\n1. Comece na cabeça.\n2. Enquanto o nó atual não for null, use o valor.\n3. Vá para atual.proximo.\n4. Pare ao chegar em null.',
    tecnico:
      'Variações: **duplamente ligada** (cada nó tem anterior e próximo, permite andar nos dois sentidos) e **circular**. Vantagens: inserção/remoção O(1) quando se tem o nó; sem realocação. Desvantagens: sem acesso por índice, mais memória por ponteiro e pior uso de cache que arrays contíguos.',
  },
  analogia: {
    titulo: 'Caça ao tesouro',
    texto:
      'Cada pista diz onde está a próxima. Você só chega na pista 5 passando pelas 1 a 4. Para inserir uma pista nova no meio, basta mudar o que a anterior diz.',
    limites: 'Em memória real não há "pistas" soltas: são referências (ponteiros) para objetos.',
  },
  demo: {
    titulo: 'Montando e percorrendo',
    instrucoes: 'Execute e depois acrescente um nó com o valor 40 no fim.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const lista = { valor: 10, proximo: { valor: 20, proximo: { valor: 30, proximo: null } } };\nlet atual = lista;\nconst vistos = [];\nwhile (atual !== null) {\n  vistos.push(atual.valor);\n  atual = atual.proximo;\n}\nconsole.log(vistos.join(" -> "));',
    },
  },
  tecnica: {
    titulo: 'Array ou lista ligada?',
    texto:
      '**Array:** acesso por índice O(1), inserir no meio O(n), memória contígua.\n**Lista ligada:** inserir/remover no começo O(1), acesso por índice O(n), nós espalhados.\nNa prática, arrays vencem na maioria dos casos; a lista ligada brilha em filas e em estruturas que mudam muito nas pontas.',
  },
  diagrama: {
    titulo: 'Percorrer uma lista',
    nos: [
      { forma: 'inicio', texto: 'atual = cabeça' },
      { forma: 'decisao', texto: 'atual é null?' },
      { forma: 'passo', texto: 'Não: usar atual.valor e ir para atual.proximo' },
      { forma: 'fim', texto: 'Sim: terminou' },
    ],
    descricao: 'O laço termina quando o ponteiro chega a null.',
  },
  exemplo: {
    titulo: 'Inserir no começo',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'let cabeca = null;\nfunction inserirNoComeco(valor) {\n  cabeca = { valor, proximo: cabeca };\n}\ninserirNoComeco(3);\ninserirNoComeco(2);\ninserirNoComeco(1);',
    },
    comentarios: [
      { linha: 3, texto: 'O novo nó aponta para a antiga cabeça e vira a nova cabeça.' },
      { linha: 7, texto: 'Resultado: 1 -> 2 -> 3.' },
    ],
  },
  extra: {
    contexto:
      'Quando é preciso inserir e remover muito nas pontas, o custo de deslocar itens de um array pesa. A lista ligada troca esse custo por ponteiros.',
    fundamentos:
      '**Estrutura:** cada nó guarda um valor e a referência ao próximo; a lista guarda a cabeça (e, às vezes, a cauda).\n\n**Custos:** inserir no começo O(1); inserir no fim O(1) com ponteiro para a cauda; buscar por posição ou valor O(n).\n\n**Inverter:** troque o ponteiro de cada nó para o anterior, guardando o próximo antes de mexer (três variáveis: anterior, atual, próximo).\n\n**Armadilhas:** esquecer de tratar a lista vazia, perder a referência ao próximo antes de reapontar e criar ciclos sem querer.',
    casos:
      '**Caso 1: cache LRU.** Lista duplamente ligada mais tabela hash: mover um item para a frente é O(1).\n\n**Caso 2: editor de texto.** Cada linha como um nó facilita inserir e apagar linhas no meio.\n\n**Caso 3: fila.** A lista ligada resolve o dequeue em O(1) sem o custo do shift().',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const l = { valor: 1, proximo: { valor: 2, proximo: null } };\nconsole.log(l.proximo.valor);',
      ['2'],
      'l.proximo é o segundo nó, e o valor dele é 2.',
      [{ resposta: '1', feedback: 'l.valor é 1; l.proximo.valor é do nó seguinte.' }],
      [],
      'javascript',
    ),
    mc(
      'O que o último nó da lista aponta?',
      'null, indicando o fim',
      [
        ['Para o primeiro nó, sempre', 'Isso só ocorre na lista circular.'],
        ['Para si mesmo', 'Isso causaria um laço infinito.'],
      ],
      'null marca o fim do percurso.',
    ),
  ],
  indep: [
    mc(
      'Qual é o custo de acessar o 100º elemento de uma lista ligada?',
      'O(n): é preciso andar do início',
      [
        ['O(1), como no array', 'No array o índice leva direto ao item; na lista, não.'],
        ['O(log n)', 'Não há como pular nós.'],
      ],
      'Sem índice, só seguindo os ponteiros.',
    ),
    mc(
      'Em que caso a lista ligada costuma ser melhor que o array?',
      'Inserir e remover muito no começo',
      [
        ['Acessar itens por posição o tempo todo', 'Esse é o ponto forte do array.'],
        ['Guardar poucos números sem mexer neles', 'Aí o array é mais simples e rápido.'],
      ],
      'Mudar só ponteiros evita deslocar tudo.',
    ),
  ],
  desafio: programaJs(
    'Escreva inverter(valores): monte uma lista ligada com os valores (na ordem dada), inverta a lista trocando os ponteiros e devolva um array com os valores da lista invertida.',
    'function inverter(valores) {\n  // seu código aqui\n}',
    'function inverter(valores) {\n  let cabeca = null;\n  for (let i = valores.length - 1; i >= 0; i--) {\n    cabeca = { valor: valores[i], proximo: cabeca };\n  }\n  let anterior = null;\n  let atual = cabeca;\n  while (atual !== null) {\n    const proximo = atual.proximo;\n    atual.proximo = anterior;\n    anterior = atual;\n    atual = proximo;\n  }\n  const saida = [];\n  for (let n = anterior; n !== null; n = n.proximo) saida.push(n.valor);\n  return saida;\n}',
    'inverter',
    [
      { argumentos: [[1, 2, 3]], esperado: [3, 2, 1] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[5]], esperado: [5] },
      { argumentos: [[4, 4, 9]], esperado: [9, 4, 4] },
    ],
    [
      'Guarde o próximo antes de mexer no ponteiro.',
      'Use três variáveis: anterior, atual e proximo.',
    ],
    'Cada nó passa a apontar para o anterior; ao final, "anterior" é a nova cabeça.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Nó', 'Item com valor e referência ao próximo'],
        ['Cabeça', 'Primeiro nó da lista'],
        ['null', 'Marca o fim da lista'],
        ['Duplamente ligada', 'Cada nó também aponta para o anterior'],
      ],
      'Vocabulário básico de lista ligada.',
    ),
    completar(
      'Complete: andar para o próximo nó.',
      'atual = atual.___;',
      [{ aceitas: ['proximo'], feedback: 'O campo proximo guarda o nó seguinte.' }],
      'atual.proximo.',
    ),
  ],
  explique: {
    enunciado: 'Compare lista ligada e array em acesso por posição e em inserção no começo.',
    modelo:
      'No array, acessar por posição é O(1), mas inserir no começo é O(n) porque desloca os itens. Na lista ligada, inserir no começo é O(1), mas acessar por posição é O(n), pois é preciso seguir os ponteiros desde a cabeça.',
    rubrica: ['Acesso por posição nos dois', 'Inserção no começo nos dois', 'Citou custos'],
  },
  resumo: [
    'Nó = valor + próximo.',
    'Inserir no começo é O(1).',
    'Acessar por posição é O(n).',
    'Fim da lista = null.',
  ],
  cards: [
    ['O que é um nó?', 'Um item com valor e referência ao próximo.'],
    ['Custo de inserir no começo?', 'O(1).'],
    ['Custo de acessar o k-ésimo?', 'O(n).'],
    ['Lista duplamente ligada?', 'Nós com anterior e próximo.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos: ponteiros e memória dinâmica.',
      'POO: objetos que referenciam outros objetos.',
      'Sistemas Operacionais: listas de processos e de blocos livres.',
    ],
    profissional: 'Caches LRU e filas de alta performance usam listas ligadas por dentro.',
  },
});
