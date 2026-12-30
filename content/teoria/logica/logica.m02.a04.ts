import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m02.a04',
  resumo:
    'Colocar dados em ordem: o raciocínio por trás dos algoritmos bolha, seleção e inserção, a troca com variável auxiliar e o custo de cada método.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que ordenar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Listas ordenadas são mais fáceis de ler, de comparar e, como vimos, permitem a **busca binária**. Ordenar é um dos problemas mais estudados da computação, com dezenas de algoritmos. Aqui veremos três simples, que ensinam o raciocínio, e citaremos os rápidos usados na prática.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Todos os algoritmos de ordenação se apoiam em duas operações básicas: **comparar** dois elementos e **trocar** dois elementos de lugar. O que muda é a estratégia de **quais** comparar e trocar.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Comparação', texto: 'Perguntar qual de dois elementos vem primeiro.' },
                {
                  termo: 'Troca',
                  texto: 'Inverter as posições de dois elementos com uma variável auxiliar.',
                },
                { termo: 'Passada', texto: 'Uma varredura completa do vetor.' },
                {
                  termo: 'Estável',
                  texto: 'Ordenação que mantém a ordem original de elementos iguais.',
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
          titulo: 'Os três algoritmos simples',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Algoritmo', 'Ideia', 'Como funciona'],
              linhas: [
                [
                  'Bolha (bubble sort)',
                  'os maiores "sobem" como bolhas',
                  'compara vizinhos e troca se estiverem fora de ordem; repete as passadas',
                ],
                [
                  'Seleção (selection sort)',
                  'escolher o menor e colocá-lo no lugar',
                  'acha o menor do restante e troca com a posição atual',
                ],
                [
                  'Inserção (insertion sort)',
                  'como organizar cartas na mão',
                  'pega cada elemento e o insere na posição certa entre os já ordenados',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Bolha em detalhe',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'para pass de 1 ate n - 1 faca\n  para i de 1 ate n - pass faca\n    se v[i] > v[i + 1] entao\n      aux <- v[i]\n      v[i] <- v[i + 1]\n      v[i + 1] <- aux\n    fimse\n  fimpara\nfimpara',
              legenda: 'A cada passada, o maior elemento restante "sobe" até sua posição final.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Passada', 'Vetor depois'],
              linhas: [
                ['início', '5  2  4  1'],
                ['1', '2  4  1  5'],
                ['2', '2  1  4  5'],
                ['3', '1  2  4  5'],
              ],
              legenda: 'O 5 foi para o fim na 1ª passada; o 4, na 2ª; a 3ª arruma o resto.',
            },
          ],
        },
        {
          titulo: 'Seleção em uma frase',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na posição 1, ache o menor de todo o vetor e troque com o elemento da posição 1. Na posição 2, ache o menor do restante e troque, e assim por diante. Faz **poucas trocas** (no máximo n - 1), o que é útil quando trocar é caro.',
            },
          ],
        },
        {
          titulo: 'Custo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Algoritmo', 'Comparações (ordem de grandeza)', 'Observação'],
              linhas: [
                ['Bolha', 'n²', 'simples, lenta para vetores grandes'],
                ['Seleção', 'n²', 'poucas trocas'],
                [
                  'Inserção',
                  'n² no pior caso; quase n em vetor quase ordenado',
                  'ótima para listas pequenas ou quase ordenadas',
                ],
                [
                  'Merge sort / Quick sort',
                  'n log n',
                  'usados na prática, usam divisão do problema',
                ],
              ],
              legenda: 'Para n = 1.000, n² = 1.000.000 e n log n ≈ 10.000.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'As linguagens trazem ordenação pronta e rápida (`sort`). Na vida real, use-a. Aprender os simples serve para entender o raciocínio e para entrevistas e provas.',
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
          titulo: 'Ordenando em JavaScript (bolha)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function bolha(v) {\n  const a = [...v]; // cópia: não altera o original\n  for (let pass = 1; pass < a.length; pass++) {\n    for (let i = 0; i < a.length - pass; i++) {\n      if (a[i] > a[i + 1]) {\n        const aux = a[i];\n        a[i] = a[i + 1];\n        a[i + 1] = aux;\n      }\n    }\n  }\n  return a;\n}\nconsole.log(bolha([5, 2, 4, 1])); // [1, 2, 4, 5]',
              legenda: 'Mesma lógica do pseudocódigo, com índices começando em 0.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Otimização simples: se uma passada inteira **não fizer nenhuma troca**, o vetor já está ordenado e dá para parar.',
            },
          ],
        },
        {
          titulo: 'Ordenando por outros critérios',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ordenar números é o caso fácil. Em sistemas reais, ordena-se por vários campos: primeiro por data, depois por nome. O princípio é o mesmo, mas a **comparação** muda: em vez de `a > b`, usa-se uma função que diz qual de dois registros vem antes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const alunos = [\n  { nome: "Bia", nota: 8 },\n  { nome: "Ana", nota: 9 },\n  { nome: "Caio", nota: 8 },\n];\nalunos.sort((a, b) => b.nota - a.nota || a.nome.localeCompare(b.nome));\n// Ana (9), Bia (8), Caio (8)',
              legenda: 'Maior nota primeiro; em caso de empate, ordem alfabética.',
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
                '**Trocar sem variável auxiliar.** `v[i] <- v[i + 1]` e depois `v[i + 1] <- v[i]` copia o mesmo valor duas vezes e perde um elemento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Limites errados no laço.** Comparar `v[i]` com `v[i + 1]` até `i = n` acessa uma posição que não existe. Pare em `n - 1`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ordenar texto como número.** Em algumas linguagens, "10" vem antes de "9" na ordem alfabética. Converta o tipo ou passe a função de comparação certa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`sort` padrão de algumas linguagens (por exemplo, JavaScript) ordena como **texto** se você não informar a comparação. `[10, 9, 1].sort()` resulta em `[1, 10, 9]`.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Teste com vetores vazios, com um elemento, já ordenados, em ordem inversa e com repetidos.',
                'Deixe o vetor original intacto, se outras partes dependem dele.',
                'Escolha o algoritmo pelo tamanho dos dados e pelo quão desordenados estão.',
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
                ['Bolha', 'compara vizinhos, o maior sobe'],
                ['Seleção', 'acha o menor e coloca no lugar'],
                ['Inserção', 'encaixa cada elemento entre os já ordenados'],
                ['Custo dos simples', 'cerca de n²'],
                ['Rápidos', 'n log n (merge e quick sort)'],
                ['Troca', 'precisa de variável auxiliar'],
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
                ['Após a 1ª passada da bolha em [3,1,2], como fica?', '[1,2,3]'],
                ['Qual simples faz menos trocas?', 'seleção'],
                ['Por que `[10,9,1].sort()` surpreende em JS?', 'ordena como texto'],
                ['Qual operação é a base de toda ordenação?', 'comparar e trocar'],
                ['Ordenação estável faz o quê?', 'mantém a ordem dos iguais'],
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
                'Faça os exercícios e o laboratório de ordenação.',
                'Última aula do módulo: **recursividade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
