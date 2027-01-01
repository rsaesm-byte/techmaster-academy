import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'cpp.m03.a05',
  resumo:
    'C++ cópia e movimento: lvalue e rvalue, referências rvalue, std::move, construtor e atribuição de movimento, estado de objeto movido, noexcept, elisão de cópia, regra dos cinco, std::swap, passagem por valor e move, perfect forwarding e semântica de valor.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Copiar é caro; transferir, barato',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Copiar um `std::vector` de um milhão de elementos duplica **toda a memória**. Mas, se o objeto original é um **temporário** que vai desaparecer, copiar é desperdício: podemos **transferir** o conteúdo (apenas trocar alguns ponteiros). A **semântica de movimento** (C++11) permite isso. O compilador usa o movimento **automaticamente** para temporários (`return x;`, `f(g())`), e você o solicita para variáveis nomeadas com **`std::move`**. O objeto movido continua **válido**, porém em **estado não especificado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Copiar** é fazer uma **cópia do livro inteiro** na fotocopiadora. **Mover** é **entregar o livro** a outra pessoa: a cópia é instantânea, e você fica sem ele. Quando o original é um rascunho que seria descartado de qualquer jeito, mover é a escolha óbvia.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado', 'Exemplo'],
              linhas: [
                ['lvalue', 'tem nome e endereço; persiste', '`x`, `v[0]`'],
                ['rvalue', 'temporário, sem nome', '`x + 1`, `f()`, `std::string("a")`'],
                ['`T&`', 'referência a lvalue', '`void f(T& x)`'],
                ['`T&&`', 'referência a rvalue', '`void f(T&& x)`'],
                [
                  '`std::move(x)`',
                  '**converte** x em rvalue (não move nada por si)',
                  '`b = std::move(a);`',
                ],
                ['Construtor de movimento', '`T(T&& o) noexcept`', 'transfere recursos'],
                ['Atribuição de movimento', '`T& operator=(T&& o) noexcept`', 'idem'],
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
          titulo: 'Movimento na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <string>\n#include <utility>\n#include <vector>\n\nstd::string a = "um texto bem longo, que não cabe no buffer interno da string";\nstd::string b = a;                  // CÓPIA: aloca e duplica (a continua igual)\nstd::string c = std::move(a);       // MOVIMENTO: c rouba o buffer; a fica válida, porém vazia (na prática)\n\nstd::vector<std::string> v;\nv.push_back(std::move(c));          // move para dentro do vetor: sem copiar o texto\nv.push_back("literal");             // temporário: movimento automático\nv.emplace_back("construído no local");   // constrói direto no vetor',
              legenda:
                'Depois de `std::move(a)`, **não use o valor de `a`**: só destrua-o ou atribua-lhe algo novo. `std::move` é só uma **conversão** (um *cast*); quem move é o construtor de movimento.',
            },
          ],
        },
        {
          titulo: 'Uma classe com movimento (regra dos cinco)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                '#include <algorithm>\n#include <cstddef>\n#include <utility>\n\nclass Buffer {\npublic:\n    explicit Buffer(std::size_t n) : n_(n), d_(new int[n]{}) {}\n    ~Buffer() { delete[] d_; }\n\n    Buffer(const Buffer& o) : n_(o.n_), d_(new int[o.n_]) {           // cópia: duplica\n        std::copy(o.d_, o.d_ + n_, d_);\n    }\n    Buffer& operator=(const Buffer& o) {\n        if (this != &o) { Buffer tmp(o); std::swap(n_, tmp.n_); std::swap(d_, tmp.d_); }\n        return *this;\n    }\n\n    Buffer(Buffer&& o) noexcept : n_(std::exchange(o.n_, 0)), d_(std::exchange(o.d_, nullptr)) {}   // move: rouba\n    Buffer& operator=(Buffer&& o) noexcept {\n        if (this != &o) { delete[] d_; n_ = std::exchange(o.n_, 0); d_ = std::exchange(o.d_, nullptr); }\n        return *this;\n    }\n\nprivate:\n    std::size_t n_;\n    int* d_;\n};',
              legenda:
                'O movimento **deixa o original num estado seguro** (vazio): o destrutor dele roda e `delete[] nullptr` é inofensivo. Marcar `noexcept` é **essencial** para que `std::vector` use o movimento ao crescer. **Melhor ainda: aplique a regra do zero** (use `std::vector<int>` como membro e escreva nenhum dos cinco). Exemplo não compilado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Quando'],
              linhas: [
                ['Zero', 'a classe só tem membros RAII: nada a escrever (**preferida**)'],
                ['Três', 'você só tem destrutor + cópia (código antigo)'],
                [
                  'Cinco',
                  'gerencia um recurso diretamente: destrutor, cópia, movimento (construtor e atribuição)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Elisão de cópia e retorno por valor',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                "std::vector<int> criar() {\n    std::vector<int> v(1'000'000, 7);\n    return v;                        // NÃO escreva std::move(v) aqui!\n}\n\nauto x = criar();                    // sem cópia: construído direto em x (elisão) ou movido",
              legenda:
                'Escrever `return std::move(v);` **atrapalha** (impede a elisão). Retorne objetos locais **por nome**, e o compilador escolhe a melhor forma. No C++17, a elisão de temporários é **garantida**.',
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
          titulo: 'Passar por valor e mover (parâmetros que serão guardados)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'class Pessoa {\npublic:\n    explicit Pessoa(std::string nome) : nome_(std::move(nome)) {}     // "sink parameter"\n    void renomear(std::string novo) { nome_ = std::move(novo); }\nprivate:\n    std::string nome_;\n};\n\nstd::string n = "Ana";\nPessoa p1{n};                    // copia n (precisamos dele depois) → 1 cópia\nPessoa p2{std::string("Bia")};   // temporário: só movimento, nenhuma cópia\nPessoa p3{std::move(n)};         // sem cópia; n agora está "vazio"',
              legenda:
                'O padrão **"por valor + move"** é simples e eficiente: o chamador decide se copia (lvalue) ou move (rvalue). Para parâmetros que só serão **lidos**, use `const T&`.',
            },
          ],
        },
        {
          titulo: 'Encaminhamento perfeito (visão rápida)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'cpp',
              fonte:
                'template <typename T, typename... Args>\nstd::unique_ptr<T> meu_make_unique(Args&&... args) {\n    return std::unique_ptr<T>(new T(std::forward<Args>(args)...));\n}\n// "Args&&" em template é uma REFERÊNCIA DE ENCAMINHAMENTO: aceita lvalues e rvalues;\n// std::forward preserva se o argumento era lvalue ou rvalue ao repassá-lo.',
              legenda:
                'É assim que `make_unique`, `make_shared` e `emplace_back` passam os argumentos **sem copiar nem perder** a categoria original.',
            },
          ],
        },
        {
          titulo: 'Medindo o efeito (ideia em Python)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import time\ndados = list(range(2_000_000))\n\nt0 = time.perf_counter()\ncopia = dados.copy()               # copia 2 milhões de referências\nt1 = time.perf_counter()\nmovido = dados                     # "mover": só aponta para a mesma lista\nt2 = time.perf_counter()\n\nprint(f"copiar: {t1 - t0:.4f}s | atribuir: {t2 - t1:.6f}s")',
              legenda:
                'Em Python, atribuir apenas cria **outro nome** para o mesmo objeto, como o movimento em C++ (instantâneo). O tempo exato varia na sua máquina: a diferença de ordens de grandeza é o ponto. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para lidar com cópia e movimento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prefira a regra do zero',
                  texto: 'Membros `vector`, `string`, `unique_ptr`.',
                },
                { titulo: 'Retorne por valor', texto: 'Sem `std::move` no `return` de locais.' },
                {
                  titulo: 'Receba por `const T&` para ler',
                  texto: 'Ou por valor e `move` para guardar.',
                },
                {
                  titulo: 'Use `std::move` só para "entregar"',
                  texto: 'Quando não usará mais a variável.',
                },
                {
                  titulo: 'Marque movimentos como `noexcept`',
                  texto: 'Contêineres dependem disso.',
                },
                { titulo: 'Meça antes de otimizar', texto: 'Perfil mostra se a cópia importa.' },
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
                'A semântica de movimento tornou o C++ moderno **rápido por padrão**: retornar contêineres por valor, ordenar vetores de objetos grandes e guardar `unique_ptr` em listas tornaram-se baratos. Em entrevistas sobre C++, perguntas como "o que `std::move` faz de verdade?" separam quem **usa** de quem **entende**. Em código crítico, evitar cópias desnecessárias reduz **latência** e **consumo de memória**.',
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
              texto: '**Usar um objeto depois de movido:** o valor é imprevisível (embora válido).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`return std::move(local);`:** impede a elisão e pode ser mais lento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`std::move` em objetos `const`:** vira cópia silenciosamente (o `const` impede mover).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `noexcept` no movimento:** `vector` copiará ao realocar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mover membros que ainda serão usados** no mesmo método.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Auto-atribuição `a = std::move(a)`** em classes com recursos: trate ou use a regra do zero.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Achar que `std::move` "move":** ele só converte em rvalue.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Tipos que não podem ser movidos nem copiados** (`std::mutex`, `std::atomic`) vão exigir ponteiros ou contêineres que não realocam (`std::deque`, `unique_ptr<mutex>`).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma função de processamento recebia `std::vector<Registro> dados` **por valor** e a chamava com `processar(std::move(lista))` em um laço, **sem reatribuir** `lista`. Na iteração seguinte, `lista` estava vazia e o resultado saía errado, sem erro algum. O movimento era correto; o **uso posterior** da variável movida é que era o bug. Regra: depois de `std::move(x)`, trate `x` como **"sem conteúdo"** até lhe dar um novo valor.',
            },
          ],
        },
        {
          titulo: 'Por dentro: categorias de valor e o estado "movido"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O C++11 formalizou **cinco categorias de valor**: lvalue, prvalue, xvalue, glvalue e rvalue. Em resumo, **prvalue** é um temporário "puro" (`f()`), **xvalue** é um objeto "expirando" (`std::move(x)`), e **lvalue** tem identidade persistente. `std::move` equivale a `static_cast<T&&>`. A biblioteca padrão garante que objetos movidos estão em **estado válido, mas não especificado**: `std::string` e `std::vector` movidos ficam, na prática, vazios, mas você só pode contar com **destruir** e **atribuir**. A **otimização de pequenas strings** (SSO) significa que mover uma string curta **copia bytes** (não há buffer na heap para roubar). O C++17 tornou a elisão **obrigatória** quando um prvalue inicializa um objeto, e o C++23 estendeu a movimentação implícita em mais retornos. Para desempenho, ferramentas como `-Wpessimizing-move` e `-Wredundant-move` apontam usos prejudiciais de `std::move`.',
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
                ['lvalue x rvalue', 'com nome e persistente x temporário'],
                ['std::move', 'só converte em rvalue'],
                ['Movimento', 'rouba recursos; noexcept; origem válida e vazia'],
                ['Elisão', 'return por valor, sem std::move'],
                ['Regra do zero', 'prefira; do cinco se necessário'],
                ['Depois de mover', 'não use o valor antigo'],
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
                  'O que faz std::move?',
                  'converte o objeto em rvalue, permitindo que o movimento ocorra',
                ],
                [
                  'Por que marcar o movimento como noexcept?',
                  'para que contêineres como vector usem movimento em vez de cópia ao realocar',
                ],
                ['Devo escrever return std::move(local)?', 'não: impede a elisão de cópia'],
                [
                  'Em que estado fica um objeto movido?',
                  'válido, porém não especificado; só destruir ou atribuir',
                ],
                [
                  'Quando usar por valor e std::move num parâmetro?',
                  'quando a função vai guardar o argumento',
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
                'Próxima aula: **C++ profissional: exceções e tratamento de erros**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
