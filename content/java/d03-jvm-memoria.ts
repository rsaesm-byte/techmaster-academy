import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const jv18 = montar({
  id: 'java.m04.a03',
  titulo: 'Java profissional: JVM, memória e coleta de lixo',
  objetivo:
    'Entender pilha e heap, o coletor de lixo e boas práticas para evitar vazamentos de memória.',
  pre: ['java.m04.a02'],
  min: 30,
  diag: mc(
    'Onde ficam os objetos criados com new?',
    'No heap',
    [
      [
        'Na pilha de cada thread, junto com as variáveis locais',
        'A pilha guarda referências, e não os objetos.',
      ],
      ['No arquivo .class, junto com o bytecode', 'O .class guarda o código.'],
    ],
    'A pilha guarda referências e variáveis locais.',
    0,
  ),
  simples: {
    titulo: 'Por dentro da máquina virtual',
    texto:
      '**Áreas de memória:**\n- **Pilha (stack):** uma por thread; guarda variáveis locais e **referências**; chamadas de método empilham quadros.\n- **Heap:** compartilhado; guarda **objetos**.\n- **Metaspace:** metadados das classes.\n\n**Coletor de lixo (GC):** libera automaticamente objetos **sem referências**. Você não chama `free`.\n\n**Vazamentos de memória:** objetos ainda referenciados sem necessidade (listas estáticas que crescem, caches sem limite, listeners não removidos).\n\n**Ferramentas:** `jconsole`, **VisualVM**, `jcmd`, `-Xmx` (heap máxima) e `-Xlog:gc`.\n\n**Boas práticas:**\n- Escopo pequeno e variáveis locais.\n- Caches com **limite** e expiração.\n- Feche recursos com try-with-resources.\n- Evite criar objetos em laços quentes sem necessidade.\n\n**Erros:** `OutOfMemoryError` (heap cheia) e `StackOverflowError` (recursão profunda).',
    essencial:
      'A pilha guarda referências e locais; o heap guarda objetos; o GC libera o que não tem referência. Cuide dos vazamentos.',
    guiado:
      'Diagnóstico:\n1. Meça com VisualVM.\n2. Ache quem retém objetos.\n3. Limite caches.\n4. Reduza a retenção.',
    tecnico:
      'Coletores modernos (**G1**, **ZGC**, **Shenandoah**) equilibram **pausa** e **vazão**. Geracional: objetos novos (young) morrem cedo, e os antigos (old) são coletados com menos frequência. **Referências fracas** (`WeakReference`) não impedem a coleta. O **JIT** otimiza trechos quentes. Ajustar o GC sem medir costuma piorar o desempenho.',
  },
  analogia: {
    titulo: 'Armazém com faxineiro',
    texto:
      'O faxineiro (GC) retira o que ninguém reivindica mais. Se alguém guarda etiquetas de coisas inúteis, o faxineiro não as joga fora: isso é um vazamento.',
    limites: 'O faxineiro humano decide pelo olho; o GC segue as referências.',
  },
  demo: {
    titulo: 'Cache com limite',
    instrucoes:
      'Em JS, um cache que descarta o mais antigo ao passar do limite, para não vazar memória.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: LinkedHashMap com removeEldestEntry\nconst cache = new Map();\nfunction guardar(k, v, max = 2) {\n  cache.set(k, v);\n  if (cache.size > max) cache.delete(cache.keys().next().value);\n}\nguardar("a", 1); guardar("b", 2); guardar("c", 3);\nconsole.log([...cache.keys()]);',
    },
  },
  tecnica: {
    titulo: 'Memória',
    texto:
      '- Stack: locais e referências.\n- Heap: objetos.\n- GC: libera sem referências.\n- OOM: heap cheia.',
  },
  diagrama: {
    titulo: 'Vida de um objeto',
    nos: [
      { forma: 'inicio', texto: 'new cria o objeto no heap' },
      { forma: 'passo', texto: 'Referências o mantêm vivo' },
      { forma: 'passo', texto: 'Sem referências: elegível para coleta' },
      { forma: 'fim', texto: 'O GC libera a memória' },
    ],
    descricao: 'A coleta é automática.',
  },
  exemplo: {
    titulo: 'Vazamento clássico',
    codigo: {
      linguagem: 'java',
      fonte:
        'static List<Object> cache = new ArrayList<>();\n\nvoid processar(Object o) {\n    cache.add(o);   // nunca remove\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Lista estática vive até o fim do programa.' },
      { linha: 4, texto: 'Os objetos nunca saem: vazamento.' },
    ],
  },
  guiado: [
    prever(
      'O que causa StackOverflowError?',
      'int f(int n) { return f(n + 1); }',
      ['recursão infinita', 'recursao infinita', 'recursão sem caso base'],
      'Sem caso base, a pilha estoura.',
      [],
      [],
      'java',
    ),
    mc(
      'O que o coletor de lixo libera?',
      'Objetos que não têm mais referências alcançáveis',
      [
        ['Todos os objetos criados há mais de um minuto', 'Idade não decide.'],
        ['As classes do bytecode carregadas pela JVM', 'Isso é o metaspace.'],
      ],
      'Alcançabilidade decide.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é um vazamento de memória em Java?',
      'Objetos que ainda têm referências, mas não são mais usados',
      ['objetos retidos sem uso', 'referências desnecessárias'],
      'O GC não coleta o que ainda é alcançável.',
      [],
      [],
      'java',
    ),
    mc(
      'Qual é uma boa prática para caches?',
      'Definir um limite e uma política de expiração',
      [
        ['Deixar o cache crescer livremente para ganhar velocidade', 'Pode esgotar a memória.'],
        ['Guardar tudo em atributos estáticos sem remover', 'Causa vazamentos.'],
      ],
      'Cache limitado.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de vida de um objeto Java.',
    [
      'Criação com new no heap',
      'Uso por meio de referências',
      'Perda das referências alcançáveis',
      'Coleta pelo garbage collector',
    ],
    'Criar, usar, soltar e coletar.',
  ),
  rec: [
    associar(
      'Associe a área ao conteúdo.',
      [
        ['Stack', 'Variáveis locais e referências'],
        ['Heap', 'Objetos'],
        ['GC', 'Libera objetos inalcançáveis'],
        ['-Xmx', 'Tamanho máximo do heap'],
      ],
      'Memória da JVM.',
    ),
    completar(
      'Complete: erro de heap cheia.',
      'java.lang.___Error: Java heap space',
      [{ aceitas: ['OutOfMemory'], feedback: 'Falta de memória no heap.' }],
      'Procure vazamentos.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre pilha e heap e o papel do GC.',
    modelo:
      'A pilha guarda variáveis locais e referências de cada thread, e o heap guarda os objetos. O coletor de lixo libera os objetos que não são mais alcançáveis, mas não resolve vazamentos causados por referências mantidas sem necessidade.',
    rubrica: ['Diferenciou pilha e heap', 'Explicou o GC', 'Citou vazamento'],
  },
  resumo: [
    'Pilha: locais e referências; heap: objetos.',
    'O GC libera objetos inalcançáveis.',
    'Vazamentos: referências desnecessárias.',
    'Meça antes de ajustar o GC.',
  ],
  cards: [
    ['Onde ficam objetos?', 'Heap.'],
    ['Quem libera?', 'GC.'],
    ['Erro do heap?', 'OutOfMemoryError.'],
    ['Ferramenta?', 'VisualVM.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: memória.',
      'Infraestrutura e Servidores: dimensionar memória.',
      'Python: coleta de lixo também.',
    ],
    profissional: 'Entender a memória é essencial para diagnosticar lentidão e quedas em produção.',
  },
  extra: {
    contexto:
      'Quando um sistema Java "come memória" ou dá `OutOfMemoryError`, entender como a JVM organiza a memória e coleta lixo permite diagnosticar em vez de apenas aumentar a máquina.',
    fundamentos:
      '**Áreas de memória**\n- **Heap:** onde ficam **os objetos** (`new`). Dividida em **jovem** (objetos recentes) e **antiga** (os que sobrevivem).\n- **Stack (pilha):** uma por thread; guarda chamadas de método, variáveis locais e referências.\n- **Metaspace:** metadados das classes.\n\n**Coleta de lixo (GC)**\nRemove automaticamente objetos **inalcançáveis** (sem referência).\n- **Geracional:** a maioria dos objetos morre jovem; coleta frequente e barata na jovem, mais rara na antiga.\n- **Pausas (stop-the-world):** a aplicação para brevemente durante a coleta.\n- **Coletores:** **G1** (padrão), **ZGC** e **Shenandoah** (pausas muito curtas).\n\n**Problemas comuns**\n1. **Vazamento de memória:** objetos que continuam referenciados sem necessidade (caches sem limite, listeners, `static` coleções).\n2. **`OutOfMemoryError`:** heap cheio.\n3. **Pausas longas** do GC.\n\n**Ajustes:** `-Xms`, `-Xmx` (tamanho do heap), `-XX:+UseG1GC`.\n\n**Ferramentas:** `jcmd`, `jstat`, `jmap`, **VisualVM**, **JFR (Java Flight Recorder)**, heap dump com Eclipse MAT.\n\n**Boas práticas:** evite criar objetos desnecessários em laços, limite caches e **meça antes de otimizar**.',
    casos:
      '**Caso 1 — memória só sobe.**\nUm `static Map` guarda dados sem nunca remover. O heap dump mostra milhões de entradas: vazamento lógico. Usar cache com limite resolve.\n\n**Caso 2 — travadas periódicas.**\nLogs de GC mostram pausas de 2 s na geração antiga. Ajustar o heap ou trocar para G1/ZGC reduz.\n\n**Caso 3 — `StackOverflowError`.**\nRecursão sem caso base esgota a pilha, diferente do `OutOfMemoryError` do heap.',
  },
});
