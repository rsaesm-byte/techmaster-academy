import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m04.a02',
  resumo:
    'C++ concorrência: threads, join, jthread, corrida de dados, mutex, lock_guard, scoped_lock, deadlock, condition_variable, atomic, future, promise e async, tarefas, tempo de vida das variáveis, ThreadSanitizer e desempenho com vários núcleos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazer várias coisas ao mesmo tempo, sem se atrapalhar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Processadores modernos têm **vários núcleos**. A **concorrência** permite que um programa execute **várias tarefas simultaneamente**: processar arquivos em paralelo, manter a interface responsiva, atender muitos clientes. O C++ (desde o C++11) tem **threads, travas e operações atômicas** na biblioteca padrão. O grande perigo é a **corrida de dados** (*data race*): duas threads acessando a mesma variável ao mesmo tempo, com pelo menos uma escrevendo. Isso é **comportamento indefinido**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine **duas pessoas editando a mesma planilha ao mesmo tempo, sem avisar uma à outra**: ambas leem "saldo 100", uma subtrai 30, outra subtrai 20, e cada uma grava o seu resultado ("70" e "80"). O saldo correto seria 50. Uma **trava** (*mutex*) é a regra "só edita quem estiver com a chave"; um valor **atômico** é uma célula que só aceita operações **indivisíveis**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Para quê'],
              linhas: [
                [
                  '`std::thread` / `std::jthread`',
                  'executar uma função em outra thread (jthread junta-se sozinha, C++20)',
                ],
                [
                  '`std::mutex` + `lock_guard`/`scoped_lock`',
                  'exclusão mútua: só uma thread na região crítica',
                ],
                [
                  '`std::atomic<T>`',
                  'operações indivisíveis em variáveis simples (contadores, flags)',
                ],
                ['`std::condition_variable`', 'esperar até que uma condição seja verdadeira'],
                [
                  '`std::async` / `std::future` / `std::promise`',
                  'tarefas que devolvem resultado (ou exceção)',
                ],
                ['`thread_local`', 'uma cópia da variável por thread'],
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
          titulo: 'Criando threads e o problema da corrida',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <iostream>\n#include <thread>\n#include <vector>\n\nint contador = 0;                           // compartilhado, SEM proteção\n\nvoid incrementar() {\n    for (int i = 0; i < 100000; ++i) ++contador;     // não é atômico: ler, somar, gravar\n}\n\nint main() {\n    std::thread a(incrementar), b(incrementar);\n    a.join(); b.join();                      // espera as duas terminarem\n    std::cout << contador << "\\n";           // esperado: 200000; real: ≤ 200000, e MUDA a cada execução\n}',
              legenda:
                '`++contador` são **três passos** (ler, somar, gravar); as threads se intercalam e **perdem incrementos**. Além do resultado errado, é comportamento indefinido pelo padrão. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Três correções',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <atomic>\n#include <mutex>\n\n// 1) atômico: indivisível e sem trava (bom para contadores simples)\nstd::atomic<int> contador_atomico{0};\nvoid inc_a() { for (int i = 0; i < 100000; ++i) contador_atomico.fetch_add(1, std::memory_order_relaxed); }\n\n// 2) mutex: protege uma região com várias operações\nstd::mutex m;\nint contador_m = 0;\nvoid inc_m() {\n    for (int i = 0; i < 100000; ++i) {\n        std::lock_guard<std::mutex> trava(m);        // trava; destrava ao sair do escopo\n        ++contador_m;\n    }\n}\n\n// 3) sem compartilhar: cada thread soma o seu e se combina no fim\nvoid inc_local(int& resultado) {\n    int local = 0;\n    for (int i = 0; i < 100000; ++i) ++local;\n    resultado = local;                                // cada thread escreve na SUA variável\n}',
              legenda:
                'A melhor sincronização é a **que não precisa existir**: dados **não compartilhados** (opção 3) são mais rápidos e simples. Resultado esperado nas opções 1 e 2: exatamente 200000. Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'Vantagem', 'Custo'],
              linhas: [
                ['atomic', 'simples, rápido', 'só para operações simples'],
                ['mutex', 'protege estruturas complexas', 'espera, risco de deadlock'],
                ['sem compartilhamento', 'melhor desempenho', 'exige combinar os resultados'],
              ],
            },
          ],
        },
        {
          titulo: 'Deadlock e como evitar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'std::mutex m1, m2;\n\nvoid t1() { std::lock_guard a(m1); std::lock_guard b(m2); /* ... */ }   // trava m1 depois m2\nvoid t2() { std::lock_guard a(m2); std::lock_guard b(m1); /* ... */ }   // trava m2 depois m1 → DEADLOCK possível\n\nvoid t_seguro() {\n    std::scoped_lock ambos(m1, m2);          // C++17: trava os dois de forma segura (sem deadlock)\n}',
              legenda:
                '**Deadlock**: cada thread espera a trava que a outra segura, e ninguém avança. Prevenções: **ordem fixa** de travas, `scoped_lock` para várias travas, **regiões críticas curtas**, **nunca chamar código desconhecido** com a trava segurada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Provável causa'],
              linhas: [
                ['Resultado errado e variável', 'corrida de dados'],
                ['Programa "trava" sem consumir CPU', 'deadlock'],
                ['Programa trava consumindo CPU', 'espera ativa (livelock) ou laço infinito'],
                ['Falha só em produção', 'temporização diferente (condições de corrida)'],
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
          titulo: 'Tarefas com async e future',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                "#include <future>\n#include <numeric>\n#include <vector>\n\nlong long somar(const std::vector<int>& v, std::size_t ini, std::size_t fim) {\n    return std::accumulate(v.begin() + ini, v.begin() + fim, 0LL);\n}\n\nint main() {\n    std::vector<int> v(1'000'000, 1);                  // um milhão de uns\n    auto meio = v.size() / 2;\n\n    auto f1 = std::async(std::launch::async, somar, std::cref(v), 0, meio);\n    auto f2 = std::async(std::launch::async, somar, std::cref(v), meio, v.size());\n\n    long long total = f1.get() + f2.get();             // get() espera e devolve (ou relança a exceção)\n    // total == 1'000'000\n}",
              legenda:
                'Duas tarefas somam metades do vetor **sem compartilhar escrita** (só leitura). `get()` espera o resultado e **propaga exceções** da tarefa. Sempre use `std::launch::async` para garantir execução em thread. Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Produtor e consumidor com condition_variable',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <condition_variable>\n#include <mutex>\n#include <queue>\n\nstd::mutex m;\nstd::condition_variable cv;\nstd::queue<int> fila;\nbool fim = false;\n\nvoid produtor() {\n    for (int i = 1; i <= 5; ++i) {\n        { std::lock_guard lk(m); fila.push(i); }\n        cv.notify_one();\n    }\n    { std::lock_guard lk(m); fim = true; }\n    cv.notify_all();\n}\n\nvoid consumidor() {\n    std::unique_lock lk(m);\n    while (true) {\n        cv.wait(lk, [] { return !fila.empty() || fim; });   // espera COM predicado\n        while (!fila.empty()) { int x = fila.front(); fila.pop(); /* processa x */ }\n        if (fim) break;\n    }\n}',
              legenda:
                'Sempre use `wait` **com predicado** (a condição pode ser acordada **falsamente**, e a notificação pode ocorrer antes da espera). Exemplo não compilado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para escrever código concorrente seguro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prefira não compartilhar',
                  texto: 'Divida os dados; combine os resultados no fim.',
                },
                {
                  titulo: 'Se compartilhar, proteja',
                  texto: 'Mutex (várias operações) ou atomic (uma operação).',
                },
                {
                  titulo: 'Use RAII para travas',
                  texto: '`lock_guard`, `scoped_lock`, `unique_lock`.',
                },
                {
                  titulo: 'Mantenha regiões críticas curtas',
                  texto: 'Sem E/S nem chamadas desconhecidas dentro.',
                },
                { titulo: 'Defina a ordem das travas', texto: 'Ou use `scoped_lock`.' },
                {
                  titulo: 'Teste com ThreadSanitizer',
                  texto: '`-fsanitize=thread`; rode muitas vezes.',
                },
                { titulo: 'Meça', texto: 'Mais threads nem sempre significa mais velocidade.' },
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
                'Servidores, jogos, ferramentas de dados e interfaces usam concorrência o tempo todo. Em muitos projetos, os desenvolvedores usam **pools de threads**, **filas de tarefas** e bibliotecas como **Intel oneTBB**, **Boost.Asio** e, no C++26, **`std::execution`** (senders/receivers). Dominar os **fundamentos** (corrida, travas, atômicos) é pré-requisito para usar qualquer uma delas sem introduzir defeitos difíceis de reproduzir.',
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
                '**Esquecer o `join`:** destruir uma `std::thread` ainda "juntável" chama `std::terminate`. Prefira `std::jthread` (C++20).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`detach` sem cuidado:** a thread pode usar variáveis locais que já não existem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Passar referência a variável local** para uma thread que vive mais que ela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Travar sem destravar** (por `return` ou exceção): use RAII.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deadlock por ordem inconsistente de travas.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`volatile` como se fosse sincronização:** em C++ ele **não** serve para isso. Use `atomic`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Verificar-e-agir sem trava** (`if (!vazia) pop()`): outra thread pode esvaziar entre os dois passos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Testes passando não provam ausência de corridas.** Elas dependem de temporização. Use **ThreadSanitizer**, revise o código e mantenha o compartilhamento mínimo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API guardava estatísticas em um `std::map` global e várias threads de atendimento o atualizavam. Em carga baixa, tudo funcionava. Em carga alta, o serviço travava com falhas aparentemente aleatórias: inserções simultâneas em uma árvore **corrompiam sua estrutura interna**. O **TSan** apontou "data race" nas linhas exatas, e uma trava (`std::mutex`) ao redor das atualizações resolveu. Depois se trocou por contadores **por thread** combinados periodicamente, o que eliminou também a espera.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o modelo de memória e a visibilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nem o compilador nem o processador executam as instruções **na ordem escrita**: ambos as **reordenam** para ganhar velocidade, desde que o resultado visto por **uma** thread seja o mesmo. Em várias threads, isso significa que uma thread pode **ver as escritas de outra em ordem diferente** (ou nunca). O **modelo de memória** do C++11 define quando há garantias: operações em `atomic` e travas criam relações **"acontece antes"** (*happens-before*) entre threads. Os `memory_order` (`relaxed`, `acquire`, `release`, `seq_cst`) permitem ajustar o nível de garantia; o padrão `seq_cst` é o mais seguro e o mais simples. Há ainda o **falso compartilhamento** (*false sharing*): variáveis independentes que ficam na **mesma linha de cache** (cerca de 64 bytes) e fazem os núcleos "brigarem" por ela, derrubando o desempenho; a solução é **alinhar** (`alignas(64)`) ou agrupar dados por thread. Programas escaláveis costumam ser **sem trava** ou com **travas de granularidade fina**, mas são muito mais difíceis de acertar.',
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
                ['Corrida de dados', 'acesso simultâneo com escrita: UB'],
                ['mutex + lock_guard', 'região crítica com RAII'],
                ['atomic', 'operação indivisível simples'],
                ['Deadlock', 'ordem das travas; scoped_lock'],
                ['async/future', 'tarefas com resultado'],
                ['TSan', 'detecta corridas'],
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
                  'O que é uma corrida de dados?',
                  'dois acessos simultâneos à mesma variável por threads diferentes, com pelo menos uma escrita, sem sincronização',
                ],
                [
                  'Para que serve o lock_guard?',
                  'travar um mutex e destravar automaticamente ao sair do escopo',
                ],
                [
                  'O que é deadlock?',
                  'threads esperando umas pelas travas das outras, sem avançar',
                ],
                ['Por que usar jthread?', 'porque ele se junta automaticamente na destruição'],
                [
                  'Por que a condition_variable usa predicado no wait?',
                  'para tratar acordadas falsas e notificações que chegam antes da espera',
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
                'Próxima aula: **C++ profissional: CMake e organização de projetos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
