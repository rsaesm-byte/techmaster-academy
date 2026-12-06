import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx03 = montar({
  id: 'cpp.m01.a03',
  titulo: 'C++: condicionais e switch',
  objetivo:
    'Tomar decisões com if, else, switch e o operador ternário, e entender o curto-circuito.',
  pre: ['cpp.m01.a02'],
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
      '```\nif (nota >= 7) {\n    std::cout << "Aprovado";\n} else if (nota >= 5) {\n    std::cout << "Recuperação";\n} else {\n    std::cout << "Reprovado";\n}\n```\n\n**Ternário:** `std::string r = nota >= 7 ? "Aprovado" : "Reprovado";`\n\n**switch:**\n```\nswitch (dia) {\n    case 1: std::cout << "Domingo"; break;\n    case 7: std::cout << "Sábado"; break;\n    default: std::cout << "Outro"; break;\n}\n```\n\n- **break** impede a "queda" para o próximo case.\n- switch funciona com inteiros e enums, não com strings.\n- **if com inicializador** (C++17): `if (auto it = m.find(k); it != m.end()) { ... }`.\n- **Curto-circuito:** `p != nullptr && p->valor > 0`.\n\n**Armadilha:** `if (x = 5)` atribui (erro comum); o correto é `==`. Compile com `-Wall`.',
    essencial:
      'if e else escolhem caminhos; switch trata valores discretos; break evita a queda entre cases.',
    guiado:
      'Ao decidir:\n1. Liste os casos.\n2. Ordene dos específicos aos gerais.\n3. Inclua default.\n4. Teste os limites.',
    tecnico:
      'O C++17 oferece `[[fallthrough]]` para marcar quedas intencionais e **if constexpr** para decisões em compilação. Em enums, o compilador avisa quando um `switch` não cobre todos os valores. Condições complexas ficam mais claras em **funções com nome** (`ehMaiorDeIdade(p)`). Retornos antecipados (guardas) reduzem o aninhamento.',
  },
  analogia: {
    titulo: 'Entrada de cinema',
    texto:
      'O porteiro olha a idade: menor de 12, meia; de 12 a 59, inteira; 60 ou mais, gratuito. Ele para na primeira regra que serve.',
    limites: 'O porteiro usa bom senso; o código só entende a ordem e as condições escritas.',
  },
  demo: {
    titulo: 'Faixas de nota',
    instrucoes: 'Equivale a uma cadeia if/else.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function situacao(nota) {\n  if (nota >= 7) return "Aprovado";\n  if (nota >= 5) return "Recuperação";\n  return "Reprovado";\n}\nconsole.log(situacao(8), situacao(6), situacao(2));',
    },
  },
  tecnica: {
    titulo: 'Estruturas',
    texto:
      '- if / else if / else.\n- ?: ternário.\n- switch com case, break e default.\n- Curto-circuito em && e ||.',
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
    titulo: 'Cadeia de if',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'if (nota >= 7) {\n    std::cout << "Aprovado";\n} else if (nota >= 5) {\n    std::cout << "Recuperação";\n} else {\n    std::cout << "Reprovado";\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Primeira condição.' },
      { linha: 3, texto: 'Só testa se a anterior falhou.' },
      { linha: 5, texto: 'Caso restante.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int n = 6;\nstd::cout << (n >= 7 ? "A" : "B");',
      ['B'],
      '6 não é maior ou igual a 7.',
      [{ resposta: 'A', feedback: 'A condição é falsa.' }],
      [],
      'cpp',
    ),
    mc(
      'O que acontece se esquecer o break em um case?',
      'A execução continua no case seguinte',
      [
        ['O programa para com um erro em tempo de execução', 'Não há erro automático.'],
        ['O compilador impede que o programa seja gerado', 'Compila normalmente.'],
      ],
      'É a chamada queda (fallthrough).',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'int x = 5;\nif (x > 3 && x < 5) std::cout << "A";\nelse std::cout << "B";',
      ['B'],
      'x < 5 é falso, então && é falso.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é o erro em if (x = 5)?',
      'Atribui 5 a x em vez de comparar',
      [
        ['Compara x com 5 e devolve sempre false', 'Não compara.'],
        ['É sintaxe inválida e o compilador recusa sempre', 'Compila, com aviso.'],
      ],
      'Use == para comparar.',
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
        ['switch', 'Vários valores discretos'],
        ['break', 'Encerra um case'],
        ['&&', 'E lógico com curto-circuito'],
      ],
      'Decisões em C++.',
    ),
    completar(
      'Complete o caso padrão.',
      'switch (dia) { case 1: break; ___: break; }',
      [{ aceitas: ['default'], feedback: 'default cobre os demais valores.' }],
      'Sete letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique para que serve o break em um switch.',
    modelo:
      'O break encerra a execução do case atual. Sem ele, a execução continua no case seguinte, o que se chama queda, e só deve ocorrer quando for intencional.',
    rubrica: ['Explicou o break', 'Citou a queda', 'Citou a intencionalidade'],
  },
  resumo: [
    'if/else escolhem caminhos.',
    'switch trata valores discretos.',
    'break evita a queda.',
    'Use == e não =.',
  ],
  cards: [
    ['E lógico?', '&&.'],
    ['Padrão?', 'default.'],
    ['Escolha curta?', '?:.'],
    ['Queda?', 'Sem break.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: condicionais.',
      'Java: switch e if.',
      'Regras de negócio: faixas.',
    ],
    profissional: 'Regras de negócio são, em essência, decisões bem escritas.',
  },
  extra: {
    contexto:
      'Decidir é essencial em qualquer programa. Em C++, `if`, `switch` e operadores lógicos parecem simples, mas armadilhas como `=` no lugar de `==` e fall-through do `switch` pegam muita gente.',
    fundamentos:
      '**if / else if / else**\n`if (nota >= 7) { ... } else if (nota >= 5) { ... } else { ... }`\n- A condição converte para `bool`: **0 é falso, qualquer outro valor é verdadeiro**.\n- Sempre use **chaves**, mesmo para uma linha.\n\n**Operadores lógicos:** `&&`, `||`, `!` (curto-circuito). **Cuidado:** `if (x = 5)` **atribui** (e é sempre verdadeiro). O `-Wall` avisa.\n\n**Ternário:** `std::string s = idade >= 18 ? "adulto" : "menor";`.\n\n**switch:** para valores **inteiros/enum/char**.\n`switch (op) { case 1: ...; break; case 2: ...; break; default: ...; }`\n- **Sem `break`, a execução cai** no próximo case (fall-through); use `[[fallthrough]];` quando intencional.\n- Declarar variáveis em cases exige chaves `{ }`.\n- Não funciona com `std::string`.\n\n**if com inicializador (C++17):** `if (auto it = m.find(k); it != m.end()) { ... }` restringe o escopo.\n\n**Comparar `float/double`:** não use `==` (erros de arredondamento); compare com tolerância: `std::abs(a - b) < 1e-9`.\n\n**Boas práticas:** retorne cedo (guard clauses), nomeie condições complexas, prefira `enum class` a números mágicos.',
    casos:
      '**Caso 1 — faixas.**\n`if/else if` do maior para o menor evita que o primeiro teste capture tudo.\n\n**Caso 2 — `=` por `==`.**\n`if (saldo = 0)` zera o saldo e entra no `else`. Ativar `-Wall` revela.\n\n**Caso 3 — esquecer o `break`.**\nO case 1 executa também o case 2. Adicione `break`.',
  },
});
