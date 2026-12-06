import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py18 = montar({
  id: 'python.m04.a03',
  titulo: 'Python: concorrência com threads e asyncio',
  objetivo: 'Distinguir CPU e E/S, usar threads, asyncio e processos, e entender o GIL.',
  pre: ['python.m04.a02'],
  min: 30,
  diag: mc(
    'Quando async/await traz mais benefício?',
    'Em tarefas que esperam E/S, como chamadas de rede',
    [
      ['Em cálculos pesados que usam o processador o tempo todo', 'Isso pede múltiplos processos.'],
      ['Em programas que só imprimem uma linha e encerram', 'Não há espera para aproveitar.'],
    ],
    'Enquanto uma tarefa espera, outra avança.',
    0,
  ),
  simples: {
    titulo: 'Fazendo várias coisas ao mesmo tempo',
    texto:
      'Dois tipos de trabalho:\n- **Limitado por E/S:** espera rede, disco e banco.\n- **Limitado por CPU:** cálculo intenso.\n\nFerramentas:\n- **`asyncio` (`async`/`await`):** uma thread alternando tarefas que esperam. Ótimo para muitas chamadas de rede.\n- **`threading`:** várias threads; útil para E/S, com o **GIL** limitando CPU.\n- **`multiprocessing`:** vários processos; usa vários núcleos para CPU.\n\n```\nimport asyncio\n\nasync def buscar(n):\n    await asyncio.sleep(1)\n    return n\n\nasync def main():\n    print(await asyncio.gather(buscar(1), buscar(2)))\n\nasyncio.run(main())\n```\nAs duas esperas acontecem **juntas**: cerca de 1 s no total, em vez de 2 s.\n\n**Cuidados:** condições de corrida, estado compartilhado e depuração mais difícil.',
    essencial:
      'E/S: asyncio ou threads. CPU: processos. Esperas concorrentes terminam em menos tempo total.',
    guiado:
      'Escolha:\n1. Espera de rede? asyncio.\n2. Biblioteca bloqueante? threads.\n3. Cálculo pesado? processos.',
    tecnico:
      'O **GIL** (Global Interpreter Lock) permite uma thread por vez executar bytecode no CPython, então threads não aceleram CPU (versões recentes têm modo sem GIL experimental). `asyncio` usa um **event loop** cooperativo: `await` devolve o controle. Use `asyncio.gather`, `Semaphore` para limitar concorrência e `timeout`. Sincronização com `Lock` e `Queue` evita **condições de corrida**.',
  },
  analogia: {
    titulo: 'Cozinheiro com vários pratos',
    texto:
      'Enquanto a água ferve (espera), o cozinheiro corta legumes. Uma só pessoa avança vários pratos sem desperdiçar tempo de espera. Para picar 100 kg, é preciso mais cozinheiros (processos).',
    limites: 'Na cozinha todos veem a bancada; processos têm memórias separadas.',
  },
  demo: {
    titulo: 'Esperas em paralelo',
    instrucoes:
      'Em JavaScript, Promise.all faz o mesmo que asyncio.gather. Execute e veja o tempo total.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const esperar = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));\nconst t0 = Date.now();\nPromise.all([esperar(300, "a"), esperar(300, "b")]).then((r) => {\n  console.log(r, "tempo ~", Math.round((Date.now() - t0) / 100) * 100, "ms");\n});',
    },
  },
  tecnica: {
    titulo: 'Guia de escolha',
    texto:
      '- E/S com muitas conexões: asyncio.\n- Código bloqueante legado: threading.\n- CPU em vários núcleos: multiprocessing.\n- Dúvida: meça antes de otimizar.',
  },
  diagrama: {
    titulo: 'Escolhendo o modelo',
    nos: [
      { forma: 'inicio', texto: 'Qual é o gargalo?' },
      { forma: 'decisao', texto: 'Espera de rede ou disco?' },
      { forma: 'passo', texto: 'Sim: asyncio ou threads' },
      { forma: 'fim', texto: 'Não, é CPU: multiprocessing' },
    ],
    descricao: 'Meça para saber onde está o gargalo.',
  },
  exemplo: {
    titulo: 'Duas esperas juntas',
    codigo: {
      linguagem: 'python',
      fonte:
        'import asyncio\n\nasync def buscar(n):\n    await asyncio.sleep(1)\n    return n\n\nasync def main():\n    r = await asyncio.gather(buscar(1), buscar(2))\n    print(r)\n\nasyncio.run(main())',
    },
    comentarios: [
      { linha: 3, texto: 'await cede o controle durante a espera.' },
      { linha: 8, texto: 'gather roda as duas buscas ao mesmo tempo.' },
      { linha: 9, texto: 'Mostra [1, 2] após cerca de 1 segundo.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'import asyncio\n\nasync def f():\n    return 5\n\nprint(asyncio.run(f()))',
      ['5'],
      'asyncio.run executa a corrotina e devolve 5.',
      [],
      [],
      'python',
    ),
    mc(
      'O que é o GIL?',
      'Um bloqueio que deixa uma thread por vez executar o CPython',
      [
        [
          'Uma biblioteca para desenhar interfaces gráficas em Python',
          'Não é uma biblioteca de interface.',
        ],
        ['Um formato de arquivo para guardar dados serializados', 'Não é um formato de arquivo.'],
      ],
      'Por isso CPU pede processos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'async def f():\n    return 1\n\nprint(type(f()).__name__)',
      ['coroutine'],
      'Chamar uma função async devolve uma corrotina, ainda não executada.',
      [],
      [],
      'python',
    ),
    mc(
      'Uma tarefa de cálculo pesado deve usar qual abordagem?',
      'Múltiplos processos, para usar vários núcleos',
      [
        [
          'asyncio, pois o await acelera qualquer tipo de cálculo',
          'await ajuda em esperas, e não em CPU.',
        ],
        ['Uma única thread com mais memória disponível no sistema', 'Memória não acelera a CPU.'],
      ],
      'CPU-bound pede paralelismo real.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para buscar duas páginas ao mesmo tempo com asyncio.',
    [
      'Definir async def buscar(n) com await',
      'Criar async def main()',
      'Usar await asyncio.gather(buscar(1), buscar(2))',
      'Chamar asyncio.run(main())',
    ],
    'Defina, agrupe e execute.',
  ),
  rec: [
    associar(
      'Associe a abordagem ao melhor uso.',
      [
        ['asyncio', 'Muitas esperas de rede'],
        ['threading', 'Código bloqueante com E/S'],
        ['multiprocessing', 'Cálculo pesado em vários núcleos'],
        ['Lock', 'Evitar condição de corrida'],
      ],
      'Modelos de concorrência.',
    ),
    completar(
      'Complete: a palavra que cede o controle durante uma espera é ___.',
      'async def f():\n    ___ asyncio.sleep(1)',
      [{ aceitas: ['await'], feedback: 'await libera o loop.' }],
      'Outras tarefas avançam.',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar asyncio e quando usar multiprocessing.',
    modelo:
      'Uso asyncio quando o gargalo é esperar E/S, como rede, pois várias esperas acontecem juntas. Uso multiprocessing quando o gargalo é CPU, porque o GIL impede threads de acelerar cálculo, e processos usam vários núcleos.',
    rubrica: [
      'Associou asyncio a E/S',
      'Associou multiprocessing a CPU',
      'Citou o GIL ou a medição',
    ],
  },
  resumo: [
    'E/S: asyncio ou threads; CPU: processos.',
    'await cede o controle durante esperas.',
    'O GIL limita threads em CPU.',
    'Cuidado com condições de corrida.',
  ],
  cards: [
    ['O que é corrotina?', 'Função async ainda não executada.'],
    ['O que é GIL?', 'Uma thread por vez no CPython.'],
    ['gather faz?', 'Roda tarefas concorrentes.'],
    ['Gargalo de CPU?', 'Processos.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: Promises e async/await.',
      'Redes de Computadores: latência e chamadas simultâneas.',
      'Infraestrutura e Servidores: workers e filas.',
    ],
    profissional: 'Serviços escaláveis dependem de entender onde o tempo é gasto.',
  },
  extra: {
    contexto:
      'Programas que esperam (rede, disco, APIs) desperdiçam tempo se fazem uma coisa de cada vez. Threads e asyncio permitem fazer **outras coisas enquanto se espera**. Entender quando usar cada um evita complexidade desnecessária.',
    fundamentos:
      '**Dois tipos de tarefa**\n- **I/O-bound:** passa a maior parte do tempo **esperando** (rede, disco, banco).\n- **CPU-bound:** gasta o tempo **calculando**.\n\n**Threads (`threading`, `ThreadPoolExecutor`)**\nVárias linhas de execução no mesmo processo. Boas para I/O. **GIL:** em CPython só uma thread executa código Python por vez, então threads **não aceleram** cálculo pesado.\n\n**asyncio**\nUma única thread alterna tarefas em pontos de espera.\n- `async def` cria uma **corrotina**; `await` cede o controle enquanto espera.\n- `asyncio.gather(*tarefas)` roda várias ao mesmo tempo; `asyncio.run(main())` inicia.\n- Bibliotecas precisam ser **assíncronas** (ex.: `httpx`, `aiohttp`).\n\n**Processos (`multiprocessing`, `ProcessPoolExecutor`)**\nPara **CPU-bound**: cada processo tem seu próprio interpretador e usa um núcleo.\n\n**Riscos:** condições de corrida e dados compartilhados (use filas ou travas); **depuração** mais difícil.\n\n**Regra:** I/O → asyncio ou threads; CPU → processos; comece simples e meça antes de otimizar.',
    casos:
      '**Caso 1 — 20 requisições a uma API.**\nSequencial: 20 × 1 s = 20 s. Com `asyncio.gather` ou threads, leva perto de 1–2 s.\n\n**Caso 2 — cálculo pesado em várias threads.**\nNão acelera por causa do GIL; `ProcessPoolExecutor` distribui entre núcleos.\n\n**Caso 3 — esquecer o `await`.**\nChamar uma corrotina sem `await` devolve um objeto corrotina e **não executa** o trabalho.',
  },
});
