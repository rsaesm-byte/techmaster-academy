import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx06 = montar({
  id: 'cpp.m02.a01',
  titulo: 'C++: ponteiros e memória',
  objetivo:
    'Entender endereços, ponteiros, a pilha e o heap, e evitar os erros clássicos de memória.',
  pre: ['cpp.m01.a05'],
  min: 30,
  diag: mc(
    'O que um ponteiro guarda?',
    'O endereço de memória de outro valor',
    [
      ['Uma cópia completa do valor apontado por ele', 'Isso seria uma variável comum.'],
      ['O nome da variável como texto para consulta', 'Não guarda nomes.'],
    ],
    'Ponteiro é um endereço.',
    0,
  ),
  simples: {
    titulo: 'Onde as coisas moram',
    texto:
      '```\nint x = 10;\nint* p = &x;      // p guarda o endereço de x\nstd::cout << *p;  // 10 (desreferência)\n*p = 20;          // altera x\n\nint* vazio = nullptr;   // ponteiro nulo\n```\n\n- **&x** é o endereço; **\\*p** é o valor apontado.\n- **nullptr** representa "não aponta para nada".\n- **Pilha (stack):** variáveis locais, liberadas ao sair do escopo.\n- **Heap:** memória dinâmica (`new`/`delete`), liberada pelo programador.\n- **Aritmética de ponteiros:** `p + 1` aponta para o próximo elemento.\n\n**Erros clássicos:**\n- Desreferenciar `nullptr`.\n- **Ponteiro pendente (dangling):** apontar para algo já destruído.\n- **Vazamento:** `new` sem `delete`.\n- **Acesso fora dos limites.**\n\nNo C++ moderno, prefira **referências**, **contêineres** e **ponteiros inteligentes** a ponteiros crus.',
    essencial: 'Ponteiros guardam endereços; a pilha é automática e o heap exige cuidado.',
    guiado:
      'Ao usar ponteiros:\n1. Inicialize sempre (nullptr).\n2. Verifique antes de desreferenciar.\n3. Saiba quem é o dono.\n4. Prefira alternativas seguras.',
    tecnico:
      '**Propriedade** (ownership) responde: quem libera? **Ponteiros crus** devem apenas observar, nunca ser donos. **Alinhamento** e **layout de memória** afetam o desempenho. As ferramentas **AddressSanitizer** e **Valgrind** acham vazamentos e acessos inválidos. O **UB** pode funcionar "por sorte" em testes e quebrar em produção.',
  },
  analogia: {
    titulo: 'Endereços de casas',
    texto:
      'Uma variável é uma casa; o ponteiro é um papel com o endereço dela. Se a casa for demolida (dangling), o papel continua dando um endereço, mas lá não há mais nada.',
    limites: 'Uma casa demolida deixa um terreno; na memória o conteúdo é imprevisível.',
  },
  demo: {
    titulo: 'Apontando para valores',
    instrucoes: 'Em JS, simulamos um ponteiro com um objeto que guarda a referência de um valor.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: int* p = &x; *p = 20;\nconst x = { valor: 10 };\nconst p = x;           // "aponta" para x\np.valor = 20;\nconsole.log(x.valor);',
    },
  },
  tecnica: {
    titulo: 'Vocabulário',
    texto:
      '- &: endereço de.\n- *: valor apontado.\n- nullptr: nenhum endereço.\n- new e delete: heap.',
  },
  diagrama: {
    titulo: 'Pilha e heap',
    nos: [
      { forma: 'inicio', texto: 'Variável local: pilha' },
      { forma: 'passo', texto: 'new aloca no heap' },
      { forma: 'passo', texto: 'Usar por meio do ponteiro' },
      { forma: 'fim', texto: 'delete libera' },
    ],
    descricao: 'O heap exige liberação.',
  },
  exemplo: {
    titulo: 'Ponteiro básico',
    codigo: { linguagem: 'cpp', fonte: 'int x = 10;\nint* p = &x;\n*p = 20;\nstd::cout << x;' },
    comentarios: [
      { linha: 2, texto: 'p guarda o endereço de x.' },
      { linha: 3, texto: 'Altera x pelo ponteiro.' },
      { linha: 4, texto: 'Mostra 20.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'int x = 10;\nint* p = &x;\n*p = 20;\nstd::cout << x;',
      ['20'],
      'O ponteiro altera x.',
      [{ resposta: '10', feedback: 'Esse seria o valor antes.' }],
      [],
      'cpp',
    ),
    mc(
      'O que é um ponteiro pendente (dangling)?',
      'Um ponteiro que aponta para memória já liberada',
      [
        [
          'Um ponteiro que ainda não foi declarado no programa',
          'Isso seria um erro de compilação.',
        ],
        ['Um ponteiro com o valor nullptr atribuído', 'nullptr é seguro de verificar.'],
      ],
      'Usá-lo é comportamento indefinido.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que acontece ao desreferenciar nullptr?',
      'int* p = nullptr;\nstd::cout << *p;',
      ['comportamento indefinido', 'crash', 'falha de segmentação', 'erro'],
      'Em geral o programa trava, mas é UB.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Quando é preciso usar delete?',
      'Para cada new, a fim de liberar a memória do heap',
      [
        ['Para cada variável local declarada na função', 'Locais são liberadas sozinhas.'],
        ['Apenas quando o programa termina com erro', 'É preciso em todos os casos.'],
      ],
      'new e delete andam juntos.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva contarNulos(lista): conte quantos elementos da lista são null (como ponteiros nulos).',
    'function contarNulos(lista) {\n  // seu código aqui\n}',
    'function contarNulos(lista) {\n  return lista.filter((x) => x === null).length;\n}',
    'contarNulos',
    [
      { argumentos: [[1, null, 2, null]], esperado: 2 },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[null]], esperado: 1 },
      { argumentos: [[3, 4]], esperado: 0 },
    ],
    ['Compare com null.', 'Use filter e length.'],
    'Verificar nulos antes de usar evita muitos travamentos.',
  ),
  rec: [
    associar(
      'Associe o símbolo ao significado.',
      [
        ['&x', 'Endereço de x'],
        ['*p', 'Valor apontado por p'],
        ['nullptr', 'Ponteiro nulo'],
        ['new', 'Aloca no heap'],
      ],
      'Ponteiros.',
    ),
    completar(
      'Complete o ponteiro nulo.',
      'int* p = ___;',
      [{ aceitas: ['nullptr'], feedback: 'O ponteiro nulo moderno.' }],
      'Oito letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre pilha e heap.',
    modelo:
      'A pilha guarda variáveis locais e é liberada automaticamente ao sair do escopo, e o heap guarda memória dinâmica criada com new, que precisa ser liberada com delete pelo programador.',
    rubrica: ['Descreveu a pilha', 'Descreveu o heap', 'Citou a liberação'],
  },
  resumo: [
    'Ponteiro guarda endereço.',
    'nullptr indica nada.',
    'new exige delete.',
    'Prefira alternativas seguras.',
  ],
  cards: [
    ['Endereço?', '&.'],
    ['Valor apontado?', '*.'],
    ['Nulo?', 'nullptr.'],
    ['Heap?', 'new.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos da Computação: memória.',
      'Sistemas Operacionais: processos e memória.',
      'Segurança: falhas de memória.',
    ],
    profissional: 'Os erros de memória são grande parte das falhas de segurança.',
  },
  extra: {
    contexto:
      'Ponteiros são a ferramenta mais poderosa e perigosa do C++: dão acesso direto à memória. Entendê-los é essencial para ler código existente, evitar travamentos e compreender o que as abstrações modernas fazem por baixo.',
    fundamentos:
      '**Memória:** cada variável ocupa posições com um **endereço**. **Ponteiro** é uma variável que **guarda um endereço**.\n- `int x = 10; int* p = &x;` (`&x` = endereço de `x`).\n- **Desreferenciar:** `*p` acessa o valor; `*p = 20;` altera `x`.\n- **`nullptr`:** ponteiro que não aponta para nada; **desreferenciá-lo é erro**. Verifique antes: `if (p) { ... }`.\n- **Aritmética de ponteiros:** `p + 1` avança o tamanho do tipo; arrays decaem para ponteiros.\n\n**Pilha (stack) x heap**\n- **Pilha:** variáveis locais; criadas e destruídas automaticamente.\n- **Heap:** memória alocada manualmente com `new`/`delete`; vive até você liberar.\n- `int* q = new int(5); ... delete q;`; `new int[10]` com `delete[]`.\n\n**Bugs clássicos**\n1. **Vazamento de memória:** `new` sem `delete`.\n2. **Ponteiro pendente (dangling):** usar memória já liberada.\n3. **Dupla liberação (double free).**\n4. **Estouro de buffer:** escrever além do array.\n5. **Ponteiro não inicializado.**\n\n**Ponteiro x referência:** referência é mais segura (não nula, não reatribuível); ponteiro é mais flexível.\n\n**Ferramentas:** AddressSanitizer (`-fsanitize=address`) e Valgrind detectam esses erros.\n\n**Regra moderna:** **evite `new/delete` diretos**; use contêineres e **ponteiros inteligentes**.',
    casos:
      '**Caso 1 — alterar via ponteiro.**\n`void zerar(int* p) { if (p) *p = 0; }` altera a variável do chamador.\n\n**Caso 2 — vazamento.**\n`new` dentro de um laço sem `delete` consome memória a cada volta.\n\n**Caso 3 — dangling.**\n`delete p; *p = 1;` usa memória liberada. Defina `p = nullptr;` após liberar.',
  },
});
