import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const jv09 = montar({
  id: 'java.m02.a04',
  titulo: 'Java POO: interfaces e classes abstratas',
  objetivo:
    'Definir contratos com interface, compartilhar código com classes abstratas e escolher entre elas.',
  pre: ['java.m02.a03'],
  min: 30,
  diag: mc(
    'O que uma interface define?',
    'Um contrato de métodos que as classes devem implementar',
    [
      ['Os atributos privados que toda classe precisa ter', 'Interfaces definem comportamento.'],
      ['A ordem em que as classes são carregadas na memória', 'Não define carregamento.'],
    ],
    'A classe promete cumprir o contrato.',
    0,
  ),
  simples: {
    titulo: 'Contratos e esqueletos',
    texto:
      '**Interface:** contrato.\n```\ninterface Pagavel {\n    double valor();\n}\n\nclass Boleto implements Pagavel {\n    public double valor() { return 100; }\n}\n```\nUma classe pode implementar **várias** interfaces. Desde o Java 8 há métodos `default` com corpo.\n\n**Classe abstrata:** não pode ser instanciada; mistura **código pronto** e **métodos abstratos**.\n```\nabstract class Forma {\n    abstract double area();\n    void mostrar() { System.out.println(area()); }\n}\n```\n\n**Quando usar:**\n- **Interface:** capacidade comum entre tipos não relacionados (`Comparable`, `Runnable`).\n- **Abstrata:** família de classes que compartilham estado e código.\n\nProgramar para a **interface**, não para a implementação, facilita testes e trocas.',
    essencial:
      'Interface é um contrato (implements, várias por classe); abstrata é um esqueleto parcial (extends, uma só).',
    guiado:
      'Para escolher:\n1. Só contrato? Interface.\n2. Código e estado comuns? Abstrata.\n3. Programe contra a interface.',
    tecnico:
      'Interfaces permitem **injeção de dependências** e **mocks** em testes. `default` e `static` em interfaces dão evolução compatível. Interfaces funcionais (um único método abstrato) viram **lambdas**. `sealed` (Java 17) restringe quem pode implementar. Classes abstratas podem ter construtores e atributos; interfaces só têm constantes.',
  },
  analogia: {
    titulo: 'Tomada e plugues',
    texto:
      'A tomada (interface) define o formato; qualquer aparelho com o plugue certo funciona. Já uma planta-base de casa (classe abstrata) traz parte da obra pronta e deixa os acabamentos para cada casa.',
    limites: 'A tomada é universal; em Java as interfaces são por projeto.',
  },
  demo: {
    titulo: 'Contrato em JS',
    instrucoes:
      'Em JS não há interface formal, mas "duck typing" mostra a ideia: qualquer objeto com valor() serve.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: interface Pagavel { double valor(); }\nconst boleto = { valor: () => 100 };\nconst fatura = { valor: () => 250 };\nconsole.log([boleto, fatura].reduce((s, p) => s + p.valor(), 0));',
    },
  },
  tecnica: {
    titulo: 'Resumo',
    texto:
      '- implements: contrato (várias).\n- extends abstract: base com código (uma).\n- default: método com corpo em interface.',
  },
  diagrama: {
    titulo: 'Escolhendo',
    nos: [
      { forma: 'inicio', texto: 'Preciso de um contrato?' },
      { forma: 'decisao', texto: 'Há código e estado compartilhados?' },
      { forma: 'passo', texto: 'Sim: classe abstrata' },
      { forma: 'fim', texto: 'Não: interface' },
    ],
    descricao: 'O critério é o que se compartilha.',
  },
  exemplo: {
    titulo: 'Pagáveis',
    codigo: {
      linguagem: 'java',
      fonte:
        'interface Pagavel {\n    double valor();\n}\nclass Boleto implements Pagavel {\n    public double valor() { return 100; }\n}\nPagavel p = new Boleto();\nSystem.out.println(p.valor());',
    },
    comentarios: [
      { linha: 1, texto: 'Contrato com um método.' },
      { linha: 4, texto: 'Boleto cumpre o contrato.' },
      { linha: 7, texto: 'Mostra 100.0.' },
    ],
  },
  guiado: [
    prever(
      'Compila?',
      'Forma f = new Forma();   // Forma é abstract',
      ['não', 'nao'],
      'Classes abstratas não podem ser instanciadas.',
      [{ resposta: 'sim', feedback: 'Elas servem de base para subclasses.' }],
      [],
      'java',
    ),
    mc(
      'Uma classe pode implementar quantas interfaces?',
      'Quantas forem necessárias',
      [
        ['Apenas uma, assim como na herança de classes', 'Pode várias.'],
        ['Nenhuma, pois interfaces só servem para documentação', 'Elas são contratos reais.'],
      ],
      'Interfaces permitem herança de tipo múltipla.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'interface A { default String oi() { return "oi"; } }\nclass B implements A {}\nSystem.out.println(new B().oi());',
      ['oi'],
      'O método default é herdado pela classe.',
      [],
      [],
      'java',
    ),
    mc(
      'Por que programar para a interface?',
      'Para poder trocar a implementação sem mudar quem usa',
      [
        ['Para o código compilar mais rápido que o normal', 'Não é por velocidade.'],
        ['Para evitar escrever construtores nas classes', 'Os construtores continuam necessários.'],
      ],
      'Baixo acoplamento.',
      2,
    ),
  ],
  desafio: ordenar(
    'Ordene os passos para criar e usar uma interface.',
    [
      'Declarar interface Pagavel com valor()',
      'Criar class Boleto implements Pagavel',
      'Implementar valor() em Boleto',
      'Usar Pagavel p = new Boleto()',
    ],
    'Contrato, classe, implementação e uso.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['interface', 'Contrato de métodos'],
        ['abstract class', 'Base parcial, não instanciável'],
        ['implements', 'Cumpre um contrato'],
        ['default', 'Método com corpo em interface'],
      ],
      'Abstração em Java.',
    ),
    completar(
      'Complete para cumprir o contrato.',
      'class Boleto ___ Pagavel {\n}',
      [{ aceitas: ['implements'], feedback: 'implements liga a classe à interface.' }],
      'Pode listar várias.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre interface e classe abstrata.',
    modelo:
      'Interface é um contrato que várias classes podem implementar, sem estado. Classe abstrata é uma base parcial com código e estado compartilhados, e só se herda uma. Uso interface para capacidades e abstrata para famílias de classes.',
    rubrica: ['Definiu interface', 'Definiu classe abstrata', 'Citou o critério de escolha'],
  },
  resumo: [
    'Interface: contrato (implements).',
    'Abstrata: esqueleto com código (extends).',
    'Programe para a interface.',
    'default dá métodos prontos.',
  ],
  cards: [
    ['Instanciar abstrata?', 'Não.'],
    ['Várias interfaces?', 'Sim.'],
    ['Método com corpo?', 'default.'],
    ['Para testes?', 'Mocks via interface.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: abstração.',
      'Engenharia de Software: SOLID e injeção de dependências.',
      'TypeScript: interfaces estruturais.',
    ],
    profissional: 'Interfaces são a base de arquiteturas flexíveis e testáveis.',
  },
  extra: {
    contexto:
      'Interfaces e classes abstratas definem **contratos**: o que algo deve saber fazer, sem dizer como. São a base de código flexível, testável e de frameworks como o Spring.',
    fundamentos:
      '**Classe abstrata**\n`abstract class Forma {` `abstract double area();` `void descrever() {...}` `}`\n- Não pode ser instanciada (`new Forma()` é erro).\n- Pode ter **métodos abstratos** (sem corpo) e **concretos**, e atributos/estado.\n- A subclasse concreta **deve implementar** os abstratos.\n\n**Interface**\n`interface Pagavel { double calcularPagamento(); }` e `class Boleto implements Pagavel {...}`\n- Define **só o contrato** (e métodos `default` opcionais).\n- Uma classe pode **implementar várias** interfaces (compensa a herança única).\n- Permite polimorfismo entre classes **sem parentesco**: `List<Pagavel>` com Boleto, Cartão, Pix.\n\n**Quando usar**\n- **Interface:** capacidade/papel ("pode ser pago", "pode ser comparado"). Prefira "programar para a interface".\n- **Classe abstrata:** compartilhar **código e estado** entre classes relacionadas.\n\n**Interfaces importantes:** `Comparable<T>` (ordenação natural), `Runnable`, `Comparator<T>`.\n\n**Benefício:** quem usa só conhece a interface, então a implementação pode ser trocada (ou simulada em testes).',
    casos:
      '**Caso 1 — formas.**\n`Circulo` e `Retangulo` estendem `Forma` e implementam `area()`. Um laço soma as áreas de uma lista de `Forma`.\n\n**Caso 2 — meios de pagamento.**\n`Pix`, `Boleto` e `Cartao` implementam `Pagavel`; o carrinho trabalha só com `Pagavel`.\n\n**Caso 3 — teste com simulação.**\nEm vez do serviço real de e-mail, o teste usa uma implementação falsa da mesma interface.',
  },
});
