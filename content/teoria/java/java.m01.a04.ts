import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m01.a04',
  resumo:
    'Java: laços while, do-while, for e for-each, break e continue, laços aninhados, arrays unidimensionais e bidimensionais, percorrer, somar e buscar, a classe Arrays e limites de índice.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Repetir e guardar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois recursos de base permitem tratar muitos dados: **laços** (repetem um bloco várias vezes) e **arrays** (guardam vários valores do mesmo tipo em sequência). Juntos, resolvem problemas como somar notas, procurar o maior valor ou imprimir uma tabela.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O array é uma **fileira de caixas numeradas** a partir de 0; o laço é a **pessoa que percorre a fileira**, abrindo uma caixa por vez.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Laço', 'Quando usar', 'Característica'],
              linhas: [
                [
                  '`for`',
                  'número de repetições conhecido',
                  'contador, condição e passo na mesma linha',
                ],
                ['`while`', 'repetir **enquanto** uma condição valer', 'testa antes de entrar'],
                ['`do-while`', 'executar pelo menos uma vez', 'testa depois (ex.: menus)'],
                ['`for-each`', 'percorrer arrays e coleções', 'sem índice, mais simples'],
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
          titulo: 'Os laços em código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'for (int i = 1; i <= 5; i++) {          // 1, 2, 3, 4, 5\n    System.out.println("Linha " + i);\n}\n\nint tentativas = 0;\nwhile (tentativas < 3) {\n    tentativas++;\n}\n\nint opcao;\ndo {\n    opcao = lerOpcao();                  // executa ao menos uma vez\n} while (opcao != 0);\n\nfor (int n : new int[]{2, 4, 6}) {      // for-each\n    System.out.println(n);\n}',
              legenda:
                'No `for`, as três partes são: início (`int i = 1`), condição (`i <= 5`) e passo (`i++`).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Efeito'],
              linhas: [
                ['`break`', 'sai do laço imediatamente'],
                ['`continue`', 'pula para a próxima repetição'],
                ['`return`', 'sai do método inteiro'],
              ],
            },
          ],
        },
        {
          titulo: 'Arrays',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'int[] notas = new int[5];               // 5 posições, iniciadas com 0\nnotas[0] = 8;                           // índices vão de 0 a 4\nint[] pares = {2, 4, 6, 8};             // criação com valores\nSystem.out.println(pares.length);       // 4 (length é atributo, sem parênteses)\n\nString[] nomes = {"Ana", "Bia", "Caio"};\ndouble[][] tabela = new double[3][4];   // matriz 3 linhas x 4 colunas\ntabela[1][2] = 9.5;',
              legenda:
                'Um array tem **tamanho fixo** definido na criação. Acessar um índice fora do intervalo lança `ArrayIndexOutOfBoundsException`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Valor inicial padrão'],
              linhas: [
                ['`int`, `long`, `short`, `byte`', '0'],
                ['`double`, `float`', '0.0'],
                ['`boolean`', '`false`'],
                ['`char`', "`'\\u0000'`"],
                ['objetos (`String`...)', '`null`'],
              ],
            },
          ],
        },
        {
          titulo: 'A classe Arrays',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Para quê'],
              linhas: [
                ['`Arrays.toString(a)`', 'texto legível do array'],
                ['`Arrays.sort(a)`', 'ordena'],
                ['`Arrays.fill(a, v)`', 'preenche com um valor'],
                ['`Arrays.copyOf(a, n)`', 'copia com novo tamanho'],
                ['`Arrays.equals(a, b)`', 'compara o conteúdo'],
                ['`Arrays.binarySearch(a, x)`', 'busca em array **ordenado**'],
                ['`Arrays.deepToString(m)`', 'texto de matrizes'],
              ],
              legenda:
                'Imprimir um array com `System.out.println(a)` mostra algo como `[I@1b6d3586`; use `Arrays.toString`.',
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
          titulo: 'Padrões clássicos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.util.Arrays;\n\npublic class Padroes {\n    public static void main(String[] args) {\n        int[] notas = {7, 9, 4, 10, 6};\n\n        // soma e média\n        int soma = 0;\n        for (int n : notas) soma += n;\n        double media = (double) soma / notas.length;\n\n        // maior valor\n        int maior = notas[0];\n        for (int i = 1; i < notas.length; i++) {\n            if (notas[i] > maior) maior = notas[i];\n        }\n\n        // busca\n        int posicao = -1;\n        for (int i = 0; i < notas.length; i++) {\n            if (notas[i] == 10) { posicao = i; break; }\n        }\n\n        System.out.println(Arrays.toString(notas) + " média=" + media\n            + " maior=" + maior + " posição do 10=" + posicao);\n    }\n}',
              legenda:
                'Acumular, achar máximo e buscar são três padrões que reaparecem em quase todo programa.',
            },
          ],
        },
        {
          titulo: 'Tabuada com laços aninhados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'for (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        System.out.printf("%d x %d = %2d   ", i, j, i * j);\n    }\n    System.out.println();\n}',
              legenda: 'O laço de dentro completa todas as voltas a cada volta do de fora.',
            },
          ],
        },
        {
          titulo: 'Como pensar um laço',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o que se repete', texto: 'Qual é o trabalho de **uma** volta?' },
                { titulo: 'Defina o início e o fim', texto: 'Onde começa e quando termina?' },
                {
                  titulo: 'Defina o que muda a cada volta',
                  texto: 'Contador, acumulador, posição.',
                },
                {
                  titulo: 'Teste o primeiro e o último caso',
                  texto: 'Erros "por um" (off-by-one) estão nas pontas.',
                },
                {
                  titulo: 'Garanta que o laço termina',
                  texto: 'Algo precisa mudar para a condição ficar falsa.',
                },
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
                'Percorrer listas de registros, somar valores, procurar itens e gerar relatórios é a rotina de sistemas de gestão. Em aplicações reais, você usará mais **coleções** (`List`, `Map`) e **Streams** do que arrays puros, mas os conceitos de iteração, acumulação e índices são os mesmos, e os arrays continuam sendo a base de bibliotecas, bytes de arquivos e imagens, e de código de alto desempenho.',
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
                '**Erro "por um" (off-by-one):** `i <= notas.length` em vez de `i < notas.length` acessa uma posição que não existe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Laço infinito:** esquecer de alterar a variável testada (`while (x < 10)` sem `x++`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `==` para comparar arrays:** compara referências. Use `Arrays.equals`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar array com `b = a`:** os dois nomes apontam para o **mesmo** array. Use `Arrays.copyOf` ou `clone()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Modificar a lista enquanto a percorre** com for-each: causa erros ou resultados estranhos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dividir por `length` zero:** média de um array vazio.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto: '**Arrays têm tamanho fixo.** Para quantidades variáveis, use `ArrayList`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa de notas fazia `for (int i = 0; i <= notas.length; i++)` e quebrava com `ArrayIndexOutOfBoundsException: Index 5 out of bounds for length 5`. A leitura da mensagem já apontava o problema: o índice válido mais alto é 4. A correção foi trocar `<=` por `<`. Lição: leia a mensagem de erro inteira; ela diz **qual índice** e **qual tamanho**, e geralmente a linha exata.',
            },
          ],
        },
        {
          titulo: 'Por dentro: arrays são objetos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em Java, um array é um **objeto** que vive no heap e tem o atributo `length`. A variável guarda apenas uma **referência** a ele, e por isso passar um array a um método permite que o método **altere** o conteúdo original. Matrizes são "arrays de arrays": cada linha pode ter tamanho diferente (*jagged arrays*). E, ao contrário de C, o Java **verifica os limites** a cada acesso, trocando travamentos misteriosos e falhas de segurança por uma exceção clara.',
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
                ['`for`', 'repetições conhecidas'],
                ['`while` / `do-while`', 'repetir enquanto a condição valer'],
                ['for-each', 'percorre sem índice'],
                ['Array', 'tamanho fixo, índice a partir de 0'],
                ['`Arrays`', 'toString, sort, copyOf, fill...'],
                ['Off-by-one', 'cuidado com `<` e `<=`'],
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
                ['Qual o primeiro índice de um array?', '0'],
                [
                  'Qual a diferença entre `while` e `do-while`?',
                  'o do-while executa ao menos uma vez',
                ],
                ['Como mostrar um array de forma legível?', 'com `Arrays.toString`'],
                ['O que `b = a` faz com arrays?', 'faz os dois nomes apontarem para o mesmo array'],
                [
                  'O que é uma exceção `ArrayIndexOutOfBounds`?',
                  'acesso a um índice fora do intervalo válido',
                ],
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
                'Próxima aula: **Métodos e recursão**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
