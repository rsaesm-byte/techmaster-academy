import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz04 = montar({
  id: 'csharp.m01.a04',
  titulo: 'C#: laços, arrays e List',
  objetivo: 'Repetir ações com for, foreach e while e guardar coleções em arrays e List<T>.',
  pre: ['csharp.m01.a03'],
  min: 30,
  diag: mc(
    'Qual laço percorre cada item de uma coleção sem usar índice?',
    'foreach',
    [
      ['for, que sempre exige um índice numérico', 'O for usa contador.'],
      ['do while, que testa a condição só no final', 'Ele repete por condição.'],
    ],
    'foreach lê item a item.',
    0,
  ),
  simples: {
    titulo: 'Repetir e guardar',
    texto:
      '```\nfor (int i = 0; i < 3; i++) Console.WriteLine(i);\n\nint[] notas = { 7, 8, 5 };\nforeach (int n in notas) Console.WriteLine(n);\n\nint k = 0;\nwhile (k < 3) { k++; }\n```\n\n**Array:** tamanho fixo; `notas.Length`; índice começa em 0; fora do limite lança `IndexOutOfRangeException`.\n\n**List<T>:** tamanho variável.\n```\nvar nomes = new List<string> { "Ana", "Bia" };\nnomes.Add("Caio");\nnomes.Remove("Ana");\nConsole.WriteLine(nomes.Count);\n```\n\n- `break` sai do laço; `continue` pula para a próxima volta.\n- **Dictionary<K,V>:** pares chave-valor (`d["ana"] = 10`).\n- Prefira `List<T>` no dia a dia; arrays para tamanhos fixos.',
    essencial: 'for, foreach e while repetem; List<T> cresce e encolhe, e arrays têm tamanho fixo.',
    guiado:
      'Ao percorrer:\n1. Escolha foreach para ler.\n2. Use for quando precisar do índice.\n3. Use while quando não souber quantas voltas.\n4. Cuide dos limites.',
    tecnico:
      'O foreach usa `IEnumerable<T>`. Alterar uma lista dentro de um foreach lança exceção. **LINQ** (`Sum`, `Where`, `Select`) permite processar coleções sem laços explícitos, e será visto adiante. **Span<T>** e **arrays multidimensionais** existem para casos avançados. O custo de `List.Add` é amortizado constante.',
  },
  analogia: {
    titulo: 'Prateleira de livros',
    texto:
      'Um array é uma estante com número fixo de prateleiras; a List é uma estante que ganha prateleiras conforme chegam livros.',
    limites: 'Uma estante real tem limite físico; List cresce até o limite da memória.',
  },
  demo: {
    titulo: 'Somando notas',
    instrucoes: 'Equivale ao foreach com acumulador.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: foreach (int n in notas) soma += n;\nconst notas = [7, 8, 5];\nlet soma = 0;\nfor (const n of notas) soma += n;\nconsole.log(soma, soma / notas.length);',
    },
  },
  tecnica: {
    titulo: 'Coleções',
    texto:
      '- int[] a = {1, 2};\n- new List<int>();\n- Add, Remove, Count.\n- Dictionary<string, int>.',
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
      linguagem: 'csharp',
      fonte:
        'var notas = new List<int> { 7, 8, 5 };\nint soma = 0;\nforeach (int n in notas) soma += n;\nConsole.WriteLine(soma / (double)notas.Count);',
    },
    comentarios: [
      { linha: 1, texto: 'Lista com três notas.' },
      { linha: 3, texto: 'Acumula a soma.' },
      { linha: 4, texto: 'O cast para double evita a divisão inteira.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int soma = 0;\nfor (int i = 1; i <= 3; i++) soma += i;\nConsole.WriteLine(soma);',
      ['6'],
      '1 + 2 + 3 = 6.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que acontece ao acessar notas[5] em um array de 3 itens?',
      'Lança IndexOutOfRangeException',
      [
        ['Devolve zero como valor padrão do tipo int', 'O C# não devolve valor padrão.'],
        ['Amplia o array automaticamente para caber o índice', 'Arrays têm tamanho fixo.'],
      ],
      'Índices válidos vão de 0 a Length - 1.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'var l = new List<int> { 4, 5 };\nl.Add(6);\nConsole.WriteLine(l.Count);',
      ['3'],
      'A lista passou a ter três itens.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Quando usar while em vez de for?',
      'Quando não se sabe quantas repetições serão necessárias',
      [
        ['Quando é preciso percorrer sempre um array inteiro', 'Para isso, foreach ou for.'],
        [
          'Quando o número de repetições é sempre exatamente três',
          'Nesse caso o for é mais claro.',
        ],
      ],
      'while repete até a condição falhar.',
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
        ['Array', 'Tamanho fixo'],
        ['List<T>', 'Tamanho variável'],
        ['Dictionary', 'Pares chave-valor'],
        ['foreach', 'Percorrer sem índice'],
      ],
      'Coleções e laços.',
    ),
    completar(
      'Complete para adicionar à lista.',
      'nomes.___("Caio");',
      [{ aceitas: ['Add'], feedback: 'Adiciona ao final da lista.' }],
      'Em inglês, "somar".',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre array e List em C#.',
    modelo:
      'Um array tem tamanho fixo definido na criação, enquanto a List<T> cresce e encolhe com Add e Remove. A List é mais flexível no dia a dia, e o array serve para quantidades conhecidas.',
    rubrica: ['Disse que array é fixo', 'Disse que List é variável', 'Citou Add ou Remove'],
  },
  resumo: [
    'for, foreach e while repetem.',
    'Arrays têm tamanho fixo.',
    'List<T> cresce com Add.',
    'Índices começam em 0.',
  ],
  cards: [
    ['Percorrer?', 'foreach.'],
    ['Tamanho da lista?', 'Count.'],
    ['Tamanho do array?', 'Length.'],
    ['Chave-valor?', 'Dictionary.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: laços e vetores.',
      'Estruturas de Dados: listas.',
      'Python: listas e dicionários.',
    ],
    profissional: 'Quase todo sistema manipula coleções de dados.',
  },
  extra: {
    contexto:
      'Percorrer coleções e guardar vários valores são tarefas diárias. Em C#, você usará arrays para tamanho fixo e `List<T>` para tamanho variável, com `foreach` como o laço mais comum.',
    fundamentos:
      '**Laços**\n- `for (int i = 0; i < n; i++) { ... }`\n- **`foreach (var item in colecao) { ... }`** (não permite alterar a coleção durante a iteração).\n- `while (cond)`, `do { } while (cond);`; `break` e `continue`.\n\n**Arrays:** tamanho fixo.\n`int[] notas = new int[5];` ou `int[] notas = { 7, 8, 9 };`\n- Índice de 0 a `Length - 1`; fora disso: `IndexOutOfRangeException`.\n- Matriz: `int[,] m = new int[3, 3];`.\n- Úteis: `Array.Sort(a)`, `Array.IndexOf(a, x)`, `Array.Reverse(a)`.\n- **Índices e intervalos modernos:** `a[^1]` (último), `a[1..3]` (fatia).\n\n**`List<T>`:** cresce e diminui.\n`var nomes = new List<string>();` `nomes.Add("Ana");` `nomes.Remove("Ana");` `nomes.Count;` `nomes[0]`\n- `Contains`, `IndexOf`, `Sort()`, `Insert`, `RemoveAt`, `Clear`.\n\n**Array x List:** array para tamanho fixo e desempenho; `List<T>` no dia a dia.\n\n**Padrões:** acumulador (`soma += n`), busca do maior/menor, filtragem com `if` dentro do laço (mais tarde, com LINQ).\n\n**Armadilha:** modificar a lista dentro do `foreach` lança `InvalidOperationException`; percorra uma cópia ou use `RemoveAll`.',
    casos:
      '**Caso 1 — média das notas.**\n`double soma = 0; foreach (var n in notas) soma += n; var media = soma / notas.Length;`.\n\n**Caso 2 — erro de limite.**\n`for (int i = 0; i <= notas.Length; i++)` passa do fim: `IndexOutOfRangeException`. Use `<`.\n\n**Caso 3 — remover durante o foreach.**\n`nomes.RemoveAll(n => n.StartsWith("A"))` remove com segurança.',
  },
});
