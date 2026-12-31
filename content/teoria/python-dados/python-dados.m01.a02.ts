import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python-dados.m01.a02',
  resumo:
    'NumPy: array ndarray, tipos dtype, shape, vetorização, operações elemento a elemento, broadcasting, fatiamento, máscaras booleanas, funções de agregação com axis, arange, linspace, valores nan, views e cópias e desempenho.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Operar sobre a coluna inteira',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **NumPy** fornece o **ndarray** (array): uma grade de números **do mesmo tipo**, guardados lado a lado na memória. Sua grande ideia é a **vetorização**: em vez de escrever um laço que percorre cada elemento, você escreve **uma operação sobre o array inteiro**, e o NumPy a executa em código C otimizado. O resultado é um código **mais curto, mais legível e muito mais rápido**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **um caixa que digita o preço de cada item um a um** e **uma máquina que aplica o desconto a toda a prateleira de uma vez**. O trabalho é o mesmo; o jeito de pedir (e a velocidade) é outro.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import numpy as np\n\nprecos = np.array([10, 20, 30, 40])\n\nprint(precos * 2)          # [20 40 60 80]      → cada elemento ×2\nprint(precos + 5)          # [15 25 35 45]\nprint(precos.mean())       # 25.0\nprint(precos > 25)         # [False False  True  True]',
              legenda:
                'Mesmo resultado que um laço, sem escrever o laço. Código de exemplo, não executado neste ambiente.',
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
          titulo: 'Anatomia de um array',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Atributo', 'Significado', 'Exemplo'],
              linhas: [
                ['shape', 'dimensões (linhas, colunas)', '(2, 3)'],
                ['ndim', 'número de dimensões', '2'],
                ['size', 'total de elementos', '6'],
                ['dtype', 'tipo dos elementos', 'int64, float64, bool'],
              ],
              legenda:
                'Todos os elementos têm **o mesmo dtype**. Se você misturar inteiros e decimais, o NumPy converte tudo para decimal.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'm = np.array([[1, 2, 3],\n              [4, 5, 6]])\n\nprint(m.shape)        # (2, 3)\nprint(m[1, 2])        # 6        (linha 1, coluna 2; começam em 0)\nprint(m[:, 0])        # [1 4]    (primeira coluna)\nprint(m[0, :])        # [1 2 3]  (primeira linha)\n\nprint(np.arange(0, 10, 2))      # [0 2 4 6 8]\nprint(np.linspace(0, 1, 5))     # [0.   0.25 0.5  0.75 1.  ]',
              legenda:
                '`arange(início, fim, passo)` não inclui o fim. `linspace(início, fim, n)` inclui os dois extremos.',
            },
          ],
        },
        {
          titulo: 'Vetorização, fatiamento e máscaras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'a = np.array([10, 20, 30, 40, 50])\n\nprint(a[1:4])             # [20 30 40]   (fatia: índice 1 até 3)\nprint(a[::2])             # [10 30 50]   (de 2 em 2)\nprint(a[-1])              # 50\n\nmascara = a > 25\nprint(mascara)            # [False False  True  True  True]\nprint(a[mascara])         # [30 40 50]   (filtro booleano)\nprint(a[(a > 15) & (a < 45)])   # [20 30 40]   (use & e |, com parênteses)',
              legenda:
                '`&` e `|` operam elemento a elemento; `and` e `or` do Python **não** funcionam em arrays.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Equivalência', 'Python puro', 'NumPy'],
              linhas: [
                ['Dobrar todos', '[x*2 for x in a]', 'a * 2'],
                ['Filtrar', '[x for x in a if x > 25]', 'a[a > 25]'],
                ['Soma', 'sum(a)', 'a.sum()'],
                ['Média', 'sum(a)/len(a)', 'a.mean()'],
                [
                  'Condição por elemento',
                  '[1 if x>25 else 0 for x in a]',
                  'np.where(a > 25, 1, 0)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Agregações com axis e broadcasting',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'm = np.array([[1, 2, 3],\n              [4, 5, 6]])\n\nprint(m.sum())            # 21\nprint(m.sum(axis=0))      # [5 7 9]    → soma de cada COLUNA (colapsa as linhas)\nprint(m.sum(axis=1))      # [ 6 15]    → soma de cada LINHA (colapsa as colunas)\n\nprint(m + np.array([10, 20, 30]))\n# [[11 22 33]\n#  [14 25 36]]   → broadcasting: o vetor é "esticado" para cada linha',
              legenda:
                '**axis=0** percorre **para baixo** (colunas); **axis=1** percorre **para o lado** (linhas). **Broadcasting** combina arrays de formatos compatíveis sem copiar dados.',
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
          titulo: 'Normalizando e padronizando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'notas = np.array([4.0, 6.5, 7.0, 8.5, 10.0])\n\n# min-max: leva para a faixa 0..1\nminmax = (notas - notas.min()) / (notas.max() - notas.min())\nprint(minmax.round(2))    # [0.   0.42 0.5  0.75 1.  ]   (6.5-4)/6 = 0.416...\n\n# z-score: média 0, desvio 1\nz = (notas - notas.mean()) / notas.std()\nprint(z.round(2))',
              legenda:
                'Vetorização permite escrever a **fórmula matemática diretamente**. Conferindo o primeiro valor do min-max à mão: (6,5−4)/(10−4) = 2,5/6 ≈ 0,42. Código de exemplo, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Lidando com ausentes (nan)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                't = np.array([2.0, np.nan, 3.0, 7.0])\n\nprint(t.mean())            # nan  (um nan contamina a conta)\nprint(np.nanmean(t))       # 4.0  (ignora nan: (2+3+7)/3)\nprint(np.isnan(t))         # [False  True False False]\nprint(t[~np.isnan(t)])     # [2. 3. 7.]    (~ inverte a máscara)',
              legenda:
                '`nan` só existe em arrays **decimais**. Para inteiros com faltas, o pandas oferece tipos próprios (aula 5).',
            },
          ],
        },
        {
          titulo: 'Roteiro para pensar em vetores',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique a operação por elemento',
                  texto: '"Aplicar 10% de desconto" → `preco * 0.9`.',
                },
                {
                  titulo: 'Troque o `if` por máscara',
                  texto: '`np.where(cond, a, b)` ou `a[cond]`.',
                },
                {
                  titulo: 'Troque o laço de soma por agregação',
                  texto: '`.sum()`, `.mean()`, `.max()`.',
                },
                {
                  titulo: 'Pense nos eixos',
                  texto: 'Por linha (`axis=1`) ou por coluna (`axis=0`)?',
                },
                { titulo: 'Confira o shape', texto: 'Se der erro de formato, imprima `a.shape`.' },
                { titulo: 'Teste com poucos números', texto: 'Compare com o cálculo manual.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'NumPy é a **fundação** de quase todo o ecossistema científico de Python: pandas, scikit-learn, SciPy, Matplotlib, TensorFlow e PyTorch (cujos tensores seguem a mesma lógica). Dominar vetorização e `axis` é o que separa quem usa essas bibliotecas "de memória" de quem as entende, e é pergunta frequente em entrevistas de dados.',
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
                '**Usar `and`/`or`** em vez de `&`/`|` com arrays: `ValueError: truth value ... is ambiguous`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer os parênteses** em condições: `a > 15 & a < 45` é avaliado na ordem errada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir axis 0 e 1.** Teste com um array pequeno e confira.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Fatias são views, não cópias:** modificar `b = a[1:3]; b[0] = 99` altera `a`. Use `a[1:3].copy()` se precisar de independência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar tipos sem perceber:** um texto no meio converte o array inteiro para texto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estouro de inteiro:** tipos pequenos (`int8`) "dão a volta" ao passar do limite, sem erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparar floats com `==`:** `0.1 + 0.2 == 0.3` é falso. Use `np.isclose`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Divisão por zero** em arrays gera `inf` ou `nan` com aviso, e não exceção. Verifique os resultados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma analista escreveu `b = a[:3]; b[0] = 0` para "testar um cenário" e, sem perceber, **zerou o dado original** (`a[0]` mudou também). Os relatórios seguintes saíram errados até alguém perceber. Quando o objetivo é experimentar, trabalhe com `a.copy()`. O mesmo vale para DataFrames e para a **cópia versus visão** do pandas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: memória, strides e desempenho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um ndarray é um **bloco contíguo de memória** mais metadados: **dtype**, **shape** e **strides** (quantos bytes pular para ir ao próximo elemento em cada eixo). Fatiar apenas **muda os metadados**, sem copiar, o que explica as *views*. A **transposição** também só troca strides. Por isso, percorrer um array na ordem em que ele está na memória (ordem C, por linhas) é mais rápido por causa do **cache** da CPU. O **broadcasting** estica virtualmente um eixo de tamanho 1 usando stride 0. Para dados enormes que não cabem na memória, existem **memmap**, **Dask** e formatos colunares como **Parquet**.',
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
                ['ndarray', 'mesmo tipo, shape, dtype'],
                ['Vetorização', 'operar o array inteiro, sem laço'],
                ['Máscara', 'a[a > x], com & e | e parênteses'],
                ['axis', '0 = colunas; 1 = linhas'],
                ['Broadcasting', 'formatos compatíveis são esticados'],
                ['View x cópia', 'fatias compartilham memória'],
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
                [
                  'O que é vetorização?',
                  'aplicar uma operação ao array inteiro de uma vez, sem laço explícito',
                ],
                ['O que faz sum(axis=0)?', 'soma cada coluna, colapsando as linhas'],
                [
                  'Por que usar & em vez de and?',
                  'porque and não opera elemento a elemento em arrays',
                ],
                ['Fatias do NumPy são cópias?', 'não, são views que compartilham a memória'],
                ['Como calcular a média ignorando nan?', 'com np.nanmean'],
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **pandas: Series, DataFrame e filtros**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
