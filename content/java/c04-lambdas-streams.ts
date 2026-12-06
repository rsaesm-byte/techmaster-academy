import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv14 = montar({
  id: 'java.m03.a04',
  titulo: 'Java: lambdas e Streams',
  objetivo: 'Escrever lambdas e processar coleções de forma declarativa com a API de Streams.',
  pre: ['java.m03.a03'],
  min: 30,
  diag: mc(
    'O que é uma expressão lambda?',
    'Uma função anônima e curta, como x -> x * 2',
    [
      ['Uma variável que guarda apenas números inteiros', 'Lambda é uma função.'],
      ['Um comentário usado para documentar o código', 'Comentários usam // ou /* */.'],
    ],
    'Uma lambda implementa uma interface funcional.',
    0,
  ),
  simples: {
    titulo: 'Programação declarativa em Java',
    texto:
      '**Lambda:** `(a, b) -> a + b`, usada onde se espera uma **interface funcional** (um método abstrato), como `Comparator`, `Runnable` e `Function`.\n\n```\nList<Integer> nums = List.of(1, 2, 3, 4);\nint soma = nums.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * n)\n    .reduce(0, Integer::sum);   // 20\n```\n\n- **`stream()`** cria o fluxo; operações **intermediárias** (`filter`, `map`, `sorted`, `distinct`, `limit`) e **terminais** (`collect`, `forEach`, `reduce`, `count`, `sum`).\n- **Referências a métodos:** `String::toUpperCase`.\n- **Coletar:** `.collect(Collectors.toList())` ou `.toList()` (Java 16).\n- **Agrupar:** `Collectors.groupingBy(...)`.\n\nStreams **não alteram** a coleção original e só executam quando há uma operação terminal (execução **preguiçosa**).',
    essencial:
      'Lambdas são funções curtas; Streams encadeiam filter, map e reduce sem mudar a coleção original.',
    guiado:
      'Para um stream:\n1. Crie com stream().\n2. Encadeie filter e map.\n3. Finalize com collect ou reduce.',
    tecnico:
      'Streams paralelos (`parallelStream`) podem acelerar tarefas de CPU grandes, mas exigem operações **sem estado** e sem efeitos colaterais. Evite modificar variáveis externas dentro de lambdas (precisam ser **efetivamente finais**). `Optional` representa ausência de valor. Para clareza, prefira laços simples se o stream ficar complexo.',
  },
  analogia: {
    titulo: 'Linha de montagem',
    texto:
      'Os produtos passam por estações: uma separa (filter), outra transforma (map), e no fim alguém junta tudo em uma caixa (collect). A matéria-prima original continua intacta.',
    limites: 'Em uma fábrica o fluxo é físico; no stream, é uma descrição que só roda ao final.',
  },
  demo: {
    titulo: 'Soma dos quadrados pares',
    instrucoes: 'Equivale ao stream do Java: filter, map e reduce em JS.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: nums.stream().filter(n -> n % 2 == 0).map(n -> n * n).reduce(0, Integer::sum)\nconst nums = [1, 2, 3, 4];\nconsole.log(nums.filter((n) => n % 2 === 0).map((n) => n * n).reduce((a, b) => a + b, 0));',
    },
  },
  tecnica: {
    titulo: 'Operações',
    texto:
      '- filter: seleciona.\n- map: transforma.\n- sorted/distinct/limit.\n- collect/reduce/count: finalizam.',
  },
  diagrama: {
    titulo: 'Pipeline',
    nos: [
      { forma: 'inicio', texto: 'Coleção de origem' },
      { forma: 'passo', texto: 'stream()' },
      { forma: 'passo', texto: 'filter e map (intermediárias)' },
      { forma: 'fim', texto: 'collect ou reduce (terminal)' },
    ],
    descricao: 'Nada roda sem operação terminal.',
  },
  exemplo: {
    titulo: 'Pipeline de pares',
    codigo: {
      linguagem: 'java',
      fonte:
        'List<Integer> nums = List.of(1, 2, 3, 4);\nint soma = nums.stream()\n    .filter(n -> n % 2 == 0)\n    .map(n -> n * n)\n    .reduce(0, Integer::sum);\nSystem.out.println(soma);',
    },
    comentarios: [
      { linha: 3, texto: 'Fica só com 2 e 4.' },
      { linha: 4, texto: 'Eleva ao quadrado: 4 e 16.' },
      { linha: 5, texto: 'Soma: 20.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'System.out.println(List.of(1, 2, 3).stream().map(n -> n * 2).toList());',
      ['[2, 4, 6]'],
      'map dobra cada elemento.',
      [],
      [],
      'java',
    ),
    mc(
      'O que é uma operação terminal em um stream?',
      'A que dispara a execução e produz um resultado',
      [
        ['A que cria o fluxo a partir da coleção original', 'Isso é stream().'],
        [
          'A que impede qualquer outra operação de ser usada',
          'Não bloqueia nada: apenas fecha o fluxo.',
        ],
      ],
      'Sem ela, nada é executado.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'long n = List.of(1, 2, 3, 4).stream().filter(x -> x > 2).count();\nSystem.out.println(n);',
      ['2'],
      'Só 3 e 4 passam do filtro.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que evitar alterar variáveis externas dentro de lambdas?',
      'Porque causa efeitos colaterais e problemas, principalmente em paralelo',
      [
        [
          'Porque o compilador sempre recusa lambdas com variáveis',
          'O compilador aceita variáveis efetivamente finais.',
        ],
        ['Porque lambdas só funcionam com números', 'Funcionam com qualquer tipo.'],
      ],
      'Prefira funções puras.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva somaDosQuadradosPares(nums): some os quadrados dos números pares da lista.',
    'function somaDosQuadradosPares(nums) {\n  // seu código aqui\n}',
    'function somaDosQuadradosPares(nums) {\n  return nums.filter((n) => n % 2 === 0).map((n) => n * n).reduce((a, b) => a + b, 0);\n}',
    'somaDosQuadradosPares',
    [
      { argumentos: [[1, 2, 3, 4]], esperado: 20 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[1, 3]], esperado: 0 },
    ],
    ['Filtre os pares.', 'Eleve ao quadrado e some.'],
    'É o mesmo pipeline do exemplo Java.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['filter', 'Mantém elementos que passam no teste'],
        ['map', 'Transforma cada elemento'],
        ['reduce', 'Combina em um único valor'],
        ['collect', 'Reúne o resultado em uma coleção'],
      ],
      'Streams.',
    ),
    completar(
      'Complete o operador de transformação.',
      'nums.stream().___(n -> n * 2)',
      [{ aceitas: ['map'], feedback: 'map transforma cada item.' }],
      'filter seleciona.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique o que são lambdas e como funciona um pipeline de Stream.',
    modelo:
      'Lambdas são funções curtas usadas com interfaces funcionais. Um stream encadeia operações intermediárias como filter e map e termina com uma operação terminal como collect ou reduce, sem alterar a coleção original.',
    rubrica: [
      'Definiu lambda',
      'Descreveu operações intermediárias e terminal',
      'Citou não alterar a coleção original',
    ],
  },
  resumo: [
    'Lambda: (a, b) -> a + b.',
    'Streams: filter, map e reduce.',
    'Só executam com operação terminal.',
    'Não alteram a coleção original.',
  ],
  cards: [
    ['Lambda?', 'Função anônima.'],
    ['Terminal?', 'collect, reduce, count.'],
    ['Referência a método?', 'Classe::metodo.'],
    ['Preguiçosa?', 'Só roda no final.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: map, filter e reduce.',
      'Python: compreensões.',
      'SQL: seleção e agregação declarativas.',
    ],
    profissional: 'Streams deixam o código de coleções mais curto e fácil de ler.',
  },
  extra: {
    contexto:
      'Lambdas e Streams mudaram o jeito de escrever Java: em vez de laços longos e variáveis auxiliares, você descreve **o que quer** (filtrar, transformar, somar) de forma curta e legível.',
    fundamentos:
      '**Lambda:** função anônima: `(a, b) -> a + b`.\n- Usada onde se espera uma **interface funcional** (um único método abstrato): `Runnable`, `Comparator`, `Predicate<T>` (testa), `Function<T,R>` (transforma), `Consumer<T>` (consome), `Supplier<T>` (fornece).\n- **Referência de método:** `String::toUpperCase`, `System.out::println`.\n- Variáveis externas usadas dentro devem ser **efetivamente finais**.\n\n**Stream:** sequência de elementos com operações em **pipeline**.\n`lista.stream()` → **operações intermediárias** (`filter`, `map`, `sorted`, `distinct`, `limit`) → **operação terminal** (`collect`, `forEach`, `count`, `sum`, `reduce`, `anyMatch`).\n- `nomes.stream().filter(n -> n.startsWith("A")).map(String::toUpperCase).toList();`\n- **Preguiçosas:** nada executa até a operação terminal.\n- Um stream **só pode ser usado uma vez**.\n\n**Agrupar:** `Collectors.groupingBy(Pessoa::cidade)` e `Collectors.counting()`.\n\n**Streams numéricos:** `IntStream.rangeClosed(1, 5).sum()`.\n\n**Cuidados:** não use stream para tudo; se a lógica ficar confusa, um laço é melhor. Evite efeitos colaterais dentro de `map`/`filter`.',
    casos:
      '**Caso 1 — filtrar e transformar.**\nDe uma lista de pedidos, pegue os acima de 100, extraia o valor e some, em uma expressão.\n\n**Caso 2 — agrupar.**\n`groupingBy(Cliente::cidade, counting())` devolve quantos clientes por cidade.\n\n**Caso 3 — reutilizar stream.**\nChamar uma segunda operação terminal no mesmo stream lança `IllegalStateException`. Crie outro com `.stream()`.',
  },
});
