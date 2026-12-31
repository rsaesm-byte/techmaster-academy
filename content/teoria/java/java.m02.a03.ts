import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m02.a03',
  resumo:
    'Java POO: herança com extends, super, sobrescrita de métodos, @Override, polimorfismo, upcasting e downcasting, instanceof, classes final, composição versus herança e o princípio de substituição de Liskov.',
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
                '**Herança** permite criar uma classe (a **subclasse**) a partir de outra (a **superclasse**), reaproveitando seus atributos e métodos e acrescentando ou alterando comportamentos. O **polimorfismo** permite tratar objetos de subclasses diferentes por meio do tipo da superclasse, e cada um **responde à sua maneira**. A relação é do tipo **"é um"**: um `Gerente` **é um** `Funcionario`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **árvore genealógica de tipos**: "Animal" define o que todos fazem (comer, dormir); "Cachorro" e "Gato" herdam isso e cada um faz seu próprio **som**. Quem chama `animal.emitirSom()` não precisa saber qual é.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Funcionario {\n    protected String nome;\n    protected double salario;\n    public Funcionario(String nome, double salario) { this.nome = nome; this.salario = salario; }\n    public double calcularBonus() { return salario * 0.05; }\n}\n\npublic class Gerente extends Funcionario {\n    public Gerente(String nome, double salario) { super(nome, salario); }  // chama o construtor da superclasse\n    @Override\n    public double calcularBonus() { return salario * 0.20; }               // sobrescreve\n}',
              legenda:
                '`extends` declara a herança; `super(...)` inicializa a parte herdada; `@Override` pede ao compilador que confira a sobrescrita.',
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
          titulo: 'Sobrescrita x sobrecarga',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Sobrescrita (override)', 'Sobrecarga (overload)'],
              linhas: [
                ['onde', 'subclasse e superclasse', 'na mesma classe (ou herdada)'],
                ['assinatura', '**igual**', '**diferente** (parâmetros)'],
                [
                  'decidida',
                  'em tempo de **execução** (pelo objeto real)',
                  'em **compilação** (pelos argumentos)',
                ],
                ['objetivo', 'mudar o comportamento herdado', 'oferecer variações do mesmo nome'],
              ],
            },
          ],
        },
        {
          titulo: 'Polimorfismo na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'Funcionario[] equipe = {\n    new Funcionario("Ana", 3000),\n    new Gerente("Bruno", 8000),\n};\nfor (Funcionario f : equipe) {\n    System.out.println(f.nome + ": " + f.calcularBonus());   // cada um usa a sua versão\n}\n// Ana: 150.0   Bruno: 1600.0',
              legenda:
                'A variável é do tipo `Funcionario`, mas o método executado é o do **objeto real**: isso é a ligação dinâmica.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conversão', 'Direção', 'Exemplo', 'Segurança'],
              linhas: [
                [
                  'upcasting',
                  'subclasse → superclasse',
                  '`Funcionario f = new Gerente(...);`',
                  'automática e segura',
                ],
                [
                  'downcasting',
                  'superclasse → subclasse',
                  '`Gerente g = (Gerente) f;`',
                  'pode falhar: `ClassCastException`',
                ],
                [
                  '`instanceof`',
                  'testa o tipo real',
                  '`if (f instanceof Gerente g) {...}`',
                  'usa antes de converter',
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
                [
                  'acoplamento',
                  'alto (subclasse depende da superclasse)',
                  'baixo (depende de uma interface)',
                ],
                ['flexibilidade', 'fixa em tempo de compilação', 'pode trocar em execução'],
              ],
              legenda:
                'Conselho clássico: **prefira composição à herança**. Use herança só quando a relação "é um" for verdadeira em **todos** os casos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Princípio de Substituição de Liskov:** onde se espera a superclasse, qualquer subclasse deve funcionar **sem surpresas**. Se `Quadrado extends Retangulo` quebrar o comportamento esperado de `setLargura`, a herança está errada.',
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
          titulo: 'Hierarquia completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'abstract class Forma {                       // abstrata: não se instancia\n    abstract double area();\n    @Override public String toString() { return getClass().getSimpleName() + " área=" + area(); }\n}\nclass Retangulo extends Forma {\n    final double l, a;\n    Retangulo(double l, double a) { this.l = l; this.a = a; }\n    double area() { return l * a; }\n}\nclass Circulo extends Forma {\n    final double r;\n    Circulo(double r) { this.r = r; }\n    double area() { return Math.PI * r * r; }\n}\n\nList<Forma> formas = List.of(new Retangulo(2, 3), new Circulo(1));\ndouble total = 0;\nfor (Forma f : formas) total += f.area();    // polimorfismo',
              legenda:
                'Para somar áreas, o código **não precisa saber** quais formas existem: adicionar um `Triangulo` não exige mudar o laço.',
            },
          ],
        },
        {
          titulo: 'Regras da herança em Java',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Detalhe'],
              linhas: [
                [
                  'herança simples de classes',
                  'uma classe estende **uma** só (mas pode implementar várias interfaces)',
                ],
                ['`Object`', 'raiz de todas as classes: `toString`, `equals`, `hashCode`...'],
                ['construtores não são herdados', 'chame `super(...)` na primeira linha'],
                ['`final class`', 'não pode ser estendida (`String` é `final`)'],
                ['`final` em método', 'não pode ser sobrescrito'],
                ['`super.metodo()`', 'chama a versão da superclasse'],
                ['`private`', 'não é visível na subclasse; use `protected` ou getters'],
              ],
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
                  texto: 'Se não, não use herança.',
                },
                {
                  titulo: 'Procure o comportamento comum',
                  texto: 'Vai para a superclasse ou interface.',
                },
                {
                  titulo: 'Mantenha a hierarquia rasa',
                  texto: 'Dois ou três níveis costumam bastar.',
                },
                {
                  titulo: 'Use `@Override` sempre',
                  texto: 'Evita erros de digitação na assinatura.',
                },
                {
                  titulo: 'Teste usando o tipo da superclasse',
                  texto: 'Se algo só funciona com a subclasse, a abstração está vazando.',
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
                'Frameworks fazem muito uso de herança e polimorfismo: você estende uma classe base ou implementa uma interface e o framework chama seu código. Ao mesmo tempo, equipes experientes evitam hierarquias profundas e preferem composição e interfaces, pela facilidade de testar e de mudar. Saber ler uma hierarquia existente (o que cada nível adiciona, quais métodos são sobrescritos) é uma habilidade diária ao trabalhar em bases de código grandes.',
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
                '**Herdar só para reaproveitar código** sem relação "é um" (ex.: `Pilha extends ArrayList`): expõe métodos que quebram a regra da pilha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `@Override`:** um erro de digitação cria um método novo em vez de sobrescrever, sem aviso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Downcast sem `instanceof`:** `ClassCastException` em execução.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Hierarquias profundas** e frágeis: mudar a superclasse quebra todas as subclasses (problema da classe base frágil).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar métodos sobrescritíveis no construtor:** a subclasse pode ainda não estar inicializada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrescrita que muda o contrato** (lança exceções novas, ignora a regra da superclasse): viola Liskov.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Atributos `protected` expõem o interior às subclasses.** Prefira métodos protegidos ou `private` com getters.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                "Uma equipe criou `Relatorio`, `RelatorioPDF` e `RelatorioExcel`, depois `RelatorioPDFAssinado`, `RelatorioPDFAssinadoComMarcaDagua`... A hierarquia explodiu a cada nova combinação. Refatoraram para **composição**: `Relatorio` recebe um `Exportador` (PDF ou Excel) e uma lista de `Decorador`s (assinatura, marca-d'água). Combinações novas deixaram de exigir novas classes. É um exemplo clássico de por que se prefere composição.",
            },
          ],
        },
        {
          titulo: 'Por dentro: ligação dinâmica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada classe tem uma **tabela de métodos virtuais** (*vtable*) que a JVM consulta para decidir, em tempo de execução, qual versão do método chamar de acordo com o **tipo real** do objeto. Por isso `f.calcularBonus()` pode executar versões diferentes em cada volta do laço. O JIT consegue **otimizar** quando percebe que só uma implementação existe (inlining), tornando o polimorfismo quase sem custo. Atributos, métodos `static` e métodos `private`, em contrapartida, **não** são polimórficos: a escolha é feita em tempo de compilação, pelo tipo declarado.',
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
                ['`extends`', 'herança: "é um"'],
                ['`super`', 'acessa a superclasse'],
                ['`@Override`', 'sobrescreve com conferência'],
                ['Polimorfismo', 'mesmo método, comportamentos diferentes'],
                ['Upcast / downcast', 'seguro / precisa de `instanceof`'],
                ['Composição', '"tem um", prefira quando possível'],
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
                  'O que é herança?',
                  'uma classe reaproveitar e especializar outra, em relação "é um"',
                ],
                [
                  'Qual a diferença entre sobrescrita e sobrecarga?',
                  'sobrescrita muda o método herdado; sobrecarga cria variações com parâmetros diferentes',
                ],
                [
                  'Para que serve `@Override`?',
                  'para o compilador conferir que o método realmente sobrescreve',
                ],
                [
                  'Quando preferir composição?',
                  'quando a relação for "tem um" ou quando a hierarquia ficar frágil',
                ],
                [
                  'O que é polimorfismo?',
                  'tratar objetos de várias subclasses pelo tipo da superclasse, cada um respondendo a seu modo',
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
