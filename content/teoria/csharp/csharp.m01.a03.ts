import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m01.a03',
  resumo:
    'C#: if, else if, else, operador ternário, switch clássico, switch expression, pattern matching, operadores is e and/or/not, comparação de strings, guardas e legibilidade de regras de decisão.',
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
                'Programas **escolhem caminhos** conforme condições: aprovar ou reprovar, dar desconto, mostrar uma mensagem. As estruturas de decisão do C# são `if`/`else`, o operador ternário, o `switch` e, em versões modernas, o **pattern matching**, uma forma poderosa e legível de testar o **formato** dos dados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **cruzamento com placas**: conforme a condição ("a luz está verde?"), o programa segue por uma via ou outra.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'int nota = 8;\nif (nota >= 7)\n    Console.WriteLine("Aprovado");\nelse if (nota >= 5)\n    Console.WriteLine("Recuperação");\nelse\n    Console.WriteLine("Reprovado");',
              legenda: 'Só o primeiro ramo cuja condição for verdadeira é executado.',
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
              cabecalho: ['Estrutura', 'Quando usar'],
              linhas: [
                ['`if / else if / else`', 'condições variadas e faixas'],
                ['`?:` (ternário)', 'escolher um valor em uma linha'],
                ['`switch` (instrução)', 'comparar uma variável com vários casos'],
                ['`switch` (expressão)', '**devolver um valor** conforme o caso'],
                ['`is` e patterns', 'testar tipo, faixa, nulo, propriedades'],
              ],
              legenda:
                'Em C#, a condição precisa ser `bool`; não existe "verdadeiro" para números ou textos.',
            },
          ],
        },
        {
          titulo: 'switch moderno e pattern matching',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'string DiaDaSemana(int dia) => dia switch\n{\n    1 or 7 => "Fim de semana",\n    >= 2 and <= 6 => "Dia útil",\n    _ => "Dia inválido"                       // _ : qualquer outro caso\n};\n\nstring Classificar(int nota) => nota switch\n{\n    >= 9 => "Excelente",\n    >= 7 => "Bom",\n    >= 5 => "Regular",\n    _ => "Insuficiente"\n};\n\n// padrões com objetos\nstring Descrever(object o) => o switch\n{\n    null => "nulo",\n    int n when n < 0 => "inteiro negativo",\n    int n => $"inteiro {n}",\n    string { Length: 0 } => "texto vazio",\n    string s => $"texto de {s.Length} letras",\n    _ => "outro tipo"\n};',
              legenda:
                'O compilador avisa se alguma possibilidade **não foi coberta**, o que torna o código mais seguro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Padrão', 'Exemplo', 'Significado'],
              linhas: [
                ['relacional', '`>= 5`', 'compara com constante'],
                ['lógico', '`>= 2 and <= 6`, `1 or 7`, `not null`', 'combinações'],
                ['tipo', '`int n`', 'testa e declara'],
                ['propriedade', '`string { Length: 0 }`', 'testa propriedades do objeto'],
                ['descarte', '`_`', 'qualquer valor'],
              ],
            },
          ],
        },
        {
          titulo: 'Comparando valores',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Como comparar'],
              linhas: [
                ['números', '`==`, `<`, `>`'],
                [
                  '`string`',
                  '`==` já compara o **conteúdo** em C#; para ignorar caixa: `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`',
                ],
                ['objetos em geral', '`Equals()` ou `==` se sobrecarregado'],
                ['nulo', '`x is null` ou `x is not null`'],
                ['decimais (`double`)', 'tolerância; ou use `decimal`'],
              ],
              legenda: 'Diferente de Java, `==` entre `string` compara o texto.',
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
          titulo: 'Cálculo de frete com regras',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'decimal CalcularFrete(string regiao, decimal pesoKg, bool clientePremium)\n{\n    if (pesoKg <= 0) throw new ArgumentOutOfRangeException(nameof(pesoKg));\n\n    decimal baseFrete = regiao.ToUpperInvariant() switch\n    {\n        "SUDESTE" => 20m,\n        "SUL" or "CENTRO-OESTE" => 28m,\n        "NORDESTE" => 35m,\n        _ => 45m\n    };\n\n    decimal adicional = pesoKg switch\n    {\n        <= 1 => 0m,\n        <= 5 => 8m,\n        _ => 8m + (pesoKg - 5) * 2m\n    };\n\n    decimal total = baseFrete + adicional;\n    return clientePremium ? 0m : total;           // premium: frete grátis\n}',
              legenda:
                'Cada `switch` expressa uma tabela de regras de forma compacta e verificável.',
            },
          ],
        },
        {
          titulo: 'Guardas e condições legíveis',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'if (cliente is null) return "Cliente não informado";          // guarda: sai cedo\nif (!cliente.Ativo) return "Cliente inativo";\n\nbool podeComprar = cliente.Ativo && cliente.Saldo >= valor;     // nome claro para a condição\nif (podeComprar) { /* ... */ }\n\nif (cliente is { Idade: >= 18, Ativo: true })                   // padrão de propriedade\n    Console.WriteLine("Liberado");',
              legenda: 'Guardas reduzem o aninhamento e deixam o caminho feliz no final do método.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever decisões',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as regras em uma tabela',
                  texto: 'Entradas e saídas esperadas, antes de codar.',
                },
                {
                  titulo: 'Escolha a forma',
                  texto:
                    'Faixas e valores fixos: `switch` expressão; combinações: `if` com nomes claros.',
                },
                { titulo: 'Trate o inesperado', texto: 'Sempre um `_` ou `else` seguro.' },
                { titulo: 'Prefira guardas', texto: 'Retorne cedo nos casos inválidos.' },
                { titulo: 'Teste cada linha da tabela', texto: 'Um teste por regra.' },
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
                'Regras de negócio são, em sua maioria, decisões: descontos, prazos, permissões, classificação de risco. Escrevê-las em `switch` expressão com pattern matching deixa o código quase tão legível quanto a tabela que o time de negócio entregou, o que facilita conferências e manutenção. E, em revisão de código, condições com nomes claros (`podeComprar`, `estaVencido`) valem mais do que comentários explicando expressões longas.',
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
              texto: '**Ordem errada das faixas** em `if/else if`: a primeira verdadeira vence.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`;` depois do `if`** (`if (x > 0);`): o corpo vira instrução vazia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `_` no `switch` expressão:** exceção `SwitchExpressionException` em tempo de execução se nada casar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Omitir chaves** em `if` com várias linhas: só a primeira pertence ao `if`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar maiúsculas e minúsculas sem querer:** `"ADMIN" == "admin"` é falso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aninhar demais:** mais de três níveis pede guardas ou métodos extraídos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Duplicar a mesma regra** em vários lugares: ao mudar, esquece-se um.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sem `break` no `switch` clássico, o C# não "cai" para o próximo caso** (diferente de Java e C): cada caso precisa terminar com `break`, `return` ou similar, senão não compila.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma regra de desconto dava 10% para clientes "ouro" e 5% para compras acima de R$ 200. Um cliente ouro com compra de R$ 300 recebia só 5%, pela ordem dos `else if`. Ao reescrever como um `switch` expressão sobre uma tupla `(categoria, valorAcimaDe200)`, as quatro combinações ficaram explícitas e o compilador avisou de um caso não coberto. Transformar a regra em tabela expôs o problema antes de qualquer teste.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o compilador e os padrões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O compilador traduz `switch` com padrões em uma sequência de testes otimizada, evitando avaliações repetidas, e faz **verificação de completude**: se o tipo de entrada é um `enum` ou uma hierarquia fechada, ele avisa de valores esquecidos. Padrões podem ser combinados com **tuplas** (`(a, b) switch { (0, _) => ..., (_, 0) => ... }`), permitindo decidir sobre duas variáveis ao mesmo tempo. Isso aproxima o C# das linguagens funcionais, e é um dos recursos que mais reduz `if` encadeados em código moderno.',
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
                ['`if/else`', 'faixas e condições variadas'],
                ['`switch` expressão', 'tabela de regras que devolve valor'],
                ['Padrões', '`>= 5`, `and`, `or`, `is null`, `{ Prop: x }`'],
                ['`_`', 'caso padrão'],
                ['Guarda', 'sai cedo nos casos inválidos'],
                ['`==` em string', 'compara o conteúdo'],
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
                  'O que faz um `switch` expressão?',
                  'devolve um valor conforme o padrão que casar',
                ],
                ['O que significa `_` em um padrão?', 'qualquer outro valor (descarte)'],
                ['`==` compara conteúdo em strings de C#?', 'sim'],
                ['Como testar nulo com clareza?', '`x is null` ou `x is not null`'],
                [
                  'Por que usar guardas?',
                  'para reduzir aninhamento e sair cedo dos casos inválidos',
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
                'Próxima aula: **Laços, arrays e List**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
