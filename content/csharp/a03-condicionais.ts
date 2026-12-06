import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz03 = montar({
  id: 'csharp.m01.a03',
  titulo: 'C#: condicionais, switch e operadores lógicos',
  objetivo:
    'Tomar decisões com if, else, switch (incluindo switch expressions) e o operador ternário.',
  pre: ['csharp.m01.a02'],
  min: 30,
  diag: mc(
    'Qual operador combina duas condições que precisam ser verdadeiras?',
    '&&',
    [
      ['||, que basta uma delas ser verdadeira', '|| é o ou lógico.'],
      ['!, que inverte o valor lógico de uma condição', '! é a negação.'],
    ],
    '&& é o E lógico.',
    0,
  ),
  simples: {
    titulo: 'Decidir o caminho',
    texto:
      '```\nif (nota >= 7) Console.WriteLine("Aprovado");\nelse if (nota >= 5) Console.WriteLine("Recuperação");\nelse Console.WriteLine("Reprovado");\n```\n\n**Ternário:** `string r = nota >= 7 ? "Aprovado" : "Reprovado";`\n\n**switch clássico:**\n```\nswitch (dia) {\n    case 1: Console.WriteLine("Domingo"); break;\n    default: Console.WriteLine("Outro"); break;\n}\n```\n\n**switch expression** (C# 8+), mais curto:\n```\nstring nome = dia switch {\n    1 => "Domingo",\n    7 => "Sábado",\n    _ => "Outro"\n};\n```\n\n**Padrões:** `nota switch { >= 7 => "Aprovado", >= 5 => "Recuperação", _ => "Reprovado" }`.\n\n**Strings:** compare com `==` (compara o conteúdo) e use `string.IsNullOrEmpty(x)` para testar vazio.',
    essencial:
      'if e else escolhem caminhos; switch expressions devolvem um valor de acordo com o padrão.',
    guiado:
      'Ao decidir:\n1. Liste os casos.\n2. Ordene dos mais específicos aos mais gerais.\n3. Use _ como padrão final.\n4. Teste os limites.',
    tecnico:
      '**Pattern matching** inclui `is`, relacionais (`>= 7`), `and`, `or`, `not` e padrões de propriedade (`{ Idade: >= 18 }`). O compilador avisa quando uma switch expression não cobre todos os casos. Condições com **curto-circuito** (`a != null && a.Valor > 0`) evitam erros. Use guardas cedo (`if (x is null) return;`) para reduzir aninhamento.',
  },
  analogia: {
    titulo: 'Entrada de cinema',
    texto:
      'O porteiro olha a idade: menor de 12, meia; de 12 a 59, inteira; 60 ou mais, gratuito. Ele para na primeira regra que serve.',
    limites: 'O porteiro usa bom senso; o código só entende a ordem e as condições escritas.',
  },
  demo: {
    titulo: 'Faixas de nota',
    instrucoes: 'Equivale a uma switch expression com faixas.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: nota switch { >= 7 => "Aprovado", >= 5 => "Recuperação", _ => "Reprovado" }\nfunction situacao(nota) {\n  if (nota >= 7) return "Aprovado";\n  if (nota >= 5) return "Recuperação";\n  return "Reprovado";\n}\nconsole.log(situacao(8), situacao(6), situacao(2));',
    },
  },
  tecnica: {
    titulo: 'Estruturas',
    texto:
      '- if / else if / else.\n- ?: ternário.\n- switch com case e break.\n- switch expression com =>.',
  },
  diagrama: {
    titulo: 'Decisão por faixa',
    nos: [
      { forma: 'inicio', texto: 'Receber a nota' },
      { forma: 'decisao', texto: 'Nota >= 7?' },
      { forma: 'decisao', texto: 'Nota >= 5?' },
      { forma: 'fim', texto: 'Mostrar a situação' },
    ],
    descricao: 'A primeira condição verdadeira vence.',
  },
  exemplo: {
    titulo: 'Switch expression',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'string situacao = nota switch\n{\n    >= 7 => "Aprovado",\n    >= 5 => "Recuperação",\n    _ => "Reprovado"\n};',
    },
    comentarios: [
      { linha: 1, texto: 'Escolhe um valor conforme a nota.' },
      { linha: 3, texto: 'Padrão relacional.' },
      { linha: 5, texto: '_ cobre os demais casos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int n = 6;\nstring r = n >= 7 ? "A" : "B";\nConsole.WriteLine(r);',
      ['B'],
      '6 não é maior ou igual a 7.',
      [{ resposta: 'A', feedback: 'A condição é falsa.' }],
      [],
      'csharp',
    ),
    mc(
      'O que o _ significa em uma switch expression?',
      'O caso padrão, para qualquer valor não coberto',
      [
        ['Uma variável descartada que guarda o último valor', 'Ele não guarda valor.'],
        ['O primeiro caso, que sempre é avaliado antes', 'Casos são avaliados em ordem.'],
      ],
      '_ é o descarte e funciona como default.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'int x = 5;\nif (x > 3 && x < 5) Console.WriteLine("A");\nelse Console.WriteLine("B");',
      ['B'],
      'x < 5 é falso, então && é falso.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Por que usar && em vez de & em condições?',
      'Porque && para de avaliar se a primeira parte já é falsa',
      [
        ['Porque & não existe como operador em C#', 'Existe, com outro uso.'],
        [
          'Porque && é obrigatório dentro de comandos if',
          'O & também funciona, mas sem curto-circuito.',
        ],
      ],
      'Curto-circuito evita erros.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva situacao(nota): 7 ou mais devolve "Aprovado"; de 5 até menos de 7 devolve "Recuperação"; abaixo de 5 devolve "Reprovado".',
    'function situacao(nota) {\n  // seu código aqui\n}',
    'function situacao(nota) {\n  if (nota >= 7) return "Aprovado";\n  if (nota >= 5) return "Recuperação";\n  return "Reprovado";\n}',
    'situacao',
    [
      { argumentos: [8], esperado: 'Aprovado' },
      { argumentos: [7], esperado: 'Aprovado' },
      { argumentos: [5], esperado: 'Recuperação' },
      { argumentos: [4.9], esperado: 'Reprovado' },
    ],
    ['Comece pela maior faixa.', 'Use return em cada caso.'],
    'A ordem das condições define o resultado.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['?:', 'Escolha curta entre dois valores'],
        ['switch expression', 'Valor conforme o padrão'],
        ['&&', 'E lógico com curto-circuito'],
        ['is null', 'Teste de nulo'],
      ],
      'Decisões em C#.',
    ),
    completar(
      'Complete o caso padrão.',
      'dia switch { 1 => "Dom", ___ => "Outro" }',
      [{ aceitas: ['_'], feedback: 'O descarte cobre o restante.' }],
      'É um único caractere.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre switch clássico e switch expression.',
    modelo:
      'O switch clássico executa comandos em cada case e precisa de break. A switch expression devolve um valor, usa => e _ como padrão, e é mais curta, com o compilador conferindo se todos os casos foram cobertos.',
    rubrica: ['Descreveu o switch clássico', 'Descreveu a switch expression', 'Citou o padrão _'],
  },
  resumo: [
    'if/else escolhem caminhos.',
    'Ternário escolhe entre dois valores.',
    'Switch expression devolve valor.',
    '_ é o caso padrão.',
  ],
  cards: [
    ['E lógico?', '&&.'],
    ['Padrão?', '_.'],
    ['Escolha curta?', '?:.'],
    ['Comparar texto?', '==.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: condicionais.',
      'Java: switch e if.',
      'Regras de negócio: faixas de desconto.',
    ],
    profissional: 'Regras de negócio são, em essência, decisões bem escritas.',
  },
  extra: {
    contexto:
      'Decidir é o coração de qualquer programa. C# oferece `if`, `switch` (com **pattern matching** moderno) e operadores lógicos. Escolher bem deixa o código mais claro e evita erros em regras de negócio.',
    fundamentos:
      '**if / else if / else**\n`if (nota >= 7) { ... } else if (nota >= 5) { ... } else { ... }`\n- A condição deve ser **`bool`** (C# não aceita número como condição).\n\n**Lógicos e curto-circuito:** `&&`, `||` e `!`. Em `a && b`, `b` só é avaliado se `a` for verdadeiro.\n\n**Ternário:** `var msg = idade >= 18 ? "adulto" : "menor";`.\n\n**switch**\n- Clássico: `case 1: ...; break;` (o `break` é **obrigatório**; C# não "cai" para o próximo case).\n- **Switch expression (moderno):** `var nome = dia switch { 1 => "Seg", 2 => "Ter", _ => "?" };` (o `_` é o padrão).\n- **Pattern matching:** `if (obj is string s && s.Length > 0)`; padrões relacionais `x is >= 5 and < 10`; `when` em cases.\n\n**Null:** `??` (padrão se nulo), `??=` (atribui se nulo), `?.`.\n\n**Boas práticas**\n1. **Retorne cedo** (cláusulas de guarda) em vez de aninhar muitos `if`.\n2. Prefira `switch expression` para mapeamentos.\n3. Dê nomes a condições complexas (`bool ehMaiorDeIdade = ...;`).\n\n**Armadilha:** `=` atribui, `==` compara.',
    casos:
      '**Caso 1 — faixa de notas.**\n`switch` expression com `>= 9 => "A"`, `>= 7 => "B"`, `_ => "C"`.\n\n**Caso 2 — cláusula de guarda.**\n`if (usuario is null) return;` no início evita aninhar o resto do método.\n\n**Caso 3 — valor padrão.**\n`var cidade = cliente?.Endereco?.Cidade ?? "não informada";`.',
  },
});
