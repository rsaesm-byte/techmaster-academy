import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv07 = montar({
  id: 'java.m02.a02',
  titulo: 'Java POO: encapsulamento, static e this',
  objetivo:
    'Proteger o estado com private, getters e setters, e distinguir membros de instância e estáticos.',
  pre: ['java.m02.a01'],
  min: 30,
  diag: mc(
    'Por que declarar atributos como private?',
    'Para controlar como o estado do objeto é alterado',
    [
      ['Para o programa executar mais rápido na JVM', 'Não há ganho de velocidade.'],
      ['Para impedir que a classe seja instanciada', 'O construtor controla isso.'],
    ],
    'Encapsulamento protege invariantes.',
    0,
  ),
  simples: {
    titulo: 'Esconder o interior',
    texto:
      '**Encapsulamento:** atributos `private` e acesso por métodos públicos.\n\n```\npublic class Conta {\n    private double saldo;\n\n    public double getSaldo() { return saldo; }\n\n    public void sacar(double valor) {\n        if (valor > 0 && valor <= saldo) {\n            saldo -= valor;\n        }\n    }\n}\n```\n\n- **Modificadores de acesso:** `public`, `private`, `protected` e (sem modificador) pacote.\n- **Getters e setters** validam e podem mudar a implementação sem quebrar quem usa.\n- **`static`:** pertence à **classe**, não ao objeto: `Math.sqrt(9)`, contadores globais, constantes (`static final`).\n- Métodos de instância usam `this`; métodos `static` **não** têm `this`.\n\nPrefira objetos **imutáveis** quando possível (atributos `final`, sem setters).',
    essencial:
      'private protege o estado; métodos públicos validam as mudanças; static pertence à classe.',
    guiado:
      'Para encapsular:\n1. Atributos private.\n2. Getters quando preciso.\n3. Métodos que validam.\n4. static só para o que é da classe.',
    tecnico:
      'Invariantes (regras sempre verdadeiras, como "saldo não negativo") são garantidas pelos métodos. Evite setters para tudo ("modelo anêmico"): exponha **comportamento**. `static` demais dificulta testes. Constantes usam `static final` com nome em maiúsculas. **Records** e classes imutáveis reduzem erros de estado compartilhado.',
  },
  analogia: {
    titulo: 'Caixa-forte do banco',
    texto:
      'O cofre (atributo privado) só abre pelo guichê (método), que confere a regra antes de entregar o dinheiro.',
    limites: 'No banco, o cliente vê o guichê; no código, o compilador impede o acesso direto.',
  },
  demo: {
    titulo: 'Saque seguro',
    instrucoes: 'Mude o valor e veja a regra do saque. Equivale ao método sacar do Java.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: if (valor > 0 && valor <= saldo) saldo -= valor;\nfunction sacar(saldo, valor) {\n  return valor > 0 && valor <= saldo ? saldo - valor : saldo;\n}\nconsole.log(sacar(100, 30), sacar(100, 200));',
    },
  },
  tecnica: {
    titulo: 'Acesso',
    texto:
      '- private: só a própria classe.\n- (padrão): mesmo pacote.\n- protected: pacote e subclasses.\n- public: todos.',
  },
  diagrama: {
    titulo: 'Alterando o estado com regra',
    nos: [
      { forma: 'inicio', texto: 'Chamar sacar(valor)' },
      { forma: 'decisao', texto: 'Valor válido e há saldo?' },
      { forma: 'passo', texto: 'Sim: atualiza o saldo' },
      { forma: 'fim', texto: 'Não: o saldo permanece' },
    ],
    descricao: 'O método guarda a regra.',
  },
  exemplo: {
    titulo: 'Classe encapsulada',
    codigo: {
      linguagem: 'java',
      fonte:
        'public class Conta {\n    private double saldo;\n\n    public void sacar(double valor) {\n        if (valor > 0 && valor <= saldo) {\n            saldo -= valor;\n        }\n    }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Atributo privado.' },
      { linha: 5, texto: 'A regra fica no método.' },
    ],
  },
  guiado: [
    prever(
      'Compila?',
      'Conta c = new Conta();\nc.saldo = 500;   // saldo é private',
      ['não', 'nao'],
      'Atributos private não são acessíveis de fora da classe.',
      [{ resposta: 'sim', feedback: 'O compilador recusa o acesso.' }],
      [],
      'java',
    ),
    mc(
      'O que significa static em um método?',
      'Que ele pertence à classe e pode ser chamado sem um objeto',
      [
        ['Que o método nunca pode ser alterado depois de escrito', 'Isso seria final.'],
        ['Que o método só funciona dentro de laços', 'Não há relação com laços.'],
      ],
      'Math.sqrt é um exemplo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'class Contador {\n    static int total = 0;\n    Contador() { total++; }\n}\nnew Contador();\nnew Contador();\nSystem.out.println(Contador.total);',
      ['2'],
      'total é da classe e foi incrementado duas vezes.',
      [],
      [],
      'java',
    ),
    mc(
      'Para que servem os getters?',
      'Para ler o estado privado de forma controlada',
      [
        ['Para criar novos objetos da classe a partir de textos', 'Não criam objetos.'],
        ['Para apagar atributos que não são mais usados', 'Não apagam atributos.'],
      ],
      'Leitura sem expor o atributo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva sacar(saldo, valor): devolva o novo saldo se 0 < valor <= saldo; caso contrário, devolva o saldo sem alteração.',
    'function sacar(saldo, valor) {\n  // seu código aqui\n}',
    'function sacar(saldo, valor) {\n  return valor > 0 && valor <= saldo ? saldo - valor : saldo;\n}',
    'sacar',
    [
      { argumentos: [100, 30], esperado: 70 },
      { argumentos: [100, 200], esperado: 100 },
      { argumentos: [50, 0], esperado: 50 },
    ],
    ['Valide as duas condições.', 'Se inválido, devolva o saldo.'],
    'Regras de negócio vivem dentro do método.',
  ),
  rec: [
    associar(
      'Associe o modificador ao alcance.',
      [
        ['private', 'Só a própria classe'],
        ['public', 'Qualquer classe'],
        ['protected', 'Pacote e subclasses'],
        ['static', 'Pertence à classe'],
      ],
      'Acesso e estática.',
    ),
    completar(
      'Complete para esconder o atributo.',
      '___ double saldo;',
      [{ aceitas: ['private'], feedback: 'Só a classe acessa.' }],
      'Acesso por métodos públicos.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique encapsulamento com um exemplo.',
    modelo:
      'Encapsular é deixar o estado private e permitir mudanças só por métodos que validam as regras. Na Conta, o saldo é privado e o método sacar só altera o saldo se o valor for válido.',
    rubrica: ['Definiu encapsulamento', 'Citou private e métodos', 'Deu exemplo com regra'],
  },
  resumo: [
    'Atributos private; acesso por métodos.',
    'Métodos garantem as regras do objeto.',
    'static pertence à classe.',
    'Prefira objetos imutáveis.',
  ],
  cards: [
    ['Acesso total?', 'public.'],
    ['Só da classe?', 'private.'],
    ['Da classe, não do objeto?', 'static.'],
    ['Constante?', 'static final.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: encapsulamento.',
      'Fundamentos de Cibersegurança: princípio do menor privilégio.',
      'Engenharia de Software: invariantes e testes.',
    ],
    profissional: 'Código encapsulado muda sem quebrar quem o usa.',
  },
  extra: {
    contexto:
      'Se qualquer parte do programa pode mudar qualquer dado, bugs são inevitáveis. Encapsulamento protege o estado dos objetos e deixa cada classe responsável pelas suas regras. Também entram `static` (pertence à classe) e `this`.',
    fundamentos:
      '**Encapsulamento**\n- Atributos **`private`** (só a própria classe acessa) e acesso por **métodos públicos** (getters/setters) que **validam**.\n`private double saldo;` + `public void depositar(double v) { if (v <= 0) throw new IllegalArgumentException(...); saldo += v; }` + `public double getSaldo() { return saldo; }`\n\n**Modificadores de acesso:** `private` (classe), *(padrão)* (pacote), `protected` (pacote + subclasses), `public` (todos).\n\n**Vantagens:** garante invariantes (saldo nunca negativo), permite mudar a implementação sem quebrar quem usa, facilita testes.\n\n**`static`:** pertence à **classe**, não ao objeto.\n- Atributo `static`: compartilhado por todas as instâncias (ex.: contador de objetos).\n- Método `static`: chamado pela classe (`Math.sqrt`), sem acesso direto a atributos de instância.\n- `static final` = constante.\n\n**`this`:** referência ao objeto atual; `this(...)` chama outro construtor da classe.\n\n**Imutabilidade:** classes sem setters e com `final` são mais seguras (ex.: `String`).\n\n**Regra:** exponha o **mínimo necessário**.',
    casos:
      '**Caso 1 — saldo protegido.**\nCom `private double saldo`, a única forma de alterar é `depositar/sacar`, que validam. Impossível deixar saldo negativo por engano.\n\n**Caso 2 — contador de objetos.**\n`static int total;` incrementado no construtor conta quantas contas existem.\n\n**Caso 3 — confusão de nomes.**\nNo construtor, `nome = nome;` não faz nada útil. Use `this.nome = nome;`.',
  },
});
