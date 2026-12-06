import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv03 = montar({
  id: 'java.m01.a03',
  titulo: 'Java: if, else e switch',
  objetivo: 'Tomar decisões com if/else, operador ternário e switch (clássico e moderno).',
  pre: ['java.m01.a02'],
  min: 30,
  diag: mc(
    'Qual é o resultado de 5 > 3 && 2 > 4?',
    'false, porque as duas condições precisam ser verdadeiras',
    [
      ['true, porque a primeira condição é verdadeira', '&& exige as duas.'],
      ['Um erro de compilação por misturar comparações', 'É uma expressão válida.'],
    ],
    '&& é verdadeiro só se as duas forem.',
    0,
  ),
  simples: {
    titulo: 'Decidindo o caminho',
    texto:
      '```\nint nota = 85;\nif (nota >= 90) {\n    System.out.println("A");\n} else if (nota >= 70) {\n    System.out.println("B");\n} else {\n    System.out.println("C");\n}\n```\n\n- Condições são **boolean** (não existe "verdadeiro por ser diferente de zero" como em C).\n- **Ternário:** `String r = nota >= 70 ? "ok" : "estude";`\n- **switch clássico** (precisa de `break`):\n```\nswitch (dia) {\n    case 1: System.out.println("Seg"); break;\n    default: System.out.println("Outro");\n}\n```\n- **switch moderno** (Java 14+), sem break e como expressão:\n```\nString nome = switch (dia) {\n    case 1 -> "Seg";\n    case 2 -> "Ter";\n    default -> "Outro";\n};\n```\n**Cuidado:** use sempre chaves `{ }`, e `equals` para texto.',
    essencial:
      'if/else e switch escolhem caminhos; o ternário resume; o switch moderno devolve valor e não precisa de break.',
    guiado:
      'Para decidir:\n1. Escreva a condição boolean.\n2. Use else if para faixas.\n3. Use switch para valores exatos.\n4. Sempre inclua default.',
    tecnico:
      '`switch` aceita `int`, `char`, `String` e `enum`. No clássico, sem `break` ocorre **fall-through**. Em Java 21, o **pattern matching** com `switch` aceita tipos e `when`. A ordem das condições importa: a primeira verdadeira vence. Evite aninhar muitos níveis: use retorno antecipado.',
  },
  analogia: {
    titulo: 'Bifurcação em uma estrada',
    texto:
      'A cada placa você escolhe um caminho; só segue por um deles. O switch é uma placa com várias saídas numeradas.',
    limites:
      'Na estrada você vê todas as placas; no código só uma condição verdadeira é executada.',
  },
  demo: {
    titulo: 'Faixas de nota',
    instrucoes: 'Mude a nota e veja o conceito. Compare com o if/else do Java.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: if (nota >= 90) ... else if (nota >= 70) ... else ...\nconst nota = 85;\nconst conceito = nota >= 90 ? "A" : nota >= 70 ? "B" : "C";\nconsole.log(conceito);',
    },
  },
  tecnica: {
    titulo: 'Dicas',
    texto:
      '- Ordene do mais restritivo ao menos.\n- default no switch.\n- Chaves sempre.\n- equals em texto.',
  },
  diagrama: {
    titulo: 'Fluxo do if/else',
    nos: [
      { forma: 'inicio', texto: 'Avaliar a condição' },
      { forma: 'decisao', texto: 'É verdadeira?' },
      { forma: 'passo', texto: 'Sim: executa o bloco do if' },
      { forma: 'fim', texto: 'Não: executa o else' },
    ],
    descricao: 'Só um caminho é executado.',
  },
  exemplo: {
    titulo: 'Conceito pela nota',
    codigo: {
      linguagem: 'java',
      fonte:
        'int nota = 85;\nString c;\nif (nota >= 90) {\n    c = "A";\n} else if (nota >= 70) {\n    c = "B";\n} else {\n    c = "C";\n}\nSystem.out.println(c);',
    },
    comentarios: [
      { linha: 2, texto: 'Declara o resultado.' },
      { linha: 3, texto: 'Faixa mais alta primeiro.' },
      { linha: 10, texto: 'Mostra B.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int x = 8;\nif (x > 10) {\n    System.out.println("grande");\n} else {\n    System.out.println("pequeno");\n}',
      ['pequeno'],
      '8 não é maior que 10.',
      [],
      [],
      'java',
    ),
    mc(
      'O que acontece em um switch clássico sem break?',
      'A execução continua nos casos seguintes (fall-through)',
      [
        ['O programa termina com um erro em tempo de execução', 'Não há erro; o fluxo segue.'],
        ['O compilador insere um break em cada caso', 'O compilador não insere.'],
      ],
      'Use break ou o switch moderno.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'int d = 2;\nString s = switch (d) {\n    case 1 -> "Seg";\n    case 2 -> "Ter";\n    default -> "Outro";\n};\nSystem.out.println(s);',
      ['Ter'],
      'd vale 2 e casa com "Ter".',
      [],
      [],
      'java',
    ),
    mc(
      'Qual tipo a condição de um if deve ter?',
      'boolean',
      [
        ['int, em que zero significa falso', 'Java não aceita int.'],
        ['String, em que texto vazio significa falso', 'Java não aceita String.'],
      ],
      'Só boolean.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva conceito(nota): devolva "A" se nota >= 90, "B" se nota >= 70, "C" se nota >= 50, e "D" caso contrário.',
    'function conceito(nota) {\n  // seu código aqui\n}',
    'function conceito(nota) {\n  if (nota >= 90) return "A";\n  if (nota >= 70) return "B";\n  if (nota >= 50) return "C";\n  return "D";\n}',
    'conceito',
    [
      { argumentos: [95], esperado: 'A' },
      { argumentos: [70], esperado: 'B' },
      { argumentos: [49], esperado: 'D' },
    ],
    ['Teste da faixa maior para a menor.', 'Use return em cada faixa.'],
    'A ordem das condições garante a faixa correta.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['if/else', 'Decidir entre dois caminhos'],
        ['else if', 'Faixas de valores'],
        ['switch', 'Escolher por valor exato'],
        ['Ternário', 'Condição em uma expressão'],
      ],
      'Decisões em Java.',
    ),
    completar(
      'Complete o caminho padrão do switch.',
      'switch (x) {\n    case 1 -> a();\n    ___ -> b();\n}',
      [{ aceitas: ['default'], feedback: 'default cobre os demais valores.' }],
      'Evita casos sem tratamento.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre if/else e switch.',
    modelo:
      'if/else avalia condições booleanas e serve para faixas e comparações; switch escolhe um caminho por valor exato de int, char, String ou enum. O switch moderno dispensa break e pode devolver valor.',
    rubrica: ['Descreveu if/else', 'Descreveu switch', 'Citou break ou default'],
  },
  resumo: [
    'if/else decide por condição boolean.',
    'switch escolhe por valor exato.',
    'Switch moderno: -> sem break.',
    'Sempre use default.',
  ],
  cards: [
    ['Ternário?', 'cond ? a : b.'],
    ['Fall-through?', 'Sem break, segue.'],
    ['Tipo da condição?', 'boolean.'],
    ['Texto no if?', 'equals.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: condicionais.',
      'JavaScript: if e switch parecidos.',
      'Python: if/elif/else.',
    ],
    profissional: 'Decisões claras tornam regras de negócio fáceis de testar.',
  },
  extra: {
    contexto:
      'Programas precisam decidir: liberar acesso, calcular frete, escolher uma opção do menu. `if`, `else` e `switch` são as ferramentas, e a diferença entre elas está em **quantos caminhos** e de que tipo.',
    fundamentos:
      '**if / else if / else**\n`if (nota >= 7) {` ... `} else if (nota >= 5) {` ... `} else {` ... `}`\n- A condição **deve ser booleana** e fica entre parênteses.\n- Chaves são recomendadas mesmo para uma linha (evitam erros).\n\n**Operadores lógicos:** `&&` (E), `||` (OU), `!` (NÃO). Há **curto-circuito**: em `a && b`, se `a` é falso, `b` nem é avaliado.\n\n**switch:** escolhe entre **valores fixos** (int, char, String, enum).\n`switch (opcao) {` `case 1:` ... `break;` `case 2:` ... `break;` `default:` ... `}`\n- Sem `break`, a execução **continua no próximo case** (fall-through).\n- **Switch moderno (Java 14+):** `case 1 -> ...;` sem `break`, e pode **devolver valor**: `String nome = switch (d) { case 1 -> "Seg"; default -> "?"; };`.\n\n**Operador ternário:** `String s = idade >= 18 ? "adulto" : "menor";`.\n\n**Quando usar:** `if` para faixas e condições complexas; `switch` para valores discretos.\n\n**Armadilha:** `=` atribui, `==` compara.',
    casos:
      '**Caso 1 — faixa de notas.**\n`if/else if` é ideal, pois testa intervalos.\n\n**Caso 2 — menu.**\n`switch (opcao)` com `case 1`, `case 2` e `default` para opção inválida.\n\n**Caso 3 — esquecer o `break`.**\nNo switch clássico, opção 1 sem `break` executa também o case 2. O switch moderno com `->` evita isso.',
  },
});
