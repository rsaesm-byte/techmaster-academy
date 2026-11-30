import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const cx08 = montar({
  id: 'cpp.m02.a03',
  titulo: 'C++: RAII e memória dinâmica',
  objetivo: 'Entender new e delete, a ideia de RAII e por que ela elimina vazamentos.',
  pre: ['cpp.m02.a02'],
  min: 30,
  diag: mc(
    'O que significa RAII?',
    'Adquirir o recurso na construção e liberá-lo na destruição do objeto',
    [
      ['Rodar sempre as instruções em ordem inversa à escrita', 'Não é o significado.'],
      ['Reservar a memória apenas no início do programa', 'Não é limitado ao início.'],
    ],
    'O ciclo de vida do objeto governa o recurso.',
    0,
  ),
  simples: {
    titulo: 'Quem abre, fecha',
    texto:
      '**Manual (arriscado):**\n```\nint* v = new int[100];\n// ... se ocorrer uma exceção aqui, vaza\ndelete[] v;\n```\n\n**RAII:** o recurso pertence a um objeto que o libera no destrutor.\n```\nclass Arquivo {\npublic:\n    explicit Arquivo(const char* nome) : f_(std::fopen(nome, "r")) {\n        if (!f_) throw std::runtime_error("falha ao abrir");\n    }\n    ~Arquivo() { if (f_) std::fclose(f_); }\n    Arquivo(const Arquivo&) = delete;\n    Arquivo& operator=(const Arquivo&) = delete;\nprivate:\n    std::FILE* f_;\n};\n```\n\n- Vale para **memória, arquivos, travas, conexões**.\n- **std::vector, std::string e ponteiros inteligentes** já são RAII.\n- `new[]` combina com `delete[]`.\n- **Copiar** um dono pode duplicar a liberação: apague a cópia (`= delete`) ou implemente com cuidado.\n\n**Regra de ouro:** não escreva `new`/`delete` no dia a dia; use contêineres e `std::make_unique`.',
    essencial:
      'RAII liga o recurso à vida de um objeto, e o destrutor garante a liberação, até em caso de exceção.',
    guiado:
      'Ao gerenciar recursos:\n1. Crie uma classe dona.\n2. Adquira no construtor.\n3. Libere no destrutor.\n4. Proíba cópias perigosas.',
    tecnico:
      'O **desenrolar da pilha** (stack unwinding) chama os destrutores ao lançar exceções. A **Regra dos Cinco**: se você escreve destrutor, cópia ou movimento, pense nos cinco. `std::lock_guard` aplica RAII em travas. **Vazamentos** de memória são raros em código que usa contêineres e ponteiros inteligentes. Ferramentas: **ASan** e **Valgrind**.',
  },
  analogia: {
    titulo: 'Hotel e chave do quarto',
    texto:
      'Ao entrar no hotel (construtor) você recebe a chave, e ao sair (destrutor) devolve; mesmo se o hóspede sair às pressas (exceção), a recepção cuida de recolher a chave.',
    limites: 'Num hotel real alguém precisa lembrar; em RAII o compilador garante.',
  },
  demo: {
    titulo: 'Recurso com dono',
    instrucoes: 'Equivale a um objeto que abre e fecha um recurso.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: construtor abre, destrutor fecha\nconst log = [];\nfunction usar(corpo) {\n  log.push("abriu");\n  try { corpo(); } finally { log.push("fechou"); }\n}\ntry { usar(() => { throw new Error("falha"); }); } catch (e) {}\nconsole.log(log.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Ideias',
    texto:
      '- Recurso preso à vida do objeto.\n- Construtor adquire.\n- Destrutor libera.\n- Contêineres já fazem isso.',
  },
  diagrama: {
    titulo: 'Ciclo RAII',
    nos: [
      { forma: 'inicio', texto: 'Construtor adquire o recurso' },
      { forma: 'passo', texto: 'Uso normal' },
      { forma: 'passo', texto: 'Fim do escopo ou exceção' },
      { forma: 'fim', texto: 'Destrutor libera' },
    ],
    descricao: 'Libera em qualquer caminho.',
  },
  exemplo: {
    titulo: 'Dono de recurso',
    codigo: {
      linguagem: 'cpp',
      fonte:
        'class Arquivo {\npublic:\n    explicit Arquivo(const char* nome) : f_(std::fopen(nome, "r")) {}\n    ~Arquivo() { if (f_) std::fclose(f_); }\nprivate:\n    std::FILE* f_;\n};',
    },
    comentarios: [
      { linha: 3, texto: 'Abre o arquivo no construtor.' },
      { linha: 4, texto: 'Fecha no destrutor.' },
    ],
  },
  guiado: [
    prever(
      'Qual operador libera um vetor criado com new int[10]?',
      'int* v = new int[10];',
      ['delete[]', 'delete []'],
      'new[] combina com delete[].',
      [{ resposta: 'delete', feedback: 'delete sem colchetes é incorreto para vetores.' }],
      [],
      'cpp',
    ),
    mc(
      'Por que RAII é seguro com exceções?',
      'Porque o destrutor roda quando a pilha é desenrolada',
      [
        ['Porque exceções não podem ocorrer em construtores', 'Podem ocorrer.'],
        ['Porque o compilador troca delete por free em silêncio', 'Não faz isso.'],
      ],
      'Destrutores são chamados na saída do escopo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que acontece com a memória se esquecer o delete?',
      'int* p = new int(5);',
      ['vaza', 'vazamento de memória', 'fica sem liberar'],
      'A memória nunca é devolvida.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Qual é a melhor prática hoje para memória dinâmica?',
      'Usar contêineres e ponteiros inteligentes, e não new e delete soltos',
      [
        ['Usar new e delete em todas as funções do programa', 'Gera risco de vazamentos.'],
        [
          'Evitar totalmente a memória dinâmica em qualquer programa',
          'Ela é necessária, mas deve ser encapsulada.',
        ],
      ],
      'Deixe o RAII trabalhar.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de vida de um recurso com RAII.',
    [
      'O objeto é criado e o construtor adquire o recurso',
      'O recurso é usado por meio do objeto',
      'O objeto sai do escopo, mesmo com exceção',
      'O destrutor libera o recurso',
    ],
    'Adquirir, usar, sair e liberar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['RAII', 'Recurso preso à vida do objeto'],
        ['delete[]', 'Libera vetores de new[]'],
        ['Vazamento', 'Memória nunca liberada'],
        ['Destrutor', 'Libera o recurso'],
      ],
      'RAII.',
    ),
    completar(
      'Complete a proibição de cópia.',
      'Arquivo(const Arquivo&) = ___;',
      [{ aceitas: ['delete'], feedback: '= delete proíbe a operação.' }],
      'Seis letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é RAII e por que evita vazamentos.',
    modelo:
      'RAII prende o recurso à vida de um objeto: o construtor adquire e o destrutor libera. Como o destrutor roda ao sair do escopo, até em caso de exceção, o recurso sempre é liberado e não há vazamentos.',
    rubrica: ['Definiu RAII', 'Citou o destrutor', 'Citou as exceções'],
  },
  resumo: [
    'RAII liga o recurso ao objeto.',
    'Destrutor libera sempre.',
    'Evite new e delete soltos.',
    'Contêineres já são RAII.',
  ],
  cards: [
    ['Libera?', 'Destrutor.'],
    ['Vetor dinâmico?', 'delete[].'],
    ['Proibir cópia?', '= delete.'],
    ['Ferramenta?', 'ASan.'],
  ],
  conexoes: {
    disciplinas: ['Sistemas Operacionais: recursos.', 'Java: try-with-resources.', 'C#: using.'],
    profissional: 'RAII é a ideia mais importante do C++ moderno.',
  },
});
