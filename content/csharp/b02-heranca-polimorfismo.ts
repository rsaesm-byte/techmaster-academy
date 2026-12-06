import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz07 = montar({
  id: 'csharp.m02.a02',
  titulo: 'C#: herança e polimorfismo',
  objetivo:
    'Reaproveitar código com herança e usar virtual, override e base para tratar tipos diferentes do mesmo jeito.',
  pre: ['csharp.m02.a01'],
  min: 30,
  diag: mc(
    'Qual palavra permite que uma classe filha reescreva um método?',
    'override, para métodos marcados como virtual na classe base',
    [
      ['new, que cria outro objeto na memória', 'new instancia objetos.'],
      ['static, que fixa o método na classe sem herança', 'static não é sobrescrito.'],
    ],
    'virtual na base e override na filha.',
    0,
  ),
  simples: {
    titulo: 'Famílias de classes',
    texto:
      '```\nclass Animal\n{\n    public string Nome { get; }\n    public Animal(string nome) { Nome = nome; }\n    public virtual string Som() => "...";\n}\n\nclass Cachorro : Animal\n{\n    public Cachorro(string nome) : base(nome) { }\n    public override string Som() => "Au!";\n}\n\nAnimal a = new Cachorro("Rex");\nConsole.WriteLine(a.Som()); // Au!\n```\n\n- **Herança:** `: ClasseBase` (uma só base).\n- **virtual / override:** permitem especializar.\n- **base:** chama o construtor ou método da base.\n- **Polimorfismo:** a variável do tipo base executa o método da classe real.\n- **sealed:** impede novas heranças.\n- **is / as:** `if (a is Cachorro c) { ... }`.\n\nPrefira **composição** quando a relação for "tem um" em vez de "é um".',
    essencial:
      'A herança reaproveita código; o polimorfismo executa o método do tipo real do objeto.',
    guiado:
      'Ao herdar:\n1. Confirme que a relação é "é um".\n2. Marque virtual na base.\n3. Use override na filha.\n4. Chame base quando necessário.',
    tecnico:
      'O C# permite **uma** classe base, mas **várias interfaces**. Sem `virtual`, o método não é substituído (ocultar com `new` causa confusão). Princípio de **Liskov**: uma filha deve poder substituir a base sem surpresas. Hierarquias profundas são frágeis: favoreça composição e interfaces. O pattern matching com `switch` é uma alternativa moderna a cadeias de herança.',
  },
  analogia: {
    titulo: 'Árvore genealógica',
    texto:
      'Os filhos herdam traços dos pais, mas cada um tem seu jeito. Chamar "falar" para qualquer filho produz a fala de cada um.',
    limites: 'Pessoas herdam genes; classes herdam código por decisão do programador.',
  },
  demo: {
    titulo: 'Sons diferentes',
    instrucoes: 'Equivale a métodos sobrescritos.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: virtual / override\nclass Animal { som() { return "..."; } }\nclass Cachorro extends Animal { som() { return "Au!"; } }\nclass Gato extends Animal { som() { return "Miau!"; } }\nfor (const a of [new Cachorro(), new Gato(), new Animal()]) console.log(a.som());',
    },
  },
  tecnica: {
    titulo: 'Palavras-chave',
    texto: '- : para herdar.\n- virtual e override.\n- base.\n- sealed e abstract.',
  },
  diagrama: {
    titulo: 'Chamada polimórfica',
    nos: [
      { forma: 'inicio', texto: 'Variável do tipo Animal' },
      { forma: 'passo', texto: 'Referencia um Cachorro' },
      { forma: 'passo', texto: 'Chama Som()' },
      { forma: 'fim', texto: 'Executa o override do Cachorro' },
    ],
    descricao: 'O tipo real decide.',
  },
  exemplo: {
    titulo: 'Herança com override',
    codigo: {
      linguagem: 'csharp',
      fonte:
        'class Cachorro : Animal\n{\n    public Cachorro(string nome) : base(nome) { }\n    public override string Som() => "Au!";\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Cachorro herda de Animal.' },
      { linha: 3, texto: 'Chama o construtor da base.' },
      { linha: 4, texto: 'Sobrescreve o método.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Animal a = new Cachorro("Rex");\nConsole.WriteLine(a.Som());',
      ['Au!'],
      'O override do Cachorro é executado.',
      [{ resposta: '...', feedback: 'Isso seria sem override.' }],
      [],
      'csharp',
    ),
    mc(
      'Quantas classes base diretas uma classe C# pode ter?',
      'Uma, mas pode implementar várias interfaces',
      [
        ['Quantas forem necessárias, sem limite algum', 'C# não tem herança múltipla de classes.'],
        ['Nenhuma, pois herança não existe em C#', 'Existe herança de classes.'],
      ],
      'Herança simples de classe.',
      0,
    ),
  ],
  indep: [
    prever(
      'Para que serve base(nome)?',
      'public Cachorro(string nome) : base(nome) { }',
      ['chamar o construtor da classe base', 'chama o construtor da base', 'construtor da base'],
      'Inicializa a parte herdada.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Quando preferir composição à herança?',
      'Quando a relação é "tem um" e não "é um"',
      [
        [
          'Quando se quer a hierarquia de classes mais profunda possível',
          'Hierarquias profundas são frágeis.',
        ],
        [
          'Quando o método da base nunca deve ser reaproveitado',
          'A composição também reaproveita.',
        ],
      ],
      'Composição é mais flexível.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva maisCaro(produtos) que receba uma lista de {nome, preco} e devolva o nome do produto mais caro; lista vazia devolve null.',
    'function maisCaro(produtos) {\n  // seu código aqui\n}',
    'function maisCaro(produtos) {\n  if (produtos.length === 0) return null;\n  let melhor = produtos[0];\n  for (const p of produtos) if (p.preco > melhor.preco) melhor = p;\n  return melhor.nome;\n}',
    'maisCaro',
    [
      {
        argumentos: [
          [
            { nome: 'a', preco: 3 },
            { nome: 'b', preco: 9 },
          ],
        ],
        esperado: 'b',
      },
      { argumentos: [[]], esperado: null },
      { argumentos: [[{ nome: 'x', preco: 1 }]], esperado: 'x' },
    ],
    ['Guarde o melhor visto até agora.', 'Compare os preços.'],
    'Percorrer e guardar o melhor é um padrão clássico.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['virtual', 'Permite sobrescrever'],
        ['override', 'Reescreve o método da base'],
        ['base', 'Acessa a classe base'],
        ['sealed', 'Impede herança'],
      ],
      'Herança em C#.',
    ),
    completar(
      'Complete a herança.',
      'class Cachorro ___ Animal { }',
      [{ aceitas: [':'], feedback: 'Os dois-pontos indicam a herança.' }],
      'Um único símbolo.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique polimorfismo com um exemplo.',
    modelo:
      'Polimorfismo é tratar objetos de classes diferentes pela mesma interface da base, e cada um executa seu próprio comportamento. Uma variável Animal pode guardar um Cachorro ou um Gato, e Som() produz o som de cada um.',
    rubrica: ['Definiu polimorfismo', 'Citou a base comum', 'Deu exemplo'],
  },
  resumo: [
    'Herança reaproveita código.',
    'virtual e override especializam.',
    'O tipo real decide o método.',
    'Composição é a alternativa flexível.',
  ],
  cards: [
    ['Herdar?', 'Dois-pontos.'],
    ['Reescrever?', 'override.'],
    ['Base?', 'base.'],
    ['Uma base só?', 'Sim.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: princípios SOLID.',
      'Java: herança e polimorfismo.',
      'Python: herança.',
    ],
    profissional: 'Frameworks usam herança e polimorfismo o tempo todo.',
  },
  extra: {
    contexto:
      'Herança e polimorfismo reaproveitam código e permitem tratar tipos diferentes de modo uniforme: uma lista de `Funcionario` onde cada cargo calcula o bônus à sua maneira.',
    fundamentos:
      '**Herança:** `public class Gerente : Funcionario { ... }` (só **uma** classe base; todo tipo herda de `object`).\n- **`base(...)`** chama o construtor da base: `public Gerente(string n) : base(n) { }`.\n\n**Polimorfismo**\n- Na base: **`virtual`** — `public virtual decimal Bonus() => Salario * 0.1m;`\n- Na filha: **`override`** — `public override decimal Bonus() => Salario * 0.3m;`\n- `Funcionario f = new Gerente(...); f.Bonus();` executa a versão **do objeto real**.\n- **`abstract`:** método sem corpo que a filha **deve** implementar (classe base abstrata não instancia).\n- **`sealed`:** impede mais herança/override.\n- **`new`** (ocultar membro) é diferente de `override`: evite.\n\n**Verificação de tipo:** `if (f is Gerente g) { g.Aprovar(); }` e `as`.\n\n**Relação "é um":** use herança só quando for **verdade**; para "tem um", prefira **composição**.\n\n**Acesso:** `protected` permite que filhas usem o membro.\n\n**Boas práticas:** hierarquias rasas, comportamento previsível (**princípio de substituição de Liskov**: onde se usa a base, a filha deve funcionar).',
    casos:
      '**Caso 1 — folha de pagamento.**\n`foreach (var f in funcionarios) total += f.Bonus();` funciona para qualquer cargo.\n\n**Caso 2 — esqueceu `virtual`/`override`.**\nSem `virtual` na base, não há polimorfismo: sempre roda a versão da base.\n\n**Caso 3 — acesso específico.**\n`if (f is Gerente g) g.Aprovar();` usa recursos só do gerente com segurança.',
  },
});
