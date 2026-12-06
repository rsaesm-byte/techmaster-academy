import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx16 = montar({
  id: 'cpp.m04.a01',
  titulo: 'C++ profissional: exceções e tratamento de erros',
  objetivo:
    'Tratar erros com exceções, noexcept e alternativas modernas como std::optional e std::expected.',
  pre: ['cpp.m03.a05'],
  min: 30,
  diag: mc(
    'Qual bloco captura uma exceção lançada?',
    'catch, depois de um bloco try',
    [
      ['finally, que existe em C++ como em Java', 'C++ não tem finally.'],
      ['throws, na assinatura do método chamado', 'Não é um bloco de captura.'],
    ],
    'try e catch.',
    0,
  ),
  simples: {
    titulo: 'Quando algo dá errado',
    texto:
      '```\ntry {\n    int n = std::stoi(texto);\n    if (n == 0) throw std::invalid_argument("zero não permitido");\n    std::cout << 100 / n;\n} catch (const std::invalid_argument& e) {\n    std::cerr << "Erro: " << e.what() << "\\n";\n} catch (const std::exception& e) {\n    std::cerr << "Falha: " << e.what() << "\\n";\n}\n```\n\n- **Capture por referência constante**; do mais específico ao mais geral.\n- **throw;** relança preservando o tipo.\n- **Hierarquia:** `std::exception` → `runtime_error`, `invalid_argument`, `out_of_range`, `bad_alloc`.\n- **RAII** garante a limpeza durante o desenrolar da pilha: não precisa de `finally`.\n- **noexcept:** promete não lançar exceções.\n\n**Alternativas sem exceção:**\n```\nstd::optional<int> converter(const std::string& s);   // pode não ter valor\nstd::expected<int, Erro> ler();                       // C++23: valor ou erro\n```\n\n**Quando usar:** exceções para o **inesperado**; `optional`/`expected` ou códigos de erro para falhas **previsíveis**.',
    essencial:
      'Exceções tratam o inesperado, RAII garante a limpeza e optional/expected modelam falhas previsíveis.',
    guiado:
      'Ao tratar:\n1. Valide antes.\n2. Lance só o excepcional.\n3. Capture por const&.\n4. Deixe o RAII limpar.',
    tecnico:
      'Lançar uma exceção é **caro** na hora do lançamento (o caminho feliz é barato). Lançar de um **destrutor** é perigoso (`std::terminate`). **Garantias de exceção:** básica, forte e sem lançamento (nothrow). Em sistemas **embarcados** ou de baixa latência, exceções costumam ser desativadas (`-fno-exceptions`). **std::source_location** e logs ajudam a diagnosticar. Nunca engula exceções com `catch (...) {}`.',
  },
  analogia: {
    titulo: 'Rede de proteção',
    texto:
      'O trapezista treina com rede: se cair (exceção), a rede (catch) amortece, e a limpeza do palco acontece sozinha (RAII).',
    limites: 'A rede é física; no código a exceção interrompe o fluxo até ser capturada.',
  },
  demo: {
    titulo: 'Conversão segura',
    instrucoes: 'Equivale a validar e devolver "sem valor" (como optional).',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::optional<int> converter(...)\nfunction converter(texto) {\n  const n = Number(texto);\n  return Number.isInteger(n) ? n : null;\n}\nconsole.log(converter("20"), converter("abc"));',
    },
  },
  tecnica: {
    titulo: 'Elementos',
    texto: '- try e catch.\n- throw.\n- noexcept.\n- optional e expected.',
  },
  diagrama: {
    titulo: 'Fluxo do try',
    nos: [
      { forma: 'inicio', texto: 'Executar o try' },
      { forma: 'decisao', texto: 'Ocorreu exceção?' },
      { forma: 'passo', texto: 'A pilha é desenrolada (destrutores)' },
      { forma: 'fim', texto: 'O catch correspondente trata' },
    ],
    descricao: 'RAII limpa no caminho.',
  },
  exemplo: {
    titulo: 'Exceção específica',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'try {\n    int n = std::stoi(texto);\n} catch (const std::invalid_argument& e) {\n    std::cerr << e.what();\n}',
    },
    comentarios: [
      { linha: 2, texto: 'stoi lança se o texto for inválido.' },
      { linha: 3, texto: 'Captura por referência constante.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'try { throw std::runtime_error("x"); }\ncatch (const std::exception& e) { std::cout << e.what(); }',
      ['x'],
      'what() devolve a mensagem.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que capturar por const&?',
      'Evita copiar a exceção e preserva o tipo real',
      [
        ['Porque o C++ não permite capturar por valor', 'Permite, mas fatia o tipo.'],
        ['Porque const& torna o código mais curto', 'O motivo é correção.'],
      ],
      'Capturar por valor causa fatiamento.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que std::optional representa?',
      'std::optional<int> r = std::nullopt;',
      ['um valor que pode não existir', 'ausência de valor', 'valor opcional'],
      'Pode conter um int ou nada.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Quando preferir optional a exceções?',
      'Quando a ausência de valor é um resultado previsível',
      [
        ['Quando ocorrer um erro grave e inesperado no sistema', 'Para isso, exceções.'],
        ['Quando o programa precisar terminar imediatamente', 'Não é o caso.'],
      ],
      'Falhas esperadas não são exceções.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva raizSegura(x): devolva -1 se x for negativo; caso contrário devolva a raiz quadrada de x arredondada para 2 casas.',
    'function raizSegura(x) {\n  // seu código aqui\n}',
    'function raizSegura(x) {\n  if (x < 0) return -1;\n  return Math.round(Math.sqrt(x) * 100) / 100;\n}',
    'raizSegura',
    [
      { argumentos: [16], esperado: 4 },
      { argumentos: [2], esperado: 1.41 },
      { argumentos: [-4], esperado: -1 },
      { argumentos: [0], esperado: 0 },
    ],
    ['Trate o negativo primeiro.', 'Arredonde com Math.round.'],
    'Validar antes evita lançar exceções.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['try', 'Código que pode lançar'],
        ['catch', 'Trata a exceção'],
        ['noexcept', 'Promete não lançar'],
        ['optional', 'Valor que pode não existir'],
      ],
      'Erros em C++.',
    ),
    completar(
      'Complete a captura.',
      'catch (___ std::exception& e) { }',
      [{ aceitas: ['const'], feedback: 'Captura por referência constante.' }],
      'Cinco letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o C++ não precisa de finally.',
    modelo:
      'Porque o RAII garante a limpeza: os destrutores dos objetos locais rodam ao desenrolar a pilha, tanto no fluxo normal quanto com exceções, liberando os recursos sem um bloco finally.',
    rubrica: ['Citou o RAII', 'Citou os destrutores', 'Citou o desenrolar da pilha'],
  },
  resumo: [
    'try, catch e throw.',
    'Capture por const&.',
    'RAII limpa tudo.',
    'optional para falhas previsíveis.',
  ],
  cards: [
    ['Lançar?', 'throw.'],
    ['Não lança?', 'noexcept.'],
    ['Sem valor?', 'optional.'],
    ['Mensagem?', 'what().'],
  ],
  conexoes: {
    disciplinas: ['Lógica de Programação: validação.', 'Java: exceções.', 'C#: try e catch.'],
    profissional: 'Tratar falhas bem separa software amador de profissional.',
  },
  extra: {
    contexto:
      'Erros acontecem: arquivo ausente, entrada inválida, falta de memória. Exceções separam o **caminho feliz** do tratamento de erro, mas exigem disciplina para não deixar recursos vazando.',
    fundamentos:
      '**Sintaxe:** `try { ... } catch (const std::invalid_argument& e) { std::cerr << e.what(); } catch (...) { ... }` e `throw std::runtime_error("mensagem");`.\n- Capture **por referência `const`**; lance **por valor**.\n- Hierarquia: `std::exception` → `logic_error`, `runtime_error`, `out_of_range`, `bad_alloc`, etc.; derive de `std::exception` para as suas.\n\n**Desenrolar da pilha (stack unwinding):** ao lançar, o programa sai das funções chamando **destrutores** dos objetos locais. Por isso **RAII é a base da segurança contra exceções**.\n\n**Garantias:** básica (sem vazamento, estado válido), forte (tudo ou nada), sem lançamento (`noexcept`).\n- **Destrutores nunca devem lançar.**\n- `noexcept` em movimentos e funções simples.\n\n**Quando usar exceções x códigos de retorno**\n- Exceções: falhas **excepcionais** que quem chamou dificilmente trata ali.\n- Alternativas: `std::optional<T>` (valor ou nada), `std::expected<T,E>` (C++23), códigos de erro em caminhos críticos de desempenho.\n- Não use exceções para controle de fluxo normal.\n\n**`assert` x exceção:** `assert` (e `static_assert`) para erros de **programação**; exceção para erros de **execução** previsíveis.\n\n**Boa prática:** valide cedo, lance mensagens claras, capture só onde puder agir, não engula exceções.',
    casos:
      '**Caso 1 — ler arquivo.**\nSe `ifstream` falha ao abrir, lance `std::runtime_error("não foi possível abrir dados.txt")`; o `main` captura e mostra a mensagem.\n\n**Caso 2 — vazamento.**\nCom `new` manual entre o `throw` e o `delete`, o `delete` nunca roda. Com `unique_ptr`, não há vazamento.\n\n**Caso 3 — `catch` genérico.**\n`catch (...) {}` vazio esconde bugs. Registre ou relance.',
  },
});
