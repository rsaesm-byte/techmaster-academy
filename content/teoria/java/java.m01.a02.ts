import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m01.a02',
  resumo:
    'Java: variáveis e constantes, escopo, operadores aritméticos, relacionais e lógicos, conversões de tipo (casting), incremento, precedência, leitura de dados com Scanner e saída formatada.',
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
                'Uma **variável** é um espaço de memória com **nome** e **tipo** que guarda um valor que pode mudar. **Operadores** combinam valores: somam, comparam, decidem. Com variáveis, operadores e **entrada de dados** (ler do teclado), você já escreve programas interativos, como calculadoras e conversores.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma variável é uma **caixa etiquetada**: o rótulo é o nome, o formato da caixa é o tipo (só cabe o que combina com ela), e o conteúdo pode ser trocado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'int quantidade = 3;                 // declaração com valor inicial\ndouble preco = 12.5;\nfinal double IMPOSTO = 0.18;        // constante: não pode mudar\ndouble total = quantidade * preco * (1 + IMPOSTO);\nquantidade = 4;                     // reatribuição',
              legenda:
                '`final` impede nova atribuição; por convenção, constantes têm nome em MAIÚSCULAS.',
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
                ['aritméticos', '`+ - * / %`', '`10 % 3` → `1` (resto)'],
                ['atribuição', '`= += -= *= /=`', '`total += 5;`'],
                ['incremento', '`++` `--`', '`i++` soma 1'],
                ['relacionais', '`== != < > <= >=`', '`idade >= 18`'],
                ['lógicos', '`&&` (e), `||` (ou), `!` (não)', '`idade >= 18 && ativo`'],
                ['ternário', '`cond ? a : b`', '`nota >= 7 ? "Aprovado" : "Reprovado"`'],
              ],
              legenda:
                'Os operadores `&&` e `||` usam **curto-circuito**: o segundo lado só é avaliado se necessário.',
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
                ['5', '`< <= > >=`'],
                ['6', '`== !=`'],
                ['7', '`&&`'],
                ['8', '`||`'],
                ['9', '`= += -=`'],
              ],
              legenda: 'Na dúvida, use parênteses: deixam a intenção clara para quem lê.',
            },
          ],
        },
        {
          titulo: 'Conversão de tipos (casting)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Quando ocorre', 'Exemplo'],
              linhas: [
                [
                  'ampliação (implícita)',
                  'de tipo menor para maior, sem perda',
                  '`double d = 5;` → `5.0`',
                ],
                [
                  'redução (explícita)',
                  'de maior para menor, **pode perder dados**',
                  '`int i = (int) 9.99;` → `9`',
                ],
                [
                  'de texto para número',
                  'com métodos das classes "wrapper"',
                  '`Integer.parseInt("42")`, `Double.parseDouble("3.5")`',
                ],
                ['número para texto', 'concatenação ou `String.valueOf`', '`"" + 42`'],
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
          titulo: 'Lendo dados com Scanner',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.util.Scanner;\n\npublic class Calculadora {\n    public static void main(String[] args) {\n        Scanner entrada = new Scanner(System.in);\n\n        System.out.print("Informe o preço: ");\n        double preco = entrada.nextDouble();\n\n        System.out.print("Informe a quantidade: ");\n        int qtd = entrada.nextInt();\n        entrada.nextLine();                    // consome a quebra de linha pendente\n\n        System.out.print("Nome do cliente: ");\n        String nome = entrada.nextLine();\n\n        double total = preco * qtd;\n        System.out.printf("%s, o total é R$ %.2f%n", nome, total);\n        entrada.close();\n    }\n}',
              legenda:
                'Depois de `nextInt()` ou `nextDouble()`, use um `nextLine()` extra antes de ler um texto com `nextLine()`.',
            },
          ],
        },
        {
          titulo: 'Exemplos de operadores',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'int a = 17, b = 5;\nSystem.out.println(a / b);        // 3  (divisão inteira)\nSystem.out.println(a % b);        // 2  (resto)\nSystem.out.println((double) a / b); // 3.4\nboolean maior = a > b && b > 0;   // true\nint dias = 100;\nint semanas = dias / 7;           // 14\nint sobra = dias % 7;             // 2\nString faixa = a >= 18 ? "adulto" : "menor";',
              legenda:
                'O `%` é ótimo para saber se um número é par (`n % 2 == 0`) ou para "dar a volta" em contagens.',
            },
          ],
        },
        {
          titulo: 'Roteiro para resolver um problema de conta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique entradas e saídas',
                  texto: 'O que o usuário informa? O que deve ser mostrado?',
                },
                { titulo: 'Escolha os tipos', texto: 'Inteiro, decimal, texto ou lógico?' },
                { titulo: 'Escreva a fórmula', texto: 'Com parênteses para deixar clara a ordem.' },
                {
                  titulo: 'Teste com valores simples',
                  texto: 'Que você consiga conferir de cabeça.',
                },
                { titulo: 'Teste os extremos', texto: 'Zero, números negativos, valores enormes.' },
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
                'Calcular, converter e validar valores é a rotina de qualquer sistema: impostos, descontos, prazos, conversões de unidade. Entender conversões de tipo, divisão inteira e arredondamento evita erros sutis que aparecem em faturas e relatórios. E ler dados de forma segura (ver adiante, validação e exceções) é o início de qualquer sistema que recebe informação de pessoas.',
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
                '**Variável não inicializada:** o compilador recusa o uso de variável local sem valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar fora do escopo:** variável declarada dentro de `{ }` só existe ali.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**O `nextLine()` "pulado"** depois de `nextInt()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estouro (overflow) de `int`:** `Integer.MAX_VALUE + 1` vira número negativo, sem erro. Use `long` quando os valores forem grandes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Casting que perde informação:** `(int) 3.99` vale 3, não 4. Para arredondar use `Math.round`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`i++` x `++i`:** o primeiro usa o valor e depois soma; o segundo soma e depois usa. Evite misturar em expressões complexas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`double` e igualdade:** não compare decimais com `==`; compare a diferença com uma tolerância, ou use `BigDecimal`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um programa de caixa calculava o troco com `double` e, em certos valores, mostrava `R$ 0.30000000000000004` de troco. A solução foi trabalhar em **centavos**, com inteiros (`long`), e formatar só na exibição. É uma técnica clássica: guardar valores monetários como inteiros do menor centavo evita erros de arredondamento acumulados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: promoção numérica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma expressão com tipos diferentes, o Java **promove** todos ao tipo mais amplo antes de calcular: `int + double` vira `double`; `byte` e `short` viram `int` em contas. Por isso `byte c = a + b;` (com `a` e `b` `byte`) **não compila**: a soma é `int`, e reduzir exige casting explícito. Entender essa regra explica erros de compilação que parecem estranhos ("possible lossy conversion") e ajuda a escolher tipos conscientes.',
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
                ['Variável', 'nome + tipo + valor'],
                ['`final`', 'constante'],
                ['`/` e `%`', 'quociente e resto'],
                ['`&&` `||` `!`', 'lógica com curto-circuito'],
                ['Casting', '`(int) x` pode perder dados'],
                ['Scanner', '`nextInt`, `nextLine`...'],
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
                ['Quanto vale `17 % 5`?', '2'],
                ['O que faz `final`?', 'impede que a variável receba outro valor'],
                ['O que faz `(int) 3.99`?', 'trunca para 3'],
                [
                  'Por que o `nextLine()` é "pulado"?',
                  'a quebra de linha após `nextInt()` fica no buffer',
                ],
                ['Como evitar erros de centavos?', 'usando inteiros em centavos ou `BigDecimal`'],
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
                'Próxima aula: **if, else e switch**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
