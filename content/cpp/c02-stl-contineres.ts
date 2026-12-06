import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx12 = montar({
  id: 'cpp.m03.a02',
  titulo: 'C++: a STL, contêineres e algoritmos',
  objetivo: 'Usar vector, map, set e os algoritmos da biblioteca padrão no lugar de laços manuais.',
  pre: ['cpp.m03.a01'],
  min: 30,
  diag: mc(
    'Qual contêiner associa uma chave a um valor?',
    'std::map (ou std::unordered_map)',
    [
      ['std::vector, que guarda elementos em sequência', 'vector não usa chaves.'],
      ['std::set, que guarda apenas elementos únicos', 'set guarda únicos.'],
    ],
    'map é o dicionário.',
    0,
  ),
  simples: {
    titulo: 'Ferramentas prontas',
    texto:
      '**Contêineres:**\n- `std::vector<T>`: sequência contígua (o padrão).\n- `std::map<K,V>`: ordenado por chave.\n- `std::unordered_map<K,V>`: busca média O(1).\n- `std::set<T>` e `std::unordered_set<T>`: únicos.\n- `std::deque`, `std::list`, `std::stack`, `std::queue`.\n\n```\n#include <algorithm>\n#include <map>\n#include <numeric>\n#include <vector>\n\nstd::vector<int> v = {5, 1, 4, 2};\nstd::sort(v.begin(), v.end());\nint soma = std::accumulate(v.begin(), v.end(), 0);\nbool tem = std::find(v.begin(), v.end(), 4) != v.end();\n\nstd::map<std::string, int> idade;\nidade["Ana"] = 30;\nfor (const auto& [nome, anos] : idade)\n    std::cout << nome << " " << anos << "\\n";\n```\n\n- **Algoritmos:** `sort`, `find`, `count`, `accumulate`, `transform`, `remove_if`, `any_of`.\n- **Structured bindings** (`auto& [k, v]`) leem pares.\n- **`map::operator[]`** cria a chave se ela não existir; use `find` ou `contains` (C++20) para apenas consultar.\n- **Ranges (C++20):** `std::ranges::sort(v);`.',
    essencial:
      'Escolha o contêiner pelo uso e prefira os algoritmos da STL aos laços escritos à mão.',
    guiado:
      'Ao escolher:\n1. Comece pelo vector.\n2. Precisa de chave? map.\n3. Precisa de únicos? set.\n4. Use algoritmos prontos.',
    tecnico:
      'A complexidade importa: `vector` é rápido por causa do **cache**; `map` é uma árvore (O(log n)); `unordered_map` usa hash. **remove-erase idiom:** `v.erase(std::remove_if(...), v.end())` (ou `std::erase_if` em C++20). Modificar um contêiner durante a iteração pode invalidar **iteradores**. Algoritmos aceitam **políticas de execução** paralelas (`std::execution::par`).',
  },
  analogia: {
    titulo: 'Caixa de ferramentas',
    texto:
      'Antes de fabricar a chave de fenda, consulte a caixa: a STL já traz as ferramentas testadas por milhões de pessoas.',
    limites: 'Uma caixa física é limitada; a STL é bem completa, mas precisa ser conhecida.',
  },
  demo: {
    titulo: 'Frequência de letras',
    instrucoes: 'Equivale a um map de contagem.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::map<char, int> freq; for (char c : texto) freq[c]++;\nconst freq = {};\nfor (const c of "banana") freq[c] = (freq[c] || 0) + 1;\nconsole.log(freq);',
    },
  },
  tecnica: {
    titulo: 'Contêineres',
    texto:
      '- vector: sequência.\n- map: chave-valor ordenado.\n- unordered_map: hash.\n- set: únicos.',
  },
  diagrama: {
    titulo: 'Escolhendo o contêiner',
    nos: [
      { forma: 'inicio', texto: 'Qual é o uso?' },
      { forma: 'decisao', texto: 'Precisa de chave?' },
      { forma: 'decisao', texto: 'Precisa de únicos?' },
      { forma: 'fim', texto: 'Escolher map, set ou vector' },
    ],
    descricao: 'vector é o ponto de partida.',
  },
  exemplo: {
    titulo: 'Algoritmos',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'std::vector<int> v = {5, 1, 4, 2};\nstd::sort(v.begin(), v.end());\nint soma = std::accumulate(v.begin(), v.end(), 0);',
    },
    comentarios: [
      { linha: 2, texto: 'Ordena de begin() até end().' },
      { linha: 3, texto: 'Soma todos os elementos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'std::vector<int> v = {3, 1, 2};\nstd::sort(v.begin(), v.end());\nstd::cout << v[0];',
      ['1'],
      'Depois de ordenar, o menor vem primeiro.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que faz map[chave] se a chave não existe?',
      'Cria a chave com um valor padrão',
      [
        ['Lança uma exceção out_of_range obrigatoriamente', 'Isso é at().'],
        ['Devolve nullptr e não altera o mapa', 'Ele insere a chave.'],
      ],
      'Use find ou contains para só consultar.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual algoritmo soma os elementos de um vector?',
      'std::accumulate(v.begin(), v.end(), 0)',
      ['accumulate', 'std::accumulate'],
      'accumulate soma o intervalo.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual contêiner tem busca média em tempo constante?',
      'std::unordered_map',
      [
        ['std::map, que usa uma árvore balanceada', 'map é O(log n).'],
        ['std::list, que percorre nó por nó', 'A busca é linear.'],
      ],
      'Usa tabela hash.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva frequencias(lista): devolva um objeto que mapeia cada valor ao número de vezes que aparece.',
    'function frequencias(lista) {\n  // seu código aqui\n}',
    'function frequencias(lista) {\n  const r = {};\n  for (const x of lista) r[x] = (r[x] || 0) + 1;\n  return r;\n}',
    'frequencias',
    [
      { argumentos: [['a', 'b', 'a']], esperado: { a: 2, b: 1 } },
      { argumentos: [[]], esperado: {} },
      { argumentos: [[1, 1, 1]], esperado: { '1': 3 } },
    ],
    ['Use um objeto como contador.', 'Some 1 a cada ocorrência.'],
    'É o padrão map[chave]++ do C++.',
  ),
  rec: [
    associar(
      'Associe o contêiner ao uso.',
      [
        ['vector', 'Sequência contígua'],
        ['map', 'Chave-valor ordenado'],
        ['unordered_set', 'Únicos com hash'],
        ['queue', 'Fila'],
      ],
      'STL.',
    ),
    completar(
      'Complete a ordenação.',
      'std::___(v.begin(), v.end());',
      [{ aceitas: ['sort'], feedback: 'Ordena um intervalo.' }],
      'Quatro letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que preferir algoritmos da STL a laços manuais.',
    modelo:
      'Os algoritmos da STL são testados, expressam a intenção (sort, find, accumulate), reduzem erros de limites e costumam ser otimizados, deixando o código mais curto e legível.',
    rubrica: ['Citou testados ou seguros', 'Citou a intenção ou legibilidade', 'Citou otimização'],
  },
  resumo: [
    'Comece pelo vector.',
    'map para chave-valor.',
    'Prefira algoritmos prontos.',
    'Cuidado com iteradores inválidos.',
  ],
  cards: [
    ['Dicionário?', 'map.'],
    ['Únicos?', 'set.'],
    ['Ordenar?', 'std::sort.'],
    ['Somar?', 'accumulate.'],
  ],
  conexoes: {
    disciplinas: [
      'Estruturas de Dados: contêineres.',
      'Python: listas e dicionários.',
      'C#: LINQ e coleções.',
    ],
    profissional: 'Dominar a STL é o que separa o C++ moderno do C com classes.',
  },
  extra: {
    contexto:
      'A STL (Standard Template Library) traz contêineres e algoritmos prontos, testados e otimizados. Escolher o contêiner certo muda muito a velocidade e a clareza do programa.',
    fundamentos:
      '**Contêineres principais**\n- **`std::vector`:** padrão para sequências; acesso por índice O(1), inserir no fim O(1) amortizado.\n- **`std::array`:** tamanho fixo.\n- **`std::deque`:** inserção rápida nas duas pontas.\n- **`std::list`:** inserção no meio O(1) com iterador, mas sem acesso por índice e pouco amigável ao cache.\n- **`std::map` / `std::set`:** ordenados (árvore), busca O(log n).\n- **`std::unordered_map` / `std::unordered_set`:** tabela hash, busca média O(1), sem ordem.\n\n**Uso de `map`:** `m["ana"] = 10;` (cria se não existir; cuidado ao apenas **consultar**); `m.find(k)`, `m.count(k)`, `m.contains(k)` (C++20), `m.at(k)` lança se ausente.\n- Percorrer: `for (const auto& [chave, valor] : m)` (structured bindings C++17).\n\n**Algoritmos (`<algorithm>`, `<numeric>`):** `sort`, `find`, `find_if`, `count_if`, `transform`, `copy`, `remove_if`, `accumulate`, `min_element`, `reverse`, `unique`.\n- Idioma **erase-remove**: `v.erase(std::remove_if(...), v.end());` (ou `std::erase_if` em C++20).\n\n**Regra prática:** comece com `vector`; só troque se medir ou se o problema pedir (busca por chave → `unordered_map`).\n\n**Complexidade:** conhecer Big-O ajuda a escolher.\n\n**`std::pair` e `std::tuple`:** agrupar valores.',
    casos:
      '**Caso 1 — contagem de palavras.**\n`std::unordered_map<std::string,int> freq; for (auto& p : palavras) ++freq[p];`.\n\n**Caso 2 — remover itens.**\n`std::erase_if(v, [](int x){ return x < 0; });` remove todos os negativos.\n\n**Caso 3 — armadilha do operador `[]`.**\n`if (m["x"] == 0)` **insere** a chave "x". Para só consultar use `find` ou `contains`.',
  },
});
