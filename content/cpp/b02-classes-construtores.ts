import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cx07 = montar({
  id: 'cpp.m02.a02',
  titulo: 'C++: classes, construtores e destrutores',
  objetivo:
    'Modelar objetos com classes, construtores, destrutores, encapsulamento e membros const.',
  pre: ['cpp.m02.a01'],
  min: 30,
  diag: mc(
    'Qual é a função do construtor?',
    'Deixar o objeto em um estado válido ao ser criado',
    [
      ['Remover o objeto da memória quando acabar o uso', 'Isso é o destrutor.'],
      ['Copiar o código da classe para outro arquivo', 'Não é sua função.'],
    ],
    'Inicializa e valida.',
    0,
  ),
  simples: {
    titulo: 'Moldes e peças',
    texto:
      '```\nclass Conta {\npublic:\n    Conta(std::string titular, double saldo)\n        : titular_(std::move(titular)), saldo_(saldo) {}\n\n    void depositar(double valor) {\n        if (valor <= 0) throw std::invalid_argument("valor inválido");\n        saldo_ += valor;\n    }\n\n    double saldo() const { return saldo_; }\n\nprivate:\n    std::string titular_;\n    double saldo_;\n};\n\nConta c("Ana", 100);\nc.depositar(50);\n```\n\n- **public / private / protected** controlam o acesso.\n- **Lista de inicialização** (`: titular_(...)`) inicializa os membros.\n- **const** em métodos promete não alterar o objeto.\n- **struct** é uma classe com acesso público por padrão.\n- **Destrutor** (`~Conta()`) roda ao fim da vida do objeto.\n- **Separação:** declaração no `.hpp` e definição no `.cpp`.\n- **explicit** evita conversões implícitas indesejadas.',
    essencial:
      'A classe junta dados e ações, o construtor valida a criação e o destrutor limpa ao final.',
    guiado:
      'Ao modelar:\n1. Liste dados e ações.\n2. Torne os dados privados.\n3. Valide no construtor.\n4. Marque os getters como const.',
    tecnico:
      'Os objetos locais são destruídos **automaticamente** ao sair do escopo, na ordem inversa da criação. A **Regra dos Cinco** (cópia, movimento e destrutor) vale se a classe gerencia recursos; a **Regra do Zero** prefere deixar os membros cuidarem de si. **Inicialização uniforme** `Conta c{"Ana", 100};` evita conversões perigosas. **Headers guards** (`#pragma once`) evitam inclusão dupla.',
  },
  analogia: {
    titulo: 'Fôrma de bolo',
    texto:
      'A fôrma define o formato; cada bolo tem seu recheio. O destrutor é a faxina depois da festa: roda sozinha quando o bolo sai de cena.',
    limites: 'Faxinas humanas esquecem; o destrutor roda sempre.',
  },
  demo: {
    titulo: 'Conta com saldo',
    instrucoes: 'Equivale a uma classe com depósito validado.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C++: class Conta { double saldo_; }\nclass Conta {\n  #saldo = 0;\n  depositar(v) { if (v <= 0) throw new Error("valor inválido"); this.#saldo += v; }\n  saldo() { return this.#saldo; }\n}\nconst c = new Conta();\nc.depositar(50);\nconsole.log(c.saldo());',
    },
  },
  tecnica: {
    titulo: 'Peças da classe',
    texto:
      '- Atributos privados.\n- Construtor com lista de inicialização.\n- Métodos (const quando só leem).\n- Destrutor.',
  },
  diagrama: {
    titulo: 'Vida do objeto',
    nos: [
      { forma: 'inicio', texto: 'Construtor cria e valida' },
      { forma: 'passo', texto: 'Métodos usam o estado' },
      { forma: 'passo', texto: 'O objeto sai do escopo' },
      { forma: 'fim', texto: 'Destrutor limpa' },
    ],
    descricao: 'Criação e destruição são automáticas.',
  },
  exemplo: {
    titulo: 'Método const',
    codigo: { linguagem: 'cpp', fonte: 'double saldo() const { return saldo_; }' },
    comentarios: [{ linha: 1, texto: 'const promete não modificar o objeto.' }],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Conta c("Ana", 100);\nc.depositar(50);\nstd::cout << c.saldo();',
      ['150'],
      '100 mais 50.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Para que serve um método const?',
      'Prometer que o método não altera o objeto',
      [
        ['Impedir que o objeto seja copiado para outras variáveis', 'Não impede cópias.'],
        ['Fazer o método executar apenas uma vez por programa', 'Não limita execuções.'],
      ],
      'O compilador garante a promessa.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quando o destrutor de um objeto local é chamado?',
      '{\n    Conta c("Ana", 10);\n}',
      ['ao sair do escopo', 'no fim do bloco', 'quando sai do escopo'],
      'Objetos locais são destruídos no fim do bloco.',
      [],
      [],
      'cpp',
    ),
    mc(
      'Por que usar a lista de inicialização no construtor?',
      'Para inicializar os membros diretamente, sem atribuições extras',
      [
        ['Porque o C++ não permite atribuir valores no corpo', 'Permite, mas é menos eficiente.'],
        ['Porque ela cria o objeto sempre no heap', 'Não define onde o objeto vive.'],
      ],
      'Evita construir e depois atribuir.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva depositar(saldo, valor): devolva o novo saldo; se o valor for menor ou igual a zero, devolva -1.',
    'function depositar(saldo, valor) {\n  // seu código aqui\n}',
    'function depositar(saldo, valor) {\n  if (valor <= 0) return -1;\n  return saldo + valor;\n}',
    'depositar',
    [
      { argumentos: [100, 50], esperado: 150 },
      { argumentos: [100, 0], esperado: -1 },
      { argumentos: [0, 10], esperado: 10 },
      { argumentos: [5, -3], esperado: -1 },
    ],
    ['Valide o valor primeiro.', 'Some ao saldo.'],
    'A classe valida antes de alterar o estado.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Construtor', 'Inicializa o objeto'],
        ['Destrutor', 'Limpa ao fim da vida'],
        ['private', 'Acesso só da classe'],
        ['const (método)', 'Não altera o objeto'],
      ],
      'Classes em C++.',
    ),
    completar(
      'Complete o acesso aos dados.',
      'class Conta {\n___:\n    double saldo_;\n};',
      [{ aceitas: ['private'], feedback: 'Dados internos ficam privados.' }],
      'Sete letras.',
      'cpp',
    ),
  ],
  explique: {
    enunciado: 'Explique para que servem o construtor e o destrutor.',
    modelo:
      'O construtor inicializa o objeto e garante um estado válido, e o destrutor é chamado automaticamente ao fim da vida do objeto para liberar recursos e fazer a limpeza.',
    rubrica: ['Descreveu o construtor', 'Descreveu o destrutor', 'Citou a chamada automática'],
  },
  resumo: [
    'Classe junta dados e ações.',
    'Construtor valida.',
    'Destrutor limpa.',
    'const promete não alterar.',
  ],
  cards: [
    ['Limpeza?', 'Destrutor.'],
    ['Acesso interno?', 'private.'],
    ['Não altera?', 'const.'],
    ['Inicializar membros?', 'Lista de inicialização.'],
  ],
  conexoes: {
    disciplinas: [
      'Java: classes e objetos.',
      'Engenharia de Software: modelagem.',
      'C#: classes e propriedades.',
    ],
    profissional: 'A orientação a objetos organiza projetos de qualquer tamanho.',
  },
  extra: {
    contexto:
      'Classes juntam dados e comportamentos e permitem **garantir que um objeto esteja sempre em um estado válido**. Construtores e destrutores controlam o início e o fim da vida do objeto, uma das ideias centrais do C++.',
    fundamentos:
      '**Classe:** `class Conta { public: Conta(std::string t, double s); void depositar(double v); double saldo() const; private: std::string titular_; double saldo_; };`\n- **`public`/`private`/`protected`**; em `struct` o padrão é público, em `class`, privado.\n- Convenção: membros privados terminam com `_`.\n\n**Construtor:** inicializa o objeto. Use **lista de inicialização**:\n`Conta::Conta(std::string t, double s) : titular_(std::move(t)), saldo_(s) {}`\n- Mais eficiente que atribuir no corpo e **obrigatória** para membros `const` e referências.\n- **`explicit`** em construtores de um argumento evita conversões implícitas.\n- Construtor padrão: `Conta() = default;`.\n\n**Destrutor `~Conta()`:** executado ao fim da vida do objeto (saída do escopo ou `delete`). Libera recursos.\n\n**Métodos `const`:** não alteram o estado (`double saldo() const`).\n\n**`this`:** ponteiro para o objeto atual.\n\n**Encapsulamento:** mantenha dados privados e valide nos métodos (invariantes).\n\n**Membros `static`:** pertencem à classe.\n\n**Separação:** declaração da classe no `.hpp`, definição dos métodos no `.cpp`; use **include guards** ou `#pragma once`.\n\n**Regra de ouro:** objetos devem ser **válidos desde a construção**; lance exceção se não for possível.',
    casos:
      '**Caso 1 — validação.**\nO construtor lança `std::invalid_argument` se o saldo inicial for negativo, garantindo invariantes.\n\n**Caso 2 — ordem.**\nMembros são inicializados na **ordem da declaração**, não da lista; manter a mesma ordem evita avisos.\n\n**Caso 3 — fim da vida.**\nUm objeto local é destruído automaticamente ao sair do bloco: o destrutor roda.',
  },
});
