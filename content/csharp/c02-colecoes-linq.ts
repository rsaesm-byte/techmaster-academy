import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz12 = montar({
  id: 'csharp.m03.a02',
  titulo: 'C#: coleções e LINQ',
  objetivo:
    'Usar List, Dictionary e HashSet e consultar dados com LINQ (Where, Select, OrderBy, GroupBy).',
  pre: ['csharp.m03.a01'],
  min: 30,
  diag: mc(
    'Qual coleção guarda pares chave-valor?',
    'Dictionary<TKey, TValue>',
    [
      ['List<T>, que guarda itens em sequência por posição', 'List guarda sequência.'],
      ['HashSet<T>, que guarda itens únicos sem chave', 'HashSet guarda únicos.'],
    ],
    'Dictionary busca por chave.',
    0,
  ),
  simples: {
    titulo: 'Dados e consultas',
    texto:
      '**Coleções:**\n- `List<T>`: sequência.\n- `Dictionary<K,V>`: busca por chave.\n- `HashSet<T>`: itens únicos.\n- `Queue<T>` e `Stack<T>`: fila e pilha.\n\n**LINQ** consulta coleções de modo declarativo:\n```\nusing System.Linq;\n\nvar nomes = new List<string> { "Ana", "Bruno", "Alice", "Caio" };\n\nvar comA = nomes\n    .Where(n => n.StartsWith("A"))\n    .OrderBy(n => n)\n    .ToList();\n\nint total = notas.Sum();\ndouble media = notas.Average();\nvar tamanhos = nomes.Select(n => n.Length);\nvar grupos = nomes.GroupBy(n => n[0]);\n```\n\n- **Where** filtra, **Select** transforma, **OrderBy** ordena, **GroupBy** agrupa.\n- **First/FirstOrDefault**, **Any**, **Count**, **Max**.\n- A consulta é **adiada** (execução tardia) até ser consumida (`ToList`, `foreach`).',
    essencial:
      'Escolha a coleção pelo uso; use LINQ para filtrar, transformar e agrupar com pouco código.',
    guiado:
      'Ao consultar:\n1. Parta da coleção.\n2. Filtre com Where.\n3. Transforme com Select.\n4. Materialize com ToList.',
    tecnico:
      'LINQ funciona com **IEnumerable<T>** (em memória) e **IQueryable<T>** (traduzido para SQL pelo Entity Framework). A **execução tardia** pode reexecutar a consulta a cada uso: materialize quando necessário. `Dictionary` tem busca média O(1), e `List.Contains` é O(n). Prefira `TryGetValue` a verificar e depois indexar.',
  },
  analogia: {
    titulo: 'Fila de pedidos',
    texto:
      'O LINQ é como um funcionário que recebe uma pilha de pedidos e aplica regras em ordem: separa os urgentes, ordena e prepara o resumo.',
    limites: 'Funcionários podem errar; o LINQ faz exatamente o que a consulta descreve.',
  },
  demo: {
    titulo: 'Filtrar, ordenar e transformar',
    instrucoes: 'Equivale ao Where, OrderBy e Select.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: nomes.Where(n => n.StartsWith("A")).OrderBy(n => n).Select(n => n.Length)\nconst nomes = ["Ana", "Bruno", "Alice", "Caio"];\nconst r = nomes.filter((n) => n.startsWith("A")).sort().map((n) => n.length);\nconsole.log(r);',
    },
  },
  tecnica: {
    titulo: 'Operadores LINQ',
    texto:
      '- Where, Select.\n- OrderBy, GroupBy.\n- Sum, Average, Max, Count.\n- First, Any, ToList.',
  },
  diagrama: {
    titulo: 'Consulta em etapas',
    nos: [
      { forma: 'inicio', texto: 'Coleção de origem' },
      { forma: 'passo', texto: 'Where filtra' },
      { forma: 'passo', texto: 'OrderBy ordena' },
      { forma: 'fim', texto: 'ToList materializa' },
    ],
    descricao: 'Cada operador recebe o resultado do anterior.',
  },
  exemplo: {
    titulo: 'LINQ na prática',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'var maiores = notas\n    .Where(n => n >= 7)\n    .OrderByDescending(n => n)\n    .ToList();',
    },
    comentarios: [
      { linha: 2, texto: 'Mantém só as notas boas.' },
      { linha: 3, texto: 'Do maior para o menor.' },
      { linha: 4, texto: 'Executa e guarda em uma lista.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'var l = new List<int> { 1, 2, 3, 4 };\nConsole.WriteLine(l.Where(n => n % 2 == 0).Sum());',
      ['6'],
      'Os pares são 2 e 4, soma 6.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que significa execução tardia no LINQ?',
      'A consulta só roda quando o resultado é consumido',
      [
        ['A consulta roda sempre em outra thread de fundo', 'Não envolve threads.'],
        [
          'A consulta é ignorada se o resultado não for usado em dois lugares',
          'Roda quando consumida.',
        ],
      ],
      'ToList e foreach disparam a execução.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que First() faz em uma lista vazia?',
      'new List<int>().First()',
      ['lança exceção', 'exceção', 'erro'],
      'Use FirstOrDefault para evitar a exceção.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual coleção elimina duplicados automaticamente?',
      'HashSet<T>',
      [
        ['List<T>, que aceita elementos repetidos livremente', 'List aceita repetidos.'],
        ['Queue<T>, que guarda itens na ordem de chegada', 'Queue mantém a ordem.'],
      ],
      'Conjuntos têm itens únicos.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva topN(lista, n): devolva os n maiores números da lista, em ordem decrescente.',
    'function topN(lista, n) {\n  // seu código aqui\n}',
    'function topN(lista, n) {\n  return [...lista].sort((a, b) => b - a).slice(0, n);\n}',
    'topN',
    [
      { argumentos: [[5, 1, 9, 3], 2], esperado: [9, 5] },
      { argumentos: [[1, 2], 5], esperado: [2, 1] },
      { argumentos: [[], 3], esperado: [] },
      { argumentos: [[4, 4, 1], 2], esperado: [4, 4] },
    ],
    ['Ordene em ordem decrescente.', 'Use slice(0, n).'],
    'Equivale a OrderByDescending().Take(n).',
  ),
  rec: [
    associar(
      'Associe o operador ao efeito.',
      [
        ['Where', 'Filtra itens'],
        ['Select', 'Transforma itens'],
        ['GroupBy', 'Agrupa por chave'],
        ['ToList', 'Executa e materializa'],
      ],
      'LINQ.',
    ),
    completar(
      'Complete a soma.',
      'int total = notas.___();',
      [{ aceitas: ['Sum'], feedback: 'Soma os elementos.' }],
      'Três letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é LINQ e dê um exemplo.',
    modelo:
      'LINQ é um conjunto de operadores para consultar coleções de forma declarativa. Por exemplo, nomes.Where(n => n.StartsWith("A")).ToList() filtra os nomes iniciados por A.',
    rubrica: ['Definiu LINQ', 'Citou operadores', 'Deu um exemplo'],
  },
  resumo: [
    'Escolha a coleção pelo uso.',
    'LINQ filtra, transforma e agrupa.',
    'Execução tardia.',
    'TryGetValue em dicionários.',
  ],
  cards: [
    ['Filtrar?', 'Where.'],
    ['Transformar?', 'Select.'],
    ['Únicos?', 'HashSet.'],
    ['Chave-valor?', 'Dictionary.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL e Bancos de Dados: consultas.',
      'JavaScript: map e filter.',
      'Python: compreensões.',
    ],
    profissional: 'LINQ aparece em quase todo código C# profissional.',
  },
  extra: {
    contexto:
      'LINQ transforma a forma de trabalhar com listas: filtrar, ordenar, agrupar e somar com expressões curtas e legíveis. É usado diariamente em C#, inclusive para consultar bancos com Entity Framework.',
    fundamentos:
      '**Coleções principais**\n- `List<T>` (lista), `Dictionary<TKey,TValue>` (chave → valor), `HashSet<T>` (sem repetidos), `Queue<T>`, `Stack<T>`.\n- Declare pelo tipo mais genérico quando possível: `IEnumerable<T>`, `IReadOnlyList<T>`.\n\n**LINQ (`using System.Linq;`)**\n- **Filtrar:** `Where(x => x.Idade >= 18)`.\n- **Transformar:** `Select(x => x.Nome)`.\n- **Ordenar:** `OrderBy`, `OrderByDescending`, `ThenBy`.\n- **Agrupar:** `GroupBy(x => x.Cidade)`.\n- **Agregar:** `Count()`, `Sum()`, `Average()`, `Min()`, `Max()`.\n- **Elementos:** `First`, `FirstOrDefault`, `Single`, `Any`, `All`.\n- **Conjuntos:** `Distinct`, `Union`, `Intersect`; **paginação:** `Skip`, `Take`.\n- **Junção:** `Join`.\n- Materialize com `ToList()`, `ToArray()`, `ToDictionary()`.\n\n**Execução adiada (lazy):** a consulta só roda ao ser **enumerada** (`foreach`, `ToList`). Enumerar duas vezes executa duas vezes: materialize se for reutilizar.\n\n**Sintaxe de consulta:** `from x in lista where ... select ...` (equivalente), menos comum.\n\n**`First` x `FirstOrDefault`:** o primeiro lança exceção se não houver; o segundo devolve `default` (null).\n\n**Cuidados:** não faça LINQ pesado dentro de laços; com EF Core, o LINQ vira SQL (nem toda função é traduzível).',
    casos:
      '**Caso 1 — relatório.**\n`pedidos.Where(p => p.Pago).GroupBy(p => p.Cliente).Select(g => new { g.Key, Total = g.Sum(p => p.Valor) })`.\n\n**Caso 2 — top 3.**\n`produtos.OrderByDescending(p => p.Vendas).Take(3).ToList()`.\n\n**Caso 3 — execução adiada.**\nAlterar a lista depois de definir a consulta e antes de enumerar muda o resultado; `ToList()` congela.',
  },
});
