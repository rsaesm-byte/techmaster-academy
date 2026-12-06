import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv10 = montar({
  id: 'java.m02.a05',
  titulo: 'Java POO: enums, records e pacotes',
  objetivo:
    'Representar conjuntos fixos com enum, dados imutáveis com record e organizar o código em pacotes.',
  pre: ['java.m02.a04'],
  min: 30,
  diag: mc(
    'Quando usar um enum?',
    'Para representar um conjunto fixo de valores, como dias ou status',
    [
      ['Para guardar uma lista que cresce durante a execução', 'Para isso use List.'],
      ['Para ler dados digitados no teclado', 'Para isso use Scanner.'],
    ],
    'Enums evitam valores inválidos.',
    0,
  ),
  simples: {
    titulo: 'Tipos para o domínio',
    texto:
      '**enum:** conjunto fixo e seguro.\n```\nenum Status { ABERTO, EM_ANDAMENTO, FECHADO }\n\nStatus s = Status.ABERTO;\nSystem.out.println(s.name());   // ABERTO\nfor (Status x : Status.values()) { ... }\n```\nEnums podem ter atributos e métodos.\n\n**record** (Java 16): classe de dados **imutável** com construtor, getters, `equals`, `hashCode` e `toString` automáticos:\n```\nrecord Ponto(int x, int y) {}\nPonto p = new Ponto(1, 2);\nSystem.out.println(p.x());   // 1\n```\n\n**Pacotes:** organizam classes em pastas e evitam conflitos de nome.\n```\npackage com.techmaster.cursos;\nimport java.util.List;\n```\nNome em minúsculas, no padrão de domínio invertido.',
    essencial:
      'enum para conjuntos fixos, record para dados imutáveis e packages para organizar o código.',
    guiado:
      'Escolha:\n1. Valores fixos? enum.\n2. Só dados imutáveis? record.\n3. Organização? package.',
    tecnico:
      'Enums são classes: podem implementar interfaces e ter `switch` exaustivo. `EnumMap` e `EnumSet` são eficientes. Records aceitam validação no **construtor compacto**. `import static` e `module-info` (módulos) refinam o acesso. A convenção de pacotes e diretórios (`src/main/java/com/...`) é seguida por Maven e Gradle.',
  },
  analogia: {
    titulo: 'Cardápio fechado',
    texto:
      'Um cardápio tem pratos fixos: você não inventa um prato na hora. Um enum é esse cardápio, e o record é o pedido que, depois de anotado, não muda.',
    limites: 'Um cardápio real muda de tempos em tempos; o enum só muda alterando o código.',
  },
  demo: {
    titulo: 'Ciclo de status',
    instrucoes: 'O equivalente em JS mostra o ciclo de um enum de dias.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: enum Dia { SEG, TER, QUA }\nconst dias = ["SEG", "TER", "QUA"];\nconst proximo = (d) => dias[(dias.indexOf(d) + 1) % dias.length];\nconsole.log(proximo("SEG"), proximo("QUA"));',
    },
  },
  tecnica: {
    titulo: 'Dicas',
    texto:
      '- enum: constantes em MAIÚSCULAS.\n- record: dados imutáveis.\n- pacotes em minúsculas.\n- Evite "números mágicos".',
  },
  diagrama: {
    titulo: 'Tipos seguros',
    nos: [
      { forma: 'inicio', texto: 'Valores fixos?' },
      { forma: 'passo', texto: 'Sim: enum' },
      { forma: 'passo', texto: 'Dados imutáveis? record' },
      { forma: 'fim', texto: 'Organize tudo em pacotes' },
    ],
    descricao: 'Cada recurso tem seu papel.',
  },
  exemplo: {
    titulo: 'Enum e record',
    codigo: {
      linguagem: 'java',
      fonte:
        'enum Status { ABERTO, FECHADO }\nrecord Chamado(int id, Status status) {}\n\nChamado c = new Chamado(1, Status.ABERTO);\nSystem.out.println(c);',
    },
    comentarios: [
      { linha: 1, texto: 'Enum de dois estados.' },
      { linha: 2, texto: 'Record com dois campos.' },
      { linha: 5, texto: 'toString automático: Chamado[id=1, status=ABERTO].' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'enum Cor { VERMELHO, VERDE }\nSystem.out.println(Cor.VERDE.ordinal());',
      ['1'],
      'ordinal() é a posição, começando em 0.',
      [{ resposta: '0', feedback: 'VERMELHO é 0 e VERDE é 1.' }],
      [],
      'java',
    ),
    mc(
      'O que um record gera automaticamente?',
      'Construtor, getters, equals, hashCode e toString',
      [
        ['Uma conexão com o banco de dados dos objetos', 'Não faz persistência.'],
        ['Uma interface gráfica para editar os dados', 'Não gera interface.'],
      ],
      'Menos código repetitivo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'record P(int x, int y) {}\nSystem.out.println(new P(3, 4).y());',
      ['4'],
      'O acessor y() devolve o segundo campo.',
      [],
      [],
      'java',
    ),
    mc(
      'Para que servem os pacotes?',
      'Para organizar classes e evitar conflitos de nomes',
      [
        ['Para acelerar a execução do bytecode na JVM', 'Não afetam velocidade.'],
        ['Para impedir a herança entre as classes', 'Não afetam a herança.'],
      ],
      'Estrutura e namespaces.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva proximoDia(dia): dada a sigla ("SEG","TER","QUA","QUI","SEX","SAB","DOM"), devolva a do dia seguinte (DOM volta para SEG).',
    'function proximoDia(dia) {\n  // seu código aqui\n}',
    'function proximoDia(dia) {\n  const dias = ["SEG", "TER", "QUA", "QUI", "SEX", "SAB", "DOM"];\n  return dias[(dias.indexOf(dia) + 1) % dias.length];\n}',
    'proximoDia',
    [
      { argumentos: ['SEG'], esperado: 'TER' },
      { argumentos: ['DOM'], esperado: 'SEG' },
      { argumentos: ['SEX'], esperado: 'SAB' },
    ],
    ['Guarde as siglas em uma lista.', 'Use o resto da divisão para voltar ao início.'],
    'É o que acontece em um enum com ordinal.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['enum', 'Conjunto fixo de valores'],
        ['record', 'Dados imutáveis'],
        ['package', 'Organização de classes'],
        ['values()', 'Lista as constantes do enum'],
      ],
      'Tipos do domínio.',
    ),
    completar(
      'Complete para declarar um record.',
      '___ Ponto(int x, int y) {}',
      [{ aceitas: ['record'], feedback: 'Palavra-chave de records.' }],
      'Gera os métodos básicos.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique quando usar enum e quando usar record.',
    modelo:
      'Uso enum para um conjunto fixo de valores, como status, evitando valores inválidos. Uso record para dados imutáveis, que ganham construtor, getters, equals e toString automaticamente.',
    rubrica: ['Definiu enum', 'Definiu record', 'Citou os benefícios'],
  },
  resumo: [
    'enum: valores fixos e seguros.',
    'record: dados imutáveis.',
    'Pacotes organizam o código.',
    'ordinal() e values() ajudam nos enums.',
  ],
  cards: [
    ['Conjunto fixo?', 'enum.'],
    ['Dados imutáveis?', 'record.'],
    ['Posição do enum?', 'ordinal().'],
    ['Organizar?', 'package.'],
  ],
  conexoes: {
    disciplinas: [
      'Modelagem e Projeto de Bancos de Dados: tabelas de domínio.',
      'Programação Orientada a Objetos: tipos do domínio.',
      'TypeScript: union types e enums.',
    ],
    profissional: 'Modelar bem o domínio reduz bugs de valores inválidos.',
  },
  extra: {
    contexto:
      'Enums, records e pacotes organizam o código: valores fixos com segurança de tipo, classes de dados enxutas e uma estrutura de pastas clara. Reduzem bugs e deixam o projeto mais legível.',
    fundamentos:
      '**Enum:** conjunto fixo de valores.\n`enum Status { ABERTO, EM_ANDAMENTO, FECHADO }` e `Status s = Status.ABERTO;`\n- Mais seguro que `String` ou número ("abert0" não compila).\n- Pode ter atributos e métodos; `values()` lista todos; funciona bem no `switch`.\n\n**Record (Java 16+):** classe imutável para dados.\n`record Ponto(int x, int y) {}`\n- Gera automaticamente construtor, getters (`p.x()`), `equals`, `hashCode` e `toString`.\n- Pode validar no **construtor compacto**.\n\n**Pacotes (`package`)**\n- Agrupam classes: `package br.com.empresa.chamados;`\n- A estrutura de pastas segue o pacote.\n- **`import`** traz classes de outros pacotes; `java.lang` (String, Math) é automático.\n- Convenção: domínio invertido, tudo em minúsculas.\n\n**Organização típica:** `model`, `service`, `repository`, `controller`.\n\n**Sealed e switch com padrões (Java 17–21)** aumentam a segurança ao tratar tipos fechados.\n\n**Dica:** use **enum** para estados e categorias, **record** para DTOs e valores.',
    casos:
      '**Caso 1 — estados do chamado.**\n`Status` como enum impede valores inválidos e permite `switch` completo.\n\n**Caso 2 — coordenada imutável.**\n`record Ponto(int x, int y)` evita escrever 30 linhas de boilerplate e já compara por valor.\n\n**Caso 3 — conflito de nomes.**\nDuas classes `Data` em pacotes diferentes: use o nome completo ou importe só uma.',
  },
});
