import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'matematica.m01.a04',
  resumo:
    'A matriz como tabela de números, as operações básicas, a multiplicação (o coração das redes neurais) e por que o tamanho das matrizes precisa combinar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tabelas de números',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **matriz** é uma tabela retangular de números, com **linhas** e **colunas**. Uma planilha é uma matriz; uma imagem em tons de cinza também (cada número é o brilho de um pixel). Uma matriz de m linhas e n colunas é dita **m × n**. Já um vetor é uma matriz com uma única coluna (ou linha).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A grande utilidade das matrizes é que **uma só multiplicação** aplica a mesma transformação a muitos números de uma vez. É exatamente isso que acontece em cada camada de uma rede neural, e é por isso que placas de vídeo (GPUs), ótimas em multiplicar matrizes, impulsionaram a IA.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Matriz m × n', texto: 'm linhas e n colunas.' },
                { termo: 'Elemento Aᵢⱼ', texto: 'O valor na linha i, coluna j.' },
                { termo: 'Transposta', texto: 'Troca linhas por colunas.' },
                {
                  termo: 'Identidade',
                  texto: 'Matriz com 1 na diagonal e 0 no resto; age como o número 1.',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Operações simples',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Regra', 'Exemplo'],
              linhas: [
                [
                  'Soma',
                  'elemento a elemento (mesmo tamanho)',
                  '[[1,2],[3,4]] + [[5,6],[7,8]] = [[6,8],[10,12]]',
                ],
                ['Multiplicar por número', 'cada elemento', '2 × [[1,2],[3,4]] = [[2,4],[6,8]]'],
                [
                  'Transposta',
                  'linhas viram colunas',
                  '[[1,2,3],[4,5,6]] vira [[1,4],[2,5],[3,6]]',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Multiplicação de matrizes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O elemento (i, j) do resultado é o **produto escalar da linha i da primeira matriz com a coluna j da segunda**. Para multiplicar A (m × n) por B (n × p), o número de **colunas de A** precisa ser igual ao de **linhas de B**. O resultado é m × p.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['A', 'B', 'Resultado'],
              linhas: [
                ['2 × 3', '3 × 4', '2 × 4'],
                ['3 × 2', '2 × 2', '3 × 2'],
                ['2 × 3', '2 × 3', 'impossível (3 ≠ 2)'],
              ],
              legenda:
                'Regra do "meio": os números internos devem ser iguais e desaparecem; os externos formam o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'A = [[1, 2], [3, 4]] e B = [[5, 6], [7, 8]]. Elemento (1,1): 1·5 + 2·7 = **19**. (1,2): 1·6 + 2·8 = **22**. (2,1): 3·5 + 4·7 = **43**. (2,2): 3·6 + 4·8 = **50**. Resultado: [[19, 22], [43, 50]].',
            },
          ],
        },
        {
          titulo: 'Propriedades importantes',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Não é comutativa:** A × B geralmente é diferente de B × A. Aqui, B × A = [[23, 34], [31, 46]].',
                '**É associativa:** (A × B) × C = A × (B × C).',
                '**Identidade:** A × I = A, como multiplicar um número por 1.',
                '**Transposta do produto:** (A × B)ᵀ = Bᵀ × Aᵀ (a ordem se inverte).',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function multiplicar(A, B) {\n  const m = A.length, n = B.length, p = B[0].length;\n  if (A[0].length !== n) throw new Error("Dimensões incompatíveis");\n  const C = Array.from({ length: m }, () => new Array(p).fill(0));\n  for (let i = 0; i < m; i++)\n    for (let j = 0; j < p; j++)\n      for (let k = 0; k < n; k++) C[i][j] += A[i][k] * B[k][j];\n  return C;\n}\nconsole.log(multiplicar([[1, 2], [3, 4]], [[5, 6], [7, 8]]));\n// [[19, 22], [43, 50]]',
              legenda:
                'Três laços aninhados: linha de A, coluna de B e o somatório do produto escalar.',
            },
          ],
        },
        {
          titulo: 'Um neurônio (e uma camada) como matriz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma camada de rede neural calcula **y = W × x + b**: **x** é o vetor de entrada, **W** é a matriz de pesos (o que o modelo aprende) e **b** é o vetor de ajuste (viés). Depois aplica-se uma função de ativação.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Com W = [[1, 2], [3, 4]] e x = [1, 1]: W × x = [1·1 + 2·1, 3·1 + 4·1] = **[3, 7]**. Cada linha de W é um neurônio olhando a mesma entrada com pesos diferentes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ideia de IA', 'Matemática'],
              linhas: [
                ['Uma camada densa', 'multiplicação de matriz por vetor, mais viés'],
                ['Um lote de exemplos de uma vez', 'multiplicação de matriz por matriz'],
                ['Imagem', 'matriz de pixels'],
                ['Treinar', 'ajustar os números das matrizes de pesos'],
              ],
            },
          ],
        },
        {
          titulo: 'Transformações geométricas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'Em gráficos e jogos, multiplicar um ponto por uma matriz **gira**, **escala** ou **desloca** objetos. Uma matriz de rotação de 90° leva [1, 0] a [0, 1]. Toda a engine 3D do navegador é feita de multiplicações de matrizes 4 × 4.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dimensões incompatíveis.** Antes de multiplicar, confira "colunas de A = linhas de B". Este é o erro mais comum em código de IA (mensagens como "shapes not aligned").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Multiplicar elemento a elemento achando que é multiplicação de matrizes.** São operações diferentes: a primeira é o produto de Hadamard; a segunda é a multiplicação matricial.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Trocar a ordem.** A × B e B × A podem ter resultados diferentes (ou um deles nem existir).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir linhas e colunas** ao indexar: `A[i][j]` é linha i, coluna j.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'O custo da multiplicação ingênua é proporcional a m × n × p. Matrizes enormes exigem bibliotecas otimizadas (NumPy, GPU). Nunca escreva sua própria multiplicação para dados grandes em produção.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Anote os formatos (shapes) em comentários ao lado de cada variável.',
                'Teste com matrizes pequenas e resultados que você consiga calcular à mão.',
                'Use bibliotecas consagradas para trabalho real.',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['m × n', 'linhas × colunas'],
                ['Multiplicação', 'linha · coluna'],
                ['Condição', 'colunas de A = linhas de B'],
                ['Resultado', 'm × p'],
                ['Comutatividade', 'não vale'],
                ['Camada neural', 'y = Wx + b'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['Tamanho de (3×4) × (4×2)?', '3 × 2'],
                ['Dá para multiplicar (2×3) por (2×3)?', 'não'],
                ['[[1,0],[0,1]] × A = ?', 'A (identidade)'],
                ['Elemento (1,1) de [[1,2],[3,4]] × [[5,6],[7,8]]?', '19'],
                ['O que é a transposta?', 'trocar linhas por colunas'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e o laboratório de matrizes.',
                'Próxima aula: **derivada e gradiente descendente**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
