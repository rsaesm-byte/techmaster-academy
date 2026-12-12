import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const mt04 = montar({
  id: 'matematica.m01.a04',
  titulo: 'Matrizes e multiplicação',
  objetivo:
    'Entender a matriz como tabela de números e multiplicar duas matrizes, a operação central das redes neurais.',
  pre: ['matematica.m01.a03'],
  min: 35,
  diag: mc(
    'Uma tabela com 2 linhas e 3 colunas de números é...',
    'Uma matriz 2×3',
    [
      ['Um vetor', 'Um vetor tem uma só linha ou coluna.'],
      ['Uma matriz 3×2', 'Primeiro vem o número de linhas.'],
    ],
    'Linhas × colunas, nessa ordem.',
  ),
  simples: {
    titulo: 'Tabela de números que se multiplica',
    texto:
      'Uma **matriz** é uma tabela de números com linhas e colunas. Em JavaScript, um array de arrays: `[[1, 2], [3, 4]]`.\n\n**Multiplicar A × B:** cada célula do resultado é o produto escalar de uma linha de A com uma coluna de B. Só dá certo se o número de colunas de A é igual ao número de linhas de B.\n\nO resultado de A (m×n) × B (n×p) é uma matriz m×p.',
    essencial: 'Cada célula do resultado = linha de A · coluna de B.',
    guiado:
      'Para multiplicar:\n1. Confira: colunas de A = linhas de B.\n2. Crie a matriz resultado m×p.\n3. Para cada linha i de A e coluna j de B, some A[i][k] × B[k][j] para todo k.\n4. Guarde na célula [i][j].',
    tecnico:
      'C[i][j] = Σₖ A[i][k]·B[k][j]. A multiplicação não é comutativa (A·B ≠ B·A em geral). Custo O(m·n·p), cúbico para matrizes quadradas. Placas de vídeo (GPUs) aceleram IA porque fazem milhares dessas multiplicações em paralelo.',
  },
  analogia: {
    titulo: 'Receita e mercado',
    texto:
      'Imagine uma tabela com a quantidade de ingredientes de cada receita, e outra com o preço de cada ingrediente em cada mercado. Multiplicar as duas dá o custo de cada receita em cada mercado.',
    limites: 'Na prática, as matrizes de IA têm milhões de números, mas a regra é a mesma.',
  },
  demo: {
    titulo: 'Multiplicando duas matrizes 2×2',
    instrucoes: 'Execute e confira a célula [0][0]: 1×5 + 2×7 = 19. Troque os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const A = [[1, 2], [3, 4]];\nconst B = [[5, 6], [7, 8]];\nconst C = A.map((linha) =>\n  B[0].map((_, j) => linha.reduce((s, x, k) => s + x * B[k][j], 0))\n);\nconsole.log(JSON.stringify(C));',
    },
  },
  tecnica: {
    titulo: 'Onde aparece em IA',
    texto:
      'Uma camada de rede neural é uma multiplicação de matriz: entradas × pesos. Treinar é ajustar os pesos. Por isso GPUs, que multiplicam matrizes muito rápido, dominam a IA.',
  },
  diagrama: {
    titulo: 'Uma célula do resultado',
    nos: [
      { forma: 'inicio', texto: 'Linha i de A' },
      { forma: 'passo', texto: 'Coluna j de B' },
      { forma: 'passo', texto: 'Multiplica par a par e soma' },
      { forma: 'fim', texto: 'Célula [i][j] do resultado' },
    ],
    descricao: 'É o produto escalar da aula anterior, repetido para cada célula.',
  },
  exemplo: {
    titulo: 'Camada com um neurônio',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const entrada = [[1, 2, 3]];\nconst pesos = [[0.5], [0.25], [0.1]];\nconst saida = entrada[0].reduce((s, x, k) => s + x * pesos[k][0], 0);\nconsole.log(saida);',
    },
    comentarios: [
      { linha: 1, texto: 'Matriz 1×3: uma amostra com três características.' },
      { linha: 2, texto: 'Matriz 3×1: um peso por característica.' },
      { linha: 3, texto: 'O resultado 1×1 é a saída do neurônio.' },
    ],
  },
  extra: {
    contexto:
      'Matrizes parecem abstratas, mas são só tabelas. A multiplicação é o que transforma uma entrada em uma saída em redes neurais.',
    fundamentos:
      '**Dimensões:** m×n significa m linhas e n colunas.\n\n**Transposta:** troca linhas por colunas.\n\n**Identidade:** matriz com 1 na diagonal; A × I = A.\n\n**Não comutativa:** A×B e B×A podem ser diferentes ou nem existir.',
    casos:
      '**Caso 1: camada neural.** Entradas × pesos.\n\n**Caso 2: imagens.** Uma foto em tons de cinza é uma matriz de pixels.\n\n**Caso 3: planilhas.** Tabelas de dados são matrizes (linhas = amostras, colunas = características).',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const A = [[1, 2, 3], [4, 5, 6]];\nconsole.log(A.length * A[0].length);',
      ['6'],
      'São 2 linhas e 3 colunas: 2 × 3 = 6 células.',
      [{ resposta: '5', feedback: '5 seria 2 + 3; o total de células é o produto.' }],
      [],
      'javascript',
    ),
    mc(
      'Dá para multiplicar uma matriz 2×3 por uma matriz 3×4?',
      'Sim, e o resultado é 2×4',
      [
        [
          'Não, as dimensões precisam ser iguais',
          'Basta as colunas de A serem iguais às linhas de B.',
        ],
        ['Sim, e o resultado é 3×3', 'O resultado fica com as linhas de A e as colunas de B.'],
      ],
      'Compare o 3 do meio.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const A = [[1, 2]];\nconst B = [[3], [4]];\nconsole.log(A[0][0] * B[0][0] + A[0][1] * B[1][0]);',
      ['11'],
      'É o produto escalar de [1, 2] com [3, 4]: 3 + 8 = 11.',
      [{ resposta: '7', feedback: '7 é a soma simples; faltou multiplicar.' }],
      [],
      'javascript',
    ),
    mc(
      'A × B é sempre igual a B × A?',
      'Não, em geral são diferentes',
      [
        ['Sim, como na multiplicação de números', 'Em matrizes a ordem importa.'],
        ['Só quando as matrizes são grandes', 'O tamanho não tem relação com isso.'],
      ],
      'Teste com matrizes pequenas.',
    ),
  ],
  desafio: programaJs(
    'Escreva multiplicar(A, B): devolve o produto das matrizes A × B (arrays de arrays). Você pode supor que as dimensões são compatíveis.',
    'function multiplicar(A, B) {\n  // seu código aqui\n}',
    'function multiplicar(A, B) {\n  return A.map((linha) =>\n    B[0].map((_, j) => linha.reduce((s, x, k) => s + x * B[k][j], 0)),\n  );\n}',
    'multiplicar',
    [
      {
        argumentos: [
          [
            [1, 2],
            [3, 4],
          ],
          [
            [5, 6],
            [7, 8],
          ],
        ],
        esperado: [
          [19, 22],
          [43, 50],
        ],
      },
      {
        argumentos: [
          [
            [1, 0],
            [0, 1],
          ],
          [
            [9, 8],
            [7, 6],
          ],
        ],
        esperado: [
          [9, 8],
          [7, 6],
        ],
      },
      { argumentos: [[[1, 2, 3]], [[1], [2], [3]]], esperado: [[14]] },
      { argumentos: [[[2]], [[3]]], esperado: [[6]] },
    ],
    [
      'O resultado tem uma linha por linha de A e uma coluna por coluna de B.',
      'Cada célula soma A[i][k] × B[k][j] para todo k.',
      'Use map para as linhas e outro map para as colunas.',
    ],
    'A matriz identidade (1 na diagonal) devolve a outra matriz inalterada, um bom teste para o seu código.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Matriz m×n', 'm linhas e n colunas'],
        ['Transposta', 'Linhas viram colunas'],
        ['Identidade', 'Diagonal de 1: não altera o produto'],
        ['Camada neural', 'Entradas multiplicadas por pesos'],
      ],
      'Todos são partes da mesma álgebra.',
    ),
    completar(
      'Complete: para multiplicar A × B, as colunas de A devem ser iguais às ___ de B.',
      'colunas(A) === ___(B)',
      [
        {
          aceitas: ['linhas', 'linha'],
          feedback: 'O número do meio precisa coincidir: colunas de A = linhas de B.',
        },
      ],
      'Compatibilidade das dimensões.',
    ),
  ],
  explique: {
    enunciado: 'Explique por que as GPUs ajudam tanto no treino de redes neurais.',
    modelo:
      'Redes neurais são feitas de multiplicações de matrizes enormes (entradas × pesos). Cada célula do resultado é independente das outras, então a GPU consegue calcular milhares ao mesmo tempo, muito mais rápido que uma CPU.',
    rubrica: [
      'Ligou redes neurais a multiplicação de matrizes',
      'Explicou o paralelismo',
      'Citou GPU',
    ],
  },
  resumo: [
    'Matriz: tabela de números.',
    'Célula do produto = linha · coluna.',
    'Colunas de A = linhas de B.',
    'Redes neurais são multiplicações de matrizes.',
  ],
  cards: [
    ['O que é uma matriz?', 'Uma tabela de números em linhas e colunas.'],
    ['Quando A×B existe?', 'Quando colunas de A = linhas de B.'],
    ['A×B = B×A?', 'Em geral não.'],
    ['Por que GPU?', 'Faz milhares de multiplicações em paralelo.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: camadas de redes neurais.',
      'Estruturas de Dados: matriz é array de arrays.',
      'Fundamentos: hardware paralelo (GPU) e desempenho.',
    ],
    profissional:
      'Quem dimensiona servidores de IA precisa entender por que memória e GPU, e não só CPU, importam.',
  },
});
