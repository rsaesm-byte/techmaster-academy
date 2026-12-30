import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m02.a03',
  resumo:
    'Encontrar um valor em um vetor: busca linear, busca binária e por que dividir o problema ao meio é tão mais rápido. Introdução à ideia de custo de um algoritmo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Procurar é uma das tarefas mais comuns',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Achar um contato, um produto, um aluno: **buscar** é uma das operações mais frequentes em qualquer sistema. Existem várias estratégias, e a escolha impacta muito o tempo. Para 10 elementos, qualquer uma serve. Para 10 milhões, a diferença pode ser de segundos contra milissegundos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Para comparar algoritmos, contamos **quantas comparações** (ou passos) ele faz no pior caso, em função do tamanho **n** da entrada. Isso é o início da **análise de complexidade**, usando a notação O(...).',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Busca linear',
                  texto: 'Examina elemento por elemento, do início ao fim.',
                },
                {
                  termo: 'Busca binária',
                  texto: 'Divide repetidamente o espaço de busca ao meio; exige vetor ordenado.',
                },
                {
                  termo: 'Pior caso',
                  texto: 'A situação que exige mais trabalho (valor no fim ou ausente).',
                },
                { termo: 'Complexidade', texto: 'Como o custo cresce com o tamanho da entrada.' },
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
          titulo: 'Busca linear',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'achou <- falso\ni <- 1\nenquanto i <= n e nao achou faca\n  se v[i] = alvo entao\n    achou <- verdadeiro\n    posicao <- i\n  fimse\n  i <- i + 1\nfimenquanto',
              legenda: 'Pára assim que encontra, ou quando o vetor acaba.',
            },
            {
              tipo: 'texto',
              texto:
                'No melhor caso, o alvo é o primeiro (1 comparação). No pior, é o último ou não existe (**n** comparações). Funciona em qualquer vetor, ordenado ou não.',
            },
          ],
        },
        {
          titulo: 'Busca binária',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um vetor **ordenado**, comparamos o alvo com o elemento do **meio**. Se for igual, achamos. Se o alvo for menor, só pode estar na metade esquerda; se for maior, na direita. Descartamos metade dos candidatos a cada comparação.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'inicio_ <- 1\nfim_ <- n\nachou <- falso\nenquanto inicio_ <= fim_ e nao achou faca\n  meio <- (inicio_ + fim_) div 2\n  se v[meio] = alvo entao\n    achou <- verdadeiro\n  senao se alvo < v[meio] entao\n    fim_ <- meio - 1\n  senao\n    inicio_ <- meio + 1\n  fimse\nfimenquanto',
              legenda: 'A faixa [inicio_, fim_] encolhe pela metade a cada volta.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Procurar 23 em [3, 8, 12, 16, 23, 38, 45, 56]: meio = posição 4 (16); 23 > 16, vai para a direita (posições 5 a 8); meio = 6 (38); 23 < 38, vai para a esquerda (posição 5); meio = 5 (23): achou em 3 comparações.',
            },
          ],
        },
        {
          titulo: 'Quanto custa cada uma',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tamanho n', 'Busca linear (pior caso)', 'Busca binária (pior caso)'],
              linhas: [
                ['10', '10', '4'],
                ['1.000', '1.000', '10'],
                ['1.000.000', '1.000.000', '20'],
                ['1.000.000.000', '1.000.000.000', '30'],
              ],
              legenda:
                'A binária faz cerca de log2(n) comparações: cada vez que dobra o tamanho, ganha uma comparação a mais.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em notação de complexidade: linear é **O(n)** e binária é **O(log n)**. Um bilhão de itens exige no máximo 30 comparações na binária.',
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
          titulo: 'Qual busca escolher',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Escolha', 'Motivo'],
              linhas: [
                ['Vetor pequeno ou desordenado', 'linear', 'simples e sem preparação'],
                ['Vetor grande, ordenado, muitas buscas', 'binária', 'muito mais rápida'],
                [
                  'Vetor desordenado, muitas buscas',
                  'ordenar uma vez e usar binária, ou usar uma estrutura de busca rápida (mapa)',
                  'o custo de ordenar compensa com muitas buscas',
                ],
                [
                  'Dados que mudam toda hora',
                  'estruturas próprias (árvores, tabelas hash)',
                  'manter a ordem custa caro',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Teste de mesa da binária',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Volta', 'inicio_', 'fim_', 'meio', 'v[meio]', 'Decisão'],
              linhas: [
                ['1', '1', '8', '4', '16', '23 > 16: inicio_ = 5'],
                ['2', '5', '8', '6', '38', '23 < 38: fim_ = 5'],
                ['3', '5', '5', '5', '23', 'achou'],
              ],
              legenda: 'Vetor [3, 8, 12, 16, 23, 38, 45, 56], alvo 23.',
            },
          ],
        },
        {
          titulo: 'Em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function buscaBinaria(v, alvo) {\n  let ini = 0, fim = v.length - 1;\n  while (ini <= fim) {\n    const meio = Math.floor((ini + fim) / 2);\n    if (v[meio] === alvo) return meio;\n    if (alvo < v[meio]) fim = meio - 1;\n    else ini = meio + 1;\n  }\n  return -1; // não encontrado\n}\nconsole.log(buscaBinaria([3, 8, 12, 16, 23, 38, 45, 56], 23)); // 4',
              legenda: 'Na linguagem, os índices começam em 0: o 23 está na posição 4.',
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
                '**Binária em vetor desordenado.** O resultado é imprevisível: a lógica de descartar metade só vale se o vetor estiver ordenado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Erro nos limites.** Esquecer o `+ 1` ou `- 1` ao atualizar `inicio_` e `fim_` pode gerar laço infinito (o mesmo meio repetindo para sempre).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o "não achou".** Toda busca precisa tratar o caso do valor ausente (devolver -1, `falso` ou uma mensagem).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar tipos diferentes** (texto "5" com número 5) e concluir que o valor não existe.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Com vetores gigantes, `(inicio + fim) div 2` pode estourar o limite de inteiros em linguagens de tamanho fixo. Prefira `inicio + (fim - inicio) div 2`. Esse bug existiu por anos em bibliotecas amplamente usadas.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Teste com vetor vazio, de um elemento, alvo no início, no fim e ausente.',
                'Em código de produção, use as buscas prontas da linguagem.',
                'Meça em dados reais antes de otimizar.',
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
                ['Linear', 'O(n); qualquer vetor'],
                ['Binária', 'O(log n); só em vetor ordenado'],
                ['Ideia da binária', 'comparar com o meio e descartar metade'],
                ['Caso ausente', 'sempre tratar'],
                ['Limites', 'cuidado com +1 e -1'],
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
                  'Quantas comparações, no máximo, a binária faz em 1.000 elementos?',
                  '10 (cerca de)',
                ],
                ['A binária funciona em vetor desordenado?', 'não'],
                ['Pior caso da linear em n elementos?', 'n comparações'],
                ['Que valor devolver quando não acha?', 'um sinal como -1 ou falso'],
                ['Quando dobra n, quanto cresce a binária?', 'mais uma comparação'],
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
                'Faça os exercícios e o laboratório de busca.',
                'Próxima aula: **ordenação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
