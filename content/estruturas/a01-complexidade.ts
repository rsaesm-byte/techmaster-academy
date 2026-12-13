import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ed01 = montar({
  id: 'estruturas.m01.a01',
  titulo: 'Quanto custa um algoritmo? (Big-O)',
  objetivo: 'Comparar algoritmos pelo jeito como o trabalho cresce quando os dados crescem.',
  pre: ['logica.m02.a03'],
  min: 30,
  diag: mc(
    'Achar um nome numa lista de 1.000 nomes leva 1.000 passos no pior caso. Com 2.000 nomes, quantos passos no pior caso?',
    '2.000: o trabalho cresce junto com a lista',
    [
      ['1.000, porque o algoritmo é o mesmo', 'O algoritmo é o mesmo, mas ele olha mais nomes.'],
      [
        '4.000, porque dobrar os dados dobra duas vezes',
        'Aqui o custo cresce em proporção direta, não ao quadrado.',
      ],
    ],
    'Pense em quantos nomes precisam ser olhados.',
  ),
  simples: {
    titulo: 'Medir o crescimento, não os segundos',
    texto:
      'Tempo em segundos muda de computador para computador. Por isso medimos **quantos passos** o algoritmo dá em função do tamanho **n** da entrada.\n\n- **O(1)**: constante. Pegar o primeiro item.\n- **O(log n)**: cresce devagar. Busca binária.\n- **O(n)**: proporcional. Percorrer a lista uma vez.\n- **O(n²)**: quadrático. Comparar todos com todos (dois laços aninhados).\n\nO **Big-O** descreve o **pior caso** e ignora constantes: 3n e n são ambos O(n).',
    essencial: 'Big-O diz como o número de passos cresce com n. O(1) < O(log n) < O(n) < O(n²).',
    guiado:
      'Para classificar:\n1. Ache o laço que percorre os dados.\n2. Um laço sobre n itens: O(n).\n3. Laço dentro de laço: O(n²).\n4. Sem laço, só contas fixas: O(1).\n5. Se a cada passo o problema cai pela metade: O(log n).',
    tecnico:
      'A notação assintótica O(f(n)) limita superiormente o crescimento do custo. Ω é o limite inferior e Θ o limite justo. Custo de **tempo** e de **espaço** (memória) são analisados separadamente. Complexidade **amortizada** olha o custo médio de uma sequência de operações (ex.: append em array dinâmico).',
  },
  analogia: {
    titulo: 'Procurar um nome na lista telefônica',
    texto:
      'Ler a lista inteira do início é O(n): com o dobro de páginas, o dobro do trabalho. Abrir no meio e descartar metade a cada vez é O(log n): dobrar a lista custa só mais um passo.',
    limites: 'A analogia supõe a lista em ordem; sem ordem, não dá para descartar metade.',
  },
  demo: {
    titulo: 'Contando passos',
    instrucoes:
      'Execute e veja os passos crescerem. Troque n por 20 e compare linear e quadrático.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const n = 10;\nlet linear = 0;\nfor (let i = 0; i < n; i++) linear++;\nlet quadratico = 0;\nfor (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) quadratico++;\n}\nconsole.log("n =", n);\nconsole.log("linear:", linear);\nconsole.log("quadrático:", quadratico);',
    },
  },
  tecnica: {
    titulo: 'Lendo o custo no código',
    texto:
      '**Sequência:** soma os custos, vale o maior.\n**Laços aninhados:** multiplica.\n**Chamada de função:** inclui o custo da função.\n**Pior, melhor e médio caso:** Big-O costuma falar do pior.',
  },
  diagrama: {
    titulo: 'Classificando um trecho de código',
    nos: [
      { forma: 'inicio', texto: 'Olhe o trecho de código' },
      { forma: 'decisao', texto: 'Há laço sobre os dados?' },
      { forma: 'passo', texto: 'Sim: um laço é O(n); laço dentro de laço é O(n²)' },
      { forma: 'fim', texto: 'Não: O(1)' },
    ],
    descricao: 'Conte os laços que dependem de n.',
  },
  exemplo: {
    titulo: 'Tem duplicado?',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function temDuplicadoLento(v) {\n  for (let i = 0; i < v.length; i++) {\n    for (let j = i + 1; j < v.length; j++) {\n      if (v[i] === v[j]) return true;\n    }\n  }\n  return false;\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Laço externo: n voltas.' },
      { linha: 3, texto: 'Laço interno dentro do externo: O(n²) no total.' },
    ],
  },
  extra: {
    contexto:
      'Dois programas que dão a mesma resposta podem ter custos muito diferentes quando os dados crescem. Big-O é a linguagem para discutir isso.',
    fundamentos:
      '**Classes comuns:** O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ). Em n = 1.000.000, O(n) faz um milhão de passos; O(n²) faria um trilhão.\n\n**Como analisar:** conte os laços que dependem de n; laços aninhados multiplicam, sequências somam e vale o maior termo.\n\n**Tempo x memória:** muitas vezes se troca um pelo outro. O Set do desafio gasta memória extra para ganhar velocidade.\n\n**Cuidado:** Big-O ignora constantes; para n pequeno, um algoritmo "pior" pode ser mais rápido.',
    casos:
      '**Caso 1: duplicados.** Dois laços: 10.000 itens fazem cerca de 50 milhões de comparações. Com Set: 10.000 passos.\n\n**Caso 2: busca em lista telefônica.** Linear: 1.000.000 de nomes, até 1.000.000 de passos. Binária: cerca de 20.\n\n**Caso 3: site que fica lento com mais usuários.** Um laço O(n²) escondido numa consulta explica a lentidão.',
  },
  guiado: [
    prever(
      'Quantas vezes o console.log roda?',
      'let c = 0;\nfor (let i = 0; i < 4; i++) {\n  for (let j = 0; j < 3; j++) {\n    c++;\n  }\n}\nconsole.log(c);',
      ['12'],
      'Laços aninhados multiplicam: 4 × 3 = 12.',
      [{ resposta: '7', feedback: 'Aninhados multiplicam, não somam.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é a complexidade de ler o primeiro item de um vetor?',
      'O(1)',
      [
        ['O(n)', 'Não é preciso percorrer nada.'],
        ['O(log n)', 'Não há divisão do problema aqui.'],
      ],
      'Acesso por posição leva o mesmo tempo em qualquer tamanho.',
    ),
  ],
  indep: [
    mc(
      'Um algoritmo faz 5n + 20 passos. Em Big-O ele é:',
      'O(n)',
      [
        ['O(5n)', 'Big-O descarta constantes.'],
        ['O(n + 20)', 'Termos menores e constantes saem.'],
      ],
      'Só o termo que mais cresce importa.',
    ),
    mc(
      'Dobrando n, um algoritmo O(n²) faz aproximadamente:',
      '4 vezes mais passos',
      [
        ['2 vezes mais passos', 'Isso seria O(n).'],
        ['O mesmo número de passos', 'Isso seria O(1).'],
      ],
      '(2n)² = 4n².',
    ),
  ],
  desafio: programaJs(
    'Escreva temDuplicado(v): devolve true se algum valor aparece mais de uma vez no vetor. Faça em O(n) usando um Set (não use dois laços).',
    'function temDuplicado(v) {\n  // seu código aqui\n}',
    'function temDuplicado(v) {\n  const vistos = new Set();\n  for (const x of v) {\n    if (vistos.has(x)) return true;\n    vistos.add(x);\n  }\n  return false;\n}',
    'temDuplicado',
    [
      { argumentos: [[1, 2, 3, 1]], esperado: true },
      { argumentos: [[1, 2, 3]], esperado: false },
      { argumentos: [[]], esperado: false },
      { argumentos: [[7, 7]], esperado: true },
    ],
    ['Guarde o que já viu num Set.', 'has() e add() custam O(1) em média.'],
    'Um laço só, com busca O(1) no Set: O(n) no total.',
  ),
  rec: [
    associar(
      'Associe a complexidade ao exemplo.',
      [
        ['O(1)', 'Ler v[0]'],
        ['O(log n)', 'Busca binária'],
        ['O(n)', 'Percorrer o vetor uma vez'],
        ['O(n²)', 'Dois laços aninhados'],
      ],
      'Cada classe de crescimento tem um padrão típico.',
    ),
    completar(
      'Complete: percorrer um vetor de n itens uma vez é O(___).',
      'custo = O(___)',
      [{ aceitas: ['n'], feedback: 'Um laço sobre n itens é linear.' }],
      'Linear: O(n).',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é Big-O e compare O(n) com O(n²) quando n dobra.',
    modelo:
      'Big-O descreve como o número de passos de um algoritmo cresce com o tamanho n da entrada, no pior caso e ignorando constantes. Em O(n), dobrar n dobra o trabalho; em O(n²), quadruplica.',
    rubrica: ['Definiu Big-O', 'Citou o pior caso ou ignorar constantes', 'Comparou O(n) e O(n²)'],
  },
  resumo: [
    'Big-O mede o crescimento dos passos, não segundos.',
    'O(1) < O(log n) < O(n) < O(n²).',
    'Laços aninhados multiplicam.',
    'Constantes e termos menores saem.',
  ],
  cards: [
    ['O que é Big-O?', 'Como o custo cresce com o tamanho da entrada, no pior caso.'],
    ['Dois laços aninhados sobre n?', 'O(n²).'],
    ['Busca binária?', 'O(log n).'],
    ['Por que ignorar constantes?', 'Elas não mudam a forma do crescimento.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de Dados: índices existem para trocar O(n) por O(log n).',
      'Inteligência Artificial: treinar com dados maiores exige algoritmos eficientes.',
    ],
    profissional:
      'Entrevistas técnicas e revisões de código pedem justificar a escolha de um algoritmo pelo seu custo.',
  },
});
