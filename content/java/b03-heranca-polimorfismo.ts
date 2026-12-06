import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv08 = montar({
  id: 'java.m02.a03',
  titulo: 'Java POO: herança e polimorfismo',
  objetivo: 'Usar extends e super, sobrescrever métodos e aproveitar o polimorfismo.',
  pre: ['java.m02.a02'],
  min: 30,
  diag: mc(
    'Qual palavra-chave indica herança em Java?',
    'extends',
    [
      ['implements, que indica a implementação de uma interface', 'Implements é para interfaces.'],
      ['import, que traz classes de outros pacotes', 'Import não indica herança.'],
    ],
    'class Filha extends Mae.',
    0,
  ),
  simples: {
    titulo: 'Reaproveitar e especializar',
    texto:
      '```\nclass Animal {\n    String falar() { return "..."; }\n}\n\nclass Cachorro extends Animal {\n    @Override\n    String falar() { return "Au!"; }\n}\n\nAnimal a = new Cachorro();   // polimorfismo\nSystem.out.println(a.falar()); // Au!\n```\n\n- **`extends`:** a subclasse herda atributos e métodos (Java permite **uma** superclasse).\n- **`@Override`:** garante que você está sobrescrevendo de fato.\n- **`super`:** acessa a superclasse (`super.falar()` e `super(...)` no construtor).\n- **Polimorfismo:** uma variável do tipo da superclasse aponta para qualquer subclasse, e o método executado é o do **objeto real**.\n- **`instanceof`** verifica o tipo em tempo de execução.\n- `final` em classe ou método impede herança/sobrescrita.\n\n**Dica:** herança é "é um"; para "tem um", use **composição**.',
    essencial:
      'extends herda, @Override especializa, super acessa a mãe, e o polimorfismo executa o método do objeto real.',
    guiado:
      'Para herdar:\n1. Escreva a superclasse.\n2. Use extends na subclasse.\n3. Sobrescreva com @Override.\n4. Use a superclasse como tipo.',
    tecnico:
      'O despacho dinâmico (**late binding**) escolhe o método em tempo de execução. Todo objeto herda de `Object` (com `toString`, `equals`, `hashCode`). O construtor da superclasse roda **antes** do da subclasse. Hierarquias profundas ficam frágeis: prefira **composição e interfaces**. Métodos `private` e `static` não são sobrescritos.',
  },
  analogia: {
    titulo: 'Família de profissionais',
    texto:
      'Todo médico é um profissional e herda o que um profissional faz, mas cada especialidade executa "atender" do seu jeito.',
    limites: 'Na vida real há várias heranças; em Java, uma superclasse por classe.',
  },
  demo: {
    titulo: 'Falando com polimorfismo',
    instrucoes: 'Cada objeto responde do seu jeito à mesma chamada. Veja em JS.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: Animal a = new Cachorro(); a.falar();\nclass Animal { falar() { return "..."; } }\nclass Cachorro extends Animal { falar() { return "Au!"; } }\nfor (const a of [new Animal(), new Cachorro()]) console.log(a.falar());',
    },
  },
  tecnica: {
    titulo: 'Escolha',
    texto: '- É um: herança.\n- Tem um: composição.\n- Comportamento comum: interface.',
  },
  diagrama: {
    titulo: 'Polimorfismo',
    nos: [
      { forma: 'inicio', texto: 'Variável do tipo Animal' },
      { forma: 'passo', texto: 'Aponta para um Cachorro' },
      { forma: 'passo', texto: 'Chamar falar()' },
      { forma: 'fim', texto: 'Executa o método do objeto real' },
    ],
    descricao: 'Decisão em tempo de execução.',
  },
  exemplo: {
    titulo: 'Animais',
    codigo: {
      linguagem: 'java',
      fonte: 'Animal a = new Cachorro();\nSystem.out.println(a.falar());',
    },
    comentarios: [
      { linha: 1, texto: 'Tipo da variável: Animal; objeto: Cachorro.' },
      { linha: 2, texto: 'Mostra Au!.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'Animal a = new Cachorro();\nSystem.out.println(a.falar());',
      ['Au!'],
      'O método chamado é o do objeto real (Cachorro).',
      [{ resposta: '...', feedback: 'O polimorfismo escolhe o método do objeto real.' }],
      [],
      'java',
    ),
    mc(
      'Para que serve @Override?',
      'Garantir que o método realmente sobrescreve o da superclasse',
      [
        ['Fazer o método executar mais rápido na JVM', 'Não afeta velocidade.'],
        ['Impedir que o método seja chamado fora da classe', 'Isso seria private.'],
      ],
      'O compilador avisa se houver erro.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'class A { String f() { return "A"; } }\nclass B extends A { String f() { return super.f() + "B"; } }\nSystem.out.println(new B().f());',
      ['AB'],
      'super.f() devolve "A" e depois concatena "B".',
      [],
      [],
      'java',
    ),
    mc(
      'Uma classe Java pode herdar de quantas classes?',
      'De apenas uma superclasse',
      [
        ['De quantas forem necessárias, sem limite', 'Java não tem herança múltipla de classes.'],
        ['De nenhuma, pois a herança não existe em Java', 'Existe: extends.'],
      ],
      'Interfaces cobrem o resto.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva somarAreas(formas): cada forma é {tipo, ...}. Para "retangulo" use largura * altura; para "quadrado" use lado * lado. Devolva a soma das áreas.',
    'function somarAreas(formas) {\n  // seu código aqui\n}',
    'function somarAreas(formas) {\n  let total = 0;\n  for (const f of formas) {\n    if (f.tipo === "retangulo") total += f.largura * f.altura;\n    else if (f.tipo === "quadrado") total += f.lado * f.lado;\n  }\n  return total;\n}',
    'somarAreas',
    [
      {
        argumentos: [
          [
            { tipo: 'retangulo', largura: 2, altura: 3 },
            { tipo: 'quadrado', lado: 2 },
          ],
        ],
        esperado: 10,
      },
      { argumentos: [[]], esperado: 0 },
      { argumentos: [[{ tipo: 'quadrado', lado: 3 }]], esperado: 9 },
    ],
    ['Percorra as formas.', 'Escolha a fórmula pelo tipo.'],
    'Em Java, o polimorfismo faria esse if desaparecer.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['extends', 'Herda de uma superclasse'],
        ['super', 'Acessa a superclasse'],
        ['@Override', 'Marca a sobrescrita'],
        ['Polimorfismo', 'Mesma chamada, comportamentos diferentes'],
      ],
      'Herança em Java.',
    ),
    completar(
      'Complete para herdar de Animal.',
      'class Cachorro ___ Animal {\n}',
      [{ aceitas: ['extends'], feedback: 'extends indica a herança.' }],
      'Só uma superclasse.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique polimorfismo em Java.',
    modelo:
      'Uma variável do tipo da superclasse pode apontar para qualquer subclasse, e na chamada de um método é executado o da classe do objeto real. Isso permite tratar objetos diferentes de forma uniforme.',
    rubrica: [
      'Citou variável da superclasse',
      'Citou método do objeto real',
      'Citou tratar de forma uniforme',
    ],
  },
  resumo: [
    'extends: herança simples.',
    '@Override sobrescreve.',
    'super acessa a superclasse.',
    'O polimorfismo usa o objeto real.',
  ],
  cards: [
    ['Herdar?', 'extends.'],
    ['Sobrescrever?', '@Override.'],
    ['Acessar a mãe?', 'super.'],
    ['Classe raiz?', 'Object.'],
  ],
  conexoes: {
    disciplinas: [
      'Programação Orientada a Objetos: herança e polimorfismo.',
      'Python: herança e super().',
      'Engenharia de Software: preferir composição.',
    ],
    profissional: 'Polimorfismo bem usado elimina cadeias de if/else por tipo.',
  },
  extra: {
    contexto:
      'Herança e polimorfismo evitam repetir código e permitem tratar objetos diferentes de forma uniforme: uma lista de `Funcionario` com gerentes e vendedores, cada um calculando o bônus do seu jeito.',
    fundamentos:
      '**Herança (`extends`):** a subclasse reaproveita atributos e métodos da superclasse.\n`class Gerente extends Funcionario {`\n- **`super(...)`** chama o construtor da mãe (deve ser a primeira linha); `super.metodo()` chama a versão da mãe.\n- **Sobrescrita (`@Override`):** redefine um método herdado. O `@Override` faz o compilador conferir.\n- Java permite **uma única superclasse** direta; toda classe herda de `Object`.\n\n**Relação "é um":** `Gerente` **é um** `Funcionario`. Se não é, use composição.\n\n**Polimorfismo**\n`Funcionario f = new Gerente(...);` — variável do tipo da mãe, objeto da filha. Ao chamar `f.calcularBonus()`, a JVM executa a versão do **objeto real** (ligação dinâmica).\n- Permite listas heterogêneas: `List<Funcionario>`.\n\n**Cast e `instanceof`:** para usar recursos específicos da filha: `if (f instanceof Gerente g) { g.aprovar(); }`.\n\n**`final`:** em classe impede herança; em método impede sobrescrita.\n\n**Cuidado:** hierarquias profundas são frágeis. **Prefira composição** quando a relação não é claramente "é um".',
    casos:
      '**Caso 1 — bônus por cargo.**\nPara cada `Funcionario f` da lista, `f.calcularBonus()` usa a regra de Gerente ou de Vendedor automaticamente.\n\n**Caso 2 — sem @Override.**\nVocê digita `calcularBonos` (errado): vira um método novo, não sobrescreve. Com `@Override`, o compilador acusa o erro.\n\n**Caso 3 — acesso específico.**\nPara chamar `aprovar()`, que só existe em `Gerente`, verifique com `instanceof` antes do cast.',
  },
});
