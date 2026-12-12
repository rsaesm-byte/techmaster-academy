import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ed04 = montar({
  id: 'estruturas.m01.a04',
  titulo: 'Árvore binária de busca',
  objetivo: 'Guardar valores em árvore ordenada e buscar em O(log n) quando ela está equilibrada.',
  pre: ['estruturas.m01.a03'],
  min: 35,
  diag: mc(
    'Na busca binária num vetor ordenado, o que se faz a cada passo?',
    'Compara com o meio e descarta metade',
    [
      ['Compara com todos os itens', 'Isso é a busca linear.'],
      ['Compara só com o último item', 'Não descartaria metade dos dados.'],
    ],
    'Descartar metade é o que dá o O(log n).',
  ),
  simples: {
    titulo: 'Menores à esquerda, maiores à direita',
    texto:
      'Uma **árvore binária** tem nós com até **dois filhos** (esquerda e direita). Na **árvore binária de busca (ABB)** vale a regra:\n\n- tudo à **esquerda** de um nó é **menor** que ele;\n- tudo à **direita** é **maior**.\n\nPara buscar, compare com o nó atual e vá para um lado só. Se a árvore estiver equilibrada, a altura é cerca de log₂ n: **O(log n)**.\n\nPercorrer em **ordem** (esquerda, nó, direita) devolve os valores **ordenados**.',
    essencial:
      'ABB: menores à esquerda, maiores à direita. Busca e inserção em O(log n) se equilibrada.',
    guiado:
      'Para inserir um valor:\n1. Comece na raiz.\n2. Se o valor for menor, vá para a esquerda; se maior, para a direita.\n3. Se o lugar estiver vazio, crie o nó ali.\n4. Valor igual: ignore (sem duplicados).',
    tecnico:
      'Terminologia: **raiz**, **folha**, **altura**, **subárvore**. No pior caso (inserir valores já ordenados) a ABB vira uma "lista" e a busca cai para O(n); árvores **AVL** e **rubro-negras** se auto-balanceiam. Percursos: **em ordem**, **pré-ordem**, **pós-ordem** (profundidade) e **em largura** (usa fila). Bancos de dados usam **B-trees**, parentes das ABBs, em índices.',
  },
  analogia: {
    titulo: 'Jogo de adivinhar o número',
    texto:
      'Pensei num número de 1 a 100. Você pergunta "é maior que 50?" e descarta metade. Cada nó da árvore é uma dessas perguntas.',
    limites:
      'Se as perguntas forem mal escolhidas (árvore torta), você descarta pouco a cada passo.',
  },
  demo: {
    titulo: 'Inserindo e lendo em ordem',
    instrucoes: 'Execute: os valores saem ordenados. Mude a ordem de inserção e veja o resultado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function inserir(no, v) {\n  if (no === null) return { v, e: null, d: null };\n  if (v < no.v) no.e = inserir(no.e, v);\n  else if (v > no.v) no.d = inserir(no.d, v);\n  return no;\n}\nfunction emOrdem(no, saida = []) {\n  if (no === null) return saida;\n  emOrdem(no.e, saida);\n  saida.push(no.v);\n  emOrdem(no.d, saida);\n  return saida;\n}\nlet raiz = null;\nfor (const v of [8, 3, 10, 1, 6, 14]) raiz = inserir(raiz, v);\nconsole.log(emOrdem(raiz).join(", "));',
    },
  },
  tecnica: {
    titulo: 'Quando a árvore fica torta',
    texto:
      'Inserir 1, 2, 3, 4, 5 nessa ordem cria uma árvore só com filhos à direita: altura n e busca O(n). Por isso estruturas reais embaralham, rebalanceiam (AVL, rubro-negra) ou usam B-trees.',
  },
  diagrama: {
    titulo: 'Buscar um valor',
    nos: [
      { forma: 'inicio', texto: 'Comece na raiz' },
      { forma: 'decisao', texto: 'O valor é igual ao do nó?' },
      { forma: 'passo', texto: 'Não: menor, vá à esquerda; maior, vá à direita' },
      { forma: 'fim', texto: 'Sim: achou. Chegou a vazio: não existe' },
    ],
    descricao: 'Cada comparação descarta uma subárvore inteira.',
  },
  exemplo: {
    titulo: 'Buscar numa ABB',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function buscar(no, v) {\n  if (no === null) return false;\n  if (v === no.v) return true;\n  return v < no.v ? buscar(no.e, v) : buscar(no.d, v);\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Chegou a um lugar vazio: o valor não está na árvore.' },
      { linha: 4, texto: 'Vai só para um lado: é daí que vem o O(log n).' },
    ],
  },
  extra: {
    contexto:
      'Árvores guardam dados de forma hierárquica e, quando ordenadas, permitem busca rápida sem precisar ordenar tudo toda vez.',
    fundamentos:
      '**Invariante:** para todo nó, a subárvore esquerda tem valores menores e a direita, maiores. Inserção e busca seguem o mesmo caminho: comparar e descer.\n\n**Altura:** é o que decide o custo. Equilibrada: cerca de log₂ n. Degenerada: n.\n\n**Percursos:** em ordem (E, N, D) dá os valores ordenados; pré-ordem (N, E, D) serve para copiar a árvore; pós-ordem (E, D, N) serve para apagar; em largura usa uma fila.\n\n**Auto-balanceadas:** AVL e rubro-negra giram nós após inserções para manter a altura baixa. Bancos de dados usam B-trees, que têm muitos filhos por nó para reduzir leituras de disco.',
    casos:
      '**Caso 1: dados já ordenados.** Inserir 1, 2, 3, 4, 5 cria uma árvore reta de altura 5: busca O(n).\n\n**Caso 2: índice de banco.** Procurar um cliente por id passa por poucos nós, não pela tabela toda.\n\n**Caso 3: sistema de arquivos.** Pastas e arquivos formam uma árvore, embora nem sempre ordenada.',
  },
  guiado: [
    prever(
      'Em ordem, o que a árvore com raiz 5, esquerda 2 e direita 9 devolve?',
      'raiz: 5\nesquerda: 2\ndireita: 9\nem ordem = esquerda, raiz, direita',
      ['2, 5, 9', '2 5 9', '2,5,9'],
      'Em ordem visita esquerda, raiz e direita: 2, 5, 9.',
      [{ resposta: '5, 2, 9', feedback: 'Isso é pré-ordem (raiz primeiro).' }],
    ),
    mc(
      'Numa ABB, onde fica um valor menor que a raiz?',
      'Na subárvore da esquerda',
      [
        ['Na subárvore da direita', 'A direita guarda os maiores.'],
        ['Em qualquer lado', 'A regra da ABB fixa o lado.'],
      ],
      'Menores à esquerda, maiores à direita.',
    ),
  ],
  indep: [
    mc(
      'Qual é o pior caso de busca numa ABB?',
      'O(n), quando a árvore degenera numa "lista"',
      [
        ['Sempre O(log n)', 'Só se estiver equilibrada.'],
        ['O(1)', 'Só se o valor estiver na raiz.'],
      ],
      'Inserir valores já ordenados deixa a árvore torta.',
    ),
    mc(
      'O que o percurso em ordem de uma ABB devolve?',
      'Os valores em ordem crescente',
      [
        ['Os valores na ordem de inserção', 'A árvore não guarda a ordem de inserção.'],
        ['Os valores em ordem decrescente', 'Seria o percurso direita, nó, esquerda.'],
      ],
      'Esquerda, nó, direita: do menor para o maior.',
    ),
  ],
  desafio: programaJs(
    'Escreva alturaABB(valores): insira os valores, na ordem dada, numa árvore binária de busca (ignore repetidos) e devolva a altura, contando nós no maior caminho da raiz a uma folha. Árvore vazia tem altura 0.',
    'function alturaABB(valores) {\n  // seu código aqui\n}',
    'function alturaABB(valores) {\n  function inserir(no, v) {\n    if (no === null) return { v, e: null, d: null };\n    if (v < no.v) no.e = inserir(no.e, v);\n    else if (v > no.v) no.d = inserir(no.d, v);\n    return no;\n  }\n  function altura(no) {\n    if (no === null) return 0;\n    return 1 + Math.max(altura(no.e), altura(no.d));\n  }\n  let raiz = null;\n  for (const v of valores) raiz = inserir(raiz, v);\n  return altura(raiz);\n}',
    'alturaABB',
    [
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[5]], esperado: 1 },
      { argumentos: [[5, 3, 8]], esperado: 2 },
      { argumentos: [[1, 2, 3, 4]], esperado: 4 },
      { argumentos: [[4, 2, 6, 1, 3, 5, 7]], esperado: 3 },
      { argumentos: [[3, 3, 3]], esperado: 1 },
    ],
    [
      'Use recursão para inserir e para medir a altura.',
      'altura(nó) = 1 + maior altura entre os filhos.',
    ],
    'Os mesmos valores em outra ordem dão alturas diferentes: veja [1,2,3,4] contra [4,2,6,...].',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Raiz', 'Nó do topo da árvore'],
        ['Folha', 'Nó sem filhos'],
        ['Altura', 'Tamanho do maior caminho da raiz a uma folha'],
        ['Em ordem', 'Esquerda, nó, direita'],
      ],
      'Vocabulário de árvores.',
    ),
    completar(
      'Complete: valor menor que o nó vai para a ___.',
      'if (v < no.v) no = no.___;',
      [{ aceitas: ['e', 'esquerda'], feedback: 'Menores ficam à esquerda (no.e no código).' }],
      'Menores à esquerda.',
    ),
  ],
  explique: {
    enunciado:
      'Explique a regra de uma árvore binária de busca e por que a busca pode ser O(log n).',
    modelo:
      'Em uma ABB, tudo à esquerda de um nó é menor e tudo à direita é maior. A cada comparação descarta-se uma subárvore inteira, então, se a árvore estiver equilibrada, a altura é cerca de log n e a busca é O(log n). Se ela degenerar, vira O(n).',
    rubrica: [
      'Enunciou a regra esquerda/direita',
      'Explicou o descarte de metade',
      'Citou o caso torta/pior',
    ],
  },
  resumo: [
    'ABB: menores à esquerda, maiores à direita.',
    'Equilibrada: busca O(log n).',
    'Torta: pode virar O(n).',
    'Em ordem devolve os valores ordenados.',
  ],
  cards: [
    ['Regra da ABB?', 'Esquerda menor, direita maior.'],
    ['Busca numa ABB equilibrada?', 'O(log n).'],
    ['Pior caso?', 'O(n), árvore degenerada.'],
    ['Percurso em ordem?', 'Esquerda, nó, direita: valores ordenados.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: índices em B-tree.',
      'Inteligência Artificial: árvores de decisão.',
      'Fundamentos: sistemas de arquivos em forma de árvore.',
    ],
    profissional: 'Mapas ordenados (TreeMap), índices de banco e o DOM da web são árvores.',
  },
});
