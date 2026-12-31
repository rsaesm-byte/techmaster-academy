import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'estruturas.m01.a01',
  resumo:
    'Complexidade de algoritmos: o que a notação Big-O mede, as classes mais comuns (O(1), O(log n), O(n), O(n log n), O(n²)), como contar operações, melhor e pior caso, espaço extra e como escolher entre alternativas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Não é o tempo no relógio, é o crescimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois programas podem resolver o mesmo problema e se comportar de modo muito diferente quando os dados **crescem**. Com 100 itens, ambos terminam em um piscar de olhos; com 10 milhões, um leva 1 segundo e o outro, 3 horas. A **complexidade** descreve **como o custo cresce em função do tamanho da entrada** (`n`). Ela não mede segundos, que dependem do computador, e sim a **forma da curva**: dobrar `n` dobra o trabalho? Quadruplica? Quase não muda?',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em procurar um nome em uma lista telefônica. **Folheando do começo**, o trabalho cresce junto com a lista (linear). **Abrindo no meio e descartando metade a cada passo**, dobrar o tamanho da lista custa só **mais um passo** (logarítmico). A diferença entre os dois métodos explode quando a lista é enorme.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: '`n`', texto: 'Tamanho da entrada (itens, caracteres, nós).' },
                {
                  termo: 'Big-O',
                  texto: 'Limite superior do crescimento: "no pior caso, cresce no máximo assim".',
                },
                { termo: 'Tempo x espaço', texto: 'Quantas operações x quanta memória extra.' },
                {
                  termo: 'Pior, médio e melhor caso',
                  texto: 'Cenários de entrada que mudam o custo.',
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
          titulo: 'As classes mais comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Classe', 'Nome', 'Exemplo', 'Para n = 1.000.000 (aprox.)'],
              linhas: [
                ['O(1)', 'constante', 'acessar `lista[5]`, empilhar', '1 operação'],
                ['O(log n)', 'logarítmica', 'busca binária', '20 operações'],
                ['O(n)', 'linear', 'percorrer uma lista', '1 milhão'],
                ['O(n log n)', 'linearítmica', 'ordenação eficiente (merge sort)', '20 milhões'],
                ['O(n²)', 'quadrática', 'dois laços aninhados, bubble sort', '1 trilhão'],
                ['O(2ⁿ)', 'exponencial', 'testar todos os subconjuntos', 'impraticável'],
                ['O(n!)', 'fatorial', 'testar todas as permutações', 'impraticável'],
              ],
              legenda:
                'A diferença entre O(n log n) e O(n²) é a diferença entre **segundos** e **dias**.',
            },
          ],
        },
        {
          titulo: 'Como ler o código e achar a classe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def existe(lista, alvo):          # O(n): um laço\n    for x in lista:\n        if x == alvo:\n            return True\n    return False\n\ndef tem_duplicado(lista):         # O(n²): laço dentro de laço\n    for i in range(len(lista)):\n        for j in range(i + 1, len(lista)):\n            if lista[i] == lista[j]:\n                return True\n    return False\n\ndef tem_duplicado_rapido(lista):  # O(n) com O(n) de memória extra\n    vistos = set()\n    for x in lista:\n        if x in vistos:           # busca em set: O(1) em média\n            return True\n        vistos.add(x)\n    return False',
              legenda: 'Mesmo problema, três custos. O terceiro troca memória por velocidade.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Exemplo'],
              linhas: [
                ['laços em sequência **somam**', 'O(n) + O(n) = O(2n), simplifica para O(n)'],
                ['laços aninhados **multiplicam**', 'O(n) x O(n) = O(n²)'],
                ['ignore constantes', 'O(3n + 5) vira O(n)'],
                ['fica o termo dominante', 'O(n² + n) vira O(n²)'],
                ['dividir o problema ao meio a cada passo', 'O(log n)'],
              ],
            },
          ],
        },
        {
          titulo: 'Melhor, médio e pior caso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso', 'Significado', 'Busca linear'],
              linhas: [
                ['Melhor', 'entrada mais favorável', 'o item está na 1ª posição: O(1)'],
                ['Médio', 'entrada típica', 'em média n/2 comparações: O(n)'],
                ['Pior', 'entrada mais desfavorável', 'o item não existe: O(n)'],
              ],
              legenda:
                'Big-O costuma descrever o **pior caso**, porque é a garantia que importa em sistemas reais.',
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
          titulo: 'Busca linear x busca binária',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def busca_binaria(ordenada, alvo):     # O(log n), exige lista ORDENADA\n    inicio, fim = 0, len(ordenada) - 1\n    while inicio <= fim:\n        meio = (inicio + fim) // 2\n        if ordenada[meio] == alvo:\n            return meio\n        if ordenada[meio] < alvo:\n            inicio = meio + 1\n        else:\n            fim = meio - 1\n    return -1',
              legenda:
                'Cada volta descarta metade dos candidatos: com 1 milhão de itens, são no máximo ~20 passos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tamanho da lista', 'Linear (passos)', 'Binária (passos)'],
              linhas: [
                ['1.000', '1.000', '10'],
                ['1.000.000', '1.000.000', '20'],
                ['1.000.000.000', '1.000.000.000', '30'],
              ],
              legenda:
                'Mas lembre: ordenar a lista antes custa O(n log n). A busca binária vale a pena quando você busca **muitas vezes** na mesma lista.',
            },
          ],
        },
        {
          titulo: 'Medindo de verdade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import time\n\ndef medir(funcao, *args):\n    t0 = time.perf_counter()\n    funcao(*args)\n    return time.perf_counter() - t0\n\nfor n in (1_000, 2_000, 4_000):\n    dados = list(range(n))\n    print(n, round(medir(tem_duplicado, dados), 4))\n# se o tempo ~quadruplica quando n dobra, é O(n²)',
              legenda: 'Dobrar `n` e observar o tempo ajuda a confirmar a classe.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na rotina, ninguém calcula Big-O em papel o tempo todo; o que se faz é **reconhecer padrões perigosos**: um laço dentro de outro sobre dados grandes, uma consulta ao banco dentro de um laço (o clássico problema N+1), uma lista sendo procurada repetidamente quando um conjunto (`set`) ou dicionário resolveria. Revisões de código e ferramentas de profiling apontam os gargalos. Saber complexidade ajuda a decidir **antes** de escrever e a explicar **por que** uma solução escala e outra não, o que é bastante cobrado em entrevistas técnicas.',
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
                '**Otimizar cedo demais.** Com 50 itens, qualquer solução serve. Priorize clareza e otimize onde a medição mostrar o gargalo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o custo escondido de operações da linguagem.** `x in lista` é O(n); `x in set` é O(1) em média. `lista.insert(0, x)` é O(n). `texto += parte` em laço pode ser O(n²).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir Big-O com tempo real.** Um O(n) com constante enorme pode perder para um O(n log n) em dados pequenos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a memória.** Um algoritmo rápido que carrega 10 GB na RAM falha na prática. Considere o espaço.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Entradas controladas por usuários mal-intencionados:** algoritmos com pior caso ruim podem ser explorados para travar um serviço (ataques de complexidade algorítmica, como colisões em tabelas hash ou expressões regulares catastróficas).',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que significa "O" exatamente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dizer que `f(n)` é O(g(n)) significa que, a partir de certo tamanho `n₀`, `f(n)` nunca passa de uma constante vezes `g(n)`. É um **teto**, não uma igualdade: por isso, tecnicamente, um algoritmo O(n) também é O(n²), mas ninguém diz isso, pois se busca o teto **mais justo**. Existem notações irmãs: **Ω (ômega)** descreve um piso e **Θ (teta)** descreve o teto e o piso juntos (crescimento "exato"). No dia a dia, quando dizem "é O(n log n)", querem dizer Θ no pior caso.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Meça antes de otimizar e compare com dados realistas.',
                'Conheça o custo das operações das estruturas que usa (lista, set, dicionário).',
                'Prefira a solução mais simples que atende ao volume esperado.',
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
                ['Big-O', 'como o custo cresce com `n`'],
                ['Classes', '1, log n, n, n log n, n², 2ⁿ'],
                ['Laços', 'em sequência somam; aninhados multiplicam'],
                ['Constantes', 'ignoradas; vale o termo dominante'],
                ['Busca binária', 'O(log n), em lista ordenada'],
                ['Troca comum', 'memória extra por velocidade'],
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
                ['Big-O mede segundos?', 'não; mede a taxa de crescimento do custo'],
                ['Qual a complexidade de dois laços aninhados sobre `n`?', 'O(n²)'],
                [
                  'Por que a busca binária exige lista ordenada?',
                  'porque descarta metade comparando com o meio',
                ],
                ['`x in set` é mais rápido que `x in lista`?', 'sim: O(1) médio contra O(n)'],
                ['O que é pior caso?', 'a entrada que faz o algoritmo gastar mais'],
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
                'Próxima aula: **Pilha e fila**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
