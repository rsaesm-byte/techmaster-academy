import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'csharp.m02.a02',
  resumo:
    'C#: herança com dois-pontos, base, virtual e override, new, sealed, polimorfismo, upcasting e downcasting com is e as, classes abstratas básicas, composição versus herança e princípio de Liskov.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Reaproveitar e especializar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Herança** cria uma classe (derivada) a partir de outra (base), reaproveitando seus membros e acrescentando ou alterando comportamentos. **Polimorfismo** permite tratar objetos de classes derivadas pelo tipo da base, cada um respondendo à sua maneira. A relação é **"é um"**: um `Gerente` é um `Funcionario`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **árvore genealógica de tipos**: "Veículo" define o que todos fazem (acelerar); "Carro" e "Moto" herdam e cada um faz do seu jeito. Quem chama `veiculo.Acelerar()` não precisa saber qual é.',
            },
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class Funcionario\n{\n    public string Nome { get; }\n    public decimal Salario { get; }\n    public Funcionario(string nome, decimal salario) { Nome = nome; Salario = salario; }\n\n    public virtual decimal CalcularBonus() => Salario * 0.05m;       // virtual: pode ser sobrescrito\n}\n\npublic class Gerente : Funcionario                                    // dois-pontos: herda de\n{\n    public Gerente(string nome, decimal salario) : base(nome, salario) { }   // chama o construtor da base\n    public override decimal CalcularBonus() => Salario * 0.20m;      // override: sobrescreve\n}',
              legenda:
                'Em C#, o método precisa ser marcado `virtual` para poder ser sobrescrito com `override`.',
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Palavras-chave da herança',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Palavra', 'Função'],
              linhas: [
                ['`:` (dois-pontos)', 'indica a classe base (e interfaces)'],
                ['`base(...)` / `base.Metodo()`', 'acessa a base'],
                ['`virtual`', 'permite sobrescrever'],
                ['`override`', 'sobrescreve um membro `virtual` ou `abstract`'],
                ['`sealed`', 'impede herança (classe) ou nova sobrescrita (método)'],
                ['`new` (ocultação)', 'esconde um membro herdado — **evite**'],
                ['`abstract`', 'membro sem corpo; classe não instanciável'],
                ['`protected`', 'visível para a classe e derivadas'],
              ],
              legenda:
                'C# tem herança **simples** de classes, mas uma classe pode implementar várias **interfaces**. A raiz é `System.Object`.',
            },
          ],
        },
        {
          titulo: 'Polimorfismo e conversões',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'Funcionario[] equipe = { new Funcionario("Ana", 3000m), new Gerente("Bruno", 8000m) };\nforeach (var f in equipe)\n    Console.WriteLine($"{f.Nome}: {f.CalcularBonus():C}");      // cada um usa a sua versão\n\nobject o = equipe[1];\nif (o is Gerente g)                       // testa o tipo e converte\n    Console.WriteLine($"{g.Nome} é gerente");\n\nvar talvez = o as Funcionario;            // converte ou devolve null (sem exceção)\nvar certeza = (Gerente)o;                 // exceção InvalidCastException se não for',
              legenda:
                '`is` com padrão (`is Gerente g`) é a forma mais segura e legível de converter.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conversão', 'Direção', 'Segurança'],
              linhas: [
                ['upcast', 'derivada → base', 'automática e segura'],
                ['downcast com `is`/`as`', 'base → derivada', 'segura (testa antes)'],
                [
                  'downcast com cast `( )`',
                  'base → derivada',
                  'pode lançar `InvalidCastException`',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Composição ou herança?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Herança', 'Composição'],
              linhas: [
                ['relação', '"é um"', '"tem um"'],
                ['exemplo', '`Gerente` é um `Funcionario`', '`Carro` tem um `Motor`'],
                ['acoplamento', 'alto', 'baixo (depende de interface)'],
                ['flexibilidade', 'fixa na compilação', 'troca em execução'],
              ],
              legenda:
                'Conselho clássico: **prefira composição à herança**; use herança quando a relação "é um" valer em todos os casos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Princípio de Substituição de Liskov:** em qualquer lugar onde se espera a base, a derivada deve funcionar **sem surpresas**.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Hierarquia com classe abstrata',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public abstract class Forma\n{\n    public abstract double Area();                         // cada derivada implementa\n    public override string ToString() => $"{GetType().Name} de área {Area():F2}";\n}\n\npublic class Retangulo(double largura, double altura) : Forma\n{\n    public override double Area() => largura * altura;\n}\n\npublic class Circulo(double raio) : Forma\n{\n    public override double Area() => Math.PI * raio * raio;\n}\n\nList<Forma> formas = [new Retangulo(2, 3), new Circulo(1)];\ndouble total = formas.Sum(f => f.Area());                  // polimorfismo\nformas.ForEach(Console.WriteLine);',
              legenda:
                'Para somar as áreas, o código **não precisa saber** quais formas existem: adicionar `Triangulo` não muda nada aqui.',
            },
          ],
        },
        {
          titulo: 'Chamando a versão da base',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'csharp',
              fonte:
                'public class FuncionarioHorista : Funcionario\n{\n    public int HorasExtras { get; set; }\n    public FuncionarioHorista(string nome, decimal salario) : base(nome, salario) { }\n\n    public override decimal CalcularBonus() => base.CalcularBonus() + HorasExtras * 20m;\n}',
              legenda:
                '`base.Metodo()` reaproveita o comportamento da classe base e acrescenta o específico.',
            },
          ],
        },
        {
          titulo: 'Roteiro para decidir',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pergunte: "é um" em todos os casos?',
                  texto: 'Se não, use composição ou interface.',
                },
                {
                  titulo: 'Ponha o comum na base',
                  texto: 'Atributos e comportamentos compartilhados.',
                },
                {
                  titulo: 'Marque `virtual` só o que deve variar',
                  texto: 'O padrão deve ser fechado.',
                },
                {
                  titulo: 'Use `override` com clareza',
                  texto: 'E `sealed` quando não quiser mais variações.',
                },
                {
                  titulo: 'Teste usando o tipo base',
                  texto: 'Se só funciona com a derivada, a abstração vaza.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Frameworks usam bastante herança (controllers do ASP.NET, páginas, classes de teste), enquanto equipes experientes preferem composição e interfaces no código de negócio, pela facilidade de testar. Ler hierarquias existentes (quem sobrescreve o quê, o que a base garante) é uma habilidade diária em projetos grandes.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Herdar só para reaproveitar código** (sem "é um"): expõe métodos indevidos e acopla.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `virtual`/`override`:** sem eles não há polimorfismo, e o compilador pode apenas avisar de ocultação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `new` para esconder membro:** o método chamado depende do tipo da **variável**, gerando bugs sutis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Downcast com cast direto:** `InvalidCastException`. Use `is`.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Hierarquias profundas** e frágeis.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar método `virtual` no construtor:** a derivada pode ainda não estar inicializada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobrescrita que quebra o contrato** da base (viola Liskov).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`protected` demais** expõe o interior às derivadas. Prefira métodos protegidos a campos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe criou `Relatorio`, `RelatorioPdf`, `RelatorioExcel`, `RelatorioPdfAssinado`... Cada requisito novo multiplicava classes. Refatoraram para composição: `Relatorio` recebe um `IExportador` e uma lista de `IDecorador`. Combinações novas passaram a ser configuração, e não novas classes. É um exemplo clássico de por que se prefere composição à herança.',
            },
          ],
        },
        {
          titulo: 'Por dentro: despacho virtual',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada tipo tem uma **tabela de métodos virtuais**; a chamada a um método `virtual` consulta a tabela do **tipo real** do objeto em execução. Já os membros não virtuais são resolvidos em **compilação**, pelo tipo declarado da variável. Por isso `new` (ocultação) e `override` se comportam de forma diferente quando a variável é do tipo da base. O JIT consegue eliminar a chamada virtual quando sabe o tipo exato (*devirtualização*), e classes `sealed` ajudam nessa otimização.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Herança', '`class B : A`, relação "é um"'],
                ['`virtual` / `override`', 'habilita e executa o polimorfismo'],
                ['`base`', 'acessa a classe base'],
                ['`is` / `as`', 'conversões seguras'],
                ['`abstract`', 'esqueleto não instanciável'],
                ['Composição', '"tem um", preferível'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'Para sobrescrever em C#, o que a base precisa declarar?',
                  '`virtual` (ou `abstract`)',
                ],
                ['Qual a forma segura de fazer downcast?', '`is` com padrão ou `as`'],
                ['O que faz `sealed`?', 'impede herdar a classe ou sobrescrever o método'],
                [
                  'Quando preferir composição?',
                  'quando a relação for "tem um" ou a hierarquia ficar frágil',
                ],
                [
                  'O que é polimorfismo?',
                  'tratar objetos derivados pelo tipo da base, cada um respondendo à sua maneira',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Interfaces e classes abstratas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
