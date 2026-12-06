import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx19 = montar({
  id: 'cpp.m04.a04',
  titulo: 'C++ profissional: testes e sanitizers',
  objetivo:
    'Escrever testes com GoogleTest ou Catch2 e usar sanitizers e ferramentas para achar bugs de memória.',
  pre: ['cpp.m04.a03'],
  min: 30,
  diag: mc(
    'O que o AddressSanitizer detecta?',
    'Acessos inválidos à memória e vazamentos',
    [
      ['Erros de digitação nos nomes das variáveis', 'Isso é papel do compilador.'],
      ['Condições de corrida entre threads', 'Isso é o ThreadSanitizer.'],
    ],
    'Compile com -fsanitize=address.',
    0,
  ),
  simples: {
    titulo: 'Provando que funciona',
    texto:
      '**GoogleTest:**\n```\n#include <gtest/gtest.h>\n\nTEST(Conta, DepositoSomaAoSaldo) {\n    Conta c("Ana", 100);\n    c.depositar(50);\n    EXPECT_EQ(150, c.saldo());\n}\n\nTEST(Conta, DepositoNegativoLanca) {\n    Conta c("Ana", 100);\n    EXPECT_THROW(c.depositar(-1), std::invalid_argument);\n}\n```\n\n- **EXPECT_*** continua após falhar; **ASSERT_*** interrompe o teste.\n- **Fixtures** (`TEST_F`) compartilham a preparação.\n- **Catch2** é uma alternativa (`TEST_CASE`, `REQUIRE`).\n- Integre com **CTest**: `enable_testing()` e `add_test`.\n\n**Sanitizers** (compile com `-g`):\n- **ASan:** `-fsanitize=address` (memória, vazamentos).\n- **UBSan:** `-fsanitize=undefined` (comportamento indefinido).\n- **TSan:** `-fsanitize=thread` (corridas).\n\n**Outras ferramentas:** **Valgrind**, **clang-tidy**, **cppcheck** e **fuzzing** (libFuzzer).\n\nRode testes e sanitizers na **CI**.',
    essencial:
      'Testes verificam o comportamento; sanitizers revelam bugs de memória, UB e corridas que testes comuns não veem.',
    guiado: 'Rotina:\n1. Escreva o teste.\n2. Rode com ASan e UBSan.\n3. Corrija.\n4. Rode na CI.',
    tecnico:
      'Sanitizers deixam o programa **mais lento** (2x a 15x): use em testes, não em produção. **Cobertura** (gcov, llvm-cov) mostra linhas executadas. **Testes de propriedade** e **fuzzing** acham entradas inesperadas. **Mocks** (GoogleMock) isolam dependências. Testes **determinísticos** e rápidos são a base: evite depender de relógio, rede e ordem de execução.',
  },
  analogia: {
    titulo: 'Inspeção e exame de raio-X',
    texto:
      'Os testes são a inspeção de qualidade na saída da fábrica; os sanitizers são o raio-X que mostra fissuras internas que a inspeção visual não enxerga.',
    limites: 'O raio-X físico é caro; os sanitizers são automáticos, mas deixam o programa lento.',
  },
  demo: {
    titulo: 'Cobertura',
    instrucoes: 'Equivale a calcular a cobertura de testes.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: gcov / llvm-cov\nfunction cobertura(testadas, total) { return total === 0 ? 0 : Math.round((testadas / total) * 1000) / 10; }\nconsole.log(cobertura(8, 10), cobertura(0, 0));',
    },
  },
  tecnica: {
    titulo: 'Ferramentas',
    texto: '- GoogleTest e Catch2.\n- ASan, UBSan, TSan.\n- Valgrind.\n- clang-tidy.',
  },
  diagrama: {
    titulo: 'Ciclo de qualidade',
    nos: [
      { forma: 'inicio', texto: 'Escrever o teste' },
      { forma: 'passo', texto: 'Rodar com sanitizers' },
      { forma: 'passo', texto: 'Corrigir os problemas' },
      { forma: 'fim', texto: 'Rodar na CI' },
    ],
    descricao: 'Cada mudança é verificada.',
  },
  exemplo: {
    titulo: 'Teste GoogleTest',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'TEST(Conta, DepositoSomaAoSaldo) {\n    Conta c("Ana", 100);\n    c.depositar(50);\n    EXPECT_EQ(150, c.saldo());\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Grupo e nome do teste.' },
      { linha: 4, texto: 'Compara o esperado e o obtido.' },
    ],
  },
  guiado: [
    prever(
      'O teste passa?',
      'EXPECT_EQ(4, 2 + 2);',
      ['sim', 'passa'],
      '4 é igual a 2 + 2.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é a diferença entre EXPECT e ASSERT?',
      'ASSERT interrompe o teste ao falhar, e EXPECT continua',
      [
        ['EXPECT roda só em Release e ASSERT só em Debug', 'Não dependem do modo de build.'],
        ['Os dois são idênticos e apenas mudam de nome', 'Há diferença no comportamento.'],
      ],
      'Use ASSERT quando o resto depende dele.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual sanitizer detecta comportamento indefinido, como overflow com sinal?',
      '-fsanitize=?',
      ['UBSan', 'undefined', '-fsanitize=undefined'],
      'UBSan cobre o comportamento indefinido.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que não usar sanitizers em produção?',
      'Porque deixam o programa bem mais lento e consomem memória',
      [
        ['Porque eles só funcionam em programas sem testes', 'Funcionam com ou sem testes.'],
        ['Porque alteram o código-fonte de forma permanente', 'Atuam na compilação do binário.'],
      ],
      'Use em testes e CI.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva cobertura(testadas, total): devolva a porcentagem de linhas testadas, com 1 casa decimal; total zero devolve 0.',
    'function cobertura(testadas, total) {\n  // seu código aqui\n}',
    'function cobertura(testadas, total) {\n  return total === 0 ? 0 : Math.round((testadas / total) * 1000) / 10;\n}',
    'cobertura',
    [
      { argumentos: [8, 10], esperado: 80 },
      { argumentos: [0, 0], esperado: 0 },
      { argumentos: [1, 3], esperado: 33.3 },
      { argumentos: [10, 10], esperado: 100 },
    ],
    ['Trate total igual a zero.', 'Multiplique por 100 e arredonde a 1 casa.'],
    'Cobertura alta não garante testes bons, mas baixa indica riscos.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao objetivo.',
      [
        ['GoogleTest', 'Testes unitários'],
        ['ASan', 'Erros de memória'],
        ['UBSan', 'Comportamento indefinido'],
        ['TSan', 'Condições de corrida'],
      ],
      'Qualidade em C++.',
    ),
    completar(
      'Complete o teste.',
      '___(Conta, DepositoSomaAoSaldo) { }',
      [{ aceitas: ['TEST'], feedback: 'Declara um teste do GoogleTest.' }],
      'Quatro letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar sanitizers além dos testes.',
    modelo:
      'Os testes só acham o que verificam, e muitos bugs de memória e UB passam despercebidos. Os sanitizers instrumentam o programa e detectam acessos inválidos, vazamentos, UB e corridas durante a execução dos testes.',
    rubrica: [
      'Citou os limites dos testes',
      'Citou o que os sanitizers detectam',
      'Citou a execução instrumentada',
    ],
  },
  resumo: [
    'Testes verificam o comportamento.',
    'Sanitizers revelam o invisível.',
    'ASan, UBSan e TSan.',
    'Rode na CI.',
  ],
  cards: [
    ['Memória?', 'ASan.'],
    ['UB?', 'UBSan.'],
    ['Corridas?', 'TSan.'],
    ['Teste?', 'TEST.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: testes e CI.',
      'Java: JUnit.',
      'Segurança: falhas de memória.',
    ],
    profissional: 'Em C++, testes e sanitizers são parte do dia a dia profissional.',
  },
  extra: {
    contexto:
      'Código C++ que "parece funcionar" pode ter bugs de memória escondidos. Testes automatizados e **sanitizers** encontram problemas cedo, antes que cheguem ao usuário.',
    fundamentos:
      '**Testes unitários:** verificam pequenas partes isoladas. Frameworks: **GoogleTest**, **Catch2**, doctest.\n- Estrutura: `TEST(Conta, DepositoAumentaSaldo) { Conta c(100); c.depositar(50); EXPECT_EQ(c.saldo(), 150); }`\n- Padrão **Arrange-Act-Assert**; um comportamento por teste; casos de borda e de erro (`EXPECT_THROW`).\n- Rode com `ctest` e a cada commit.\n\n**Sanitizers (flags do compilador)**\n- **AddressSanitizer** `-fsanitize=address`: estouro de buffer, uso após liberação, vazamentos.\n- **UndefinedBehaviorSanitizer** `-fsanitize=undefined`: overflow de inteiros, desreferência nula.\n- **ThreadSanitizer** `-fsanitize=thread`: corridas de dados (não combina com Address).\n- Use `-g -O1`; deixe ativos nos testes e na integração contínua.\n\n**Outras ferramentas:** **Valgrind** (vazamentos), `clang-tidy` (análise estática), `cppcheck`, `-Wall -Wextra -Werror`, `gdb`/`lldb` (depurador).\n\n**Cobertura:** `--coverage` mostra linhas não testadas.\n\n**Hábito:** corrija o bug, escreva um teste que o reproduz, evite que volte (regressão).',
    casos:
      '**Caso 1 — uso após liberação.**\nSem ASan, o programa "funciona" às vezes; com ASan, aponta a linha exata.\n\n**Caso 2 — teste de regressão.**\nBug com saldo negativo corrigido + teste que o cobre.\n\n**Caso 3 — overflow.**\n`int` somando além do limite: UBSan reporta "signed integer overflow".',
  },
});
