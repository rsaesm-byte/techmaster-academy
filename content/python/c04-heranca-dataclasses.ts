import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const py14 = montar({
  id: 'python.m03.a04',
  titulo: 'Python: herança, composição e dataclasses',
  objetivo:
    'Usar herança, sobrescrever métodos, preferir composição quando fizer sentido e simplificar classes com dataclass.',
  pre: ['python.m03.a03'],
  min: 30,
  diag: mc(
    'O que a herança permite?',
    'Reaproveitar e estender o comportamento de uma classe existente',
    [
      [
        'Copiar um arquivo para outra pasta do projeto automaticamente',
        'Herança é um conceito de classes, e não de arquivos.',
      ],
      [
        'Impedir que a classe seja usada por outras partes do programa',
        'Herança facilita o reaproveitamento.',
      ],
    ],
    'A subclasse herda atributos e métodos da superclasse.',
    0,
  ),
  simples: {
    titulo: 'Reaproveitar sem repetir',
    texto:
      '**Herança:** uma classe filha herda da mãe e pode **sobrescrever** métodos:\n\n```\nclass Animal:\n    def falar(self):\n        return "..."\n\nclass Cachorro(Animal):\n    def falar(self):\n        return "Au!"\n```\n\n`super()` chama o método da classe mãe. **Polimorfismo:** objetos diferentes respondem à mesma chamada de formas diferentes.\n\n**Composição:** um objeto *tem* outro (um `Carro` tem um `Motor`). Muitas vezes é melhor que herança: "é um" para herança, "tem um" para composição.\n\n**dataclass:** decorador que gera `__init__`, `__repr__` e `__eq__` automaticamente:\n\n```\nfrom dataclasses import dataclass\n\n@dataclass\nclass Ponto:\n    x: int\n    y: int\n```',
    essencial:
      'Herança reaproveita (é um), composição monta (tem um), dataclass elimina o código repetitivo de classes de dados.',
    guiado:
      'Decida assim:\n1. É um tipo de outra coisa? Herança.\n2. Tem uma parte? Composição.\n3. Só guarda dados? dataclass.',
    tecnico:
      'A ordem de resolução de métodos (**MRO**) define qual método é chamado em heranças múltiplas. Classes abstratas (`abc`) obrigam subclasses a implementar métodos. Hierarquias profundas ficam frágeis: o princípio **"prefira composição à herança"** reduz acoplamento. Dataclasses aceitam `frozen=True` (imutável), valores padrão e `field(default_factory=list)` para padrões mutáveis.',
  },
  analogia: {
    titulo: 'Árvore genealógica e peças',
    texto:
      'Um cachorro é um animal e herda traços dele. Já um carro não é um motor: ele tem um motor. Usar a relação certa evita árvores confusas.',
    limites: 'Na biologia a herança é fixa; no código, trocar a relação depois custa refatoração.',
  },
  demo: {
    titulo: 'Herança em JavaScript',
    instrucoes:
      'Veja o equivalente em JS com extends e super. Execute e compare com o código Python.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Python: class Cachorro(Animal): def falar(self): return "Au!"\nclass Animal { falar() { return "..."; } }\nclass Cachorro extends Animal { falar() { return "Au!"; } }\nfor (const a of [new Animal(), new Cachorro()]) console.log(a.falar());',
    },
  },
  tecnica: {
    titulo: 'Escolhendo',
    texto:
      '- É um: herança.\n- Tem um: composição.\n- Apenas dados: dataclass.\n- Contrato obrigatório: classe abstrata.',
  },
  diagrama: {
    titulo: 'Polimorfismo',
    nos: [
      { forma: 'inicio', texto: 'Lista de animais diferentes' },
      { forma: 'passo', texto: 'Chamar falar() em cada um' },
      { forma: 'passo', texto: 'Cada classe responde do seu jeito' },
      { forma: 'fim', texto: 'O código chamador não precisa saber o tipo' },
    ],
    descricao: 'Mesma chamada, comportamentos diferentes.',
  },
  exemplo: {
    titulo: 'Animais e dataclass',
    codigo: {
      linguagem: 'python',
      fonte:
        'class Animal:\n    def falar(self):\n        return "..."\n\nclass Cachorro(Animal):\n    def falar(self):\n        return "Au!"\n\nfor a in [Animal(), Cachorro()]:\n    print(a.falar())',
    },
    comentarios: [
      { linha: 5, texto: 'Cachorro sobrescreve falar.' },
      { linha: 8, texto: 'O mesmo laço serve para os dois tipos.' },
      { linha: 9, texto: 'Mostra ... e depois Au!.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'class A:\n    def f(self):\n        return "A"\nclass B(A):\n    pass\nprint(B().f())',
      ['A'],
      'B herda f de A.',
      [],
      [],
      'python',
    ),
    mc(
      'Quando preferir composição à herança?',
      'Quando a relação é "tem um" e não "é um"',
      [
        ['Quando a classe nova for exatamente um tipo da outra', 'Aí a herança é adequada.'],
        ['Quando o código tiver poucas linhas no arquivo', 'O tamanho não decide.'],
      ],
      'Composição reduz o acoplamento.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'class A:\n    def f(self):\n        return 1\nclass B(A):\n    def f(self):\n        return super().f() + 1\nprint(B().f())',
      ['2'],
      'super().f() devolve 1 e soma 1.',
      [],
      [],
      'python',
    ),
    mc(
      'O que o decorador @dataclass gera automaticamente?',
      '__init__, __repr__ e __eq__ a partir dos campos anotados',
      [
        ['Uma conexão com o banco de dados para guardar os objetos', 'Não faz persistência.'],
        ['Uma interface gráfica para editar os campos da classe', 'Não gera interface.'],
      ],
      'Menos código repetitivo.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar uma subclasse que sobrescreve um método.',
    [
      'Definir a classe mãe Animal com falar()',
      'Declarar class Cachorro(Animal):',
      'Sobrescrever falar() em Cachorro',
      'Chamar falar() em objetos dos dois tipos',
    ],
    'Mãe, filha, sobrescrita e uso.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['Herança', 'Relação "é um"'],
        ['Composição', 'Relação "tem um"'],
        ['Polimorfismo', 'Mesma chamada, respostas diferentes'],
        ['dataclass', 'Gera __init__ e __repr__'],
      ],
      'Relações entre classes.',
    ),
    completar(
      'Complete: para chamar o método da classe mãe usa-se ___().',
      'class B(A):\n    def f(self):\n        return ___().f()',
      [{ aceitas: ['super'], feedback: 'super acessa a classe mãe.' }],
      'Evita repetir a lógica.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre herança e composição.',
    modelo:
      'Herança expressa a relação "é um": a subclasse reaproveita e pode sobrescrever o comportamento da classe mãe. Composição expressa "tem um": um objeto usa outro como parte. Prefiro composição quando a relação não é de tipo, pois reduz o acoplamento.',
    rubrica: [
      'Definiu herança como é um',
      'Definiu composição como tem um',
      'Citou acoplamento ou critério de escolha',
    ],
  },
  resumo: [
    'Herança: é um. Composição: tem um.',
    'Polimorfismo: mesma chamada, respostas diferentes.',
    'super() acessa a classe mãe.',
    'dataclass reduz código repetitivo.',
  ],
  cards: [
    ['O que é MRO?', 'Ordem de busca de métodos.'],
    ['O que faz super()?', 'Acessa a classe mãe.'],
    ['Quando usar dataclass?', 'Classes que guardam dados.'],
    ['Princípio?', 'Prefira composição à herança.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: herança, polimorfismo e SOLID.',
      'JavaScript: extends e super.',
      'Engenharia de Software: acoplamento e coesão.',
    ],
    profissional:
      'Escolher bem entre herança e composição evita sistemas rígidos e difíceis de manter.',
  },
  extra: {
    contexto:
      'Quando classes se relacionam, surgem duas ideias: **herança** (é um tipo de) e **composição** (tem um). Escolher bem evita hierarquias confusas. `dataclass` corta o código repetitivo de classes que só guardam dados.',
    fundamentos:
      '**Herança:** uma classe filha reaproveita a mãe.\n`class Poupanca(Conta):` herda atributos e métodos de `Conta`.\n- **Sobrescrever:** definir o mesmo método na filha com outro comportamento.\n- **`super()`:** chama a versão da mãe: `super().__init__(titular, saldo)`.\n\n**Composição:** uma classe **contém** objetos de outra. `class Pedido:` com uma lista de `Item`. Mais flexível que herança.\n\n**Regra prática:** use herança só quando a relação for realmente "**é um**" (Poupança **é uma** Conta). Para "**tem um**" (Pedido **tem** itens), use composição. **Prefira composição** na dúvida.\n\n**Polimorfismo:** objetos diferentes respondendo ao mesmo método (`forma.area()`), cada um do seu jeito.\n\n**dataclass**\n`from dataclasses import dataclass` e `@dataclass` sobre a classe: gera sozinho `__init__`, `__repr__` e `__eq__`.\n`class Ponto:` com `x: float` e `y: float`.\n- `field(default_factory=list)` para padrões mutáveis.\n- `@dataclass(frozen=True)` torna imutável.\n\n**Cuidado:** hierarquias profundas ficam difíceis de manter.',
    casos:
      '**Caso 1 — herança adequada.**\n`ContaPoupanca(Conta)` adiciona `render_juros()`, reaproveitando depósito e saque.\n\n**Caso 2 — composição.**\n`Carro` tem um `Motor`. Trocar o motor não exige mudar a "árvore" de classes.\n\n**Caso 3 — dataclass.**\n`Produto(nome="Mouse", preco=50)` já vem com `__init__`, `__repr__` legível e comparação por valores.',
  },
});
