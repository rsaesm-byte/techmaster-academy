import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m03.a04',
  resumo:
    'C#: programação assíncrona com Task, async e await, I/O versus CPU, Task.WhenAll e WhenAny, cancelamento com CancellationToken, ConfigureAwait, async void, deadlocks, IAsyncEnumerable e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Esperar sem travar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitas operações **esperam** por algo fora do processador: resposta de uma API, leitura de arquivo, consulta ao banco. Em código **síncrono**, a thread fica parada até terminar. Com **`async`/`await`**, o método **devolve o controle** enquanto espera e retoma de onde parou quando o resultado chega, permitindo que a mesma thread atenda outras tarefas. É a base de aplicações responsivas (telas que não congelam) e de servidores que atendem milhares de requisições com poucas threads.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **garçom** que anota o pedido, leva à cozinha e **atende outras mesas** enquanto o prato é preparado; quando fica pronto, volta à sua mesa. O garçom síncrono ficaria parado na cozinha esperando.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public async Task<string> BuscarTituloAsync(string url)\n{\n    using var http = new HttpClient();\n    string html = await http.GetStringAsync(url);        // espera SEM bloquear a thread\n    return ExtrairTitulo(html);\n}\n\nstring titulo = await BuscarTituloAsync("https://exemplo.com");',
              legenda:
                '`async` marca o método; `await` suspende até a `Task` terminar; o retorno é `Task<T>` (ou `Task` se não devolve valor).',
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
          titulo: 'Task e o modelo assíncrono',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['`Task`', 'promessa de uma operação que terminará (sem valor)'],
                ['`Task<T>`', 'promessa de um valor `T`'],
                [
                  '`ValueTask<T>`',
                  'variante que evita alocação quando costuma completar de imediato',
                ],
                ['`async`', 'permite usar `await` no método'],
                ['`await`', 'espera o resultado sem bloquear a thread'],
                ['`Task.Run`', 'executa trabalho de **CPU** em outra thread do pool'],
                ['`CancellationToken`', 'sinal para cancelar a operação'],
              ],
              legenda: 'Convenção: métodos assíncronos terminam com **`Async`** (`SalvarAsync`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '`async` **não cria threads**: ele permite que o método libere a thread durante a espera. Trabalho que usa muito processador (CPU) não ganha nada só por ser `async`; para esse caso use `Task.Run`.',
            },
          ],
        },
        {
          titulo: 'Várias tarefas ao mesmo tempo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                '// sequencial: soma os tempos\nvar cliente = await BuscarClienteAsync(id);\nvar pedidos = await BuscarPedidosAsync(id);\n\n// concorrente: as duas buscas andam juntas\nvar tCliente = BuscarClienteAsync(id);\nvar tPedidos = BuscarPedidosAsync(id);\nawait Task.WhenAll(tCliente, tPedidos);\nvar resultado = (tCliente.Result, tPedidos.Result);      // já concluídas: seguro\n\n// a primeira que terminar\nvar primeira = await Task.WhenAny(BuscarEmAAsync(), BuscarEmBAsync());',
              legenda:
                '`WhenAll` espera todas; `WhenAny`, a primeira. Só inicie em paralelo o que é **independente**.',
            },
          ],
        },
        {
          titulo: 'Cancelamento e tempo limite',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public async Task<string> BaixarAsync(string url, CancellationToken ct = default)\n{\n    using var http = new HttpClient();\n    return await http.GetStringAsync(url, ct);               // repassa o token\n}\n\nusing var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));   // tempo limite\ntry\n{\n    var texto = await BaixarAsync("https://exemplo.com", cts.Token);\n}\ncatch (OperationCanceledException)\n{\n    Console.WriteLine("Demorou demais, cancelado");\n}',
              legenda:
                'Todo método assíncrono "de verdade" deveria aceitar e repassar um `CancellationToken`.',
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
          titulo: 'Chamando várias APIs',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public async Task<List<string>> BuscarTitulosAsync(IEnumerable<string> urls, CancellationToken ct)\n{\n    using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(10) };\n\n    var tarefas = urls.Select(async url =>\n    {\n        var html = await http.GetStringAsync(url, ct);\n        return ExtrairTitulo(html);\n    }).ToList();                                   // inicia todas\n\n    var titulos = await Task.WhenAll(tarefas);     // espera todas\n    return titulos.ToList();\n}',
              legenda:
                'Para muitas URLs, limite a concorrência (por exemplo, com `SemaphoreSlim` ou `Parallel.ForEachAsync`).',
            },
          ],
        },
        {
          titulo: 'Fluxos assíncronos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public async IAsyncEnumerable<string> LerLinhasAsync(string caminho)\n{\n    using var leitor = new StreamReader(caminho);\n    while (await leitor.ReadLineAsync() is { } linha)\n        yield return linha;\n}\n\nawait foreach (var linha in LerLinhasAsync("grande.txt"))\n    Console.WriteLine(linha);',
              legenda:
                '`IAsyncEnumerable<T>` e `await foreach` processam dados grandes **sem carregá-los inteiros** na memória.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever código assíncrono',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Use `async` de ponta a ponta',
                  texto: 'Se algo no caminho é assíncrono, os chamadores também deveriam ser.',
                },
                {
                  titulo: 'Devolva `Task`, nunca `async void`',
                  texto: 'Exceto em manipuladores de eventos.',
                },
                {
                  titulo: 'Passe o `CancellationToken`',
                  texto: 'Para cancelar e impor tempos limite.',
                },
                {
                  titulo: 'Paralelize só o independente',
                  texto: '`Task.WhenAll` para chamadas sem dependência.',
                },
                {
                  titulo: 'Trate exceções no `await`',
                  texto: 'Em um `try/catch` ao redor do `await`.',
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
                'Em ASP.NET Core, cada requisição usa uma thread do pool; chamadas de I/O **síncronas** prendem essas threads e limitam quantos usuários o servidor atende. Com `async/await`, o mesmo servidor atende muito mais requisições. Em aplicações desktop e móveis, evita o congelamento da tela. Por isso, bibliotecas modernas (HttpClient, Entity Framework, arquivos) oferecem versões `Async`, e a regra no código novo é usá-las.',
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
                '**`.Result` e `.Wait()`** em código assíncrono: podem causar **deadlock** (principalmente em aplicações com contexto de interface) e escondem exceções em `AggregateException`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`async void`:** exceções não podem ser capturadas e podem derrubar o processo. Use `async Task`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `await`:** a tarefa roda "solta", e exceções passam despercebidas; o compilador avisa (CS4014).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`Task.Run` para envolver I/O:** gasta uma thread à toa; use a API assíncrona nativa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Paralelismo sem limite:** disparar 10 mil chamadas de uma vez derruba o serviço de destino.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar estado mutável** entre tarefas concorrentes sem proteção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Criar `HttpClient` a cada chamada:** esgota sockets. Reutilize ou use `IHttpClientFactory`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`Thread.Sleep` em código assíncrono** bloqueia a thread; use `await Task.Delay(...)`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API respondia lentamente sob carga mesmo com pouco processamento. O motivo: chamadas a um serviço externo com `.Result`, que prendiam uma thread por requisição, esgotando o pool. A troca por `await` ao longo de toda a cadeia (controller, serviço, cliente HTTP) fez o mesmo servidor atender dezenas de vezes mais requisições, sem aumentar o hardware. O ganho veio de **não bloquear**, e não de "paralelizar".',
            },
          ],
        },
        {
          titulo: 'Por dentro: a máquina de estados do compilador',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O compilador transforma um método `async` em uma **máquina de estados**: cada `await` é um ponto de suspensão. Se a tarefa já terminou, o código segue em frente de forma síncrona; se não, o método **registra uma continuação** e retorna uma `Task` incompleta ao chamador. Quando a operação termina, a continuação retoma o método, no **contexto de sincronização** original (em interfaces gráficas) ou em qualquer thread do pool (em ASP.NET Core, que não tem esse contexto). O `ConfigureAwait(false)` pede para **não** voltar ao contexto original: útil em bibliotecas, desnecessário em aplicações ASP.NET Core.',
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
                ['`async`/`await`', 'espera sem bloquear a thread'],
                ['`Task<T>`', 'promessa de valor'],
                ['`WhenAll`', 'tarefas independentes em paralelo'],
                ['`CancellationToken`', 'cancelamento e tempo limite'],
                ['Nunca', '`.Result`, `.Wait()` e `async void`'],
                ['I/O x CPU', 'async para espera; `Task.Run` para CPU'],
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
                  'O que `await` faz?',
                  'suspende o método até a tarefa terminar, sem bloquear a thread',
                ],
                [
                  'Por que evitar `async void`?',
                  'exceções não podem ser capturadas e podem derrubar o processo',
                ],
                [
                  'Quando usar `Task.WhenAll`?',
                  'para executar tarefas independentes ao mesmo tempo',
                ],
                ['Por que evitar `.Result`?', 'pode causar deadlock e bloqueia a thread'],
                [
                  'Para que serve o `CancellationToken`?',
                  'cancelar operações e impor tempo limite',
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
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Delegates, eventos e lambdas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
