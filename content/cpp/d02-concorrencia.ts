import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx17 = montar({
  id: 'cpp.m04.a02',
  titulo: 'C++ profissional: concorrência',
  objetivo:
    'Usar threads, mutex, atomic e async para executar tarefas em paralelo sem condições de corrida.',
  pre: ['cpp.m04.a01'],
  min: 30,
  diag: mc(
    'O que é uma condição de corrida?',
    'Resultado que depende da ordem em que as threads executam',
    [
      [
        'Quando duas threads terminam exatamente ao mesmo tempo',
        'O problema é o acesso conflitante.',
      ],
      ['Quando o programa usa muitos núcleos do processador', 'Usar núcleos é desejável.'],
    ],
    'Acesso concorrente sem sincronização.',
    0,
  ),
  simples: {
    titulo: 'Várias tarefas ao mesmo tempo',
    texto:
      '```\n#include <thread>\n#include <mutex>\n#include <atomic>\n#include <future>\n\nstd::mutex m;\nint total = 0;\n\nvoid somar(int n) {\n    for (int i = 0; i < n; i++) {\n        std::lock_guard<std::mutex> trava(m);\n        total++;\n    }\n}\n\nstd::thread t1(somar, 1000), t2(somar, 1000);\nt1.join();\nt2.join();\n```\n\n- **std::thread** inicia uma thread; **join** espera.\n- **std::mutex** + **std::lock_guard** (RAII) protegem seções críticas.\n- **std::atomic<int>** faz operações indivisíveis sem trava.\n- **std::async / std::future** devolvem resultados:\n```\nauto f = std::async(std::launch::async, []{ return 21 * 2; });\nstd::cout << f.get();   // 42\n```\n- **std::jthread** (C++20) faz join automático.\n- **condition_variable** coordena threads (produtor e consumidor).\n\n**Perigos:** condição de corrida (**UB**), **deadlock** (trave em ordem diferente), **inanição**. Prefira **compartilhar o mínimo** e usar dados imutáveis.',
    essencial:
      'Threads executam em paralelo; mutex e atomic protegem o estado compartilhado, e futures devolvem resultados.',
    guiado:
      'Ao paralelizar:\n1. Divida em tarefas independentes.\n2. Evite estado compartilhado.\n3. Proteja o resto com mutex ou atomic.\n4. Teste com sanitizers.',
    tecnico:
      'O **modelo de memória** do C++ define a visibilidade entre threads; `std::atomic` oferece ordenações (`memory_order`). `std::scoped_lock` trava vários mutexes sem deadlock. **ThreadSanitizer (TSan)** detecta corridas. Muitas threads não aceleram tarefas de **E/S** nem de CPU além do número de núcleos. Os **algoritmos paralelos** (`std::execution::par`) e as bibliotecas como **TBB** simplificam o trabalho. **Coroutines** (C++20) modelam assincronia.',
  },
  analogia: {
    titulo: 'Caixas de supermercado',
    texto:
      'Cada caixa (thread) atende clientes. Se dois caixas mexem no mesmo cofre ao mesmo tempo, o troco se perde: é preciso uma regra de acesso (mutex).',
    limites: 'Caixas se veem; threads precisam de sincronização explícita.',
  },
  demo: {
    titulo: 'Dividindo o trabalho',
    instrucoes: 'Equivale a dividir uma lista para várias threads somarem.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: dividir a lista em blocos e somar cada um em uma thread\nfunction somasParciais(lista, n) {\n  const tam = Math.ceil(lista.length / n), r = [];\n  for (let i = 0; i < lista.length; i += tam) r.push(lista.slice(i, i + tam).reduce((s, x) => s + x, 0));\n  return r;\n}\nconsole.log(somasParciais([1, 2, 3, 4, 5, 6], 3));',
    },
  },
  tecnica: {
    titulo: 'Ferramentas',
    texto:
      '- std::thread e join.\n- std::mutex e lock_guard.\n- std::atomic.\n- std::async e future.',
  },
  diagrama: {
    titulo: 'Seção crítica',
    nos: [
      { forma: 'inicio', texto: 'Thread quer acessar o dado' },
      { forma: 'passo', texto: 'lock_guard trava o mutex' },
      { forma: 'passo', texto: 'Altera o dado sozinha' },
      { forma: 'fim', texto: 'Sai do escopo e destrava' },
    ],
    descricao: 'RAII destrava sempre.',
  },
  exemplo: {
    titulo: 'Contador protegido',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'std::mutex m;\nint total = 0;\n\nvoid somar() {\n    std::lock_guard<std::mutex> trava(m);\n    total++;\n}',
    },
    comentarios: [
      { linha: 5, texto: 'lock_guard trava ao ser criado.' },
      { linha: 6, texto: 'O incremento fica protegido.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'auto f = std::async(std::launch::async, []{ return 21 * 2; });\nstd::cout << f.get();',
      ['42'],
      'get espera e devolve o resultado.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que usar lock_guard em vez de lock e unlock manuais?',
      'Porque o destrutor destrava, mesmo em caso de exceção',
      [
        ['Porque lock e unlock manuais não existem no C++', 'Existem, mas são arriscados.'],
        ['Porque o lock_guard dispensa o uso de mutex', 'Ele usa um mutex.'],
      ],
      'RAII para travas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é um deadlock?',
      'Thread A espera B e B espera A.',
      ['threads esperando umas pelas outras', 'travamento mútuo', 'impasse'],
      'Nenhuma avança.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual ferramenta detecta condições de corrida?',
      'ThreadSanitizer (TSan)',
      [
        ['AddressSanitizer, que detecta acessos inválidos à memória', 'ASan foca em memória.'],
        ['O pré-processador, que expande as macros', 'Não detecta corridas.'],
      ],
      'Compile com -fsanitize=thread.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva somasParciais(lista, n): divida a lista em até n blocos consecutivos de tamanho ceil(len/n) e devolva a soma de cada bloco. Lista vazia devolve [].',
    'function somasParciais(lista, n) {\n  // seu código aqui\n}',
    'function somasParciais(lista, n) {\n  if (lista.length === 0) return [];\n  const tam = Math.ceil(lista.length / n);\n  const r = [];\n  for (let i = 0; i < lista.length; i += tam) r.push(lista.slice(i, i + tam).reduce((s, x) => s + x, 0));\n  return r;\n}',
    'somasParciais',
    [
      { argumentos: [[1, 2, 3, 4], 2], esperado: [3, 7] },
      { argumentos: [[1, 2, 3], 2], esperado: [3, 3] },
      { argumentos: [[], 2], esperado: [] },
      { argumentos: [[5], 3], esperado: [5] },
    ],
    ['Calcule o tamanho do bloco.', 'Some cada fatia.'],
    'Cada bloco poderia ser somado por uma thread.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['mutex', 'Exclusão mútua'],
        ['atomic', 'Operação indivisível'],
        ['future', 'Resultado de uma tarefa'],
        ['join', 'Espera a thread terminar'],
      ],
      'Concorrência.',
    ),
    completar(
      'Complete a espera da thread.',
      't1.___();',
      [{ aceitas: ['join'], feedback: 'Espera a thread terminar.' }],
      'Quatro letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique como evitar condições de corrida.',
    modelo:
      'Compartilhando o mínimo de estado, usando dados imutáveis ou por thread, e protegendo o restante com mutex e lock_guard ou com std::atomic, além de testar com o ThreadSanitizer.',
    rubrica: ['Citou o mínimo compartilhado', 'Citou mutex ou atomic', 'Citou o TSan'],
  },
  resumo: [
    'thread, mutex, atomic.',
    'lock_guard destrava sempre.',
    'Evite estado compartilhado.',
    'TSan acha corridas.',
  ],
  cards: [
    ['Travar?', 'mutex.'],
    ['Contador seguro?', 'atomic.'],
    ['Resultado?', 'future.'],
    ['Impasse?', 'Deadlock.'],
  ],
  conexoes: {
    disciplinas: [
      'Sistemas Operacionais: threads.',
      'Java: concorrência.',
      'Python: threads e processos.',
    ],
    profissional: 'Jogos, servidores e bancos de dados exploram vários núcleos com threads.',
  },
  extra: {
    contexto:
      'Processadores têm vários núcleos; programas concorrentes aproveitam isso, mas introduzem **condições de corrida**, difíceis de reproduzir e depurar. A regra: compartilhe o mínimo e proteja o que compartilha.',
    fundamentos:
      '**Threads:** `std::thread t(funcao, args); t.join();` (esperar terminar) ou `std::jthread` (C++20, faz `join` sozinho e aceita cancelamento).\n- Se uma `std::thread` é destruída sem `join`/`detach`, o programa termina.\n\n**Condição de corrida (data race):** duas threads acessam a mesma memória e ao menos uma escreve, sem sincronização: **comportamento indefinido**.\n\n**Soluções**\n- **`std::mutex`** com **`std::lock_guard`/`std::scoped_lock`** (RAII; nunca `lock()`/`unlock()` manual).\n- **`std::atomic<T>`:** operações indivisíveis em tipos simples (contadores).\n- **`std::condition_variable`:** esperar por uma condição.\n- **Evite** estado compartilhado: passe dados por valor ou por filas.\n\n**Alto nível:** `std::async` e `std::future` devolvem um resultado calculado em outra thread (`future.get()`).\n\n**Deadlock:** duas threads esperando travas uma da outra. Previna adquirindo travas **sempre na mesma ordem** ou usando `std::scoped_lock(m1, m2)`.\n\n**Desempenho:** criar threads custa; mais threads que núcleos não ajuda tarefas de CPU; paralelismo só compensa com trabalho suficiente.\n\n**Ferramenta:** **ThreadSanitizer** (`-fsanitize=thread`) detecta corridas.',
    casos:
      '**Caso 1 — contador.**\nVárias threads fazendo `++total` num `int` perdem incrementos. Use `std::atomic<int>` ou um mutex.\n\n**Caso 2 — trabalho em paralelo.**\nDividir um vetor em partes e somar cada uma com `std::async`, depois somar os resultados.\n\n**Caso 3 — deadlock.**\nA trava `a` depois `b` em uma thread e `b` depois `a` em outra pode travar para sempre. `std::scoped_lock(a, b)` evita.',
  },
});
