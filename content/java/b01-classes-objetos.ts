import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const jv06 = montar({
  id: 'java.m02.a01',
  titulo: 'Java POO: classes, objetos e construtores',
  objetivo:
    'Criar classes com atributos e métodos, instanciar objetos com new e inicializá-los com construtores.',
  pre: ['java.m01.a05'],
  min: 30,
  diag: mc(
    'O que a palavra-chave new faz?',
    'Cria um novo objeto a partir de uma classe',
    [
      ['Declara uma variável do tipo inteiro na memória', 'Isso é feito com int e semelhantes.'],
      ['Importa uma biblioteca para o arquivo atual', 'Isso é feito com import.'],
    ],
    'new chama o construtor e devolve a referência.',
    0,
  ),
  simples: {
    titulo: 'Moldes e objetos',
    texto:
      'Uma **classe** descreve atributos (dados) e métodos (ações). Um **objeto** é uma instância.\n\n```\npublic class Conta {\n    String titular;\n    double saldo;\n\n    Conta(String titular, double saldo) {   // construtor\n        this.titular = titular;\n        this.saldo = saldo;\n    }\n\n    void depositar(double valor) {\n        this.saldo += valor;\n    }\n}\n\nConta c = new Conta("Ana", 100);\nc.depositar(50);\nSystem.out.println(c.saldo);   // 150.0\n```\n\n- **Construtor:** mesmo nome da classe, sem tipo de retorno; inicializa o objeto.\n- **`this`:** o próprio objeto.\n- Variáveis de objeto guardam **referências**: `Conta d = c;` aponta para o **mesmo** objeto.\n- Sem referência (`null`), acessar membros lança **NullPointerException**.',
    essencial:
      'Classe é o molde, objeto é a instância criada com new. O construtor inicializa o estado e this é o próprio objeto.',
    guiado:
      'Para criar uma classe:\n1. Declare atributos.\n2. Escreva o construtor.\n3. Adicione métodos.\n4. Crie objetos com new.',
    tecnico:
      'Objetos ficam no **heap**; variáveis locais e referências, na **pilha**. Se não houver construtor, o compilador cria um **construtor padrão** sem parâmetros. É possível **sobrecarregar** construtores e encadeá-los com `this(...)`. Cada classe pública vai em seu próprio arquivo. `equals` e `hashCode` definem a igualdade entre objetos.',
  },
  analogia: {
    titulo: 'Fôrma e bolos',
    texto:
      'A fôrma (classe) define o formato e cada bolo (objeto) tem seu recheio. Dois bolos não se misturam, mas duas etiquetas podem apontar para o mesmo bolo (referências).',
    limites: 'Um bolo é físico; em Java, referências copiadas apontam para o mesmo objeto.',
  },
  demo: {
    titulo: 'Conta em JS',
    instrucoes: 'O equivalente em JavaScript mostra a mesma ideia de classe, construtor e método.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: class Conta { Conta(String t, double s) {...} void depositar(double v) {...} }\nclass Conta {\n  constructor(titular, saldo) { this.titular = titular; this.saldo = saldo; }\n  depositar(v) { this.saldo += v; }\n}\nconst c = new Conta("Ana", 100);\nc.depositar(50);\nconsole.log(c.saldo);',
    },
  },
  tecnica: {
    titulo: 'Lembretes',
    texto:
      '- new cria o objeto.\n- O construtor tem o nome da classe.\n- this é o objeto atual.\n- null causa NullPointerException.',
  },
  diagrama: {
    titulo: 'Da classe ao objeto',
    nos: [
      { forma: 'inicio', texto: 'Definir a classe' },
      { forma: 'passo', texto: 'new Conta("Ana", 100)' },
      { forma: 'passo', texto: 'O construtor inicializa o estado' },
      { forma: 'fim', texto: 'Métodos usam e alteram o estado' },
    ],
    descricao: 'Molde, criação e uso.',
  },
  exemplo: {
    titulo: 'Conta com depósito',
    codigo: {
      linguagem: 'java',
      fonte: 'Conta c = new Conta("Ana", 100);\nc.depositar(50);\nSystem.out.println(c.saldo);',
    },
    comentarios: [
      { linha: 1, texto: 'new chama o construtor.' },
      { linha: 2, texto: 'O método altera o saldo.' },
      { linha: 3, texto: 'Mostra 150.0.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Conta a = new Conta("Ana", 10);\nConta b = a;\nb.depositar(5);\nSystem.out.println(a.saldo);',
      ['15.0', '15'],
      'a e b apontam para o mesmo objeto.',
      [{ resposta: '10.0', feedback: 'Não há cópia: a referência é a mesma.' }],
      [],
      'java',
    ),
    mc(
      'Qual é a função do construtor?',
      'Inicializar o objeto quando ele é criado',
      [
        ['Destruir o objeto quando ele não for mais necessário', 'O Java usa o coletor de lixo.'],
        ['Converter o objeto em texto para exibição', 'Isso é toString.'],
      ],
      'Garante um estado inicial válido.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que ocorre?',
      'Conta c = null;\nSystem.out.println(c.saldo);',
      ['NullPointerException', 'erro'],
      'c não aponta para objeto algum.',
      [],
      [],
      'java',
    ),
    mc(
      'O que é this?',
      'Uma referência ao próprio objeto atual',
      [
        ['Uma referência à classe pai do objeto atual', 'Isso é super.'],
        ['Uma variável global compartilhada por todas as classes', 'Não é global.'],
      ],
      'Útil para diferenciar parâmetro e atributo.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar e usar um objeto.',
    [
      'Declarar a classe com atributos e construtor',
      'Criar com new Conta("Ana", 100)',
      'Chamar c.depositar(50)',
      'Ler o estado atualizado',
    ],
    'Molde, instância, uso e leitura.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Classe', 'Molde de objetos'],
        ['Objeto', 'Instância criada com new'],
        ['Construtor', 'Inicializa o objeto'],
        ['this', 'O objeto atual'],
      ],
      'Vocabulário de classes.',
    ),
    completar(
      'Complete para criar o objeto.',
      'Conta c = ___ Conta("Ana", 100);',
      [{ aceitas: ['new'], feedback: 'new cria a instância.' }],
      'Chama o construtor.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre classe e objeto em Java.',
    modelo:
      'A classe é o molde com atributos e métodos; o objeto é uma instância criada com new, cujo construtor inicializa o estado. Variáveis guardam referências, então duas variáveis podem apontar para o mesmo objeto.',
    rubrica: ['Definiu classe e objeto', 'Citou new e construtor', 'Citou referências'],
  },
  resumo: [
    'Classe é molde; objeto é instância.',
    'new chama o construtor.',
    'this é o objeto atual.',
    'Referências podem apontar para o mesmo objeto.',
  ],
  cards: [
    ['Criar objeto?', 'new.'],
    ['Construtor?', 'Mesmo nome da classe.'],
    ['Referência nula?', 'null.'],
    ['Erro de null?', 'NullPointerException.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: classes e objetos.',
      'Python: __init__ e self.',
      'Engenharia de Software: modelagem do domínio.',
    ],
    profissional: 'Modelar o problema em classes é o núcleo do desenvolvimento em Java.',
  },
  extra: {
    contexto:
      'Classes permitem modelar entidades do mundo real (Cliente, Produto, Chamado) juntando dados e comportamentos. É o centro da programação orientada a objetos e de quase todo código Java de empresa.',
    fundamentos:
      '**Classe x objeto:** a classe é o **molde**; o objeto é uma **instância** criada com `new`.\n\n`class Cliente {` + `String nome;` + `int idade;` + `void apresentar() { System.out.println("Sou " + nome); }` + `}`\n`Cliente c = new Cliente();` `c.nome = "Ana";` `c.apresentar();`\n\n**Construtor:** método especial **sem tipo de retorno** e com o **nome da classe**, chamado no `new`.\n`Cliente(String nome, int idade) { this.nome = nome; this.idade = idade; }`\n- Se você não criar nenhum, o Java cria um construtor padrão vazio; ao criar um com parâmetros, ele **deixa de existir**.\n- **`this`** refere-se ao próprio objeto (distingue atributo de parâmetro).\n\n**Referências:** `Cliente a = new Cliente(...); Cliente b = a;` → ambos apontam para o **mesmo** objeto. `null` significa "nenhum objeto"; usar um método em `null` causa `NullPointerException`.\n\n**Estado e comportamento:** atributos guardam o estado; métodos o alteram ou consultam.\n\n**Convenções:** classes em CamelCase (`ContaBancaria`), métodos e atributos em camelCase, **uma classe por arquivo**.\n\n**toString():** sobrescreva para imprimir o objeto de forma legível.',
    casos:
      '**Caso 1 — criar vários clientes.**\n`new Cliente("Ana", 30)` e `new Cliente("Beto", 25)` são objetos independentes.\n\n**Caso 2 — referência compartilhada.**\n`b = a; b.nome = "X";` também muda `a.nome`, porque é o mesmo objeto.\n\n**Caso 3 — NullPointerException.**\n`Cliente c = null; c.apresentar();` falha. Sempre inicialize ou verifique antes.',
  },
});
