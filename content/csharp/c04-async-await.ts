import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz14 = montar({
  id: 'csharp.m03.a04',
  titulo: 'C#: programação assíncrona com async e await',
  objetivo: 'Usar Task, async e await para operações lentas sem travar o programa.',
  pre: ['csharp.m03.a03'],
  min: 30,
  diag: mc(
    'O que await faz?',
    'Espera o resultado de uma tarefa sem bloquear a thread',
    [
      ['Cria uma nova thread do sistema para cada chamada', 'Não cria thread por si só.'],
      ['Cancela a tarefa se ela demorar mais que um segundo', 'Cancelar é outro recurso.'],
    ],
    'A thread fica livre enquanto espera.',
    0,
  ),
  simples: {
    titulo: 'Esperar sem travar',
    texto:
      '```\nstatic async Task<string> BaixarAsync(string url)\n{\n    using var http = new HttpClient();\n    return await http.GetStringAsync(url);\n}\n\nstring html = await BaixarAsync("https://exemplo.com");\n```\n\n- **Task** representa uma operação em andamento; **Task<T>** devolve um resultado.\n- **async** habilita o `await` dentro do método.\n- Por convenção, nomes terminam em **Async**.\n- **Task.WhenAll(...)** espera várias tarefas em paralelo.\n- **CancellationToken** permite cancelar.\n- **Task.Delay** espera sem bloquear.\n\n**Cuidados:**\n- Evite `.Result` e `.Wait()` (risco de travamento).\n- Evite `async void`, exceto em eventos.\n- Exceções chegam no `await`.\n\nA assincronia serve para **E/S** (rede, disco, banco). Para cálculo pesado use `Task.Run`.',
    essencial:
      'async e await liberam a thread durante esperas de E/S e deixam o código simples de ler.',
    guiado:
      'Ao usar:\n1. Marque o método como async.\n2. Devolva Task ou Task<T>.\n3. Use await em chamadas de E/S.\n4. Propague até o ponto de entrada.',
    tecnico:
      'O compilador transforma async em uma **máquina de estados**. O **SynchronizationContext** retorna à thread de interface em apps de tela (use `ConfigureAwait(false)` em bibliotecas). `ValueTask` reduz alocações. Em APIs, métodos async liberam threads para atender mais requisições. **IAsyncEnumerable<T>** e `await foreach` tratam fluxos assíncronos.',
  },
  analogia: {
    titulo: 'Restaurante e cozinha',
    texto:
      'O garçom (thread) anota o pedido e, em vez de ficar parado na cozinha, atende outras mesas; quando o prato fica pronto (await retorna), ele o entrega.',
    limites: 'O garçom é uma pessoa; a thread é liberada automaticamente.',
  },
  demo: {
    titulo: 'Esperas em paralelo',
    instrucoes: 'Equivale a esperar várias tarefas com Task.WhenAll.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: await Task.WhenAll(a, b)\nconst espera = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));\nPromise.all([espera(10, "a"), espera(5, "b")]).then((r) => console.log(r));',
    },
  },
  tecnica: {
    titulo: 'Vocabulário',
    texto: '- Task e Task<T>.\n- async e await.\n- WhenAll e WhenAny.\n- CancellationToken.',
  },
  diagrama: {
    titulo: 'Fluxo assíncrono',
    nos: [
      { forma: 'inicio', texto: 'Chamar o método async' },
      { forma: 'passo', texto: 'Iniciar a operação de E/S' },
      { forma: 'passo', texto: 'A thread fica livre' },
      { forma: 'fim', texto: 'Continuar após o await' },
    ],
    descricao: 'Sem bloquear.',
  },
  exemplo: {
    titulo: 'Método assíncrono',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'static async Task<string> BaixarAsync(string url)\n{\n    using var http = new HttpClient();\n    return await http.GetStringAsync(url);\n}',
    },
    comentarios: [
      { linha: 1, texto: 'async e Task<string>.' },
      { linha: 3, texto: 'await espera sem bloquear.' },
    ],
  },
  guiado: [
    prever(
      'O que um método async Task<int> devolve ao ser chamado sem await?',
      'var t = CalcularAsync();',
      ['uma task', 'task', 'Task<int>'],
      'Devolve a tarefa, que ainda pode estar em andamento.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Para que tipo de trabalho a assincronia é mais indicada?',
      'Operações de E/S, como rede, disco e banco',
      [
        [
          'Cálculos pesados que usam o processador o tempo todo',
          'Para CPU, use Task.Run ou paralelismo.',
        ],
        ['Laços curtos que somam alguns números na memória', 'Não há espera de E/S.'],
      ],
      'Evita bloquear durante esperas.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o risco de usar .Result?',
      'var s = BaixarAsync(url).Result;',
      ['bloquear a thread', 'deadlock', 'travar'],
      'Pode causar deadlock e desperdiça a thread.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que Task.WhenAll faz?',
      'Espera todas as tarefas terminarem',
      [
        ['Cancela todas as tarefas menos a primeira concluída', 'Isso não é WhenAll.'],
        ['Executa as tarefas uma após a outra em sequência', 'Elas já estão em andamento.'],
      ],
      'Aguarda a lista completa.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva esperaExponencial(tentativa): devolva 100 * 2^tentativa em milissegundos, limitado a 5000.',
    'function esperaExponencial(tentativa) {\n  // seu código aqui\n}',
    'function esperaExponencial(tentativa) {\n  return Math.min(100 * 2 ** tentativa, 5000);\n}',
    'esperaExponencial',
    [
      { argumentos: [0], esperado: 100 },
      { argumentos: [3], esperado: 800 },
      { argumentos: [6], esperado: 5000 },
      { argumentos: [10], esperado: 5000 },
    ],
    ['Use 2 ** tentativa.', 'Limite com Math.min.'],
    'Retentativas com espera crescente são padrão em chamadas de rede.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Task', 'Operação em andamento'],
        ['await', 'Espera sem bloquear'],
        ['WhenAll', 'Espera várias tarefas'],
        ['CancellationToken', 'Permite cancelar'],
      ],
      'Async em C#.',
    ),
    completar(
      'Complete o método assíncrono.',
      'static ___ Task<int> SomarAsync() { }',
      [{ aceitas: ['async'], feedback: 'Habilita o await.' }],
      'Cinco letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique por que async e await são úteis em uma API.',
    modelo:
      'Em operações de E/S como banco e rede, o await libera a thread enquanto a resposta não chega, então o servidor atende mais requisições com poucas threads, sem complicar o código.',
    rubrica: ['Citou E/S', 'Citou liberar a thread', 'Citou escalabilidade'],
  },
  resumo: [
    'async e await para E/S.',
    'Task representa a operação.',
    'Evite .Result e async void.',
    'WhenAll para paralelismo.',
  ],
  cards: [
    ['Resultado de Task?', 'Task<T>.'],
    ['Esperar sem travar?', 'await.'],
    ['Várias tarefas?', 'WhenAll.'],
    ['Cancelar?', 'CancellationToken.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: Promises e async.',
      'Python: asyncio.',
      'Redes de Computadores: latência.',
    ],
    profissional: 'Quase toda API moderna em C# é assíncrona.',
  },
  extra: {
    contexto:
      'Chamadas a banco, APIs e arquivos esperam. `async/await` libera a thread durante a espera, deixando servidores atenderem muito mais usuários e interfaces responderem sem travar. É essencial em ASP.NET e apps modernos.',
    fundamentos:
      '**Conceitos**\n- **`Task` / `Task<T>`:** representam uma operação em andamento que terminará depois.\n- **`async`** no método e **`await`** na espera: `public async Task<string> BaixarAsync(string url) { var texto = await cliente.GetStringAsync(url); return texto; }`\n- **Convenção:** métodos terminam com `Async`.\n\n**O que o `await` faz:** se a tarefa não terminou, **devolve a thread ao pool** e retoma quando pronta (não bloqueia).\n\n**Paralelismo de tarefas:** `await Task.WhenAll(t1, t2, t3);` espera todas juntas (muito mais rápido que `await` um por um quando independentes). `Task.WhenAny`.\n\n**I/O x CPU:** `async` é para **esperas** (I/O). Para cálculo pesado, `Task.Run(...)` em outra thread.\n\n**Cancelamento:** `CancellationToken` passado e verificado; essencial em requisições web.\n\n**Erros comuns**\n1. **`.Result` / `.Wait()`** bloqueiam e podem causar **deadlock**; use `await` ("async o caminho todo").\n2. **`async void`:** só para manipuladores de evento; erros não são capturáveis.\n3. Esquecer o `await` (a tarefa roda "solta", e exceções somem).\n4. **Exceções:** `try/catch` ao redor do `await` captura normalmente.\n\n**Boas práticas:** evite `async` sem `await`; use `ConfigureAwait(false)` em bibliotecas; `IAsyncEnumerable<T>` para fluxos.',
    casos:
      '**Caso 1 — três chamadas independentes.**\n`await Task.WhenAll(ObterA(), ObterB(), ObterC());` leva o tempo da mais lenta.\n\n**Caso 2 — deadlock.**\nChamar `.Result` em um método async dentro de um contexto de UI trava a aplicação. Troque por `await`.\n\n**Caso 3 — esquecer o `await`.**\n`SalvarAsync();` sem `await` segue sem esperar e perde a exceção; o compilador avisa.',
  },
});
