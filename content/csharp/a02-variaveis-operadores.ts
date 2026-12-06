import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz02 = montar({
  id: 'csharp.m01.a02',
  titulo: 'C#: variáveis, operadores e entrada de dados',
  objetivo:
    'Usar operadores aritméticos e lógicos, entender a divisão inteira e ler dados do usuário com segurança.',
  pre: ['csharp.m01.a01'],
  min: 30,
  diag: mc(
    'Quanto vale 7 / 2 em C# com dois inteiros?',
    '3, pois a divisão entre inteiros descarta a parte decimal',
    [
      ['3.5, pois o C# sempre devolve casas decimais', 'Com dois int, o resultado é int.'],
      ['4, pois o C# arredonda o resultado para cima', 'Não há arredondamento.'],
    ],
    'Para obter 3.5, use 7.0 / 2.',
    0,
  ),
  simples: {
    titulo: 'Calcular e conversar',
    texto:
      '**Operadores:** `+ - * / %` (resto), `++`, `--`, `+=`.\n\n**Divisão inteira:** `7 / 2` é `3`; `7.0 / 2` é `3.5`; `7 % 2` é `1`.\n\n**Comparação:** `== != < > <= >=`. **Lógicos:** `&&`, `||`, `!`.\n\n**Entrada:**\n```\nConsole.Write("Idade: ");\nstring? texto = Console.ReadLine();\nint idade = int.Parse(texto!);\n```\n\nSe o usuário digitar letras, `int.Parse` lança exceção. Prefira **`int.TryParse`**:\n```\nif (int.TryParse(texto, out int idade)) { ... }\n```\n\n**Conversões:** `Convert.ToInt32`, `(int)3.9` (vira 3, trunca) e `double.Parse`.\n\n**Constantes:** `const double Pi = 3.14159;`.',
    essencial: 'Divisão entre inteiros trunca; use TryParse para ler números com segurança.',
    guiado:
      'Para ler um número:\n1. Mostre a pergunta.\n2. Leia o texto.\n3. Use TryParse.\n4. Trate o caso inválido.',
    tecnico:
      '**Nullable reference types** (`string?`) avisam quando algo pode ser nulo. O operador **`??`** dá um valor padrão (`texto ?? "0"`). O `checked` detecta estouro de inteiros. Para dinheiro, use `decimal` e o sufixo `m` (`10.50m`). A formatação usa `ToString("F2")` ou `{valor:F2}` na interpolação.',
  },
  analogia: {
    titulo: 'Balança e calculadora',
    texto:
      'A divisão de inteiros é como repartir balas inteiras entre crianças: 7 balas para 2 dão 3 para cada e sobra 1 (o resto).',
    limites: 'Balas não se dividem; números decimais, sim, quando o tipo permite.',
  },
  demo: {
    titulo: 'Divisão e resto',
    instrucoes: 'Equivalente em JS da divisão inteira e do resto.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: 7 / 2 e 7 % 2\nconsole.log(Math.trunc(7 / 2));\nconsole.log(7 % 2);\nconsole.log(7 / 2);',
    },
  },
  tecnica: {
    titulo: 'Operadores',
    texto:
      '- /: divisão (inteira entre int).\n- %: resto.\n- &&: e. ||: ou. !: não.\n- ==: igualdade.',
  },
  diagrama: {
    titulo: 'Lendo um número',
    nos: [
      { forma: 'inicio', texto: 'Mostrar a pergunta' },
      { forma: 'passo', texto: 'ReadLine devolve texto' },
      { forma: 'decisao', texto: 'TryParse deu certo?' },
      { forma: 'fim', texto: 'Usar o número ou avisar o erro' },
    ],
    descricao: 'Nunca confie na entrada do usuário.',
  },
  exemplo: {
    titulo: 'Entrada segura',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'Console.Write("Idade: ");\nstring? texto = Console.ReadLine();\nif (int.TryParse(texto, out int idade))\n    Console.WriteLine($"Ano que vem: {idade + 1}");\nelse\n    Console.WriteLine("Digite um número.");',
    },
    comentarios: [
      { linha: 2, texto: 'ReadLine devolve texto ou null.' },
      { linha: 3, texto: 'TryParse converte sem lançar exceção.' },
      { linha: 6, texto: 'Mensagem para entrada inválida.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int a = 17;\nConsole.WriteLine(a % 5);',
      ['2'],
      '17 dividido por 5 dá 3 e sobra 2.',
      [{ resposta: '3', feedback: '3 é o quociente.' }],
      [],
      'csharp',
    ),
    mc(
      'Qual expressão dá 2.5 em C#?',
      '5 / 2.0',
      [
        ['5 / 2, com os dois valores inteiros', 'Dá 2.'],
        ['5 % 2, que calcula o resto da divisão', 'Dá 1.'],
      ],
      'Um operando decimal torna a divisão decimal.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'int x = (int)3.9;\nConsole.WriteLine(x);',
      ['3'],
      'A conversão explícita trunca.',
      [{ resposta: '4', feedback: 'Não arredonda.' }],
      [],
      'csharp',
    ),
    mc(
      'Por que preferir TryParse a Parse?',
      'Porque não lança exceção quando o texto é inválido',
      [
        [
          'Porque converte textos em números de forma mais rápida sempre',
          'A diferença é o tratamento de erro.',
        ],
        [
          'Porque aceita qualquer texto e devolve zero automaticamente',
          'Devolve false e valor padrão.',
        ],
      ],
      'Entrada de usuário falha com frequência.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva resto(a, b) que devolva o resto da divisão de a por b, ou -1 se b for zero.',
    'function resto(a, b) {\n  // seu código aqui\n}',
    'function resto(a, b) {\n  if (b === 0) return -1;\n  return a % b;\n}',
    'resto',
    [
      { argumentos: [17, 5], esperado: 2 },
      { argumentos: [10, 3], esperado: 1 },
      { argumentos: [8, 0], esperado: -1 },
      { argumentos: [6, 3], esperado: 0 },
    ],
    ['Trate b igual a zero primeiro.', 'Use o operador %.'],
    'Validar antes de calcular evita erros em tempo de execução.',
  ),
  rec: [
    associar(
      'Associe o operador ao efeito.',
      [
        ['%', 'Resto da divisão'],
        ['&&', 'E lógico'],
        ['??', 'Valor padrão se for nulo'],
        ['++', 'Soma um à variável'],
      ],
      'Operadores do C#.',
    ),
    completar(
      'Complete a leitura segura.',
      'if (int.___(texto, out int n)) { }',
      [{ aceitas: ['TryParse'], feedback: 'Converte sem lançar exceção.' }],
      'Começa com Try.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que 7 / 2 vale 3 em C# e como obter 3,5.',
    modelo:
      'Quando os dois operandos são inteiros, a divisão é inteira e descarta a parte decimal. Para obter 3,5, ao menos um dos operandos deve ser decimal, como 7.0 / 2, ou deve-se converter com cast.',
    rubrica: [
      'Explicou a divisão inteira',
      'Mostrou como obter decimal',
      'Citou o tipo dos operandos',
    ],
  },
  resumo: [
    '/ entre inteiros trunca.',
    '% dá o resto.',
    'TryParse lê com segurança.',
    'decimal e o sufixo m para dinheiro.',
  ],
  cards: [
    ['7 / 2?', '3.'],
    ['Resto?', '%.'],
    ['Valor padrão?', '??.'],
    ['Leitura segura?', 'TryParse.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: operadores.',
      'Matemática: divisão e resto.',
      'Segurança: validação de entrada.',
    ],
    profissional: 'Validar entrada é uma regra básica de qualquer sistema profissional.',
  },
  extra: {
    contexto:
      'Programas guardam, calculam e leem dados. Em C#, o tipo de cada variável define o que ela guarda e como se comporta, e detalhes como divisão de inteiros e `null` já causam muitos bugs no começo.',
    fundamentos:
      '**Declaração:** `int idade = 30;` `string nome = "Ana";` `double preco = 19.9;` `decimal total = 100.50m;` (sufixo `m`) `bool ativo = true;`\n\n**Constantes:** `const double Iva = 0.18;`. **`readonly`** para campos definidos uma vez.\n\n**Operadores**\n- Aritméticos `+ - * / %`; **divisão de inteiros é inteira** (`7 / 2` = 3; use `7 / 2.0` ou `(double)7 / 2`).\n- `+=`, `++`, `--`; comparação `== != < > <= >=`; lógicos `&& || !`.\n- **Conversão:** implícita quando não perde dado (`int` → `double`); **cast** explícito quando perde: `(int)3.9` → 3. Para texto: `int.Parse("12")` (lança exceção) ou **`int.TryParse`** (devolve `true/false`).\n\n**Strings:** interpolação `$"Olá, {nome}!"`; `Length`, `ToUpper()`, `Substring`, `Contains`, `Split`, `string.IsNullOrWhiteSpace(x)`. São **imutáveis**.\n\n**Entrada:** `string? linha = Console.ReadLine();` (pode ser `null`).\n\n**Nullable**\n- Tipos de valor: `int? x = null;`.\n- **Referências anuláveis** (`string?`): o compilador avisa quando você pode usar `null`. Use `??` (valor padrão) e `?.` (acesso seguro).\n\n**Escopo:** a variável vale dentro do bloco `{}` em que foi declarada.',
    casos:
      '**Caso 1 — média.**\n`double media = (a + b) / 2.0;` com ints; sem `.0` a parte decimal se perde.\n\n**Caso 2 — ler número do usuário.**\n`if (int.TryParse(Console.ReadLine(), out int n)) { ... } else { Console.WriteLine("Número inválido"); }`.\n\n**Caso 3 — null.**\n`string? nome = null;` `nome?.Length` devolve `null` sem lançar `NullReferenceException`.',
  },
});
