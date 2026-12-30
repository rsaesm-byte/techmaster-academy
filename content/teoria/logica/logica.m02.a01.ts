import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'logica.m02.a01',
  resumo:
    'Como guardar muitos valores em um só nome: declarar vetores, usar índices, percorrer com laços e resolver soma, média, maior valor e busca.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Muitos valores, um só nome',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagine guardar as notas de 30 alunos: criar 30 variáveis (`nota1`, `nota2`...) seria um pesadelo. O **vetor** (ou *array*) resolve isso: um único nome que guarda uma **sequência de valores do mesmo tipo**, cada um em uma **posição** numerada, chamada **índice**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Vetor + laço é a dupla fundamental da programação: o vetor guarda os dados; o laço `para` visita cada posição. Quase todo problema com listas usa essa combinação.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Vetor',
                  texto: 'Coleção de elementos do mesmo tipo, acessados por índice.',
                },
                {
                  termo: 'Índice',
                  texto:
                    'O número da posição (começa em 1 neste curso; em muitas linguagens, em 0).',
                },
                { termo: 'Elemento', texto: 'O valor guardado em uma posição.' },
                { termo: 'Tamanho', texto: 'Quantidade de posições do vetor.' },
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
          titulo: 'Declaração e acesso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'var\n  notas: vetor[1..5] de real\ninicio\n  notas[1] <- 8\n  notas[2] <- 6.5\n  notas[3] <- 9\n  escreva(notas[3])\nfimalgoritmo',
              legenda: '`vetor[1..5]` cria cinco posições, de 1 a 5. `notas[3]` lê a terceira.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Posição (índice)', '1', '2', '3', '4', '5'],
              linhas: [['Valor', '8', '6,5', '9', '?', '?']],
              legenda: 'Posições ainda sem valor atribuído têm conteúdo indefinido.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Acessar um índice **fora dos limites** (por exemplo, `notas[6]` ou `notas[0]`) é um erro grave: o programa para, ou, em algumas linguagens, lê lixo da memória.',
            },
          ],
        },
        {
          titulo: 'Percorrendo com um laço',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte: 'para i de 1 ate 5 faca\n  escreva("Nota ", i, ": ", notas[i])\nfimpara',
              legenda: 'O índice `i` muda a cada volta e escolhe a posição visitada.',
            },
          ],
        },
        {
          titulo: 'Padrões clássicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Ideia'],
              linhas: [
                ['Somar todos', 'acumulador começa em 0 e soma cada elemento'],
                ['Média', 'soma ÷ quantidade de elementos'],
                [
                  'Contar os que atendem a uma condição',
                  'contador incrementa quando a condição vale',
                ],
                ['Maior valor', 'começa com o primeiro e compara com os demais'],
                ['Buscar um valor', 'percorre até encontrar (ou acabar o vetor)'],
                ['Copiar / inverter', 'usa dois índices: um do início e outro do fim'],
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
          titulo: 'Maior valor e sua posição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'maior <- v[1]\nposicao <- 1\npara i de 2 ate n faca\n  se v[i] > maior entao\n    maior <- v[i]\n    posicao <- i\n  fimse\nfimpara\nescreva(maior, " na posição ", posicao)',
              legenda:
                'Começa assumindo que o primeiro é o maior e atualiza quando acha um valor maior.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Com v = [4, 9, 2, 9, 7]: maior começa 4; em i=2, 9 > 4, então maior = 9 (posição 2); em i=4, 9 > 9 é falso, então mantém a primeira ocorrência. Saída: 9 na posição 2.',
            },
          ],
        },
        {
          titulo: 'Média e quantos estão acima dela',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Primeira passada', texto: 'Soma todos os elementos e calcula a média.' },
                {
                  titulo: 'Segunda passada',
                  texto: 'Percorre de novo, contando quantos elementos são maiores que a média.',
                },
                { titulo: 'Saída', texto: 'Escreve a média e a contagem.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando uma resposta depende de um resultado que só se conhece **depois** de ver todos os dados (como a média), é comum fazer **duas passadas** pelo vetor.',
            },
          ],
        },
        {
          titulo: 'Inverter um vetor',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'para i de 1 ate n div 2 faca\n  aux <- v[i]\n  v[i] <- v[n - i + 1]\n  v[n - i + 1] <- aux\nfimpara',
              legenda:
                'Troca o primeiro com o último, o segundo com o penúltimo, e assim por diante, só até a metade.',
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
                '**Índice fora do limite.** Num vetor de 5 posições, `para i de 1 ate 6` tenta ler a posição 6 e falha. Use o tamanho real do vetor como limite.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confusão entre índice e valor.** `v[3]` é o **conteúdo** da posição 3; `3` é a **posição**. Em "maior valor", guarde também a posição se precisar dela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Inicializar o maior com 0.** Se todos os valores forem negativos, o 0 vence indevidamente. Comece pelo primeiro elemento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir pela quantidade errada** ao calcular a média ou esquecer que o vetor pode estar vazio (divisão por zero).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em muitas linguagens (Python, Java, JavaScript, C#), o primeiro índice é **0**, e não 1. Um vetor de 5 posições vai de 0 a 4. Fique atento ao mudar de linguagem.',
            },
          ],
        },
        {
          titulo: 'Matrizes: vetores de vetores',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'Um vetor pode ter **duas dimensões**: uma **matriz**, como uma tabela com linhas e colunas. `m[2, 3]` é o elemento da linha 2, coluna 3. Para percorrer, usam-se dois laços `para` aninhados. Planilhas, imagens (linhas e colunas de pixels) e tabuleiros de jogo são matrizes. Quando o número de elementos não é conhecido de antemão, linguagens modernas oferecem listas dinâmicas, que crescem e encolhem conforme a necessidade, mas o raciocínio de índice e laço continua o mesmo.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Guarde o tamanho em uma variável (`n`) e use-a nos laços.',
                'Dê ao vetor um nome no plural (`notas`, `precos`).',
                'Antes de acessar um índice calculado, garanta que está dentro dos limites.',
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
                ['Vetor', 'vários valores do mesmo tipo sob um nome'],
                ['Índice', 'posição; atenção a onde começa (1 ou 0)'],
                ['Percorrer', '`para i de 1 ate n`'],
                ['Padrões', 'soma, média, contagem, maior/menor, busca'],
                ['Erro clássico', 'índice fora do intervalo'],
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
                ['Num vetor[1..8], qual é o último índice?', '8'],
                ['Como somar todos os elementos?', 'acumulador em 0 e laço somando v[i]'],
                ['Por que não iniciar o maior com 0?', 'pode haver só valores negativos'],
                ['O que é `v[i + 1]` quando i = n?', 'um índice fora do vetor'],
                ['Para inverter, até onde vai o laço?', 'até a metade (n div 2)'],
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
                'Faça os exercícios e o laboratório de vetores.',
                'Próxima aula: **funções e procedimentos**, para organizar o código.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
