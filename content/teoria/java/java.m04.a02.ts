import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m04.a02',
  resumo:
    'Java profissional: threads, Runnable, ExecutorService, Future, CompletableFuture, sincronização, volatile, locks, coleções concorrentes, atômicos, condições de corrida, deadlocks e threads virtuais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Várias tarefas ao mesmo tempo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Concorrência** é executar várias tarefas de modo que elas **progridam em paralelo** (ou intercaladas): atender muitos usuários ao mesmo tempo, baixar arquivos sem travar a tela, processar lotes aproveitando vários núcleos. Em Java, cada tarefa roda em uma **thread**. O poder vem com um risco: threads compartilham memória, e acessos simultâneos mal coordenados geram erros difíceis de reproduzir.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **cozinha com vários cozinheiros** (threads) compartilhando a mesma bancada e os mesmos ingredientes. Se dois pegam o último ovo ao mesmo tempo, algo dá errado; por isso há regras de **quem usa o quê e quando**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Thread', 'linha de execução dentro do programa'],
                ['Concorrência', 'várias tarefas em andamento (podem alternar em um núcleo)'],
                ['Paralelismo', 'tarefas realmente simultâneas em vários núcleos'],
                ['Condição de corrida', 'resultado depende da ordem imprevisível das threads'],
                ['Seção crítica', 'trecho que só uma thread pode executar por vez'],
                ['Deadlock', 'threads esperando umas pelas outras para sempre'],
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
          titulo: 'Criando e executando tarefas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.util.concurrent.*;\n\n// forma direta (pouco usada em produção)\nThread t = new Thread(() -> System.out.println("em outra thread"));\nt.start();\nt.join();\n\n// forma recomendada: pool de threads\nExecutorService pool = Executors.newFixedThreadPool(4);\nFuture<Integer> futuro = pool.submit(() -> {\n    Thread.sleep(500);\n    return 42;\n});\nint resultado = futuro.get();               // espera pelo resultado\npool.shutdown();                            // sempre encerre o pool',
              legenda:
                'O `ExecutorService` reaproveita um número limitado de threads, evitando criar uma por tarefa.',
            },
          ],
        },
        {
          titulo: 'CompletableFuture: encadear tarefas assíncronas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'CompletableFuture<String> pedido =\n    CompletableFuture.supplyAsync(() -> buscarCliente("123"))\n        .thenApply(cliente -> cliente.nome())\n        .thenCombine(CompletableFuture.supplyAsync(() -> buscarSaldo("123")),\n                     (nome, saldo) -> nome + " tem R$ " + saldo)\n        .exceptionally(ex -> "Falha: " + ex.getMessage());\n\nSystem.out.println(pedido.join());',
              legenda:
                'Duas buscas independentes rodam **ao mesmo tempo** e são combinadas ao final.',
            },
          ],
        },
        {
          titulo: 'Sincronização e atômicos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'class Contador {\n    private int valor;\n    public synchronized void incrementar() { valor++; }   // só uma thread por vez\n    public synchronized int get() { return valor; }\n}\n\nvar atomico = new java.util.concurrent.atomic.AtomicInteger();\natomico.incrementAndGet();                                   // operação atômica, sem lock\n\nvar mapa = new ConcurrentHashMap<String, Integer>();\nmapa.merge("acessos", 1, Integer::sum);                      // atualização segura\n\nvar lock = new java.util.concurrent.locks.ReentrantLock();\nlock.lock();\ntry { /* seção crítica */ } finally { lock.unlock(); }       // unlock SEMPRE no finally',
              legenda:
                '`valor++` parece uma operação só, mas são três (ler, somar, gravar): sem sincronização, duas threads podem perder uma atualização.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Quando usar'],
              linhas: [
                ['`synchronized`', 'proteção simples de um bloco ou método'],
                ['`Lock` / `ReentrantLock`', 'mais controle (tempo limite, tentativas)'],
                [
                  '`volatile`',
                  'visibilidade de um campo simples entre threads (não torna operações atômicas)',
                ],
                ['`Atomic*`', 'contadores e flags sem lock'],
                [
                  '`ConcurrentHashMap`, `CopyOnWriteArrayList`',
                  'coleções seguras para várias threads',
                ],
                ['`Semaphore`, `CountDownLatch`', 'coordenação entre threads'],
              ],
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
          titulo: 'A condição de corrida em ação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'int[] contador = {0};\nvar pool = Executors.newFixedThreadPool(8);\nfor (int i = 0; i < 1000; i++) {\n    pool.submit(() -> { contador[0]++; });          // NÃO é seguro\n}\npool.shutdown();\npool.awaitTermination(5, TimeUnit.SECONDS);\nSystem.out.println(contador[0]);                    // costuma ser menor que 1000!\n\n// versão correta\nvar seguro = new java.util.concurrent.atomic.AtomicInteger();\n// ... pool.submit(seguro::incrementAndGet) ... -> sempre 1000',
              legenda:
                'O erro é **intermitente**: pode passar nos testes e falhar em produção sob carga.',
            },
          ],
        },
        {
          titulo: 'Processando um lote em paralelo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'List<String> arquivos = List.of("a.csv", "b.csv", "c.csv", "d.csv");\nvar pool = Executors.newFixedThreadPool(Runtime.getRuntime().availableProcessors());\ntry {\n    List<Future<Integer>> futuros = new ArrayList<>();\n    for (String arq : arquivos) {\n        futuros.add(pool.submit(() -> processar(arq)));      // cada arquivo em uma tarefa\n    }\n    int total = 0;\n    for (Future<Integer> f : futuros) total += f.get();\n    System.out.println("Total de linhas: " + total);\n} finally {\n    pool.shutdown();\n}',
              legenda:
                'Tarefas **independentes** (sem estado compartilhado) são o caso ideal para paralelizar.',
            },
          ],
        },
        {
          titulo: 'Roteiro para trabalhar com concorrência',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prefira não compartilhar estado',
                  texto: 'Objetos imutáveis e variáveis locais são seguros.',
                },
                {
                  titulo: 'Use abstrações de alto nível',
                  texto: '`ExecutorService`, `CompletableFuture`, coleções concorrentes.',
                },
                {
                  titulo: 'Se precisar compartilhar, proteja',
                  texto: '`synchronized`, `Lock` ou `Atomic*`.',
                },
                {
                  titulo: 'Evite bloquear com muitos locks',
                  texto: 'Sempre na mesma ordem, para evitar deadlock.',
                },
                {
                  titulo: 'Teste sob carga',
                  texto: 'Repita testes, use ferramentas e logs com identificação da thread.',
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
                'Servidores web atendem cada requisição em uma thread, e seu código precisa ser **seguro para uso concorrente** (beans do Spring, por exemplo, são compartilhados entre requisições). Rotinas em lote, integrações e filas usam pools e tarefas assíncronas. Muitos incidentes de produção ("só acontece de vez em quando", "sob carga") são problemas de concorrência. Conhecer os conceitos, mesmo sem escrever código de baixo nível, ajuda muito a revisar e a diagnosticar.',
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
                '**Estado mutável compartilhado sem proteção:** a causa número 1 de bugs de concorrência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`HashMap` e `ArrayList` usados por várias threads:** dados corrompidos. Use versões concorrentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deadlock:** A espera B e B espera A. Adquira locks sempre na mesma ordem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `shutdown()` do pool:** o programa não termina.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`Future.get()` sem tempo limite** em tarefa que pode travar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Engolir exceções** de tarefas assíncronas: elas só aparecem ao chamar `get()`/`join()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`synchronized` em tudo:** torna o programa lento e serializa o que poderia ser paralelo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mais threads não é sempre mais rápido:** trocar de contexto custa, e tarefas que esperam I/O exigem outro dimensionamento do pool das que usam CPU.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um serviço de geração de números de protocolo usava um contador comum e, em horários de pico, gerou números **repetidos**. O problema só aparecia sob carga. A correção foi usar `AtomicLong` (ou sequência do banco), e um teste que dispara milhares de chamadas em várias threads e verifica que todos os números são únicos. Sem o teste de concorrência, o erro voltaria na próxima refatoração.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o modelo de memória e as threads virtuais',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **modelo de memória do Java** define quando uma escrita de uma thread se torna **visível** para outra: sem `synchronized`, `volatile` ou outra sincronização, uma thread pode ler um valor antigo guardado em cache de núcleo ou reordenado pelo compilador. As operações de sincronização criam relações *happens-before* que garantem a visibilidade. Desde o Java 21, **threads virtuais** (`Executors.newVirtualThreadPerTaskExecutor()`) permitem criar milhares de threads leves, gerenciadas pela JVM, ideais para tarefas que esperam muito I/O (chamadas de rede, banco), sem exigir o estilo assíncrono mais complexo. O cuidado com estado compartilhado continua o mesmo.',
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
                ['Thread', 'linha de execução'],
                ['`ExecutorService`', 'pool de threads reaproveitadas'],
                ['`CompletableFuture`', 'tarefas assíncronas encadeadas'],
                ['Condição de corrida', 'estado compartilhado sem proteção'],
                ['`Atomic*` / concorrentes', 'alternativas seguras'],
                ['Deadlock', 'espera circular; ordene os locks'],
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
                  'O que é uma condição de corrida?',
                  'quando o resultado depende da ordem imprevisível de threads acessando o mesmo estado',
                ],
                [
                  'Por que `contador++` não é seguro?',
                  'são três operações (ler, somar, gravar) que podem se intercalar',
                ],
                [
                  'Para que serve o `ExecutorService`?',
                  'executar tarefas em um pool de threads reutilizadas',
                ],
                ['O que é um deadlock?', 'threads esperando umas pelas outras indefinidamente'],
                ['Qual o benefício das threads virtuais?', 'muitas tarefas leves, ideais para I/O'],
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
                'Próxima aula: **JVM, memória e coleta de lixo**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
