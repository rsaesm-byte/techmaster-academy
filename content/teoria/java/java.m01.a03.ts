import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m01.a03',
  resumo:
    'Java: estruturas condicionais if, else if, else, operador ternário, switch clássico e expressão switch moderna, comparação de Strings, lógica booleana, validação de entradas e boas práticas de legibilidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Decidindo o caminho',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Programas fazem **escolhas**: aprovar ou reprovar, aplicar desconto ou não, mostrar uma mensagem ou outra. As **estruturas condicionais** executam um bloco de código **somente se** uma condição for verdadeira. Em Java há `if`, `else if`, `else`, o operador ternário e o `switch`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **cruzamento de ruas com placas**: conforme a condição ("a luz está verde?"), o programa segue por um caminho ou por outro.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'int nota = 8;\nif (nota >= 7) {\n    System.out.println("Aprovado");\n} else if (nota >= 5) {\n    System.out.println("Recuperação");\n} else {\n    System.out.println("Reprovado");\n}',
              legenda: 'Só um dos blocos é executado: o primeiro cuja condição for verdadeira.',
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
          titulo: 'Formas de decidir',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estrutura', 'Quando usar', 'Exemplo'],
              linhas: [
                ['`if`', 'executar algo só se for verdade', '`if (idade >= 18) { ... }`'],
                ['`if / else`', 'duas opções', 'aprovado ou reprovado'],
                ['`if / else if / else`', 'várias faixas', 'classificar por nota'],
                [
                  '`?:` (ternário)',
                  'escolher um **valor** em uma linha',
                  '`String s = ok ? "Sim" : "Não";`',
                ],
                [
                  '`switch`',
                  'comparar uma variável com vários valores fixos',
                  'dia da semana, opção de menu',
                ],
              ],
              legenda:
                'Em condições, a expressão precisa ser `boolean`; `if (x = 5)` não compila em Java (ao contrário de C).',
            },
          ],
        },
        {
          titulo: 'O switch',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// switch clássico: precisa de break para não "cair" no caso seguinte\nswitch (opcao) {\n    case 1:\n        System.out.println("Novo chamado");\n        break;\n    case 2:\n        System.out.println("Consultar");\n        break;\n    default:\n        System.out.println("Opção inválida");\n}\n\n// switch moderno (Java 14+): setas, sem break, e pode devolver valor\nString nomeDia = switch (dia) {\n    case 1, 7 -> "Fim de semana";\n    case 2, 3, 4, 5, 6 -> "Dia útil";\n    default -> "Dia inválido";\n};',
              legenda:
                'A forma com `->` evita o erro do `break` esquecido e permite agrupar valores.',
            },
          ],
        },
        {
          titulo: 'Comparando valores corretamente',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como comparar', 'Errado'],
              linhas: [
                ['números primitivos', '`==`, `!=`, `<`, `>`', '—'],
                [
                  '`String`',
                  '`a.equals(b)` ou `a.equalsIgnoreCase(b)`',
                  '`a == b` (compara referências)',
                ],
                ['objetos em geral', '`equals()`', '`==`'],
                ['decimais', 'diferença com tolerância', '`==` direto'],
                ['nulos', '`x == null`', 'chamar método em `null`'],
              ],
              legenda:
                'Para evitar `NullPointerException`, prefira `"admin".equals(perfil)` a `perfil.equals("admin")`.',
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
          titulo: 'Menu com validação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.util.Scanner;\n\npublic class Menu {\n    public static void main(String[] args) {\n        Scanner in = new Scanner(System.in);\n        System.out.println("1 - Abrir chamado\\n2 - Consultar\\n3 - Sair");\n        System.out.print("Opção: ");\n        int op = in.nextInt();\n\n        switch (op) {\n            case 1 -> System.out.println("Abrindo chamado...");\n            case 2 -> System.out.println("Consultando...");\n            case 3 -> System.out.println("Até logo!");\n            default -> System.out.println("Opção inválida");\n        }\n    }\n}',
              legenda: 'Sempre trate o `default`: usuários digitam o que não esperamos.',
            },
          ],
        },
        {
          titulo: 'Lógica combinada',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'boolean maiorDeIdade = idade >= 18;\nboolean temDocumento = documento != null && !documento.isBlank();\n\nif (maiorDeIdade && temDocumento) {\n    System.out.println("Cadastro permitido");\n} else if (!maiorDeIdade) {\n    System.out.println("Precisa de responsável");\n} else {\n    System.out.println("Informe o documento");\n}\n\n// condição de guarda: sair cedo reduz o aninhamento\nif (saldo < valor) {\n    System.out.println("Saldo insuficiente");\n    return;\n}\nSystem.out.println("Saque realizado");',
              legenda:
                'Variáveis booleanas com bons nomes tornam a condição legível como uma frase.',
            },
          ],
        },
        {
          titulo: 'Como escrever condições legíveis',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Dê nome às condições', texto: '`boolean podeSacar = saldo >= valor;`' },
                {
                  titulo: 'Evite aninhar demais',
                  texto:
                    'Mais de três níveis de `if` é sinal para separar em métodos ou usar guardas.',
                },
                {
                  titulo: 'Trate o caso padrão',
                  texto: 'Todo `switch` e toda cadeia de `if` precisa de um final seguro.',
                },
                {
                  titulo: 'Teste cada ramo',
                  texto: 'Pelo menos um valor para cada caminho possível.',
                },
                {
                  titulo: 'Cuidado com a ordem',
                  texto:
                    'Em `else if`, a primeira condição verdadeira vence: ponha as mais específicas antes.',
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
                'Regras de negócio são, em grande parte, condições: "cliente premium com compra acima de R$ 500 tem frete grátis", "chamado crítico sem atendimento em 30 minutos escala". Escrever essas regras de forma clara e testável é uma das tarefas mais comuns de quem programa. Tabelas de decisão e exemplos de entrada e saída, combinados com o time de negócio, previnem a maioria dos mal-entendidos.',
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
                '**Comparar `String` com `==`:** pode funcionar por acaso em testes e falhar em produção. Use `equals`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`;` depois do `if`:** `if (x > 0);` termina o `if` sem corpo e o bloco seguinte roda sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `break`** no `switch` clássico: execução "cai" nos casos seguintes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Faixas na ordem errada:** `if (nota >= 5) ... else if (nota >= 7)` nunca chega ao segundo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chaves omitidas:** `if (x) a(); b();` executa `b()` sempre; use `{ }` sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Condições duplicadas** espalhadas pelo código: quando a regra mudar, será esquecida em algum ponto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Condições complicadas são fonte de bugs:** se precisar de comentário para explicar, extraia para um método com nome claro.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um sistema de descontos aplicava 10% para clientes "gold" e 5% para compras acima de R$ 200. Um cliente gold com compra de R$ 300 recebia só 5%, porque as condições estavam em `else if` na ordem errada. A correção foi definir primeiro a regra de **combinação** e testar com uma tabela: gold com 100, gold com 300, comum com 100, comum com 300. Quatro testes encontraram o erro em segundos; sem eles, ele ficou meses sem ser notado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: switch com padrões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nas versões recentes do Java, o `switch` ganhou **expressões** (que devolvem valor), **múltiplos rótulos** (`case 1, 7`) e **correspondência de padrões**, que permite testar o **tipo** do objeto e extrair seus dados: `case Circulo c -> ...`. Com tipos selados (`sealed`), o compilador consegue verificar que **todos os casos foram cobertos**, eliminando a necessidade de `default` e apontando erro quando um novo tipo é adicionado e esquecido. É uma forma elegante de modelar decisões sobre variantes, e uma boa razão para usar versões LTS atuais.',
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
                ['`if/else if/else`', 'escolhe um caminho'],
                ['Ternário', 'escolhe um valor'],
                ['`switch`', 'compara com vários valores'],
                ['`equals`', 'para Strings e objetos'],
                ['Guarda', 'sai cedo para reduzir aninhamento'],
                ['`default`', 'trate o inesperado'],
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
                ['Como comparar duas Strings?', 'com `equals` (ou `equalsIgnoreCase`)'],
                [
                  'O que acontece se esquecer o `break` no switch clássico?',
                  'a execução cai nos casos seguintes',
                ],
                [
                  'Qual a vantagem do switch com `->`?',
                  'não precisa de break e pode devolver valor',
                ],
                [
                  'Por que a ordem das condições importa?',
                  'a primeira verdadeira é executada e as demais são ignoradas',
                ],
                ['O que é uma condição de guarda?', 'um teste no início que encerra o método cedo'],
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
                'Próxima aula: **Laços e arrays**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
