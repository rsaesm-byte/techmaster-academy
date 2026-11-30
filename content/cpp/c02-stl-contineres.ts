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
});
