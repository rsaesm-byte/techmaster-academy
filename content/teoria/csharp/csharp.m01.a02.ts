import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m01.a02',
  resumo:
    'C#: variáveis e constantes, operadores aritméticos, relacionais e lógicos, conversões e Parse/TryParse, leitura com Console.ReadLine, formatação, operadores de nulabilidade e precedência.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Variáveis e contas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **variável** é um espaço nomeado e tipado que guarda um valor. **Operadores** combinam valores para calcular e decidir. Com a **entrada de dados** (`Console.ReadLine`), seus programas passam a conversar com quem os usa: calculadoras, conversores, cadastros simples.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma variável é uma **gaveta etiquetada**: a etiqueta é o nome, o formato da gaveta é o tipo (só cabe o que combina) e o conteúdo pode ser trocado quando quiser.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int quantidade = 3;\ndecimal preco = 12.5m;\nconst decimal Imposto = 0.18m;                  // constante: nunca muda\ndecimal total = quantidade * preco * (1 + Imposto);\nquantidade = 4;                                 // reatribuição\nvar nome = "Ana";                               // tipo inferido: string',
              legenda:
                '`const` é resolvida em compilação; `readonly` (em campos) pode ser definida no construtor.',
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
          titulo: 'Operadores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Operadores', 'Exemplo'],
              linhas: [
                ['aritméticos', '`+ - * / %`', '`10 % 3` → `1`'],
                ['atribuição', '`= += -= *= /= ??=`', '`total += 5;`'],
                ['incremento', '`++` `--`', '`i++`'],
                ['relacionais', '`== != < > <= >=`', '`idade >= 18`'],
                ['lógicos', '`&&` `||` `!`', '`ativo && idade >= 18`'],
                ['ternário', '`cond ? a : b`', '`nota >= 7 ? "Aprovado" : "Reprovado"`'],
                ['nulabilidade', '`??`, `?.`, `??=`', '`nome ?? "anônimo"`'],
                [
                  'intervalo e índice',
                  '`^1`, `..`',
                  '`lista[^1]` (último), `texto[..3]` (3 primeiros)',
                ],
              ],
              legenda:
                '`&&` e `||` têm **curto-circuito**: o segundo operando só é avaliado se necessário.',
            },
          ],
        },
        {
          titulo: 'Conversões',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Como', 'Observação'],
              linhas: [
                ['implícita (sem perda)', '`long l = 5;`', 'de tipo menor para maior'],
                ['explícita (cast)', '`int i = (int)9.99;` → `9`', 'pode perder dados'],
                [
                  'texto → número (seguro)',
                  '`int.TryParse(txt, out int n)`',
                  'não lança exceção; devolve `bool`',
                ],
                [
                  'texto → número (direto)',
                  '`int.Parse(txt)`',
                  'lança `FormatException` se inválido',
                ],
                ['qualquer → texto', '`n.ToString()`, `$"{n}"`', ''],
                ['`Convert`', '`Convert.ToInt32("42")`', 'aceita `null` (vira 0)'],
              ],
              legenda: 'Para dados digitados por pessoas, prefira **sempre** `TryParse`.',
            },
          ],
        },
        {
          titulo: 'Precedência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ordem', 'Operadores'],
              linhas: [
                ['1', '`( )`'],
                ['2', '`++ -- !` (unários)'],
                ['3', '`* / %`'],
                ['4', '`+ -`'],
                ['5', '`< > <= >=`'],
                ['6', '`== !=`'],
                ['7', '`&&`'],
                ['8', '`||`'],
                ['9', '`??` e `?:`'],
                ['10', '`=` e atribuições compostas'],
              ],
              legenda: 'Parênteses deixam a intenção clara e evitam erros.',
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
          titulo: 'Lendo dados com validação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'Console.Write("Preço: ");\nstring? entradaPreco = Console.ReadLine();\n\nConsole.Write("Quantidade: ");\nstring? entradaQtd = Console.ReadLine();\n\nif (decimal.TryParse(entradaPreco, out decimal preco) &&\n    int.TryParse(entradaQtd, out int qtd) && qtd > 0)\n{\n    decimal total = preco * qtd;\n    Console.WriteLine($"Total: {total:C}");\n}\nelse\n{\n    Console.WriteLine("Entrada inválida. Digite números válidos.");\n}',
              legenda:
                '`TryParse` + `out` + condição evita que uma digitação errada derrube o programa.',
            },
          ],
        },
        {
          titulo: 'Exemplos de operadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int a = 17, b = 5;\nConsole.WriteLine(a / b);             // 3\nConsole.WriteLine(a % b);             // 2\nConsole.WriteLine((double)a / b);     // 3.4\nbool maior = a > b && b > 0;          // true\n\nstring? apelido = null;\nstring exibido = apelido ?? "sem apelido";     // "sem apelido"\napelido ??= "Ani";                              // atribui se for null\n\nstring faixa = a >= 18 ? "adulto" : "menor";\nstring texto = "Programação";\nConsole.WriteLine(texto[..4]);        // "Prog"',
              legenda: 'O `%` serve para saber se um número é par (`n % 2 == 0`) e para ciclos.',
            },
          ],
        },
        {
          titulo: 'Roteiro para resolver uma conta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique entradas e saídas',
                  texto: 'Quem informa o quê? O que será mostrado?',
                },
                { titulo: 'Escolha os tipos', texto: '`int`, `decimal`, `string`, `bool`.' },
                { titulo: 'Escreva a fórmula com parênteses', texto: 'Deixa a ordem explícita.' },
                { titulo: 'Valide as entradas', texto: '`TryParse` e verificações de faixa.' },
                {
                  titulo: 'Teste valores comuns e extremos',
                  texto: 'Zero, negativos, vazios, números enormes.',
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
                'Validação de entrada é uma das tarefas mais repetidas em desenvolvimento: formulários, arquivos importados, APIs. Aprender cedo a **não confiar** no que chega (texto digitado, campos vazios, formatos regionais como `1.234,56`) evita falhas e brechas de segurança. Em sistemas financeiros, o uso de `decimal` e de formatos de cultura bem definidos faz a diferença entre relatórios que conferem e relatórios que "quase" conferem.',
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
                '**`int.Parse` com texto digitado:** `FormatException` ao primeiro erro de digitação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer que `ReadLine` pode devolver `null`** (fim de entrada).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Variável não atribuída:** o compilador recusa o uso de variável local sem valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estouro de inteiro silencioso:** `int.MaxValue + 1` dá número negativo por padrão; use `checked` quando precisar de erro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cast que trunca:** `(int)3.99` vale 3; para arredondar use `Math.Round`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparar `double` com `==`:** use tolerância ou `decimal`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cultura:** `decimal.Parse("1,5")` depende da cultura do computador; defina `CultureInfo.InvariantCulture` ou `pt-BR` explicitamente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`Math.Round` usa arredondamento "bancário"** por padrão (2,5 → 2). Para o arredondamento comum, passe `MidpointRounding.AwayFromZero`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa de importação lia valores como "1.234,56" em um servidor com cultura `en-US` e interpretava como 1,23456. Os totais saíam absurdamente pequenos, sem erro algum. A correção foi indicar a cultura na leitura (`decimal.Parse(txt, new CultureInfo("pt-BR"))`) e registrar em log os valores que falhavam. Problemas de cultura são silenciosos; convém testar com ambientes de idiomas diferentes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: parâmetros out e retorno múltiplo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `out` permite que um método **devolva mais de um valor**: `TryParse` devolve `bool` (deu certo?) e entrega o número convertido pelo parâmetro `out`. O padrão `Try...` é muito comum na biblioteca do .NET (`Dictionary.TryGetValue`, `Guid.TryParse`) e evita o custo de exceções em fluxos esperados, como entradas inválidas de usuários. Na declaração, `out int n` já cria a variável no ponto de uso, e `out _` descarta o valor quando só o resultado `bool` interessa.',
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
                ['`const`', 'valor fixo em compilação'],
                ['`TryParse`', 'conversão segura'],
                ['`??`', 'valor padrão para null'],
                ['`decimal`', 'dinheiro'],
                ['`out`', 'devolve valor extra'],
                ['Cultura', 'defina ao ler e formatar números'],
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
                ['Como converter texto digitado com segurança?', 'com `TryParse`'],
                ['O que faz `??`?', 'devolve o valor da direita se o da esquerda for null'],
                ['Quanto vale `17 % 5`?', '2'],
                [
                  'Por que usar `decimal` para dinheiro?',
                  'porque representa decimais com exatidão',
                ],
                [
                  'O que é o parâmetro `out`?',
                  'um parâmetro por onde o método devolve um valor adicional',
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
                'Próxima aula: **Condicionais, switch e operadores lógicos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
