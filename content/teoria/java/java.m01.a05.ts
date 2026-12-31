import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m01.a05',
  resumo:
    'Java: métodos, parâmetros e retorno, sobrecarga, escopo, passagem por valor, varargs, métodos estáticos, recursão com caso base, pilha de chamadas e boas práticas de decomposição.',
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
                'Um **método** é um bloco de código com nome, que pode receber **parâmetros** e devolver um **resultado**. Ele permite **reutilizar** lógica, **dar nome** a ideias ("calcularDesconto") e **dividir** problemas grandes em partes pequenas e testáveis. A **recursão** é um caso especial em que um método chama a si mesmo para resolver versões menores do mesmo problema.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um método é uma **receita com nome**: você diz "faça o molho" e não repete todos os passos; os ingredientes são os parâmetros, e o prato pronto é o retorno.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static double calcularTotal(double preco, int quantidade) {\n    return preco * quantidade;\n}\n\nstatic void saudar(String nome) {         // void: não devolve nada\n    System.out.println("Olá, " + nome + "!");\n}\n\ndouble t = calcularTotal(12.5, 3);        // chamada\nsaudar("Ana");',
              legenda:
                'Estrutura: modificadores, tipo de retorno, nome, parâmetros entre parênteses e corpo entre chaves.',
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
          titulo: 'Elementos de um método',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função', 'Exemplo'],
              linhas: [
                ['Assinatura', 'nome + tipos dos parâmetros', '`calcularTotal(double, int)`'],
                ['Tipo de retorno', 'o que devolve (`void` se nada)', '`double`'],
                ['Parâmetros', 'valores recebidos', '`double preco, int quantidade`'],
                ['`return`', 'devolve o valor e encerra o método', '`return preco * quantidade;`'],
                ['Variáveis locais', 'existem só dentro do método', '`double total`'],
              ],
              legenda:
                'Todo caminho de um método com retorno precisa terminar em `return`, senão não compila.',
            },
          ],
        },
        {
          titulo: 'Passagem por valor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em Java, os argumentos são sempre passados **por valor**: o método recebe uma **cópia**. Para tipos primitivos, alterar o parâmetro não afeta a variável original. Para objetos e arrays, a cópia é da **referência**: o método pode **alterar o objeto** apontado, mas não faz a variável do chamador apontar para outro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo do argumento', 'Alterar o parâmetro dentro do método...'],
              linhas: [
                ['`int`, `double`, `boolean`...', 'não afeta o original'],
                ['objeto ou array (mudar o conteúdo)', 'afeta o original (mesmo objeto)'],
                ['objeto (reatribuir o parâmetro)', 'não afeta o original'],
                ['`String` (imutável)', 'nunca muda o original'],
              ],
            },
          ],
        },
        {
          titulo: 'Sobrecarga e varargs',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static int somar(int a, int b)          { return a + b; }\nstatic double somar(double a, double b) { return a + b; }   // sobrecarga\nstatic int somar(int... valores) {                          // varargs\n    int soma = 0;\n    for (int v : valores) soma += v;\n    return soma;\n}\n\nsomar(2, 3);          // 5\nsomar(1.5, 2.5);      // 4.0\nsomar(1, 2, 3, 4);    // 10',
              legenda:
                '**Sobrecarga:** mesmo nome, parâmetros diferentes. O compilador escolhe pela lista de argumentos (não pelo retorno).',
            },
          ],
        },
        {
          titulo: 'Recursão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um método recursivo precisa de: um **caso base** (quando para) e um **passo recursivo** (que se aproxima do caso base). Cada chamada fica empilhada na **pilha de chamadas** até a resposta voltar.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static long fatorial(int n) {\n    if (n <= 1) return 1;                  // caso base\n    return n * fatorial(n - 1);            // passo recursivo\n}\n// fatorial(4) = 4 * fatorial(3) = 4 * 3 * fatorial(2) = 4 * 3 * 2 * 1 = 24',
              legenda: 'Sem caso base (ou sem se aproximar dele), ocorre `StackOverflowError`.',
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
              linguagem: 'java',
              fonte:
                'import java.util.Scanner;\n\npublic class Notas {\n    static double[] lerNotas(Scanner in, int qtd) {\n        double[] notas = new double[qtd];\n        for (int i = 0; i < qtd; i++) {\n            System.out.print("Nota " + (i + 1) + ": ");\n            notas[i] = in.nextDouble();\n        }\n        return notas;\n    }\n\n    static double media(double[] notas) {\n        double soma = 0;\n        for (double n : notas) soma += n;\n        return notas.length == 0 ? 0 : soma / notas.length;\n    }\n\n    static String situacao(double media) {\n        if (media >= 7) return "Aprovado";\n        if (media >= 5) return "Recuperação";\n        return "Reprovado";\n    }\n\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        double[] notas = lerNotas(in, 3);\n        double m = media(notas);\n        System.out.printf("Média %.1f: %s%n", m, situacao(m));\n    }\n}',
              legenda: 'Cada método tem **uma responsabilidade**; o `main` apenas orquestra.',
            },
          ],
        },
        {
          titulo: 'Recursão x repetição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'static int fibonacci(int n) {              // simples, mas lento para n grande\n    if (n < 2) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nstatic int fibonacciIterativo(int n) {     // laço: rápido e sem pilha\n    int a = 0, b = 1;\n    for (int i = 0; i < n; i++) { int t = a + b; a = b; b = t; }\n    return a;\n}',
              legenda:
                'A recursão é elegante para estruturas em árvore e problemas que se dividem; para laços simples, o `for` costuma ser melhor.',
            },
          ],
        },
        {
          titulo: 'Como criar bons métodos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Dê um nome com verbo',
                  texto: '`calcularFrete`, `validarCpf`, `ehPar`.',
                },
                {
                  titulo: 'Faça uma coisa só',
                  texto: 'Se precisar de "e" para descrever, divida.',
                },
                {
                  titulo: 'Poucos parâmetros',
                  texto: 'Mais de quatro sugere agrupá-los em um objeto.',
                },
                {
                  titulo: 'Evite efeitos colaterais surpresa',
                  texto: 'Métodos que calculam não deveriam imprimir nem alterar o estado global.',
                },
                { titulo: 'Teste isoladamente', texto: 'Métodos pequenos são fáceis de testar.' },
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
                'Código profissional é feito de métodos pequenos, bem nomeados e testados. Quando alguém revisa seu código, a primeira coisa que olha é se dá para **ler como uma história**: o `main` ou o método principal chama passos com nomes claros. Isso reduz bugs, facilita testes (JUnit) e permite que várias pessoas trabalhem no mesmo projeto. A recursão aparece com frequência ao percorrer estruturas hierárquicas: pastas e arquivos, menus em árvore, JSON aninhado.',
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
              texto: '**Esquecer o caso base** na recursão: `StackOverflowError`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que o método altera uma variável primitiva** passada como argumento: ele altera só a cópia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `return`** em algum caminho (`if` sem `else`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Métodos gigantes** que fazem tudo: difíceis de entender e testar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrecarga ambígua:** `f(int)` e `f(long)` com argumento `null` ou tipos misturados podem gerar confusão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Recursão ingênua em Fibonacci:** a quantidade de chamadas cresce exponencialmente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Nome e comentário mentirosos:** se `calcularTotal` também grava no banco, o nome engana e ninguém espera esse efeito.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função recursiva para somar os tamanhos dos arquivos de uma pasta funcionou em testes pequenos, mas causou `StackOverflowError` em uma estrutura com ciclos (atalhos para pastas pai). A correção foi guardar as pastas já visitadas e parar quando se repetissem. Recursão sobre dados reais exige pensar em **ciclos e profundidade máxima**, não só no caso feliz.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a pilha de chamadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada chamada de método cria um **quadro** (*stack frame*) na pilha com os parâmetros, as variáveis locais e o endereço de retorno. Quando o método termina, o quadro é removido. A pilha tem tamanho limitado (em geral, na casa de milhares de chamadas), por isso recursões muito profundas estouram. O Java **não faz otimização de recursão em cauda**, então um laço costuma ser mais seguro para repetições longas. Em depuração, a **stack trace** de uma exceção mostra exatamente a pilha no momento do erro, uma das informações mais valiosas para achar bugs.',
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
                ['Sobrecarga', 'mesmo nome, parâmetros diferentes'],
                ['Por valor', 'argumentos são cópias'],
                ['Recursão', 'caso base + passo recursivo'],
                ['Pilha', 'cada chamada vira um quadro'],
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
                ['O que é a assinatura de um método?', 'o nome mais os tipos dos parâmetros'],
                [
                  'O Java passa argumentos por valor ou por referência?',
                  'sempre por valor; para objetos, copia-se a referência',
                ],
                ['O que é sobrecarga?', 'vários métodos com o mesmo nome e parâmetros diferentes'],
                ['O que acontece sem caso base?', '`StackOverflowError`'],
                ['Por que dividir em métodos pequenos?', 'facilita leitura, reuso e testes'],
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
                'Próxima aula: **Java POO: classes, objetos e construtores**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
