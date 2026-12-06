import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv17 = montar({
  id: 'java.m04.a02',
  titulo: 'Java profissional: concorrência',
  objetivo: 'Usar threads, ExecutorService e CompletableFuture e evitar condições de corrida.',
  pre: ['java.m04.a01'],
  min: 30,
  diag: mc(
    'O que é uma condição de corrida?',
    'Resultado que depende da ordem em que as threads executam',
    [
      [
        'Quando duas threads terminam exatamente ao mesmo tempo',
        'O problema é o acesso conflitante, não o término.',
      ],
      ['Quando o programa usa muitos núcleos do processador', 'Usar núcleos é desejável.'],
    ],
    'Acesso concorrente sem sincronização.',
    0,
  ),
  simples: {
    titulo: 'Várias tarefas ao mesmo tempo',
    texto:
      '**Thread:** linha de execução. Criar threads à mão é trabalhoso: use **pools**.\n\n```\nExecutorService pool = Executors.newFixedThreadPool(4);\nFuture<Integer> f = pool.submit(() -> 21 * 2);\nSystem.out.println(f.get());   // 42\npool.shutdown();\n```\n\n**CompletableFuture** (assíncrono):\n```\nCompletableFuture.supplyAsync(() -> buscar())\n    .thenApply(String::toUpperCase)\n    .thenAccept(System.out::println);\n```\n\n**Problemas:**\n- **Condição de corrida:** `contador++` não é atômico.\n- **Soluções:** `synchronized`, `Lock`, `AtomicInteger`, coleções concorrentes (`ConcurrentHashMap`).\n- **Deadlock:** threads esperando umas pelas outras.\n- Prefira **imutabilidade** e compartilhar o mínimo.\n\n**Java 21:** **threads virtuais** (`Thread.ofVirtual()`) tornam simples lidar com milhares de tarefas de E/S.',
    essencial:
      'Use pools e CompletableFuture; proteja estado compartilhado com synchronized, Atomic e coleções concorrentes.',
    guiado:
      'Rotina:\n1. Divida em tarefas independentes.\n2. Use um ExecutorService.\n3. Evite estado compartilhado.\n4. Proteja o que for compartilhado.',
    tecnico:
      'O **modelo de memória** do Java define a visibilidade entre threads; `volatile` garante visibilidade, mas não atomicidade. O tamanho do pool depende de a tarefa ser de **CPU** (≈ núcleos) ou de **E/S** (maior). `parallelStream` usa o pool comum. Ferramentas como **jstack** ajudam a diagnosticar deadlocks. Em E/S pesada, as **threads virtuais** simplificam o código bloqueante.',
  },
  analogia: {
    titulo: 'Caixas de supermercado',
    texto:
      'Cada caixa (thread) atende clientes (tarefas). Se dois caixas mexem no mesmo cofre ao mesmo tempo, o troco se perde: é preciso uma regra de acesso.',
    limites: 'Caixas se veem; threads precisam de sincronização explícita.',
  },
  demo: {
    titulo: 'Dividindo o trabalho',
    instrucoes: 'Equivale a particionar uma lista para várias threads.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: dividir a lista em blocos e enviar cada bloco ao pool\nfunction particionar(lista, n) {\n  const tam = Math.ceil(lista.length / n), r = [];\n  for (let i = 0; i < lista.length; i += tam) r.push(lista.slice(i, i + tam));\n  return r;\n}\nconsole.log(JSON.stringify(particionar([1, 2, 3, 4, 5], 2)));',
    },
  },
  tecnica: {
    titulo: 'Ferramentas',
    texto:
      '- ExecutorService: pool de threads.\n- CompletableFuture: assíncrono.\n- AtomicInteger: contador seguro.\n- ConcurrentHashMap.',
  },
  diagrama: {
    titulo: 'Pool de threads',
    nos: [
      { forma: 'inicio', texto: 'Criar o ExecutorService' },
      { forma: 'passo', texto: 'Enviar tarefas com submit' },
      { forma: 'passo', texto: 'Coletar resultados com Future' },
      { forma: 'fim', texto: 'shutdown ao terminar' },
    ],
    descricao: 'Reaproveita as threads.',
  },
  exemplo: {
    titulo: 'Futuro',
    codigo: {
      linguagem: 'java',
      fonte:
        'ExecutorService pool = Executors.newFixedThreadPool(4);\nFuture<Integer> f = pool.submit(() -> 21 * 2);\nSystem.out.println(f.get());\npool.shutdown();',
    },
    comentarios: [
      { linha: 1, texto: 'Pool de 4 threads.' },
      { linha: 2, texto: 'Envia uma tarefa.' },
      { linha: 3, texto: 'Mostra 42.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'AtomicInteger c = new AtomicInteger(0);\nc.incrementAndGet();\nc.incrementAndGet();\nSystem.out.println(c.get());',
      ['2'],
      'Duas incrementações atômicas.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que contador++ não é seguro entre threads?',
      'Porque envolve ler, somar e escrever, e outra thread pode intervir',
      [
        ['Porque o operador ++ não funciona em threads', 'Funciona, mas não é atômico.'],
        ['Porque int não pode ser compartilhado em Java', 'Pode, com cuidado.'],
      ],
      'Use AtomicInteger.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que get() faz em um Future?',
      'Future<Integer> f = pool.submit(() -> 7);\nf.get();',
      ['espera o resultado', 'bloqueia', 'aguarda'],
      'get bloqueia até o resultado ficar pronto.',
      [],
      [],
      'java',
    ),
    mc(
      'Quando o pool deve ser maior que o número de núcleos?',
      'Em tarefas de E/S, que passam muito tempo esperando',
      [
        ['Em cálculos de CPU intensos, para usar mais memória', 'CPU pede ≈ núcleos.'],
        ['Sempre, pois mais threads são sempre melhores', 'Mais threads também geram custo.'],
      ],
      'Esperas liberam o núcleo.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva particionar(lista, n): divida a lista em até n blocos consecutivos de tamanho ceil(len/n). Lista vazia devolve [].',
    'function particionar(lista, n) {\n  // seu código aqui\n}',
    'function particionar(lista, n) {\n  if (lista.length === 0) return [];\n  const tam = Math.ceil(lista.length / n);\n  const r = [];\n  for (let i = 0; i < lista.length; i += tam) r.push(lista.slice(i, i + tam));\n  return r;\n}',
    'particionar',
    [
      {
        argumentos: [[1, 2, 3, 4], 2],
        esperado: [
          [1, 2],
          [3, 4],
        ],
      },
      { argumentos: [[1, 2, 3], 2], esperado: [[1, 2], [3]] },
      { argumentos: [[], 2], esperado: [] },
    ],
    ['Calcule o tamanho do bloco.', 'Use slice para cortar.'],
    'Dividir o trabalho é o primeiro passo do paralelismo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Thread', 'Linha de execução'],
        ['Deadlock', 'Threads esperando umas às outras'],
        ['synchronized', 'Acesso exclusivo a um trecho'],
        ['AtomicInteger', 'Contador seguro entre threads'],
      ],
      'Concorrência.',
    ),
    completar(
      'Complete para fechar o pool.',
      'pool.___();',
      [{ aceitas: ['shutdown'], feedback: 'Encerra o pool de threads.' }],
      'Libera os recursos.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique condição de corrida e como evitá-la.',
    modelo:
      'Condição de corrida ocorre quando o resultado depende da ordem de acesso das threads a um estado compartilhado. Evita-se compartilhando o mínimo, usando imutabilidade, synchronized, Locks, Atomics ou coleções concorrentes.',
    rubrica: ['Definiu condição de corrida', 'Citou estado compartilhado', 'Citou uma solução'],
  },
  resumo: [
    'Use pools e CompletableFuture.',
    'contador++ não é atômico.',
    'Evite estado compartilhado.',
    'Threads virtuais no Java 21.',
  ],
  cards: [
    ['Pool?', 'ExecutorService.'],
    ['Contador seguro?', 'AtomicInteger.'],
    ['Travar?', 'Deadlock.'],
    ['Assíncrono?', 'CompletableFuture.'],
  ],
  conexoes: {
    disciplinas: [
      'Python: asyncio e threads.',
      'Infraestrutura e Servidores: escalabilidade.',
      'Sistemas Operacionais: processos e threads.',
    ],
    profissional: 'Servidores Java atendem milhares de requisições em paralelo.',
  },
  extra: {
    contexto:
      'Servidores atendem milhares de pessoas ao mesmo tempo. Concorrência permite fazer várias coisas "juntas", mas é fonte de bugs difíceis: dados corrompidos, travamentos, resultados que mudam a cada execução.',
    fundamentos:
      '**Threads**\n- `Thread` e `Runnable`: `new Thread(() -> ...).start();` (`start`, **não** `run`).\n- **Executors:** `ExecutorService pool = Executors.newFixedThreadPool(4);` reaproveita threads; `pool.submit(...)`; **sempre** `shutdown()`.\n- **Virtual threads (Java 21):** milhares de threads leves para tarefas de I/O.\n\n**O problema: estado compartilhado**\n`contador++` não é atômico (ler, somar, gravar): duas threads podem se sobrepor e perder incrementos (**condição de corrida**).\n\n**Ferramentas**\n- **`synchronized`:** só uma thread por vez no bloco/método.\n- **`AtomicInteger`:** operações atômicas sem travas explícitas.\n- **`ConcurrentHashMap`**, `CopyOnWriteArrayList`: coleções seguras.\n- **`volatile`:** garante visibilidade entre threads (não atomicidade).\n- **Locks** (`ReentrantLock`) para controle fino.\n\n**CompletableFuture:** compõe tarefas assíncronas (`supplyAsync`, `thenApply`, `thenCombine`).\n\n**Riscos:** **deadlock** (threads esperando uma à outra), **starvation**, memória visível desatualizada.\n\n**Regras:** prefira **imutabilidade**, evite compartilhar estado, use coleções e executores do `java.util.concurrent` em vez de threads manuais.',
    casos:
      '**Caso 1 — contador perdendo valores.**\nDuas threads fazendo `contador++` 1.000 vezes terminam com menos de 2.000. Com `AtomicInteger.incrementAndGet()`, fica correto.\n\n**Caso 2 — baixar 10 arquivos.**\nUm pool de 4 threads baixa em paralelo e junta os resultados com `Future`.\n\n**Caso 3 — deadlock.**\nA trava A e a B pedidas em ordens diferentes por duas threads. Defina uma **ordem única** de aquisição.',
  },
});
