import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz13 = montar({
  id: 'csharp.m03.a03',
  titulo: 'C#: generics',
  objetivo: 'Criar classes e métodos genéricos e usar restrições com where.',
  pre: ['csharp.m03.a02'],
  min: 30,
  diag: mc(
    'O que List<string> garante?',
    'Que a lista só aceita textos, verificado na compilação',
    [
      ['Que a lista guarda qualquer tipo de objeto misturado', 'Isso seria object.'],
      ['Que a lista converte os itens em texto automaticamente', 'Não há conversão.'],
    ],
    'O tipo é verificado cedo.',
    0,
  ),
  simples: {
    titulo: 'Código para vários tipos',
    texto:
      '```\nclass Caixa<T>\n{\n    private T? _valor;\n    public void Guardar(T valor) => _valor = valor;\n    public T? Obter() => _valor;\n}\n\nvar c = new Caixa<int>();\nc.Guardar(42);\n```\n\n**Método genérico:**\n```\nstatic T Maior<T>(T a, T b) where T : IComparable<T>\n    => a.CompareTo(b) >= 0 ? a : b;\n\nConsole.WriteLine(Maior(3, 9));\nConsole.WriteLine(Maior("a", "b"));\n```\n\n- **T** é um parâmetro de tipo.\n- **Restrições:** `where T : class`, `struct`, `new()`, `IComparable<T>`.\n- Sem **boxing** nem casts, ao contrário de `object`.\n- Coleções (`List<T>`, `Dictionary<K,V>`) e `Task<T>` são genéricas.\n- **Inferência:** o compilador deduz `T` pelos argumentos.',
    essencial:
      'Generics escrevem lógica uma vez para vários tipos, com segurança de tipos em compilação.',
    guiado:
      'Ao criar:\n1. Identifique o que varia.\n2. Troque por T.\n3. Adicione restrições.\n4. Teste com tipos distintos.',
    tecnico:
      'Em .NET, os generics são **reificados**: `List<int>` e `List<string>` existem em tempo de execução, o que evita boxing em valores. **Covariância** (`out`) e **contravariância** (`in`) permitem atribuições seguras entre interfaces genéricas. **Generic math** (C# 11) permite operadores em tipos numéricos. Evite restrições demais, pois reduzem a reutilização.',
  },
  analogia: {
    titulo: 'Caixa universal',
    texto:
      'Uma caixa etiquetada "de T": o rótulo muda para livros, ferramentas ou roupas, e a caixa só aceita aquilo que o rótulo diz.',
    limites: 'Caixas físicas aceitam qualquer coisa; o compilador faz valer o rótulo.',
  },
  demo: {
    titulo: 'Maior de dois',
    instrucoes: 'Equivale a um método genérico Maior.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: static T Maior<T>(T a, T b) where T : IComparable<T>\nfunction maior(a, b) { return a >= b ? a : b; }\nconsole.log(maior(3, 9), maior("a", "b"));',
    },
  },
  tecnica: {
    titulo: 'Vocabulário',
    texto:
      '- T: parâmetro de tipo.\n- where: restrição.\n- Caixa<int>: tipo construído.\n- Inferência de tipos.',
  },
  diagrama: {
    titulo: 'Do genérico ao concreto',
    nos: [
      { forma: 'inicio', texto: 'Escrever Caixa<T>' },
      { forma: 'passo', texto: 'Usar Caixa<int>' },
      { forma: 'passo', texto: 'O compilador substitui T' },
      { forma: 'fim', texto: 'Verificação de tipos em compilação' },
    ],
    descricao: 'Uma definição, muitos usos.',
  },
  exemplo: {
    titulo: 'Classe genérica',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'class Caixa<T>\n{\n    private T? _valor;\n    public void Guardar(T valor) => _valor = valor;\n    public T? Obter() => _valor;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'T é o tipo que varia.' },
      { linha: 3, texto: 'Guarda um valor de tipo T.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'static T Maior<T>(T a, T b) where T : IComparable<T>\n    => a.CompareTo(b) >= 0 ? a : b;\nConsole.WriteLine(Maior(3, 9));',
      ['9'],
      '9 é maior que 3.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Para que serve where T : IComparable<T>?',
      'Garantir que T pode ser comparado',
      [
        ['Obrigar T a ser sempre um número inteiro', 'A restrição não limita a int.'],
        ['Permitir que T receba qualquer tipo, inclusive nulo', 'Restringe, não amplia.'],
      ],
      'A restrição habilita o CompareTo.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o tipo de c.Obter()?',
      'var c = new Caixa<int>();\nc.Guardar(42);',
      ['int', 'int?'],
      'T virou int.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual é a vantagem dos generics sobre object?',
      'Segurança de tipos e menos boxing',
      [
        ['Permitem guardar qualquer tipo misturado sem controle', 'Isso é object.'],
        ['Fazem o código compilar mais lentamente com mais verificação', 'Não é uma vantagem.'],
      ],
      'Erros aparecem na compilação.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva zip(a, b): devolva uma lista de pares [a[i], b[i]] até o menor tamanho.',
    'function zip(a, b) {\n  // seu código aqui\n}',
    'function zip(a, b) {\n  const n = Math.min(a.length, b.length);\n  const r = [];\n  for (let i = 0; i < n; i++) r.push([a[i], b[i]]);\n  return r;\n}',
    'zip',
    [
      {
        argumentos: [
          [1, 2],
          ['a', 'b'],
        ],
        esperado: [
          [1, 'a'],
          [2, 'b'],
        ],
      },
      { argumentos: [[1, 2, 3], ['a']], esperado: [[1, 'a']] },
      { argumentos: [[], [1]], esperado: [] },
    ],
    ['Pare no menor tamanho.', 'Monte pares com push.'],
    'Como em Zip<T1,T2> do LINQ.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['T', 'Parâmetro de tipo'],
        ['where', 'Restrição ao tipo'],
        ['Inferência', 'Compilador deduz o tipo'],
        ['Boxing', 'Embrulhar valor em object'],
      ],
      'Generics.',
    ),
    completar(
      'Complete o parâmetro de tipo.',
      'class Caixa<___> { }',
      [{ aceitas: ['T'], feedback: 'T é a convenção.' }],
      'Uma letra.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar generics em vez de object.',
    modelo:
      'Generics mantêm a segurança de tipos em compilação, evitam casts e boxing, e permitem escrever a lógica uma vez para vários tipos, enquanto object perde a informação do tipo.',
    rubrica: ['Citou segurança de tipos', 'Citou boxing ou casts', 'Citou reutilização'],
  },
  resumo: [
    'T é um tipo que varia.',
    'where restringe T.',
    'Sem boxing nem casts.',
    'Coleções são genéricas.',
  ],
  cards: [
    ['Parâmetro de tipo?', 'T.'],
    ['Restringir?', 'where.'],
    ['Lista de texto?', 'List<string>.'],
    ['Inferência?', 'Dedução do tipo.'],
  ],
  conexoes: {
    disciplinas: [
      'Java: generics.',
      'Estruturas de Dados: coleções.',
      'Engenharia de Software: reuso.',
    ],
    profissional: 'Bibliotecas inteiras do .NET são construídas com generics.',
  },
  extra: {
    contexto:
      'Generics permitem escrever código reutilizável e **seguro em tipos**: uma lista de números não aceita texto, uma classe de repositório serve para qualquer entidade. Estão em todo o .NET.',
    fundamentos:
      '**A ideia:** parametrizar com um tipo: `List<string>` guarda só textos, verificado **na compilação**.\n\n**Classe genérica**\n`public class Caixa<T> { public T Conteudo { get; set; } }`; `var c = new Caixa<int> { Conteudo = 5 };`.\n\n**Método genérico:** `static T Maior<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) > 0 ? a : b;`\n\n**Restrições (`where`)**\n- `where T : class` / `struct`, `new()` (construtor padrão), `IComparable<T>` (interface), `BaseClass`.\n- Permitem usar membros do tipo dentro do código genérico.\n\n**Variância:** `IEnumerable<out T>` (covariante), `Action<in T>` (contravariante): permite atribuir `IEnumerable<string>` a `IEnumerable<object>`.\n\n**Genéricos no dia a dia:** `Dictionary<K,V>`, `Task<T>`, `Nullable<T>` (`int?`), `IRepository<T>`, `Func<T,R>`.\n\n**Por que não `object`:** sem generics, há **conversões e boxing** (caro) e erros só em tempo de execução.\n\n**Exemplo de uso:** `IRepositorio<T> where T : Entidade` com métodos `Obter(id)`, `Adicionar(T)`, evitando repetir CRUD para cada entidade.\n\n**Boas práticas:** nomes `T`, `TKey`, `TValue` simples; não exagere em abstrações genéricas sem necessidade real.',
    casos:
      '**Caso 1 — erro na compilação.**\n`List<int> n = new(); n.Add("a");` não compila.\n\n**Caso 2 — repositório genérico.**\n`Repositorio<Cliente>` e `Repositorio<Pedido>` reutilizam a mesma classe.\n\n**Caso 3 — restrição.**\nSem `where T : IComparable<T>`, o compilador não deixa usar `CompareTo` em `T`.',
  },
});
