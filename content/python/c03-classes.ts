import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py13 = montar({
  id: 'python.m03.a03',
  titulo: 'Python: classes e objetos',
  objetivo:
    'Criar classes com atributos e métodos, usar __init__, self e entender estado de um objeto.',
  pre: ['python.m03.a02'],
  min: 30,
  diag: mc(
    'O que o método __init__ faz em uma classe?',
    'Prepara o objeto recém-criado, definindo seus atributos iniciais',
    [
      [
        'Apaga o objeto da memória assim que ele termina de ser usado',
        'Isso seria um destrutor, e não o __init__.',
      ],
      [
        'Importa módulos externos necessários para toda a classe',
        'Importações ficam no topo do arquivo.',
      ],
    ],
    '__init__ é o inicializador.',
    0,
  ),
  simples: {
    titulo: 'Moldes e objetos',
    texto:
      'Uma **classe** é um molde; um **objeto** é uma peça feita a partir dele.\n\n```\nclass Conta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\nc = Conta("Ana")\nc.depositar(50)\nprint(c.saldo)\n```\n\n- **`self`** é o próprio objeto (sempre o primeiro parâmetro dos métodos).\n- **Atributos** guardam o estado; **métodos** são as ações.\n- Cada objeto tem o seu estado: duas contas não compartilham saldo.\n- **Convenção:** nomes de classe em `CamelCase`, e atributos "privados" com `_` no começo.\n- `__str__` define como o objeto aparece no `print`.',
    essencial:
      'Classe é molde, objeto é instância. __init__ define o estado inicial, self é o próprio objeto, métodos são ações.',
    guiado:
      'Para criar uma classe:\n1. Escreva class Nome:.\n2. Defina __init__ com self.\n3. Adicione métodos.\n4. Crie objetos e chame os métodos.',
    tecnico:
      'Em Python, tudo é objeto. Atributos de instância ficam em `self`, e atributos de classe, no corpo da classe (compartilhados). Métodos especiais ("dunder") como `__str__`, `__repr__`, `__eq__` e `__len__` integram o objeto à linguagem. `@property` expõe métodos como atributos com validação. Encapsulamento é por **convenção** (`_x`), não por bloqueio.',
  },
  analogia: {
    titulo: 'Fôrma de bolo',
    texto:
      'A fôrma (classe) define o formato; cada bolo (objeto) tem seu sabor e tamanho próprios. Mudar um bolo não muda os outros nem a fôrma.',
    limites: 'Uma fôrma é física; classes podem ser alteradas em tempo de execução.',
  },
  demo: {
    titulo: 'Classe em JavaScript',
    instrucoes:
      'Este navegador executa JavaScript. Veja a mesma classe Conta escrita com class do JS.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: class Conta: def __init__(self, titular, saldo=0): ...\nclass Conta {\n  constructor(titular, saldo = 0) { this.titular = titular; this.saldo = saldo; }\n  depositar(v) { this.saldo += v; }\n}\nconst c = new Conta("Ana");\nc.depositar(50);\nconsole.log(c.titular, c.saldo);',
    },
  },
  tecnica: {
    titulo: 'Dunder úteis',
    texto:
      '- `__init__`: inicializa.\n- `__str__`: texto amigável.\n- `__repr__`: texto para depuração.\n- `__eq__`: igualdade entre objetos.\n- `__len__`: tamanho com len().',
  },
  diagrama: {
    titulo: 'Da classe ao objeto',
    nos: [
      { forma: 'inicio', texto: 'Definir a classe (molde)' },
      { forma: 'passo', texto: 'Criar objeto: Conta("Ana")' },
      { forma: 'passo', texto: '__init__ define o estado' },
      { forma: 'fim', texto: 'Métodos alteram o estado do objeto' },
    ],
    descricao: 'O objeto nasce com estado e muda por meio dos métodos.',
  },
  exemplo: {
    titulo: 'Conta com depósito',
    codigo: {
      linguagem: 'python',
      fonte:
        'class Conta:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n\nc = Conta("Ana")\nc.depositar(50)\nprint(c.saldo)',
    },
    comentarios: [
      { linha: 2, texto: '__init__ guarda titular e saldo no objeto.' },
      { linha: 6, texto: 'depositar altera o estado de self.' },
      { linha: 10, texto: 'Mostra 50.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'class A:\n    def __init__(self):\n        self.x = 3\n\na = A()\nprint(a.x)',
      ['3'],
      '__init__ define x como 3 no objeto.',
      [],
      [],
      'python',
    ),
    mc(
      'O que é self?',
      'O próprio objeto sobre o qual o método foi chamado',
      [
        ['A classe inteira, com todas as suas instâncias reunidas', 'Self é um objeto específico.'],
        [
          'Uma palavra reservada que só existe dentro de __init__',
          'Aparece em todos os métodos de instância.',
        ],
      ],
      'self liga o método ao objeto.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'class C:\n    def __init__(self):\n        self.n = 0\n    def inc(self):\n        self.n += 1\n\na = C()\na.inc()\na.inc()\nprint(a.n)',
      ['2'],
      'Duas chamadas somam 1 duas vezes.',
      [],
      [],
      'python',
    ),
    mc(
      'Dois objetos da mesma classe compartilham os atributos de instância?',
      'Não: cada objeto tem o seu próprio estado',
      [
        [
          'Sim, pois todos vêm do mesmo molde e se refletem sempre',
          'Atributos de instância são independentes.',
        ],
        ['Sim, mas apenas quando forem criados no mesmo segundo', 'O tempo não interfere.'],
      ],
      'Estado por objeto.',
      2,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar e usar uma classe Conta.',
    [
      'Escrever class Conta:',
      'Definir __init__(self, titular, saldo=0)',
      'Definir o método depositar(self, valor)',
      'Criar c = Conta("Ana") e chamar c.depositar(50)',
    ],
    'Molde primeiro, objeto depois.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['Classe', 'Molde para criar objetos'],
        ['Objeto', 'Instância com estado próprio'],
        ['Método', 'Função que pertence à classe'],
        ['Atributo', 'Dado guardado no objeto'],
      ],
      'Conceitos de classes.',
    ),
    completar(
      'Complete: o primeiro parâmetro de um método de instância é ___.',
      'class A:\n    def f(___):\n        pass',
      [{ aceitas: ['self'], feedback: 'Convenção da linguagem.' }],
      'Representa o próprio objeto.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre classe e objeto com um exemplo.',
    modelo:
      'Classe é o molde que define atributos e métodos, como Conta. Objeto é uma instância com estado próprio, como a conta da Ana. O __init__ define o estado inicial e os métodos o alteram.',
    rubrica: ['Definiu classe e objeto', 'Citou __init__ ou self', 'Deu um exemplo'],
  },
  resumo: [
    'Classe é molde; objeto é instância.',
    '__init__ define o estado inicial.',
    'self representa o objeto.',
    'Cada objeto tem estado próprio.',
  ],
  cards: [
    ['O que é __init__?', 'Inicializador do objeto.'],
    ['O que é self?', 'O próprio objeto.'],
    ['__str__ serve para?', 'Texto amigável do objeto.'],
    ['Atributos são compartilhados?', 'Os de instância não.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: classes, objetos e encapsulamento.',
      'JavaScript: class e this.',
      'Engenharia de Software: modelar o domínio com objetos.',
    ],
    profissional: 'Modelar o negócio em classes torna o código mais organizado e fácil de testar.',
  },
  extra: {
    contexto:
      'Classes permitem modelar "coisas" com dados e comportamentos juntos (conta bancária, produto, pedido). É a base da programação orientada a objetos e de quase toda biblioteca Python que você vai usar.',
    fundamentos:
      '**Classe e objeto:** a classe é o **molde**; o objeto é uma **instância** criada a partir dele.\n\n**Estrutura básica**\n`class Conta:` + `def __init__(self, titular, saldo=0):` + `self.titular = titular` + `self.saldo = saldo`.\n- **`__init__`:** construtor, roda ao criar o objeto: `c = Conta("Ana", 100)`.\n- **`self`:** o próprio objeto; sempre o primeiro parâmetro dos métodos.\n- **Atributos:** dados do objeto (`self.saldo`). **Métodos:** funções da classe (`def depositar(self, valor):`).\n\n**Estado:** cada objeto tem seus próprios valores; `c1.depositar(50)` não altera `c2`.\n\n**Métodos especiais:** `__str__` (texto ao imprimir), `__repr__` (para depuração), `__eq__` (igualdade).\n\n**Convenções:** nome de classe em **CamelCase**; atributos "internos" com `_` na frente (aviso de uso interno).\n\n**Encapsulamento:** valide dentro da classe (`depositar` rejeita valor negativo) em vez de deixar qualquer um mexer no saldo.\n\n**Atributo de classe x de instância:** os de classe são compartilhados por todas as instâncias.',
    casos:
      '**Caso 1 — conta bancária.**\n`c = Conta("Ana", 100)`; `c.depositar(50)` → saldo 150. Outra conta `Conta("Beto")` continua com 0.\n\n**Caso 2 — `__str__`.**\nSem ele, `print(c)` mostra algo como `<Conta object at 0x...>`. Com ele: "Conta de Ana: R$ 150".\n\n**Caso 3 — validação.**\n`sacar` lança `ValueError("saldo insuficiente")` se o valor passar do saldo.',
  },
});
