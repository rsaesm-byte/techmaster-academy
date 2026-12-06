import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx02 = montar({
  id: 'cpp.m01.a02',
  titulo: 'C++: variáveis, operadores e entrada de dados',
  objetivo:
    'Usar operadores, entender a divisão inteira, o estouro de inteiros e ler dados com cin.',
  pre: ['cpp.m01.a01'],
  min: 30,
  diag: mc(
    'Quanto vale 7 / 2 em C++ com dois inteiros?',
    '3, pois a divisão entre inteiros descarta a parte decimal',
    [
      ['3.5, pois o C++ sempre devolve casas decimais', 'Com dois int, o resultado é int.'],
      ['4, pois o C++ arredonda o resultado para cima', 'Não há arredondamento.'],
    ],
    'Para obter 3.5, use 7.0 / 2.',
    0,
  ),
  simples: {
    titulo: 'Calcular e conversar',
    texto:
      '**Operadores:** `+ - * / %`, `++`, `--`, `+=`.\n\n**Divisão:** `7 / 2` é `3`; `7.0 / 2` é `3.5`; `7 % 2` é `1`.\n\n**Comparação:** `== != < > <= >=`. **Lógicos:** `&&`, `||`, `!`.\n\n**Entrada:**\n```\nint idade;\nstd::cout << "Idade: ";\nif (std::cin >> idade) {\n    std::cout << idade + 1;\n} else {\n    std::cout << "Digite um número.";\n}\n```\n\n- Para uma linha inteira: `std::getline(std::cin, texto);`.\n- **Conversão:** `static_cast<double>(a) / b`.\n- **Constantes:** `const double pi = 3.14159;` e `constexpr`.\n- **Inicialização com chaves:** `int x{5};` impede conversões que perdem dados.\n- **auto** deixa o compilador inferir: `auto n = 10;`.\n\n**Cuidado:** inteiros com sinal que estouram causam **comportamento indefinido**.',
    essencial:
      'Divisão entre inteiros trunca; verifique se a leitura com cin funcionou; cuidado com o estouro.',
    guiado:
      'Para ler um número:\n1. Mostre a pergunta.\n2. Leia com cin.\n3. Verifique o sucesso.\n4. Trate a entrada inválida.',
    tecnico:
      'O **estouro** de inteiro sem sinal dá a volta (módulo 2^n), mas o de inteiro com sinal é UB. Misturar **sinal e sem sinal** em comparações gera surpresas. `static_cast` é mais seguro que o cast do C. **Ponto flutuante** tem erros de precisão: não compare `double` com `==`, use uma tolerância. `std::from_chars` e `std::stoi` convertem textos (o último lança exceção).',
  },
  analogia: {
    titulo: 'Balança e calculadora',
    texto:
      'A divisão de inteiros é como repartir balas inteiras: 7 balas para 2 dão 3 para cada e sobra 1.',
    limites: 'Balas não se partem; números decimais, sim, se o tipo permitir.',
  },
  demo: {
    titulo: 'Divisão e resto',
    instrucoes: 'Equivalente em JS da divisão inteira e do resto.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: 7 / 2 e 7 % 2\nconsole.log(Math.trunc(7 / 2));\nconsole.log(7 % 2);\nconsole.log(7 / 2);',
    },
  },
  tecnica: {
    titulo: 'Operadores',
    texto:
      '- /: divisão (inteira entre int).\n- %: resto.\n- &&: e. ||: ou. !: não.\n- static_cast<T>: conversão.',
  },
  diagrama: {
    titulo: 'Lendo um número',
    nos: [
      { forma: 'inicio', texto: 'Mostrar a pergunta' },
      { forma: 'passo', texto: 'cin >> idade' },
      { forma: 'decisao', texto: 'A leitura funcionou?' },
      { forma: 'fim', texto: 'Usar o número ou avisar o erro' },
    ],
    descricao: 'Nunca confie na entrada.',
  },
  exemplo: {
    titulo: 'Entrada segura',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'int idade;\nstd::cout << "Idade: ";\nif (std::cin >> idade) {\n    std::cout << idade + 1;\n} else {\n    std::cout << "Digite um número.";\n}',
    },
    comentarios: [
      { linha: 3, texto: 'A expressão cin >> idade é verdadeira se a leitura funcionou.' },
      { linha: 4, texto: 'Usa o número.' },
      { linha: 6, texto: 'Trata a entrada inválida.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int a = 17;\nstd::cout << a % 5;',
      ['2'],
      '17 dividido por 5 dá 3 e sobra 2.',
      [{ resposta: '3', feedback: '3 é o quociente.' }],
      [],
      'cpp',
    ),
    mc(
      'Qual expressão dá 2.5 em C++?',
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
      'int x = static_cast<int>(3.9);\nstd::cout << x;',
      ['3'],
      'A conversão trunca.',
      [{ resposta: '4', feedback: 'Não arredonda.' }],
      [],
      'cpp',
    ),
    mc(
      'Por que não comparar doubles com == ?',
      'Porque erros de precisão fazem valores quase iguais diferirem',
      [
        ['Porque o operador == não existe para o tipo double', 'Existe, mas é arriscado.'],
        ['Porque double só guarda números inteiros grandes', 'Guarda decimais.'],
      ],
      'Compare com tolerância.',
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
    'Dividir por zero com inteiros em C++ é comportamento indefinido.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['%', 'Resto da divisão'],
        ['auto', 'Tipo inferido'],
        ['constexpr', 'Constante em compilação'],
        ['static_cast', 'Conversão explícita'],
      ],
      'Operadores e tipos.',
    ),
    completar(
      'Complete a leitura.',
      'std::___ >> idade;',
      [{ aceitas: ['cin'], feedback: 'cin lê da entrada padrão.' }],
      'Três letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que 7 / 2 vale 3 em C++ e como obter 3,5.',
    modelo:
      'Com dois inteiros a divisão é inteira e descarta a parte decimal. Para obter 3,5, ao menos um operando deve ser decimal, como 7.0 / 2, ou deve-se usar static_cast<double>.',
    rubrica: [
      'Explicou a divisão inteira',
      'Mostrou como obter decimal',
      'Citou o tipo dos operandos',
    ],
  },
  resumo: [
    '/ entre inteiros trunca.',
    'Verifique a leitura com cin.',
    'static_cast converte.',
    'Estouro com sinal é UB.',
  ],
  cards: [
    ['7 / 2?', '3.'],
    ['Resto?', '%.'],
    ['Inferir tipo?', 'auto.'],
    ['Conversão?', 'static_cast.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: operadores.',
      'Matemática: divisão e resto.',
      'Segurança: validação de entrada.',
    ],
    profissional: 'Em C++, os detalhes numéricos importam muito para a segurança do programa.',
  },
  extra: {
    contexto:
      'Variáveis, operadores e entrada de dados são os blocos básicos de qualquer programa. Em C++, detalhes como divisão de inteiros, conversões e leitura de strings causam bugs frequentes.',
    fundamentos:
      '**Declaração e inicialização:** `int idade = 30;` `double preco{19.9};` `std::string nome = "Ana";` `const double IVA = 0.18;` `auto x = 5;` (tipo deduzido).\n\n**Operadores**\n- Aritméticos `+ - * / %`; **divisão de inteiros é inteira** (`7/2` = 3); `7/2.0` = 3.5.\n- Atribuição composta `+=`, `++`/`--`; comparação `== != < > <= >=`; lógicos `&& || !` com **curto-circuito**.\n- **Bit a bit:** `& | ^ ~ << >>`.\n- **Estouro (overflow):** inteiros com sinal que estouram = **comportamento indefinido**.\n\n**Conversões:** `static_cast<int>(3.9)` (explícito, preferido a `(int)3.9`); conversões implícitas que perdem dados geram avisos.\n\n**Entrada e saída**\n- `std::cin >> n;` lê até o espaço; `std::getline(std::cin, linha);` lê a linha toda.\n- Depois de `cin >> n`, a quebra de linha fica no buffer; use `std::cin.ignore()` antes de `getline`.\n- Verifique falhas: `if (!(std::cin >> n)) { ... }`.\n- `std::cout << a << "\n";` (prefira `"\n"` a `std::endl`, que descarrega o buffer).\n- Formatação: `std::format` (C++20) ou `<iomanip>` (`std::fixed << std::setprecision(2)`).\n\n**Strings:** `std::string` gerencia memória; `.size()`, `+`, `.substr()`, `.find()`, comparação com `==`.\n\n**Escopo:** a variável vive até o fim do bloco `{}`.',
    casos:
      '**Caso 1 — média.**\n`double media = (a + b) / 2.0;`. Com `/ 2` em inteiros, perde-se a parte decimal.\n\n**Caso 2 — getline depois de cin.**\nApós ler um número, `getline` devolve vazio por causa do `\\n` pendente. Use `cin.ignore()` antes.\n\n**Caso 3 — conversão segura.**\n`static_cast<int>(preco)` deixa clara a intenção de truncar.',
  },
});
