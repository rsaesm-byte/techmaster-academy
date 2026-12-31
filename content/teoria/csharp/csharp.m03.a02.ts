import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m03.a02',
  resumo:
    'C#: coleções List, Dictionary, HashSet, Queue, Stack, SortedDictionary, coleções imutáveis, IEnumerable, LINQ com Where, Select, OrderBy, GroupBy, Join, agregações, execução adiada e comparação com laços.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estruturas prontas e consultas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Arrays têm tamanho fixo; para quantidades variáveis, o .NET oferece **coleções** eficientes em `System.Collections.Generic`. E o **LINQ** (*Language Integrated Query*) permite **consultar** essas coleções de forma declarativa, descrevendo **o que** se quer (filtrar, ordenar, agrupar, somar) e não **como** percorrer.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**List** é uma fila numerada de pessoas; **HashSet**, um conjunto sem repetidos; **Dictionary**, uma agenda (busca pelo nome, obtém o telefone). O LINQ é o **assistente** que, dado um pedido ("os 3 clientes que mais compraram"), faz a pesquisa por você.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Coleção', 'Característica', 'Quando usar'],
              linhas: [
                ['`List<T>`', 'sequência com índice', 'o caso geral'],
                [
                  '`Dictionary<K,V>`',
                  'chave única → valor, busca quase instantânea',
                  'buscar por identificador',
                ],
                ['`HashSet<T>`', 'sem repetidos, verificar presença', 'duplicidades, interseções'],
                ['`Queue<T>`', 'FIFO (primeiro a entrar, primeiro a sair)', 'filas de tarefas'],
                [
                  '`Stack<T>`',
                  'LIFO (último a entrar, primeiro a sair)',
                  'desfazer, pilhas de chamadas',
                ],
                ['`SortedDictionary` / `SortedSet`', 'mantidos ordenados', 'precisa de ordem'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Operações principais',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var idades = new Dictionary<string, int> { ["Ana"] = 29, ["Caio"] = 34 };\nidades["Bia"] = 25;                                  // adiciona ou substitui\nif (idades.TryGetValue("Ana", out int idadeAna)) Console.WriteLine(idadeAna);\nidades.ContainsKey("Zé");\nforeach (var (nome, idade) in idades) Console.WriteLine($"{nome}: {idade}");\n\nvar unicos = new HashSet<string> { "a", "b", "a" };       // {"a", "b"}\nunicos.Add("c");\nbool tem = unicos.Contains("b");\n\nvar fila = new Queue<string>();\nfila.Enqueue("A"); fila.Enqueue("B");\nstring primeiro = fila.Dequeue();                         // "A"',
              legenda:
                'Use `TryGetValue` para evitar `KeyNotFoundException` ao buscar chaves que podem não existir.',
            },
          ],
        },
        {
          titulo: 'LINQ: os operadores essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador', 'O que faz', 'Exemplo'],
              linhas: [
                ['`Where`', 'filtra', '`.Where(c => c.Prioridade >= 3)`'],
                ['`Select`', 'transforma (projeta)', '`.Select(c => c.Titulo)`'],
                ['`OrderBy` / `ThenBy`', 'ordena (crescente)', '`.OrderBy(c => c.Data)`'],
                ['`OrderByDescending`', 'ordena (decrescente)', ''],
                ['`GroupBy`', 'agrupa', '`.GroupBy(c => c.Status)`'],
                ['`Sum` `Average` `Min` `Max` `Count`', 'agregações', '`.Sum(v => v.Valor)`'],
                ['`Any` / `All`', 'existe / todos satisfazem', '`.Any(c => c.Vencido)`'],
                ['`First` / `FirstOrDefault`', 'primeiro (exceção / padrão se vazio)', ''],
                ['`Single` / `SingleOrDefault`', 'exatamente um', ''],
                ['`Take` / `Skip`', 'paginação', '`.Skip(20).Take(10)`'],
                ['`Distinct`', 'sem repetidos', ''],
                ['`ToList` / `ToArray` / `ToDictionary`', 'materializa o resultado', ''],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'record Chamado(int Id, string Titulo, string Status, int Prioridade, string Tecnico);\n\nvar criticos = chamados\n    .Where(c => c.Prioridade >= 3 && c.Status != "Fechado")\n    .OrderByDescending(c => c.Prioridade)\n    .ThenBy(c => c.Id)\n    .Select(c => c.Titulo)\n    .ToList();\n\nvar porStatus = chamados.GroupBy(c => c.Status)\n                        .Select(g => new { Status = g.Key, Quantidade = g.Count() });',
              legenda: 'Cada operador devolve uma nova sequência; o resultado é montado ao final.',
            },
          ],
        },
        {
          titulo: 'Execução adiada (deferred execution)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Consultas LINQ sobre coleções em memória **não executam** quando declaradas: só quando você **percorre** o resultado (`foreach`) ou chama um operador que o **materializa** (`ToList`, `Count`, `First`). Isso permite montar consultas em etapas, mas pode causar **reexecuções** se você percorre a mesma consulta várias vezes ou se os dados mudaram entre a definição e o uso.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var consulta = numeros.Where(n => n > 2);     // nada executou ainda\nnumeros.Add(10);                              // altera a fonte\nvar lista = consulta.ToList();                // executa AGORA: já inclui o 10',
              legenda: 'Se precisar de um "retrato" do momento, materialize com `ToList()`.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Um relatório com LINQ',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'record Venda(string Vendedor, string Produto, decimal Valor, DateTime Data);\n\nList<Venda> vendas = [\n    new("Ana", "Notebook", 4500m, new(2026, 1, 5)),\n    new("Bia", "Mouse", 80m, new(2026, 1, 6)),\n    new("Ana", "Mouse", 80m, new(2026, 2, 1)),\n    new("Caio", "Monitor", 900m, new(2026, 2, 3)),\n];\n\nvar totalPorVendedor = vendas\n    .GroupBy(v => v.Vendedor)\n    .Select(g => new { Vendedor = g.Key, Total = g.Sum(v => v.Valor) })\n    .OrderByDescending(x => x.Total);\n\nforeach (var x in totalPorVendedor)\n    Console.WriteLine($"{x.Vendedor}: {x.Total:C}");\n\nvar porMes = vendas.GroupBy(v => new { v.Data.Year, v.Data.Month })\n                   .ToDictionary(g => $"{g.Key.Month:00}/{g.Key.Year}", g => g.Sum(v => v.Valor));\n\nbool existeGrande = vendas.Any(v => v.Valor > 4000m);\nvar top2 = vendas.OrderByDescending(v => v.Valor).Take(2);',
              legenda: 'Cada resultado vem de um pipeline curto e legível.',
            },
          ],
        },
        {
          titulo: 'Joins e conjuntos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'var clientes = new[] { new { Id = 1, Nome = "Ana" }, new { Id = 2, Nome = "Bia" } };\nvar pedidos  = new[] { new { ClienteId = 1, Total = 100m }, new { ClienteId = 1, Total = 50m } };\n\nvar juncao = clientes.Join(pedidos, c => c.Id, p => p.ClienteId,\n                           (c, p) => new { c.Nome, p.Total });\n\nvar semPedido = clientes.Where(c => !pedidos.Any(p => p.ClienteId == c.Id));   // "left anti"\nvar emAmbas = listaA.Intersect(listaB);\nvar todas = listaA.Union(listaB);',
              legenda:
                'O LINQ cobre operações de conjuntos (`Union`, `Intersect`, `Except`) e junções, como no SQL.',
            },
          ],
        },
        {
          titulo: 'Roteiro para montar uma consulta',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina a origem', texto: 'Lista, dicionário, arquivo, banco (via EF).' },
                {
                  titulo: 'Filtre cedo com `Where`',
                  texto: 'Reduz o volume para as etapas seguintes.',
                },
                { titulo: 'Transforme com `Select`', texto: 'Para o formato de que precisa.' },
                { titulo: 'Ordene, agrupe ou agregue', texto: 'Conforme o objetivo.' },
                {
                  titulo: 'Materialize ao final',
                  texto: '`ToList()` quando precisar do resultado fixo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'LINQ aparece em todo código C# moderno: tratamento de listas, relatórios, filtros de APIs e, com o **Entity Framework**, consultas que viram SQL no banco. Dominar `Where`, `Select`, `GroupBy`, `OrderBy` e as agregações cobre a maior parte dos casos reais, e o raciocínio é o mesmo de SQL, de métodos de lista em JavaScript e de pandas em Python, o que torna a aprendizagem transferível.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Consulta reexecutada a cada uso:** um `IEnumerable` percorrido várias vezes refaz o trabalho. Materialize com `ToList()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`First()` em sequência vazia:** `InvalidOperationException`. Use `FirstOrDefault` e trate o `null`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`Count() > 0` em vez de `Any()`:** `Any` para no primeiro elemento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Modificar a lista enquanto a percorre:** `InvalidOperationException`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Objetos sem `Equals`/`GetHashCode`** em `HashSet`, `Distinct` e como chave de `Dictionary`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**LINQ com EF e métodos C# que não viram SQL:** a consulta falha ou traz tudo para a memória antes de filtrar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cadeias gigantes ilegíveis:** quebre em variáveis ou métodos com nomes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`Dictionary` não é seguro para várias threads;** use `ConcurrentDictionary` quando houver acesso concorrente.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma conciliação comparava duas listas de 80 mil transações com dois laços aninhados e levava 40 minutos. Ao criar um `HashSet` com os códigos de uma delas e percorrer a outra consultando `Contains`, o tempo caiu para menos de um segundo: de 80 mil x 80 mil comparações para 80 mil consultas quase instantâneas. A escolha da estrutura de dados foi a otimização inteira.',
            },
          ],
        },
        {
          titulo: 'Por dentro: iteradores e `yield`',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os operadores do LINQ são implementados com **iteradores**: métodos que usam `yield return` para produzir os elementos **sob demanda**, um por vez, mantendo o estado entre as chamadas. É isso que permite a execução adiada e o curto-circuito (`Take(3)` não percorre o resto). Você pode escrever os seus: `IEnumerable<int> Pares(int ate) { for (int i = 0; i <= ate; i += 2) yield return i; }`. E, para fontes de dados enormes (arquivos, bancos), `IAsyncEnumerable<T>` e `await foreach` permitem processar sem carregar tudo na memória.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['`List` / `Dictionary` / `HashSet`', 'sequência / chave-valor / sem repetidos'],
                ['LINQ', '`Where`, `Select`, `OrderBy`, `GroupBy`'],
                ['Adiada', 'executa ao percorrer ou materializar'],
                ['`TryGetValue`', 'busca segura no dicionário'],
                ['`Any` x `Count`', '`Any` é mais eficiente'],
                ['Materializar', '`ToList()` fixa o resultado'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'O que significa execução adiada?',
                  'a consulta só roda quando o resultado é percorrido ou materializado',
                ],
                ['Como evitar `KeyNotFoundException`?', 'usando `TryGetValue` ou `ContainsKey`'],
                ['Qual a vantagem de `Any()` sobre `Count() > 0`?', 'para no primeiro elemento'],
                ['Como agrupar por status?', 'com `GroupBy(c => c.Status)`'],
                [
                  'Quando usar `HashSet`?',
                  'quando não pode haver repetidos ou para testar presença rapidamente',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Generics**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
