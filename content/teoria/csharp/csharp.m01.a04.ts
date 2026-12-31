import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m01.a04',
  resumo:
    'C#: laços for, foreach, while e do-while, break e continue, arrays unidimensionais e multidimensionais, List<T>, Span e índices, métodos de Array, laços aninhados e erros por um.',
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
                '**Laços** repetem um bloco várias vezes; **arrays** e **listas** guardam muitos valores do mesmo tipo. Juntos, resolvem a maior parte dos problemas de tratamento de dados: somar, filtrar, procurar o maior, montar tabelas e relatórios. Em C#, o dia a dia usa mais `List<T>` do que arrays puros, porque ela **cresce e diminui** conforme necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O array é uma **fileira fixa de caixas numeradas** a partir de 0; a `List<T>` é uma **fileira elástica** que ganha ou perde caixas; o laço é a pessoa que passa por elas, uma de cada vez.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Laço', 'Quando usar'],
              linhas: [
                ['`for`', 'número de voltas conhecido, precisa do índice'],
                ['`foreach`', 'percorrer coleções, sem índice'],
                ['`while`', 'repetir enquanto uma condição valer'],
                ['`do { } while`', 'executar ao menos uma vez'],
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
          titulo: 'Os laços',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'for (int i = 1; i <= 5; i++)\n    Console.WriteLine($"Linha {i}");\n\nint tentativas = 0;\nwhile (tentativas < 3) tentativas++;\n\nstring? senha;\ndo\n{\n    Console.Write("Senha: ");\n    senha = Console.ReadLine();\n} while (senha != "1234");\n\nforeach (var nome in new[] { "Ana", "Bia", "Caio" })\n    Console.WriteLine(nome);\n\nforeach (int n in Enumerable.Range(1, 5)) { if (n == 3) continue; if (n == 5) break; Console.Write(n); }',
              legenda: '`break` sai do laço; `continue` pula para a próxima volta.',
            },
          ],
        },
        {
          titulo: 'Arrays',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int[] notas = new int[5];                 // 5 posições, iniciadas com 0\nnotas[0] = 8;\nint[] pares = { 2, 4, 6, 8 };\nint total = pares.Length;                 // Length (propriedade)\nint ultimo = pares[^1];                   // último elemento\nint[] meio = pares[1..3];                 // {4, 6}  (fatia)\n\nint[,] matriz = new int[3, 4];            // matriz 3 x 4\nmatriz[1, 2] = 9;\n\nArray.Sort(pares);\nArray.Reverse(pares);\nint pos = Array.IndexOf(pares, 6);',
              legenda: 'Acessar um índice fora do intervalo lança `IndexOutOfRangeException`.',
            },
          ],
        },
        {
          titulo: 'List<T>',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var nomes = new List<string> { "Ana", "Bia" };\nnomes.Add("Caio");\nnomes.Insert(0, "Zé");\nnomes.Remove("Bia");\nnomes.RemoveAt(0);\nbool tem = nomes.Contains("Ana");\nnomes.Sort();\nConsole.WriteLine(nomes.Count);           // Count (não Length)\nstring primeiro = nomes[0];\n\nList<int> numeros = [1, 2, 3, 4];         // expressão de coleção (C# 12)',
              legenda:
                '`List<T>` guarda os elementos em um array interno que **cresce** automaticamente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Array', 'List<T>'],
              linhas: [
                ['tamanho', 'fixo', 'dinâmico'],
                ['quantidade', '`.Length`', '`.Count`'],
                ['adicionar', 'não', '`Add`, `Insert`'],
                [
                  'uso típico',
                  'dados de tamanho conhecido, desempenho',
                  'a maioria dos casos do dia a dia',
                ],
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
          titulo: 'Padrões clássicos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int[] notas = { 7, 9, 4, 10, 6 };\n\nint soma = 0;\nforeach (int n in notas) soma += n;\ndouble media = (double)soma / notas.Length;\n\nint maior = notas[0];\nfor (int i = 1; i < notas.Length; i++)\n    if (notas[i] > maior) maior = notas[i];\n\nint posicao = -1;\nfor (int i = 0; i < notas.Length; i++)\n{\n    if (notas[i] == 10) { posicao = i; break; }\n}\n\nConsole.WriteLine($"[{string.Join(", ", notas)}] média={media:F1} maior={maior} posição do 10={posicao}");',
              legenda:
                '`string.Join` mostra o conteúdo de um array ou lista; `Console.WriteLine(array)` não.',
            },
          ],
        },
        {
          titulo: 'Tabuada com laços aninhados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'for (int i = 1; i <= 3; i++)\n{\n    for (int j = 1; j <= 3; j++)\n        Console.Write($"{i} x {j} = {i * j,2}   ");\n    Console.WriteLine();\n}',
              legenda: 'O laço de dentro completa todas as voltas a cada volta do laço de fora.',
            },
          ],
        },
        {
          titulo: 'Como pensar um laço',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o que acontece em uma volta',
                  texto: 'O trabalho de **um** elemento.',
                },
                { titulo: 'Defina o início e o fim', texto: 'Onde começa e quando para.' },
                {
                  titulo: 'Defina o que muda a cada volta',
                  texto: 'Contador, acumulador, posição.',
                },
                {
                  titulo: 'Teste o primeiro e o último caso',
                  texto: 'Erros por um estão nas pontas.',
                },
                {
                  titulo: 'Garanta o término',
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
                'Percorrer registros, acumular totais, procurar itens e montar relatórios é rotina em sistemas de gestão. Mais adiante, a maior parte desses laços será substituída por **LINQ** (`Where`, `Select`, `Sum`), mais curto e legível, mas entender o laço por baixo explica o que o LINQ faz e quando o `foreach` ainda é a melhor opção, como em processamentos com várias etapas e controle de fluxo.',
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
              texto: '**Erro por um:** `i <= arr.Length` acessa uma posição que não existe.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar a lista dentro do `foreach`:** `InvalidOperationException: Collection was modified`. Use `RemoveAll` ou um laço `for` de trás para frente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Laço infinito:** esquecer de mudar a variável testada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar array com `b = a`:** os dois nomes apontam para o mesmo array. Use `Array.Copy` ou `a.ToArray()`/`.Clone()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alterar a variável do `foreach`:** não é permitido; ela é só leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Média de coleção vazia:** divisão por zero ou `NaN`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`Length` x `Count`:** arrays usam `Length`; listas, `Count`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`foreach` sobre `IEnumerable` com consultas LINQ** pode reexecutar a consulta a cada uso; materialize com `ToList()` se for usar várias vezes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma rotina removia da lista os chamados antigos com `foreach` + `Remove` e travava com "Collection was modified". A correção foi uma linha: `chamados.RemoveAll(c => c.Antigo)`. O mesmo erro aparece em qualquer linguagem: **não modifique a coleção enquanto a percorre**; use a operação própria da coleção ou crie uma nova lista com os itens que ficam.',
            },
          ],
        },
        {
          titulo: 'Por dentro: arrays, List e Span',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um array é um bloco **contíguo** de memória; por isso o acesso por índice é imediato. A `List<T>` guarda um array interno com **capacidade** maior ou igual ao tamanho; quando enche, aloca outro com o dobro e copia os dados. Se você sabe o tamanho aproximado, informe na criação (`new List<int>(10_000)`) e evite recópias. O tipo `Span<T>` permite trabalhar com **fatias** de arrays sem copiar, muito usado em código de alto desempenho, como processamento de textos e arquivos grandes.',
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
                ['`for` / `foreach`', 'com índice / sem índice'],
                ['`while` / `do`', 'enquanto / pelo menos uma vez'],
                ['Array', 'fixo, `Length`'],
                ['`List<T>`', 'dinâmico, `Count`'],
                ['`^1` e `..`', 'último e fatia'],
                ['Modificar enquanto percorre', 'evite'],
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
                  'Qual a diferença entre `Length` e `Count`?',
                  'Length é de arrays; Count, de listas',
                ],
                ['Como pegar o último elemento?', 'com `lista[^1]`'],
                [
                  'Por que não remover itens dentro do `foreach`?',
                  'a coleção foi modificada e a enumeração falha',
                ],
                ['O que `RemoveAll` faz?', 'remove todos os itens que satisfazem uma condição'],
                ['Quando preferir `List<T>` a array?', 'quando a quantidade de itens varia'],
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
                'Próxima aula: **Métodos, parâmetros e retorno**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
