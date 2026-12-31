import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m04.a03',
  resumo:
    'Java profissional: arquitetura da JVM, class loaders, heap e stack, gerações, coletores de lixo, tuning básico, vazamentos de memória, ferramentas de diagnóstico, JIT e boas práticas de desempenho.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por dentro da máquina virtual',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **JVM** executa seu programa e cuida de tarefas que em outras linguagens são suas: **carregar classes**, **alocar e liberar memória** (coletor de lixo) e **otimizar o código em tempo de execução** (JIT). Entender o básico dessas peças ajuda a diagnosticar lentidão, erros de memória (`OutOfMemoryError`) e a configurar corretamente aplicações em servidores.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A JVM é um **gerente de restaurante** que cuida da cozinha para você: arruma os utensílios (classes), limpa as mesas (coleta de lixo) e aprende quais pratos saem mais para deixá-los prontos mais rápido (JIT).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Código (.java) --javac--> bytecode (.class)\n                              |\n                       [Carregador de classes]\n                              |\n        +---------------------+----------------------+\n        | Áreas de memória                             |\n        |  Heap  (objetos; dividido em gerações)       |\n        |  Stack (uma por thread: chamadas e locais)   |\n        |  Metaspace (metadados das classes)           |\n        +---------------------+----------------------+\n                              |\n              [Interpretador + compilador JIT] --> código de máquina',
              legenda: 'Cada thread tem a **própria pilha**; o **heap** é compartilhado.',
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
          titulo: 'Heap, stack e metaspace',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Área', 'O que guarda', 'Erro típico quando acaba'],
              linhas: [
                ['Heap', 'todos os **objetos** e arrays', '`OutOfMemoryError: Java heap space`'],
                [
                  'Stack (por thread)',
                  'quadros de chamada: variáveis locais e referências',
                  '`StackOverflowError` (recursão infinita)',
                ],
                [
                  'Metaspace',
                  'metadados das classes carregadas',
                  '`OutOfMemoryError: Metaspace` (vazamento de class loaders)',
                ],
                [
                  'Memória nativa / direta',
                  'buffers fora do heap, threads',
                  '`OutOfMemoryError: unable to create native thread`',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Coleta de lixo (GC)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **coletor de lixo** remove automaticamente os objetos **inalcançáveis**: aqueles que nenhuma referência ativa (variável local, campo estático, outra thread) consegue alcançar. A maioria dos objetos morre jovem, então o heap é dividido em **gerações**: a **jovem** (coletada com frequência, de forma rápida) e a **antiga** (objetos que sobreviveram, coletada menos vezes e de forma mais custosa).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Coletor', 'Característica', 'Quando'],
              linhas: [
                ['Serial', 'uma thread, simples', 'aplicações pequenas, contêineres minúsculos'],
                ['Parallel', 'vários núcleos, foco em vazão', 'processamento em lote'],
                ['G1 (padrão)', 'equilibra vazão e pausas curtas', 'a maioria dos servidores'],
                [
                  'ZGC / Shenandoah',
                  'pausas muito curtas, heaps grandes',
                  'sistemas sensíveis à latência',
                ],
              ],
              legenda:
                'Pausas do GC ("stop-the-world") param a aplicação por instantes; os coletores modernos reduzem isso a milissegundos.',
            },
          ],
        },
        {
          titulo: 'Parâmetros mais usados',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'java -Xms512m -Xmx2g -jar app.jar          # heap inicial 512 MB, máximo 2 GB\njava -XX:+UseG1GC -jar app.jar             # escolhe o coletor\njava -Xlog:gc -jar app.jar                 # registra o que o GC faz\njava -XX:+HeapDumpOnOutOfMemoryError -XX:HeapDumpPath=/tmp -jar app.jar   # salva o heap ao estourar',
              legenda:
                'Em contêineres, o Java moderno respeita os limites de memória do contêiner, mas confirme com `-XX:MaxRAMPercentage`.',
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
          titulo: 'Um vazamento de memória clássico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Cache {\n    private static final java.util.Map<String, byte[]> CACHE = new java.util.HashMap<>();\n\n    public static byte[] obter(String chave) {\n        return CACHE.computeIfAbsent(chave, k -> new byte[1_000_000]);   // nunca remove!\n    }\n}\n// com chaves diferentes a cada requisição, o mapa cresce sem parar -> OutOfMemoryError',
              legenda:
                'O GC não coleta objetos ainda **referenciados**: um cache sem limite é um vazamento disfarçado.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                '// correção: limite de tamanho e expiração (ex.: Caffeine) ou LinkedHashMap com limite\nvar cache = new java.util.LinkedHashMap<String, byte[]>(16, 0.75f, true) {\n    @Override protected boolean removeEldestEntry(java.util.Map.Entry<String, byte[]> e) {\n        return size() > 100;                       // mantém no máximo 100 itens\n    }\n};',
              legenda: 'Todo cache precisa de **política de remoção**.',
            },
          ],
        },
        {
          titulo: 'Ferramentas de diagnóstico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Uso'],
              linhas: [
                ['`jps` / `jcmd`', 'listar processos Java e enviar comandos'],
                [
                  '`jstack <pid>`',
                  'ver o que cada thread está fazendo (achar deadlocks e travamentos)',
                ],
                ['`jmap -dump` / dump automático', 'salvar o heap para análise'],
                ['Eclipse MAT / VisualVM', 'analisar o heap e achar quem retém a memória'],
                ['JDK Flight Recorder (JFR) + JMC', 'gravar eventos de baixo custo em produção'],
                ['logs do GC (`-Xlog:gc`)', 'pausas, frequência e uso do heap'],
              ],
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Reproduza ou colete',
                  texto: 'Logs de GC, dump de heap e de threads no momento do problema.',
                },
                {
                  titulo: 'Descubra se é memória, CPU ou espera',
                  texto: 'Cada um tem diagnóstico diferente.',
                },
                {
                  titulo: 'Encontre quem retém os objetos',
                  texto: 'O analisador de heap mostra o caminho até a raiz.',
                },
                {
                  titulo: 'Corrija a causa',
                  texto: 'Limite o cache, feche recursos, ajuste a lógica.',
                },
                {
                  titulo: 'Só então ajuste parâmetros',
                  texto: 'Aumentar o heap esconde o sintoma, não resolve o vazamento.',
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
                'Quem opera aplicações Java em produção (inclusive no suporte e na infraestrutura) vê sintomas como "o sistema ficou lento de tarde", "reiniciamos e voltou", "OutOfMemoryError nos logs". Saber ler um log de GC, tirar um *thread dump* e distinguir "falta de memória" de "vazamento" muda a conversa com o time de desenvolvimento: em vez de "está lento", você entrega evidência para a investigação.',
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
                '**Aumentar `-Xmx` a cada problema:** só adia o `OutOfMemoryError` de um vazamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Chamar `System.gc()`** achando que ajuda: o coletor decide melhor sozinho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Campos `static` que acumulam dados** (listas, mapas, caches sem limite).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de fechar recursos** (conexões, streams): consomem memória nativa e descritores.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Listeners e callbacks registrados e nunca removidos.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`ThreadLocal` em pools** sem limpeza: os dados ficam presos às threads.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Otimizar sem medir:** ajustar parâmetros "por palpite" costuma piorar.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Heap grande demais** para o contêiner leva o sistema a matar o processo (`OOMKilled`) antes de a JVM reclamar. Deixe margem para metaspace, threads e memória nativa.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma aplicação reiniciava todo dia às 17h com `OutOfMemoryError`. O dump do heap mostrou 70% da memória em uma lista estática de objetos de sessão que **nunca era limpa**. A correção foi remover o objeto da lista ao encerrar a sessão e limitar o tamanho. O aumento do heap, tentado antes, só adiou o reinício de 17h para 19h. Medir, ver o dump e achar quem **retém** os objetos resolveu o que três ajustes de parâmetros não resolveram.',
            },
          ],
        },
        {
          titulo: 'Por dentro: JIT e aquecimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A JVM começa interpretando o bytecode e, ao detectar métodos "quentes", os compila em código de máquina, em níveis crescentes de otimização (compiladores C1 e C2), usando informações coletadas na execução (por exemplo, quais tipos realmente aparecem em um ponto do código, o que permite *inlining* agressivo). Por isso o desempenho **melhora com o tempo** (aquecimento ou *warm-up*) e testes de desempenho precisam ignorar os primeiros momentos. Para quem precisa de **inicialização rápida** (funções sob demanda, ferramentas de linha de comando), existem alternativas como a compilação antecipada com **GraalVM Native Image**, que troca flexibilidade por tempo de partida e uso de memória menores.',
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
                ['Heap', 'objetos; coletado pelo GC'],
                ['Stack', 'chamadas e locais por thread'],
                ['GC', 'remove objetos inalcançáveis'],
                ['Vazamento', 'objetos ainda referenciados sem uso'],
                ['Diagnóstico', 'logs de GC, thread dump, heap dump'],
                ['JIT', 'otimiza o código quente em execução'],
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
                  'O que o GC coleta?',
                  'objetos que não são mais alcançáveis por nenhuma referência',
                ],
                [
                  'Qual a diferença entre heap e stack?',
                  'heap guarda objetos compartilhados; a stack guarda chamadas e locais de cada thread',
                ],
                [
                  'O que é um vazamento de memória em Java?',
                  'objetos desnecessários ainda referenciados, impedindo a coleta',
                ],
                [
                  'Para que serve um thread dump?',
                  'ver o que cada thread está fazendo, achando travamentos',
                ],
                [
                  'Por que aumentar o heap não resolve vazamento?',
                  'só adia o erro, a causa continua',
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
                'Próxima aula: **APIs REST com Spring Boot**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
