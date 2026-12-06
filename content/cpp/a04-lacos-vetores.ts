import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx04 = montar({
  id: 'cpp.m01.a04',
  titulo: 'C++: laços, arrays, vector e string',
  objetivo:
    'Repetir ações com for, while e range-for e guardar dados com std::vector e std::string.',
  pre: ['cpp.m01.a03'],
  min: 30,
  diag: mc(
    'Qual coleção de tamanho variável é a mais usada em C++?',
    'std::vector',
    [
      ['int[], um array de tamanho fixo definido na compilação', 'Array fixo.'],
      ['std::array, que também tem tamanho fixo', 'Tamanho fixo.'],
    ],
    'vector cresce e encolhe.',
    0,
  ),
  simples: {
    titulo: 'Repetir e guardar',
    texto:
      '```\nfor (int i = 0; i < 3; i++) std::cout << i;\n\nstd::vector<int> notas = {7, 8, 5};\nfor (int n : notas) std::cout << n;   // range-for\n\nint k = 0;\nwhile (k < 3) { k++; }\n```\n\n**vector:**\n```\n#include <vector>\nstd::vector<std::string> nomes = {"Ana", "Bia"};\nnomes.push_back("Caio");\nnomes.pop_back();\nstd::cout << nomes.size();\n```\n\n- **Índice** começa em 0; `v[i]` **não** verifica limites (UB); `v.at(i)` lança exceção.\n- `for (const auto& n : v)` evita cópias.\n- **std::string:** `s.size()`, `s + "x"`, `s.substr(1, 3)`, `s.find("a")`.\n- **std::array<T, N>:** tamanho fixo e seguro.\n- **Arrays do C** (`int a[3]`) são perigosos: evite.\n\n**Cuidado:** acessar fora dos limites é **comportamento indefinido**.',
    essencial:
      'for, while e range-for repetem; vector e string guardam dados com tamanho variável.',
    guiado:
      'Ao percorrer:\n1. Prefira o range-for.\n2. Use const auto& para evitar cópias.\n3. Use at() em dúvidas.\n4. Cuide dos limites.',
    tecnico:
      'O vector guarda os elementos em **memória contígua**, o que favorece o cache; `push_back` tem custo amortizado constante, mas pode realocar e **invalidar** ponteiros e iteradores. `reserve` evita realocações. **std::string_view** (C++17) observa texto sem copiar. Não remova elementos dentro de um range-for sobre o mesmo vector.',
  },
  analogia: {
    titulo: 'Prateleira de livros',
    texto:
      'O vector é uma estante que ganha prateleiras conforme chegam livros, sempre com todas lado a lado.',
    limites:
      'Uma estante real tem limite físico; o vector cresce, mas pode precisar mudar de lugar.',
  },
  demo: {
    titulo: 'Somando notas',
    instrucoes: 'Equivale ao range-for com acumulador.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: for (int n : notas) soma += n;\nconst notas = [7, 8, 5];\nlet soma = 0;\nfor (const n of notas) soma += n;\nconsole.log(soma, soma / notas.length);',
    },
  },
  tecnica: {
    titulo: 'Coleções',
    texto:
      '- std::vector<T>: tamanho variável.\n- std::array<T, N>: fixo.\n- std::string: texto.\n- push_back e size.',
  },
  diagrama: {
    titulo: 'Percorrendo',
    nos: [
      { forma: 'inicio', texto: 'Começar com soma = 0' },
      { forma: 'passo', texto: 'Pegar o próximo item' },
      { forma: 'passo', texto: 'Somar ao acumulador' },
      { forma: 'fim', texto: 'Mostrar o total' },
    ],
    descricao: 'O acumulador cresce a cada volta.',
  },
  exemplo: {
    titulo: 'Média das notas',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'std::vector<int> notas = {7, 8, 5};\nint soma = 0;\nfor (int n : notas) soma += n;\nstd::cout << static_cast<double>(soma) / notas.size();',
    },
    comentarios: [
      { linha: 1, texto: 'Vetor com três notas.' },
      { linha: 3, texto: 'Acumula a soma.' },
      { linha: 4, texto: 'O cast evita a divisão inteira.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int soma = 0;\nfor (int i = 1; i <= 3; i++) soma += i;\nstd::cout << soma;',
      ['6'],
      '1 + 2 + 3 = 6.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que acontece ao acessar v[10] em um vector de 3 itens?',
      'Comportamento indefinido, sem verificação de limites',
      [
        ['Lança sempre uma exceção do tipo out_of_range', 'Isso vale para at().'],
        ['Aumenta o vector automaticamente até o índice', 'O operador [] não amplia.'],
      ],
      'Use at() para verificar.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'std::vector<int> v = {4, 5};\nv.push_back(6);\nstd::cout << v.size();',
      ['3'],
      'O vetor passou a ter três itens.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que usar const auto& no range-for?',
      'Para evitar copiar cada elemento',
      [
        ['Para permitir que o laço altere o vector inteiro', 'const impede alterações.'],
        ['Para o compilador ignorar o tipo dos elementos', 'O tipo é inferido, não ignorado.'],
      ],
      'Referências evitam cópias caras.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva somaPares(lista) que devolva a soma apenas dos números pares da lista.',
    'function somaPares(lista) {\n  // seu código aqui\n}',
    'function somaPares(lista) {\n  let soma = 0;\n  for (const n of lista) if (n % 2 === 0) soma += n;\n  return soma;\n}',
    'somaPares',
    [
      { argumentos: [[1, 2, 3, 4]], esperado: 6 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[1, 3, 5]], esperado: 0 },
      { argumentos: [[2, 2]], esperado: 4 },
    ],
    ['Use um acumulador.', 'Teste n % 2 === 0.'],
    'Filtrar dentro do laço é um padrão muito comum.',
  ),
  rec: [
    associar(
      'Associe a estrutura ao uso.',
      [
        ['vector', 'Sequência de tamanho variável'],
        ['array', 'Sequência de tamanho fixo'],
        ['string', 'Texto'],
        ['range-for', 'Percorre sem índice'],
      ],
      'Coleções e laços.',
    ),
    completar(
      'Complete para adicionar ao final.',
      'nomes.___("Caio");',
      [{ aceitas: ['push_back'], feedback: 'Adiciona ao final do vector.' }],
      'Começa com push.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre v[i] e v.at(i).',
    modelo:
      'O v[i] acessa o elemento sem verificar limites, e um índice inválido causa comportamento indefinido. O v.at(i) verifica o índice e lança std::out_of_range, sendo mais seguro, com um pequeno custo.',
    rubrica: ['Descreveu o operador []', 'Descreveu at()', 'Citou a segurança'],
  },
  resumo: [
    'for, while e range-for repetem.',
    'vector cresce com push_back.',
    '[] não verifica limites.',
    'const auto& evita cópias.',
  ],
  cards: [
    ['Adicionar?', 'push_back.'],
    ['Tamanho?', 'size.'],
    ['Seguro?', 'at().'],
    ['Sem cópia?', 'const auto&.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: laços e vetores.',
      'Estruturas de Dados: listas.',
      'Python: listas.',
    ],
    profissional: 'O vector é o contêiner padrão do C++ moderno.',
  },
  extra: {
    contexto:
      'Percorrer dados e guardar vários valores é rotina. Em C++ moderno, prefira `std::vector` e `std::string` a arrays "crus": são seguros, dinâmicos e fáceis de usar.',
    fundamentos:
      '**Laços**\n- `for (int i = 0; i < n; ++i) { ... }`\n- **Range-for:** `for (const auto& x : lista)` (percorre sem índice; `const auto&` evita cópias; `auto&` permite alterar).\n- `while`, `do { } while`; `break`, `continue`.\n\n**Arrays de C:** `int a[5];` tamanho fixo, **sem verificação de limites** (acessar `a[5]` é comportamento indefinido). `std::array<int,5>` é a versão segura.\n\n**`std::vector<T>`:** array dinâmico.\n`std::vector<int> v = {1, 2, 3};` `v.push_back(4);` `v.size();` `v[0]` (sem verificação) e **`v.at(0)`** (lança `std::out_of_range`).\n- `empty()`, `clear()`, `pop_back()`, `insert`, `erase`, `back()`, `front()`.\n- Elementos contíguos na memória: acesso rápido e amigável ao cache.\n- Reserve capacidade com `reserve(n)` se souber o tamanho.\n- **Invalidação:** adicionar elementos pode **invalidar** iteradores e referências.\n\n**`std::string`:** `.size()`, `+`, `.substr(pos, n)`, `.find()`, `.append()`, `std::to_string(n)`, `std::stoi(s)`.\n\n**Algoritmos (`<algorithm>`):** `std::sort(v.begin(), v.end())`, `std::find`, `std::count`, `std::accumulate` (`<numeric>`).\n\n**Dica:** nunca use `new int[n]` quando `std::vector<int>(n)` resolve.',
    casos:
      '**Caso 1 — somar.**\n`int soma = 0; for (int n : v) soma += n;` ou `std::accumulate(v.begin(), v.end(), 0)`.\n\n**Caso 2 — acesso inválido.**\n`v[10]` em vetor de 3 elementos "funciona" ou trava (indefinido). `v.at(10)` lança exceção clara.\n\n**Caso 3 — ordenar.**\n`std::sort(v.begin(), v.end());` ordena em ordem crescente.',
  },
});
