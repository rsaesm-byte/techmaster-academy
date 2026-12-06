import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx11 = montar({
  id: 'cpp.m03.a01',
  titulo: 'C++: templates',
  objetivo: 'Escrever funções e classes genéricas com templates e entender conceitos do C++20.',
  pre: ['cpp.m02.a05'],
  min: 30,
  diag: mc(
    'O que é um template em C++?',
    'Um modelo de código que o compilador instancia para cada tipo usado',
    [
      ['Um arquivo de configuração lido ao iniciar o programa', 'Não é configuração.'],
      ['Uma classe que só pode ser usada com ponteiros', 'Templates aceitam vários tipos.'],
    ],
    'Generalização em tempo de compilação.',
    0,
  ),
  simples: {
    titulo: 'Código para vários tipos',
    texto:
      '```\ntemplate <typename T>\nT maior(T a, T b) {\n    return a > b ? a : b;\n}\n\nstd::cout << maior(3, 9);          // 9\nstd::cout << maior(2.5, 1.5);      // 2.5\nstd::cout << maior<std::string>("a", "b");\n```\n\n**Classe template:**\n```\ntemplate <typename T>\nclass Caixa {\npublic:\n    void guardar(T v) { valor_ = std::move(v); }\n    const T& obter() const { return valor_; }\nprivate:\n    T valor_{};\n};\n\nCaixa<int> c;\nc.guardar(42);\n```\n\n- **Dedução de tipos:** o compilador infere `T`.\n- **Instanciação:** cada tipo gera uma versão do código.\n- **Concepts (C++20):** restringem os tipos aceitos.\n```\ntemplate <std::totally_ordered T>\nT maior(T a, T b) { return a > b ? a : b; }\n```\n- **Mensagens de erro** longas ficam mais claras com concepts.\n- A STL inteira (`vector<T>`, `map<K,V>`) usa templates.\n- A definição fica no **header**.',
    essencial:
      'Templates escrevem a lógica uma vez para vários tipos, sem custo em tempo de execução.',
    guiado:
      'Ao criar:\n1. Identifique o que varia.\n2. Troque por T.\n3. Restrinja com concepts.\n4. Teste com vários tipos.',
    tecnico:
      'Os templates são resolvidos em **compilação** (polimorfismo estático), sem custo de vtable, mas aumentam o **tamanho do binário** e o tempo de compilação. Erros aparecem na instanciação. **Especialização** adapta o comportamento para tipos específicos. **Variadic templates** (`typename... Args`) aceitam quantidades variáveis de parâmetros. `if constexpr` decide em compilação. **SFINAE** é a técnica antiga que os concepts substituem.',
  },
  analogia: {
    titulo: 'Fôrma universal',
    texto:
      'Uma fôrma que se ajusta ao material: o mesmo molde gera peças de barro, de gesso ou de metal, cada uma conferida na fábrica antes de sair.',
    limites: 'A fôrma física é a mesma; o compilador gera código separado para cada tipo.',
  },
  demo: {
    titulo: 'Maior de dois',
    instrucoes: 'Equivale a uma função template.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: template <typename T> T maior(T a, T b)\nfunction maior(a, b) { return a > b ? a : b; }\nconsole.log(maior(3, 9), maior(2.5, 1.5), maior("a", "b"));',
    },
  },
  tecnica: {
    titulo: 'Vocabulário',
    texto: '- template <typename T>.\n- Dedução de tipos.\n- Instanciação.\n- Concepts (C++20).',
  },
  diagrama: {
    titulo: 'Do template ao código',
    nos: [
      { forma: 'inicio', texto: 'Escrever o template' },
      { forma: 'passo', texto: 'Usar com um tipo' },
      { forma: 'passo', texto: 'O compilador instancia o código' },
      { forma: 'fim', texto: 'Verifica os tipos em compilação' },
    ],
    descricao: 'Cada tipo gera sua versão.',
  },
  exemplo: {
    titulo: 'Função template',
    codigo: {
      linguagem: 'cpp',
      fonte: 'template <typename T>\nT maior(T a, T b) {\n    return a > b ? a : b;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'T é o tipo que varia.' },
      { linha: 3, texto: 'Compara com >, então T precisa suportar.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'template <typename T> T maior(T a, T b) { return a > b ? a : b; }\nstd::cout << maior(3, 9);',
      ['9'],
      '9 é maior que 3.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que os concepts (C++20) fazem?',
      'Restringem quais tipos um template aceita',
      [
        ['Convertem automaticamente tipos incompatíveis entre si', 'Não convertem tipos.'],
        ['Executam o template em tempo de execução', 'Atuam na compilação.'],
      ],
      'Erros mais claros e contratos explícitos.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual tipo é deduzido para T?',
      'maior(2.5, 1.5)',
      ['double'],
      'Os literais com ponto são double.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é uma desvantagem dos templates?',
      'Aumentam o tempo de compilação e o tamanho do binário',
      [
        [
          'Tornam o programa mais lento em tempo de execução',
          'Em geral são tão rápidos quanto o código manual.',
        ],
        ['Impedem o uso de tipos definidos pelo programador', 'Aceitam tipos próprios.'],
      ],
      'Cada instanciação gera código.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva contarOcorrencias(lista, valor): devolva quantas vezes o valor aparece na lista.',
    'function contarOcorrencias(lista, valor) {\n  // seu código aqui\n}',
    'function contarOcorrencias(lista, valor) {\n  let c = 0;\n  for (const x of lista) if (x === valor) c++;\n  return c;\n}',
    'contarOcorrencias',
    [
      { argumentos: [[1, 2, 1, 3, 1], 1], esperado: 3 },
      { argumentos: [[], 5], esperado: 0 },
      { argumentos: [['a', 'b', 'a'], 'a'], esperado: 2 },
      { argumentos: [[1, 2], 9], esperado: 0 },
    ],
    ['Use um contador.', 'Compare com ===.'],
    'Como std::count, funciona com qualquer tipo comparável.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['template', 'Modelo de código genérico'],
        ['typename T', 'Parâmetro de tipo'],
        ['concept', 'Restrição de tipos'],
        ['Instanciação', 'Geração do código por tipo'],
      ],
      'Templates.',
    ),
    completar(
      'Complete a declaração.',
      '___ <typename T>\nT dobro(T x) { return x * 2; }',
      [{ aceitas: ['template'], feedback: 'Declara um template.' }],
      'Oito letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que os templates não custam velocidade em tempo de execução.',
    modelo:
      'O compilador gera o código específico para cada tipo usado, então não há decisão em execução nem vtable. O custo vai para o tempo de compilação e o tamanho do binário.',
    rubrica: [
      'Citou a geração por tipo',
      'Citou a ausência de custo em execução',
      'Citou o custo em compilação',
    ],
  },
  resumo: [
    'Templates generalizam em compilação.',
    'T é parâmetro de tipo.',
    'Concepts restringem tipos.',
    'A STL é feita de templates.',
  ],
  cards: [
    ['Declarar?', 'template.'],
    ['Restringir?', 'concepts.'],
    ['Onde fica?', 'No header.'],
    ['Custo?', 'Compilação e binário.'],
  ],
  conexoes: {
    disciplinas: ['Java: generics.', 'C#: generics.', 'Estruturas de Dados: contêineres.'],
    profissional: 'A biblioteca padrão do C++ é um grande conjunto de templates.',
  },
  extra: {
    contexto:
      'Templates deixam você escrever **uma vez** uma função ou classe que funciona para **vários tipos**, sem perder velocidade nem checagem de tipos. Toda a biblioteca padrão (`vector`, `map`, `sort`) é feita com templates.',
    fundamentos:
      '**Template de função:** `template <typename T> T maior(T a, T b) { return a > b ? a : b; }`\n- `maior(3, 5)` e `maior(2.5, 1.0)`: o compilador **deduz** `T` e gera uma versão para cada tipo usado (**instanciação**).\n- Explícito: `maior<double>(3, 5)`.\n\n**Template de classe:** `template <typename T> class Caixa { T valor_; public: explicit Caixa(T v) : valor_(std::move(v)) {} T get() const { return valor_; } };` e uso `Caixa<int> c(5);`.\n\n**Como funciona:** resolvido em **tempo de compilação**, sem custo em execução. A definição precisa estar visível onde é usada: normalmente **no cabeçalho**.\n\n**Restrições (C++20 concepts):** `template <typename T> requires std::integral<T>`, ou `std::integral auto x`. Mensagens de erro ficam muito mais claras.\n\n**Erros longos:** sem concepts, usar um tipo que não suporta `>` gera mensagens enormes; leia a **primeira** linha.\n\n**Especialização:** versão própria para um tipo específico (use com moderação).\n\n**`auto` em parâmetros (C++20):** `auto soma(auto a, auto b)` é um template abreviado.\n\n**Quando usar:** algoritmos e contêineres genéricos. **Quando não:** se um único tipo basta ou se a herança resolve melhor.',
    casos:
      '**Caso 1 — função genérica.**\n`maior` serve para `int`, `double` e `std::string` sem reescrever.\n\n**Caso 2 — contêiner próprio.**\n`Pilha<T>` guarda qualquer tipo usando `std::vector<T>` por dentro.\n\n**Caso 3 — erro de tipo.**\n`maior(1, 2.5)` falha na dedução (dois tipos diferentes). Use `maior<double>(1, 2.5)`.',
  },
});
