import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'java.m02.a01',
  resumo:
    'Java POO: classes e objetos, atributos e métodos, construtores e sobrecarga, this, referências e null, toString, equals e hashCode, ciclo de vida do objeto e modelagem de uma classe simples.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Moldes e objetos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na **programação orientada a objetos (POO)**, o programa é organizado em **objetos** que combinam **dados** (atributos) e **comportamentos** (métodos). A **classe** é o **molde**; o **objeto** é uma **instância** criada a partir desse molde. Java é essencialmente orientada a objetos: quase tudo é uma classe.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A classe `Chamado` é a **forma de bolo**; cada chamado real (#101, #102...) é um **bolo** feito com ela, com seus próprios dados (título, status), mas com o mesmo formato e as mesmas operações.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Chamado {\n    String titulo;                 // atributos (estado)\n    String status = "ABERTO";\n\n    void fechar() {                // método (comportamento)\n        status = "FECHADO";\n    }\n}\n\nChamado c1 = new Chamado();        // cria um objeto\nc1.titulo = "Impressora parada";\nc1.fechar();',
              legenda: '`new` cria o objeto; o ponto (`.`) acessa seus atributos e métodos.',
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
          titulo: 'Construtores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **construtor** é um método especial, com o **mesmo nome da classe** e sem tipo de retorno, executado ao criar o objeto com `new`. Serve para deixar o objeto em um **estado válido** desde o início.',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Chamado {\n    private final int id;\n    private String titulo;\n    private String status;\n\n    public Chamado(int id, String titulo) {      // construtor completo\n        this.id = id;\n        this.titulo = titulo;\n        this.status = "ABERTO";\n    }\n\n    public Chamado(String titulo) {              // sobrecarga: outro construtor\n        this(0, titulo);                         // reaproveita o primeiro\n    }\n}',
              legenda:
                'Se você não declarar nenhum construtor, o Java cria um padrão, sem parâmetros. Ao declarar um, o padrão deixa de existir.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Palavra', 'Significado'],
              linhas: [
                ['`this`', 'o objeto atual; diferencia atributo de parâmetro'],
                ['`this(...)`', 'chama outro construtor da mesma classe'],
                ['`new`', 'aloca o objeto e chama o construtor'],
                ['`null`', '"nenhum objeto": referência vazia'],
              ],
            },
          ],
        },
        {
          titulo: 'Variáveis de referência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma variável de tipo classe **não contém o objeto**: contém uma **referência** (como um endereço) para ele. Duas variáveis podem apontar para o **mesmo** objeto, e uma variável pode apontar para nada (`null`).',
            },
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'Chamado a = new Chamado(1, "Rede lenta");\nChamado b = a;            // b aponta para o MESMO objeto\nb.titulo = "VPN caiu";\nSystem.out.println(a.titulo);   // "VPN caiu"\na = null;                 // a não aponta para nada; b ainda aponta',
              legenda: 'Atribuir não copia o objeto, copia a **referência**.',
            },
          ],
        },
        {
          titulo: 'Métodos que toda classe deveria considerar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Para quê', 'Observação'],
              linhas: [
                ['`toString()`', 'texto que representa o objeto', 'usado por `println` e logs'],
                [
                  '`equals(Object o)`',
                  'define quando dois objetos são "iguais"',
                  'o padrão compara referências',
                ],
                [
                  '`hashCode()`',
                  'número usado por `HashMap` e `HashSet`',
                  '**sempre** sobrescreva junto com `equals`',
                ],
                ['`compareTo` (Comparable)', 'ordem natural', 'para ordenar coleções'],
              ],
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
          titulo: 'Uma classe completa',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'import java.util.Objects;\n\npublic class Cliente {\n    private final String cpf;\n    private String nome;\n\n    public Cliente(String cpf, String nome) {\n        this.cpf = Objects.requireNonNull(cpf);\n        this.nome = nome;\n    }\n\n    public String getNome() { return nome; }\n    public void setNome(String nome) { this.nome = nome; }\n\n    @Override\n    public String toString() {\n        return "Cliente{cpf=" + cpf + ", nome=" + nome + "}";\n    }\n\n    @Override\n    public boolean equals(Object o) {\n        if (this == o) return true;\n        if (!(o instanceof Cliente outro)) return false;\n        return cpf.equals(outro.cpf);          // identidade pelo CPF\n    }\n\n    @Override\n    public int hashCode() { return cpf.hashCode(); }\n}',
              legenda:
                '`equals` e `hashCode` usam o mesmo critério (o CPF): objetos iguais precisam ter o mesmo hash.',
            },
          ],
        },
        {
          titulo: 'Modelando com classes',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os substantivos do problema',
                  texto: 'Cliente, Pedido, Produto, Chamado.',
                },
                { titulo: 'Defina os dados de cada um', texto: 'Atributos com tipos adequados.' },
                {
                  titulo: 'Defina as ações',
                  texto: 'Verbos viram métodos: `fechar()`, `adicionarItem()`.',
                },
                {
                  titulo: 'Escolha os construtores',
                  texto: 'Quais dados são obrigatórios para existir?',
                },
                {
                  titulo: 'Teste criando objetos no `main`',
                  texto: 'Veja se o resultado é coerente.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Objetos conversando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'java',
              fonte:
                'public class Pedido {\n    private final Cliente cliente;\n    private final java.util.List<Double> itens = new java.util.ArrayList<>();\n\n    public Pedido(Cliente cliente) { this.cliente = cliente; }\n\n    public void adicionar(double valor) {\n        if (valor <= 0) throw new IllegalArgumentException("Valor inválido");\n        itens.add(valor);\n    }\n\n    public double total() {\n        double t = 0;\n        for (double v : itens) t += v;\n        return t;\n    }\n}',
              legenda:
                'Um `Pedido` **tem** um `Cliente` (associação) e uma lista de valores: objetos colaboram.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas corporativos em Java são modelos de objetos do negócio: clientes, contratos, faturas, chamados. Saber criar classes coesas, com construtores que garantem consistência e `equals`/`hashCode` corretos, evita bugs difíceis (por exemplo, itens duplicados em coleções ou buscas que falham). É também a base para frameworks como Spring e JPA, que criam e manipulam objetos por você.',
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
                '**`NullPointerException`:** usar uma referência `null`. Inicialize, valide e considere `Optional` para valores que podem faltar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir cópia de referência com cópia de objeto.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sobrescrever `equals` sem `hashCode`:** `HashSet` e `HashMap` passam a se comportar mal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Objeto em estado inválido:** construtores que aceitam qualquer coisa. Valide na criação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atributos públicos sem controle** (resolvido com encapsulamento, próxima aula).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Classe "faz-tudo"** com dezenas de responsabilidades.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Comparar objetos com `==`** testa se são o mesmo objeto, não se têm o mesmo conteúdo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma lista de clientes aceitava o mesmo CPF várias vezes porque a classe não sobrescrevia `equals`: dois objetos com mesmos dados eram considerados diferentes. Ao implementar `equals` e `hashCode` pelo CPF, um `HashSet<Cliente>` passou a rejeitar duplicados e `list.contains(cliente)` passou a funcionar como esperado. O ajuste foram dez linhas, e eliminou uma classe inteira de relatórios errados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: onde os objetos vivem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os objetos ficam em uma região da memória chamada **heap**, e as variáveis locais (inclusive as referências) ficam na **pilha** de cada chamada. Quando nenhuma referência alcança mais um objeto, ele se torna elegível à **coleta de lixo** e é removido automaticamente. Por isso não existe "liberar memória" em Java, mas é possível ter **vazamentos lógicos**: manter referências desnecessárias (em listas estáticas, caches sem limite) impede a coleta e a memória cresce sem parar.',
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
                ['Classe / objeto', 'molde / instância'],
                ['Construtor', 'prepara o objeto válido'],
                ['`this`', 'o objeto atual'],
                ['Referência', 'pode apontar para o mesmo objeto ou `null`'],
                ['`equals`/`hashCode`', 'sempre juntos'],
                ['`toString`', 'texto legível'],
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
                  'Qual a diferença entre classe e objeto?',
                  'a classe é o molde e o objeto é uma instância dele',
                ],
                ['Para que serve o construtor?', 'inicializar o objeto em um estado válido'],
                ['O que `b = a` faz com objetos?', 'faz b apontar para o mesmo objeto de a'],
                [
                  'Por que sobrescrever `hashCode` junto com `equals`?',
                  'coleções com hash dependem dos dois serem consistentes',
                ],
                ['Quando ocorre `NullPointerException`?', 'ao usar uma referência que vale `null`'],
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
                'Próxima aula: **Encapsulamento, static e this**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
