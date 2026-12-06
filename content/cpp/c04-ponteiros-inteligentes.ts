import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cx14 = montar({
  id: 'cpp.m03.a04',
  titulo: 'C++: ponteiros inteligentes',
  objetivo: 'Usar unique_ptr, shared_ptr e weak_ptr para gerenciar a memória com segurança.',
  pre: ['cpp.m03.a03'],
  min: 30,
  diag: mc(
    'Qual ponteiro inteligente representa a posse exclusiva de um objeto?',
    'std::unique_ptr',
    [
      ['std::shared_ptr, com posse compartilhada por contagem', 'shared_ptr divide a posse.'],
      ['std::weak_ptr, que apenas observa sem possuir', 'weak_ptr não possui.'],
    ],
    'Um único dono.',
    0,
  ),
  simples: {
    titulo: 'Memória sem dor de cabeça',
    texto:
      '```\n#include <memory>\n\nauto p = std::make_unique<Conta>("Ana", 100);   // dono único\np->depositar(50);\n// libera sozinho ao sair do escopo\n\nauto a = std::make_shared<Conta>("Bia", 10);     // posse compartilhada\nauto b = a;                                       // contagem = 2\n\nstd::weak_ptr<Conta> w = a;                       // observa, sem possuir\nif (auto s = w.lock()) { s->depositar(1); }\n```\n\n- **unique_ptr:** barato, **não copiável**, **movível** (`std::move`).\n- **shared_ptr:** contagem de referências atômica; libera quando chega a zero.\n- **weak_ptr:** quebra **ciclos** entre shared_ptr.\n- **make_unique / make_shared:** forma segura de criar.\n- Para apenas **usar** um objeto, passe `const T&` ou `T*` (observador), e não o ponteiro inteligente.\n\n**Regra:** unique_ptr por padrão; shared_ptr só quando a posse é realmente compartilhada.',
    essencial:
      'unique_ptr tem um dono, shared_ptr conta donos, weak_ptr só observa; todos liberam a memória sozinhos.',
    guiado:
      'Ao escolher:\n1. Precisa de heap? unique_ptr.\n2. Vários donos? shared_ptr.\n3. Ciclos? weak_ptr.\n4. Só uso? referência.',
    tecnico:
      'O `shared_ptr` tem um **bloco de controle** com contadores; ciclos de `shared_ptr` **vazam**. `unique_ptr` com **deleter** gerencia recursos que não são memória. Funções que **assumem** a posse recebem `unique_ptr` por valor. `std::enable_shared_from_this` obtém um shared_ptr de `this`. Prefira **valores** e contêineres a ponteiros sempre que possível.',
  },
  analogia: {
    titulo: 'Chave de carro',
    texto:
      'O unique_ptr é a chave de um carro só seu: ela passa de mão em mão, mas só uma pessoa tem. O shared_ptr é a chave de um carro de família: o carro fica na garagem até o último parente devolver a chave.',
    limites: 'Chaves físicas podem ser copiadas sem avisar; aqui a contagem é exata.',
  },
  demo: {
    titulo: 'Contando donos',
    instrucoes: 'Equivale à contagem de referências do shared_ptr.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: shared_ptr<T> — libera quando a contagem chega a zero\nlet donos = 0;\nconst pegar = () => { donos++; };\nconst soltar = () => { donos--; return donos === 0 ? "liberado" : "em uso"; };\npegar(); pegar();\nconsole.log(soltar(), soltar());',
    },
  },
  tecnica: {
    titulo: 'Resumo',
    texto:
      '- make_unique<T>(...).\n- make_shared<T>(...).\n- weak_ptr<T> e lock().\n- std::move para transferir.',
  },
  diagrama: {
    titulo: 'Escolhendo o ponteiro',
    nos: [
      { forma: 'inicio', texto: 'Precisa de memória dinâmica?' },
      { forma: 'decisao', texto: 'Há um único dono?' },
      { forma: 'decisao', texto: 'Precisa só observar?' },
      { forma: 'fim', texto: 'unique_ptr, shared_ptr ou weak_ptr' },
    ],
    descricao: 'unique_ptr é o padrão.',
  },
  exemplo: {
    titulo: 'unique_ptr',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'auto p = std::make_unique<Conta>("Ana", 100);\np->depositar(50);\nauto q = std::move(p);   // p fica nulo',
    },
    comentarios: [
      { linha: 1, texto: 'Cria o objeto com dono único.' },
      { linha: 2, texto: 'Usa como um ponteiro.' },
      { linha: 3, texto: 'Transfere a posse para q.' },
    ],
  },
  guiado: [
    prever(
      'O que acontece ao copiar um unique_ptr?',
      'auto a = std::make_unique<int>(5);\nauto b = a;',
      ['erro de compilação', 'não compila', 'erro'],
      'unique_ptr não é copiável.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Para que serve weak_ptr?',
      'Observar sem possuir, evitando ciclos de shared_ptr',
      [
        [
          'Substituir o unique_ptr em qualquer situação de uso',
          'Eles servem a objetivos diferentes.',
        ],
        ['Aumentar a contagem de referências do objeto', 'Não aumenta a contagem.'],
      ],
      'lock() devolve um shared_ptr se o objeto ainda existe.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quando o objeto do shared_ptr é destruído?',
      'auto a = std::make_shared<Conta>("B", 1);\nauto b = a;',
      [
        'quando a contagem chega a zero',
        'quando o último dono é liberado',
        'quando ninguém mais usa',
      ],
      'O objeto vive até o último shared_ptr sumir.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é a forma recomendada de criar um unique_ptr?',
      'std::make_unique<T>(...)',
      [
        ['Chamar new e entregar o ponteiro cru a outro lugar', 'Aumenta o risco de vazamentos.'],
        ['Declarar o ponteiro cru e chamar delete depois', 'Isso é o estilo manual.'],
      ],
      'make_unique é seguro.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de vida de um objeto com unique_ptr.',
    [
      'Criar com std::make_unique',
      'Usar o objeto pelo ponteiro',
      'Transferir a posse com std::move, se necessário',
      'O dono sai do escopo e o objeto é destruído',
    ],
    'Criar, usar, transferir e destruir automaticamente.',
  ),
  rec: [
    associar(
      'Associe o ponteiro ao uso.',
      [
        ['unique_ptr', 'Dono único'],
        ['shared_ptr', 'Posse compartilhada'],
        ['weak_ptr', 'Observador'],
        ['make_unique', 'Criação segura'],
      ],
      'Ponteiros inteligentes.',
    ),
    completar(
      'Complete a criação.',
      'auto p = std::___<int>(5);',
      [{ aceitas: ['make_unique'], feedback: 'Cria com dono único.' }],
      'Começa com make.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre unique_ptr e shared_ptr.',
    modelo:
      'O unique_ptr tem um único dono e não pode ser copiado, apenas movido, com custo quase nulo. O shared_ptr permite vários donos usando contagem de referências e libera o objeto quando a contagem chega a zero.',
    rubrica: ['Descreveu unique_ptr', 'Descreveu shared_ptr', 'Comparou posse'],
  },
  resumo: [
    'unique_ptr é o padrão.',
    'shared_ptr conta donos.',
    'weak_ptr quebra ciclos.',
    'Só use ponteiros quando preciso.',
  ],
  cards: [
    ['Dono único?', 'unique_ptr.'],
    ['Observar?', 'weak_ptr.'],
    ['Criar?', 'make_unique.'],
    ['Transferir?', 'std::move.'],
  ],
  conexoes: {
    disciplinas: ['Sistemas Operacionais: memória.', 'Java: coleta de lixo.', 'Rust: ownership.'],
    profissional: 'Ponteiros inteligentes eliminam a maior parte dos vazamentos em C++ moderno.',
  },
  extra: {
    contexto:
      'Ponteiros inteligentes aplicam RAII aos objetos do heap: **ninguém precisa lembrar de dar `delete`**. Eles respondem à pergunta central da memória em C++: **quem é o dono deste objeto?**',
    fundamentos:
      '**`std::unique_ptr<T>`:** **dono único**. Não pode ser copiado, apenas **movido**.\n- `auto p = std::make_unique<Conta>("Ana", 100);`\n- `p->depositar(10);` `p.get()` (ponteiro cru, sem posse), `p.reset()`.\n- Sem custo extra em relação a um ponteiro cru. **É o padrão.**\n- Transferir posse: `std::move(p)`.\n\n**`std::shared_ptr<T>`:** **dono compartilhado** com contagem de referências; o objeto é destruído quando o último dono some.\n- `std::make_shared<T>(...)`.\n- Tem custo (contador atômico); use quando a posse é realmente compartilhada.\n\n**`std::weak_ptr<T>`:** observa um `shared_ptr` **sem** manter vivo; quebra **ciclos** (A aponta para B e B para A com `shared_ptr` nunca são liberados). `lock()` devolve um `shared_ptr` ou nulo.\n\n**Regras**\n1. Prefira **`make_unique`/`make_shared`** a `new`.\n2. **Posse única por padrão**; `shared_ptr` só se necessário.\n3. Para apenas **usar** um objeto, receba **referência** ou ponteiro cru (sem posse), não o ponteiro inteligente.\n4. `auto_ptr` é obsoleto e removido.\n\n**Polimorfismo:** `std::vector<std::unique_ptr<Base>>`.\n\n**Arrays:** prefira `std::vector`.',
    casos:
      '**Caso 1 — fábrica.**\nUma função devolve `std::unique_ptr<Forma>`; quem recebe passa a ser o dono.\n\n**Caso 2 — ciclo.**\nPai com `shared_ptr` para filho e filho com `shared_ptr` para o pai: vazamento. Use `weak_ptr` no filho.\n\n**Caso 3 — cópia proibida.**\n`auto q = p;` com `unique_ptr` não compila: use `std::move(p)` e entenda que `p` fica vazio.',
  },
});
