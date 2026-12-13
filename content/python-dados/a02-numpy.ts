import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const pd02 = montar({
  id: 'python-dados.m01.a02',
  titulo: 'NumPy: arrays e vetorização',
  objetivo:
    'Entender o array do NumPy, a operação sobre a coluna inteira (vetorização) e o fatiamento, reproduzindo a ideia em Python puro.',
  pre: ['python-dados.m01.a01'],
  min: 35,
  diag: mc(
    'O que significa "vetorizar" uma operação?',
    'Aplicá-la a todos os elementos de uma vez, sem escrever o laço',
    [
      ['Escrever o laço mais devagar', 'Vetorizar busca o contrário: menos laço explícito.'],
      ['Converter números em textos', 'Não tem relação com textos.'],
    ],
    'Pense em arr * 2 em vez de um for.',
  ),
  simples: {
    titulo: 'Contas com a coluna inteira',
    texto:
      'O **array** do NumPy guarda números do mesmo tipo em sequência e permite operar sobre **todos de uma vez**: `a * 2`, `a + b`, `a > 10`. Isso se chama **vetorização**. Em vez de escrever um laço, você escreve a conta como na matemática.\n\nO ganho é de clareza e de velocidade: o laço roda em código otimizado, não em Python.',
    essencial:
      'Array = números do mesmo tipo; operação vetorizada = a conta vale para todos os elementos.',
    guiado:
      'Para vetorizar:\n1. Pense no resultado como uma nova coluna.\n2. Escreva a conta uma vez, sobre o array inteiro.\n3. Use máscaras (a > 10) para filtrar.\n4. Resuma com a.mean(), a.sum(), a.max().',
    tecnico:
      'ndarray tem tipo único (dtype), forma (shape) e passos (strides) sobre um bloco contíguo de memória. Operações elemento a elemento usam laços em C; broadcasting estende dimensões compatíveis (um escalar ou um vetor de uma linha combinado a uma matriz). Máscaras booleanas filtram: a[a > 10]. Fatias retornam visões (views), não cópias.',
  },
  analogia: {
    titulo: 'Carimbo em folha inteira',
    texto:
      'Em vez de escrever o resultado de cada linha à mão, você usa um carimbo que marca a folha inteira de uma vez. A vetorização é o carimbo: uma instrução, muitos elementos.',
    limites: 'O carimbo exige que as linhas tenham o mesmo tamanho e tipo.',
  },
  demo: {
    titulo: 'Dobro e filtro',
    instrucoes: 'Execute e mude o limite do filtro.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const a = [3, 8, 12, 5, 20];\nconst dobro = a.map((x) => x * 2);\nconst grandes = a.filter((x) => x > 10);\nconsole.log(dobro, grandes);',
    },
  },
  tecnica: {
    titulo: 'Pensar em colunas, não em linhas',
    texto:
      'Se você está escrevendo um `for` para aplicar a mesma conta a cada valor, provavelmente existe uma operação vetorizada mais curta. Primeiro entenda o laço; depois substitua.',
  },
  diagrama: {
    titulo: 'Operação vetorizada',
    nos: [
      { forma: 'inicio', texto: 'Array [3, 8, 12]' },
      { forma: 'passo', texto: 'Escrever a conta uma vez: a * 2' },
      { forma: 'passo', texto: 'Aplicada a cada elemento' },
      { forma: 'fim', texto: 'Novo array [6, 16, 24]' },
    ],
    descricao: 'Uma instrução, todos os elementos.',
  },
  exemplo: {
    titulo: 'Em Python puro (a ideia)',
    codigo: {
      linguagem: 'python',
      fonte: 'a = [3, 8, 12]\ndobro = [x * 2 for x in a]\nprint(dobro)\n# com NumPy: dobro = a * 2',
    },
    comentarios: [
      { linha: 2, texto: 'A compreensão faz o papel do laço vetorizado.' },
      { linha: 3, texto: 'Imprime [6, 16, 24].' },
    ],
  },
  extra: {
    contexto:
      'O NumPy é a base de quase todo o ecossistema de dados e de IA em Python: pandas, scikit-learn e bibliotecas de aprendizado profundo usam arrays por baixo.',
    fundamentos:
      '**Array:** sequência de números do mesmo tipo.\n\n**dtype:** tipo dos elementos.\n\n**shape:** dimensões.\n\n**Máscara booleana:** array de verdadeiro/falso usado para filtrar.\n\n**Broadcasting:** regra que combina arrays de formas compatíveis.',
    casos:
      '**Caso 1: tipos misturados.** Um texto no meio vira tudo texto.\n\n**Caso 2: fatia é visão.** Alterar a fatia altera o original.\n\n**Caso 3: laço onde cabia vetorização.** Código lento e longo.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'a = [2, 4, 6]\nprint([x + 1 for x in a])',
      ['[3, 5, 7]'],
      'Cada elemento ganha 1.',
      [{ resposta: '[2, 4, 6]', feedback: 'A lista original não muda.' }],
      [],
      'python',
    ),
    mc(
      'Em NumPy, o que faz a > 10 quando a é um array?',
      'Devolve um array de verdadeiro/falso, um por elemento',
      [
        ['Devolve só True ou False para o array todo', 'A comparação é feita elemento a elemento.'],
        ['Remove os elementos menores', 'Remover exige usar a máscara: a[a > 10].'],
      ],
      'A comparação é vetorizada.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'a = [1, 5, 9, 12]\nprint([x for x in a if x > 4])',
      ['[5, 9, 12]'],
      'Só os maiores que 4.',
      [{ resposta: '[1, 5, 9, 12]', feedback: 'O filtro tirou o 1.' }],
      [],
      'python',
    ),
    mc(
      'Qual é uma vantagem de operar o array inteiro de uma vez?',
      'Código mais curto e mais rápido',
      [
        ['Usa mais memória de propósito', 'Não é o objetivo.'],
        ['Impede erros de tipo', 'Os tipos ainda precisam ser coerentes.'],
      ],
      'Menos laço em Python, mais em código otimizado.',
    ),
  ],
  desafio: programaPy(
    'Escreva normalizar(valores): devolve uma lista em que cada valor v vira (v - minimo) / (maximo - minimo), arredondado para 2 casas com round(x, 2). Se todos os valores forem iguais (ou a lista for vazia), devolva uma lista de zeros do mesmo tamanho.',
    'def normalizar(valores):\n    # seu código aqui\n    pass\n',
    'def normalizar(valores):\n    if len(valores) == 0:\n        return []\n    menor = min(valores)\n    maior = max(valores)\n    if maior == menor:\n        return [0 for v in valores]\n    return [round((v - menor) / (maior - menor), 2) for v in valores]\n',
    'normalizar',
    [
      { argumentos: [[10, 20, 30]], esperado: [0, 0.5, 1] },
      { argumentos: [[5, 5, 5]], esperado: [0, 0, 0] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[0, 1, 4]], esperado: [0, 0.25, 1] },
      { argumentos: [[2, 4, 3]], esperado: [0, 1, 0.5] },
    ],
    [
      'Descubra o menor e o maior com min() e max().',
      'Trate antes o caso em que maior e menor são iguais.',
      'Use uma compreensão de lista para transformar cada valor.',
    ],
    'É a normalização min-max, que em NumPy seria (a - a.min()) / (a.max() - a.min()): a mesma conta, sem o laço.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Vetorização', 'Aplicar a conta ao array inteiro de uma vez'],
        ['dtype', 'Tipo dos elementos do array'],
        ['shape', 'Dimensões do array'],
        ['Máscara booleana', 'Array de verdadeiro/falso para filtrar'],
      ],
      'Vocabulário do NumPy.',
    ),
    completar(
      'Complete a compreensão que dobra cada valor.',
      'dobro = [x ___ 2 for x in a]',
      [{ aceitas: ['*'], feedback: 'O operador * multiplica.' }],
      'Multiplicação.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique o que é vetorização e por que ela costuma ser melhor que um laço for em dados numéricos.',
    modelo:
      'Vetorizar é aplicar uma operação ao array inteiro de uma vez, em vez de elemento por elemento num laço Python. O código fica mais curto e legível e roda mais rápido, porque o laço acontece em código otimizado em C.',
    rubrica: [
      'Definiu a operação sobre o array inteiro',
      'Citou clareza ou menos código',
      'Citou velocidade ou código otimizado',
    ],
  },
  resumo: [
    'Array guarda números do mesmo tipo.',
    'Vetorizar é operar tudo de uma vez.',
    'Máscaras filtram: a[a > 10].',
    'Normalizar usa mínimo e máximo.',
  ],
  cards: [
    ['O que é vetorização?', 'Operar o array inteiro de uma vez.'],
    ['Para que serve uma máscara?', 'Filtrar elementos por condição.'],
    ['Normalização min-max?', '(v - mínimo) / (máximo - mínimo).'],
    ['Por que o NumPy é rápido?', 'O laço roda em código otimizado.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: vetores e operações elemento a elemento.',
      'Inteligência Artificial: tensores e modelos usam arrays.',
      'Estruturas de Dados: vetores e custo de operações.',
    ],
    profissional:
      'Preparar dados para modelos de IA quase sempre passa por normalizar colunas com NumPy.',
  },
});
