import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cz06 = montar({
  id: 'csharp.m02.a01',
  titulo: 'C#: classes, objetos e propriedades',
  objetivo:
    'Modelar coisas do mundo real com classes, criar objetos com construtores e proteger dados com propriedades.',
  pre: ['csharp.m01.a05'],
  min: 30,
  diag: mc(
    'O que é um objeto em relação à classe?',
    'Uma instância criada a partir do molde que é a classe',
    [
      ['Um arquivo que guarda o código-fonte da classe inteira', 'Arquivo é outra coisa.'],
      ['Um método especial que roda quando o programa inicia', 'Isso é o ponto de entrada.'],
    ],
    'A classe é o molde; o objeto, a peça.',
    0,
  ),
  simples: {
    titulo: 'Moldes e peças',
    texto:
      '```\nclass Conta\n{\n    public string Titular { get; }\n    public decimal Saldo { get; private set; }\n\n    public Conta(string titular, decimal saldoInicial)\n    {\n        Titular = titular;\n        Saldo = saldoInicial;\n    }\n\n    public void Depositar(decimal valor)\n    {\n        if (valor <= 0) throw new ArgumentException("Valor inválido");\n        Saldo += valor;\n    }\n}\n\nvar c = new Conta("Ana", 100m);\nc.Depositar(50m);\n```\n\n- **Campos e propriedades:** `{ get; set; }` expõe leitura e escrita; `private set` limita a escrita à classe.\n- **Construtor:** inicializa o objeto.\n- **Modificadores:** `public`, `private`, `protected`, `internal`.\n- **Inicializador de objeto:** `new Pessoa { Nome = "Ana", Idade = 30 }`.\n- **this** refere-se ao objeto atual.\n- **static** pertence à classe, e não ao objeto.',
    essencial:
      'A classe define dados e comportamentos; as propriedades protegem os dados; o construtor deixa o objeto válido desde o início.',
    guiado:
      'Ao modelar:\n1. Liste os dados.\n2. Liste as ações.\n3. Proteja o estado.\n4. Valide no construtor e nos métodos.',
    tecnico:
      '**Encapsulamento** é manter o estado consistente. Propriedades só de leitura (`{ get; }`) e **`init`** (C# 9) permitem objetos imutáveis. Em C# 12, **construtores primários** reduzem repetição. **Tipos de referência** (class) são copiados por referência; **tipos de valor** (struct) são copiados por valor. Evite construtores que fazem trabalho pesado.',
  },
  analogia: {
    titulo: 'Fôrma de bolo',
    texto:
      'A fôrma (classe) define o formato; cada bolo assado (objeto) tem seu próprio recheio (estado), mas todos seguem o mesmo molde.',
    limites: 'Bolos não têm comportamento; objetos sim, por meio de métodos.',
  },
  demo: {
    titulo: 'Conta com saldo',
    instrucoes: 'Equivale a uma classe com depósito validado.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// C#: class Conta { public decimal Saldo { get; private set; } }\nclass Conta {\n  #saldo = 0;\n  depositar(v) { if (v <= 0) throw new Error("Valor inválido"); this.#saldo += v; }\n  get saldo() { return this.#saldo; }\n}\nconst c = new Conta();\nc.depositar(50);\nconsole.log(c.saldo);',
    },
  },
  tecnica: {
    titulo: 'Peças da classe',
    texto: '- Campos e propriedades.\n- Construtor.\n- Métodos.\n- Modificadores de acesso.',
  },
  diagrama: {
    titulo: 'Criando um objeto',
    nos: [
      { forma: 'inicio', texto: 'Escrever a classe' },
      { forma: 'passo', texto: 'new chama o construtor' },
      { forma: 'passo', texto: 'O objeto nasce com estado válido' },
      { forma: 'fim', texto: 'Chamar métodos no objeto' },
    ],
    descricao: 'Do molde ao objeto.',
  },
  exemplo: {
    titulo: 'Propriedade protegida',
    codigo: { linguagem: 'csharp', fonte: 'public decimal Saldo { get; private set; }' },
    comentarios: [{ linha: 1, texto: 'Qualquer um lê o saldo, mas só a classe o altera.' }],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'var c = new Conta("Ana", 100m);\nc.Depositar(50m);\nConsole.WriteLine(c.Saldo);',
      ['150'],
      '100 mais 50.',
      [],
      [],
      'csharp',
    ),
    mc(
      'O que faz private set em uma propriedade?',
      'Só permite alterar o valor dentro da própria classe',
      [
        ['Impede que a propriedade seja lida em qualquer lugar', 'A leitura segue pública.'],
        ['Permite alterar o valor apenas uma vez no programa', 'Isso seria init.'],
      ],
      'Leitura pública, escrita interna.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que new faz?',
      'var c = new Conta("Ana", 100m);',
      ['cria um objeto', 'cria uma instância', 'instancia a classe'],
      'Cria o objeto e chama o construtor.',
      [],
      [],
      'csharp',
    ),
    mc(
      'Qual é a função do construtor?',
      'Deixar o objeto em um estado válido ao nascer',
      [
        ['Remover o objeto da memória quando acabar o uso', 'Isso é a coleta de lixo.'],
        ['Copiar o código da classe para outro arquivo', 'Não é sua função.'],
      ],
      'Inicializa dados e valida.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva aplicarJuros(saldo, taxa, meses): taxa em % ao mês, juros compostos, arredondado para 2 casas.',
    'function aplicarJuros(saldo, taxa, meses) {\n  // seu código aqui\n}',
    'function aplicarJuros(saldo, taxa, meses) {\n  let s = saldo;\n  for (let i = 0; i < meses; i++) s *= 1 + taxa / 100;\n  return Math.round(s * 100) / 100;\n}',
    'aplicarJuros',
    [
      { argumentos: [100, 10, 2], esperado: 121 },
      { argumentos: [100, 0, 5], esperado: 100 },
      { argumentos: [200, 5, 1], esperado: 210 },
      { argumentos: [50, 10, 0], esperado: 50 },
    ],
    ['Repita o cálculo a cada mês.', 'Multiplique por 1 + taxa/100.'],
    'Regras como esta ficam em métodos da classe.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Construtor', 'Inicializa o objeto'],
        ['Propriedade', 'Acesso controlado a um dado'],
        ['this', 'O objeto atual'],
        ['static', 'Pertence à classe'],
      ],
      'Classes em C#.',
    ),
    completar(
      'Complete a criação do objeto.',
      'var c = ___ Conta("Ana", 100m);',
      [{ aceitas: ['new'], feedback: 'new instancia a classe.' }],
      'Três letras.',
      'csharp',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre classe e objeto, com um exemplo.',
    modelo:
      'A classe é o molde que descreve dados e comportamentos, e o objeto é uma instância concreta criada com new. Por exemplo, Conta é a classe e a conta da Ana, com saldo 100, é um objeto.',
    rubrica: ['Definiu classe', 'Definiu objeto', 'Deu um exemplo'],
  },
  resumo: [
    'Classe é molde; objeto é instância.',
    'Propriedades protegem o estado.',
    'O construtor valida a criação.',
    'static pertence à classe.',
  ],
  cards: [
    ['Criar objeto?', 'new.'],
    ['Leitura pública, escrita interna?', 'private set.'],
    ['O objeto atual?', 'this.'],
    ['Imutável?', 'init ou só get.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: funções e dados.',
      'Engenharia de Software: modelagem.',
      'Java: classes e objetos.',
    ],
    profissional: 'A orientação a objetos organiza sistemas grandes em partes pequenas.',
  },
  extra: {
    contexto:
      'Classes modelam entidades (Cliente, Pedido, Tarefa). Em C#, **propriedades** substituem getters e setters e dão controle sobre como os dados são acessados. É a base de ASP.NET, Entity Framework e praticamente todo código profissional.',
    fundamentos:
      '**Classe e objeto:** a classe é o molde; `new` cria uma instância.\n`public class Cliente { public string Nome { get; set; } = ""; public int Idade { get; private set; } }`\n\n**Propriedades**\n- **Auto-implementada:** `public string Nome { get; set; }`.\n- Controle: `private set` (só a classe altera), `init` (só na criação/inicialização), `required` (obrigatória ao criar).\n- Com lógica: `public int Idade { get => _idade; set { if (value < 0) throw ...; _idade = value; } }`.\n- **Calculada:** `public bool Maior => Idade >= 18;`.\n\n**Campos:** `private readonly` para valores definidos no construtor.\n\n**Construtores:** `public Cliente(string nome, int idade) { Nome = nome; Idade = idade; }`; **primary constructors** em C# 12. **Inicializador de objeto:** `new Cliente { Nome = "Ana" }`.\n\n**Modificadores de acesso:** `public`, `private`, `protected`, `internal` (mesmo assembly).\n\n**Encapsulamento:** exponha o mínimo e **valide** na entrada.\n\n**`ToString()`:** sobrescreva para exibir; **`Equals`/`GetHashCode`** para comparação por valor.\n\n**Referências:** `Cliente a = ...; Cliente b = a;` apontam para o mesmo objeto; `null` = sem objeto (`NullReferenceException` ao usar).',
    casos:
      '**Caso 1 — idade protegida.**\n`Idade { get; private set; }` e um método `FazerAniversario()` que incrementa; ninguém de fora seta valor inválido.\n\n**Caso 2 — propriedade calculada.**\n`public decimal Total => Itens.Sum(i => i.Preco);` sempre reflete os itens atuais.\n\n**Caso 3 — `required`.**\n`required string Nome` obriga informar o nome ao criar: o compilador reclama se esquecer.',
  },
});
