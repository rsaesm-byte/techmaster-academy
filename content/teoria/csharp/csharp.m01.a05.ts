import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m01.a05',
  resumo:
    'C#: métodos, parâmetros, retorno, parâmetros opcionais e nomeados, sobrecarga, ref, out, in, params, expression-bodied members, tuplas, funções locais e recursão.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Pedaços reutilizáveis',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **método** é um bloco de código com **nome**, que recebe **parâmetros** e pode devolver um **resultado**. Métodos permitem reutilizar lógica, dar nome a ideias e dividir problemas grandes em partes pequenas e testáveis. C# oferece muitos recursos para torná-los expressivos: parâmetros opcionais e nomeados, tuplas, funções locais e métodos de uma linha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um método é uma **receita com nome**: você diz "fazer o molho", fornece os ingredientes (parâmetros) e recebe o prato pronto (retorno), sem repetir os passos toda vez.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static decimal CalcularTotal(decimal preco, int quantidade)\n{\n    return preco * quantidade;\n}\n\nstatic void Saudar(string nome) => Console.WriteLine($"Olá, {nome}!");   // expressão em uma linha\n\ndecimal t = CalcularTotal(12.5m, 3);\nSaudar("Ana");',
              legenda:
                '`void` significa "não devolve nada"; `=>` define métodos curtos (*expression-bodied*).',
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
          titulo: 'Tipos de parâmetros',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Exemplo', 'Para quê'],
              linhas: [
                [
                  'opcional',
                  '`void Enviar(string msg, bool urgente = false)`',
                  'valor padrão se omitido',
                ],
                ['nomeado', '`Enviar(msg: "Oi", urgente: true)`', 'clareza e ordem livre'],
                ['`params`', '`int Somar(params int[] n)`', 'quantidade variável de argumentos'],
                ['`ref`', '`void Dobrar(ref int x)`', 'passar a **variável** (lê e escreve)'],
                ['`out`', '`bool TryX(string s, out int r)`', 'devolver valores adicionais'],
                ['`in`', '`void Usar(in BigStruct s)`', 'passar sem copiar, somente leitura'],
              ],
              legenda:
                'Por padrão, tipos de valor são passados por **cópia**; tipos de referência, por cópia da **referência**.',
            },
          ],
        },
        {
          titulo: 'Sobrecarga e tuplas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static int Somar(int a, int b) => a + b;\nstatic double Somar(double a, double b) => a + b;                  // sobrecarga\nstatic int Somar(params int[] valores) => valores.Sum();\n\nstatic (int Min, int Max) MenorEMaior(int[] v) => (v.Min(), v.Max());    // tupla nomeada\n\nvar (menor, maior) = MenorEMaior(new[] { 5, 2, 9 });                    // desconstrução\nConsole.WriteLine($"{menor} - {maior}");                                 // 2 - 9',
              legenda:
                'Tuplas devolvem **vários valores** sem precisar criar uma classe só para isso.',
            },
          ],
        },
        {
          titulo: 'Recursão e funções locais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static long Fatorial(int n)\n{\n    if (n <= 1) return 1;                    // caso base\n    return n * Fatorial(n - 1);              // passo recursivo\n}\n\nstatic int ContarPares(int[] v)\n{\n    return Contar(0);\n    int Contar(int i) =>                     // função local: só existe dentro do método\n        i >= v.Length ? 0 : (v[i] % 2 == 0 ? 1 : 0) + Contar(i + 1);\n}',
              legenda:
                'Toda recursão precisa de um **caso base** e de um passo que se aproxime dele.',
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
          titulo: 'Decompondo um programa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static decimal[] LerNotas(int quantidade)\n{\n    var notas = new decimal[quantidade];\n    for (int i = 0; i < quantidade; i++)\n    {\n        while (true)\n        {\n            Console.Write($"Nota {i + 1}: ");\n            if (decimal.TryParse(Console.ReadLine(), out decimal n) && n is >= 0 and <= 10)\n            {\n                notas[i] = n;\n                break;\n            }\n            Console.WriteLine("Digite um valor entre 0 e 10.");\n        }\n    }\n    return notas;\n}\n\nstatic decimal Media(decimal[] notas) => notas.Length == 0 ? 0 : notas.Sum() / notas.Length;\n\nstatic string Situacao(decimal media) => media switch\n{\n    >= 7 => "Aprovado",\n    >= 5 => "Recuperação",\n    _ => "Reprovado"\n};\n\nvar notas = LerNotas(3);\nvar m = Media(notas);\nConsole.WriteLine($"Média {m:F1}: {Situacao(m)}");',
              legenda: 'Cada método tem **uma responsabilidade**; o código principal só orquestra.',
            },
          ],
        },
        {
          titulo: 'Parâmetros nomeados e opcionais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'static string Formatar(string texto, bool maiusculas = false, int repeticoes = 1, string separador = " ")\n{\n    var t = maiusculas ? texto.ToUpperInvariant() : texto;\n    return string.Join(separador, Enumerable.Repeat(t, repeticoes));\n}\n\nFormatar("oi");                                     // "oi"\nFormatar("oi", repeticoes: 3, separador: "-");      // "oi-oi-oi"\nFormatar("oi", maiusculas: true);                   // "OI"',
              legenda: 'Parâmetros nomeados deixam chamadas com vários opcionais legíveis.',
            },
          ],
        },
        {
          titulo: 'Como criar bons métodos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Nome com verbo', texto: '`CalcularFrete`, `ValidarCpf`, `EhPar`.' },
                {
                  titulo: 'Uma responsabilidade só',
                  texto: 'Se precisa de "e" para descrever, divida.',
                },
                {
                  titulo: 'Poucos parâmetros',
                  texto: 'Mais de quatro sugere agrupar em um objeto.',
                },
                {
                  titulo: 'Evite efeitos colaterais surpresa',
                  texto: 'Métodos que calculam não deveriam imprimir nem gravar.',
                },
                {
                  titulo: 'Teste isoladamente',
                  texto: 'Métodos pequenos são fáceis de testar com xUnit.',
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
                'Em equipes, a primeira coisa que se avalia no seu código é se ele **lê como uma história**: o método principal chama passos com nomes claros. Métodos curtos reduzem bugs, facilitam testes e permitem que várias pessoas trabalhem no mesmo arquivo. Os padrões `TryX` (com `out`), tuplas e funções locais aparecem com frequência na biblioteca padrão e em código de empresas, e vale reconhecê-los de imediato.',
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
                '**Recursão sem caso base** ou sem progresso: `StackOverflowException` (que **encerra o processo**, sem possibilidade de captura).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar que o método altere uma variável de valor** passada por cópia; use `ref` ou devolva o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `return`** em algum caminho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Abusar de `ref` e `out`:** tuplas e objetos de retorno costumam ser mais claros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Valores opcionais mutáveis** (`List<int> l = null`): use `null` e crie dentro.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Métodos gigantes** que fazem tudo.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobrecargas ambíguas** que confundem a leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudar o valor padrão de um parâmetro opcional** em uma biblioteca exige recompilar quem a usa, pois o valor é copiado para o chamador na compilação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função para validar e-mail, CPF e telefone, tudo junto, tinha 120 linhas e ninguém ousava mexer. Foi dividida em `ValidarEmail`, `ValidarCpf` e `ValidarTelefone`, cada uma com testes. Ao aparecer um novo formato de telefone, a mudança foi em um método de quinze linhas, com testes protegendo os demais. A divisão em métodos pequenos transformou um trecho temido em algo fácil de manter.',
            },
          ],
        },
        {
          titulo: 'Por dentro: passagem de argumentos e a pilha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada chamada cria um **quadro** na pilha da thread com parâmetros e variáveis locais, removido ao retornar. Estruturas grandes copiadas por valor custam tempo, daí o uso de `in` (leitura sem cópia) ou de classes. Funções locais que **capturam variáveis** do método externo podem gerar objetos adicionais no heap (fechamentos); modificadores `static` em funções locais e lambdas impedem capturas acidentais. E, como o C# não faz otimização de recursão em cauda de forma garantida, laços costumam ser mais seguros para repetições longas.',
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
                ['Método', 'nome, parâmetros, retorno'],
                ['Opcional / nomeado', 'valor padrão e `nome: valor`'],
                ['`out` / `ref`', 'devolução extra / passar a variável'],
                ['Tupla', 'vários valores de retorno'],
                ['Recursão', 'caso base + passo recursivo'],
                ['Boa prática', 'uma responsabilidade por método'],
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
                  'Para que servem parâmetros nomeados?',
                  'deixar chamadas legíveis e permitir ordem livre',
                ],
                [
                  'O que é uma tupla?',
                  'um agrupamento de valores, útil para retornar vários resultados',
                ],
                ['O que acontece sem caso base na recursão?', 'estouro de pilha'],
                [
                  'Qual a diferença entre `ref` e `out`?',
                  '`ref` exige valor inicial e permite ler e escrever; `out` serve para devolver valor',
                ],
                [
                  'O que é uma função local?',
                  'um método declarado dentro de outro, visível só nele',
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
                'Próxima aula: **C#: classes, objetos e propriedades**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
