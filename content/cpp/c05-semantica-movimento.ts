import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx15 = montar({
  id: 'cpp.m03.a05',
  titulo: 'C++: cópia, movimento e semântica de valor',
  objetivo: 'Entender cópia versus movimento, std::move e a Regra do Zero.',
  pre: ['cpp.m03.a04'],
  min: 30,
  diag: mc(
    'Qual é a vantagem de mover em vez de copiar um objeto grande?',
    'Transfere os recursos sem duplicar os dados',
    [
      ['Mantém duas cópias independentes do mesmo objeto', 'Isso é a cópia.'],
      ['Aumenta o consumo de memória do programa', 'O objetivo é reduzir.'],
    ],
    'Mover é barato.',
    0,
  ),
  simples: {
    titulo: 'Evitando cópias caras',
    texto:
      '**Cópia:** duplica os dados.\n```\nstd::vector<int> a = {1, 2, 3};\nstd::vector<int> b = a;            // cópia\nstd::vector<int> c = std::move(a); // movimento: a fica vazio\n```\n\n- **Referência rvalue (`T&&`)** identifica objetos temporários, dos quais é seguro "roubar" recursos.\n- **std::move** não move nada: apenas **permite** o movimento (converte para rvalue).\n- Depois de mover, o objeto de origem fica em estado **válido, mas não especificado** (não use seu valor).\n- **Construtor e atribuição de movimento:** `T(T&&) noexcept`, `T& operator=(T&&) noexcept`.\n- **Retorno por valor** é eficiente (RVO e movimento): `return v;`.\n\n**Regra do Zero:** se a classe usa membros que já gerenciam recursos (`vector`, `string`, `unique_ptr`), não escreva destrutor nem cópia/movimento: o compilador gera corretamente.\n\n**Regra dos Cinco:** se escrever um dos cinco (destrutor, cópia, atribuição de cópia, movimento, atribuição de movimento), pense nos outros quatro.',
    essencial:
      'Mover transfere recursos em vez de duplicar; a Regra do Zero evita escrever essas funções à mão.',
    guiado:
      'Ao projetar:\n1. Use membros que gerenciam recursos.\n2. Siga a Regra do Zero.\n3. Retorne por valor.\n4. Use std::move com critério.',
    tecnico:
      'Funções de movimento devem ser **noexcept** para que o `vector` as use ao realocar. **Perfect forwarding** (`std::forward`) repassa argumentos preservando a categoria de valor. Não use `std::move` em retornos locais (`return std::move(x)` inibe o RVO). **Copy elision** é garantido em C++17 em muitos casos. Mover um tipo trivial equivale a copiar.',
  },
  analogia: {
    titulo: 'Mudança de casa',
    texto:
      'Copiar é fazer uma réplica de toda a mobília; mover é passar o caminhão para a casa nova e deixar a antiga vazia.',
    limites: 'Móveis são físicos; no movimento, o objeto antigo continua existindo, vazio.',
  },
  demo: {
    titulo: 'Mover para outra lista',
    instrucoes: 'Equivale a transferir itens e esvaziar a origem.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: std::move(origem) deixa a origem vazia\nfunction transferir(origem, destino) {\n  return { origem: [], destino: destino.concat(origem) };\n}\nconsole.log(JSON.stringify(transferir([1, 2], [9])));',
    },
  },
  tecnica: {
    titulo: 'Termos',
    texto:
      '- Cópia: duplica.\n- Movimento: transfere.\n- std::move: permite mover.\n- Regra do Zero.',
  },
  diagrama: {
    titulo: 'Cópia ou movimento',
    nos: [
      { forma: 'inicio', texto: 'Atribuição b = a' },
      { forma: 'decisao', texto: 'a é temporário ou std::move(a)?' },
      { forma: 'passo', texto: 'Sim: movimento (transfere)' },
      { forma: 'fim', texto: 'Não: cópia (duplica)' },
    ],
    descricao: 'Temporários são movidos automaticamente.',
  },
  exemplo: {
    titulo: 'Movimento',
    codigo: {
      linguagem: 'cpp',
      fonte: 'std::vector<int> a = {1, 2, 3};\nstd::vector<int> c = std::move(a);',
    },
    comentarios: [
      { linha: 1, texto: 'a tem três itens.' },
      { linha: 2, texto: 'c assume os dados e a fica vazio.' },
    ],
  },
  guiado: [
    prever(
      'Depois de mover, o que é correto fazer com o objeto de origem?',
      'std::vector<int> c = std::move(a);',
      ['não usar o valor', 'só destruir ou reatribuir', 'não depender do valor'],
      'Ele fica em estado válido, mas não especificado.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que std::move realmente faz?',
      'Converte o objeto em rvalue, permitindo o movimento',
      [
        [
          'Move fisicamente os bytes de um endereço para outro',
          'Quem move é o construtor de movimento.',
        ],
        ['Apaga o objeto original imediatamente da memória', 'Não apaga.'],
      ],
      'É uma conversão de tipo.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a vantagem do noexcept em funções de movimento?',
      'T(T&&) noexcept;',
      [
        'o vector usa o movimento ao realocar',
        'permite otimizações',
        'vector move em vez de copiar',
      ],
      'Sem noexcept o vector prefere copiar, por segurança.',
      [],
      [],
      'cpp',
    ),
    mc(
      'O que diz a Regra do Zero?',
      'Deixe os membros gerenciarem os recursos e não escreva as cinco funções especiais',
      [
        ['Nunca use construtores em nenhuma classe do programa', 'Construtores são essenciais.'],
        ['Zere todos os membros no início do programa', 'Não é sobre inicialização.'],
      ],
      'Menos código, menos erros.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva transferir(origem, destino): devolva {origem: [], destino: destino seguido dos itens da origem}.',
    'function transferir(origem, destino) {\n  // seu código aqui\n}',
    'function transferir(origem, destino) {\n  return { origem: [], destino: destino.concat(origem) };\n}',
    'transferir',
    [
      { argumentos: [[1, 2], [9]], esperado: { origem: [], destino: [9, 1, 2] } },
      { argumentos: [[], [1]], esperado: { origem: [], destino: [1] } },
      { argumentos: [[3], []], esperado: { origem: [], destino: [3] } },
    ],
    ['A origem sempre fica vazia.', 'Junte com concat.'],
    'É a ideia do movimento: a origem fica vazia.',
  ),
  rec: [
    associar(
      'Associe o conceito ao significado.',
      [
        ['Cópia', 'Duplica os dados'],
        ['Movimento', 'Transfere os recursos'],
        ['T&&', 'Referência rvalue'],
        ['Regra do Zero', 'Deixar membros gerenciarem recursos'],
      ],
      'Cópia e movimento.',
    ),
    completar(
      'Complete a função de movimento.',
      'T(T&&) ___;',
      [{ aceitas: ['noexcept'], feedback: 'Promete não lançar exceções.' }],
      'Oito letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre copiar e mover.',
    modelo:
      'Copiar duplica os dados do objeto, e mover transfere seus recursos para o destino, deixando a origem em estado válido, mas não especificado. Mover é muito mais barato para objetos grandes.',
    rubrica: ['Descreveu a cópia', 'Descreveu o movimento', 'Citou o custo'],
  },
  resumo: [
    'Mover transfere, copiar duplica.',
    'std::move permite o movimento.',
    'Origem fica sem valor útil.',
    'Regra do Zero.',
  ],
  cards: [
    ['Permitir mover?', 'std::move.'],
    ['Referência rvalue?', 'T&&.'],
    ['Retornar?', 'Por valor.'],
    ['Funções especiais?', 'Regra dos Cinco.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: memória.',
      'Rust: ownership e movimento.',
      'Java: referências.',
    ],
    profissional: 'A semântica de movimento tornou o C++ moderno mais rápido e seguro.',
  },
  extra: {
    contexto:
      'Copiar é caro quando o objeto guarda muitos dados. A **semântica de movimento** permite "roubar" os recursos de um objeto temporário em vez de copiá-los, tornando programas modernos muito mais rápidos.',
    fundamentos:
      '**Lvalue x rvalue**\n- **lvalue:** tem nome/endereço (`x`). **rvalue:** temporário sem nome (`x + 1`, resultado de função).\n- **Referência rvalue:** `T&&`.\n\n**Mover:** transferir os recursos internos (ponteiro, buffer) para o novo objeto, deixando o original **válido, mas vazio/indeterminado**.\n- `std::move(x)` **não move nada**: apenas **converte** `x` em rvalue, autorizando o movimento.\n\n**Construtor e atribuição de movimento:** `Buffer(Buffer&& o) noexcept : dados_(o.dados_), n_(o.n_) { o.dados_ = nullptr; o.n_ = 0; }`\n- Marque `noexcept`: contêineres só usam movimento se ele não lançar.\n\n**Regra do Zero/Cinco:** se usar membros que já gerenciam recursos (`vector`, `unique_ptr`), o compilador gera tudo corretamente. Se escrever um dos cinco (destrutor, cópia ×2, movimento ×2), escreva todos (ou use `= default` / `= delete`).\n\n**Retorno por valor:** `return v;` com local usa movimento ou **elisão de cópia (RVO)**; **não escreva `return std::move(v);`** (atrapalha).\n\n**Após mover:** não use o objeto, exceto para atribuir ou destruir.\n\n**Passagem de parâmetros:** por valor + `std::move` quando a função guarda o argumento.\n\n**Semântica de valor:** objetos independentes, copiam-se de verdade; movimento é só otimização.',
    casos:
      '**Caso 1 — vetor grande.**\n`std::vector<int> b = std::move(a);` leva o buffer em O(1), sem copiar milhões de elementos.\n\n**Caso 2 — usar após mover.**\nImprimir `a.size()` depois do move é permitido, mas o valor não é garantido; trate como vazio.\n\n**Caso 3 — `return std::move(local)`.**\nImpede a elisão de cópia e pode ser mais lento. Apenas `return local;`.',
  },
});
