import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv15 = montar({
  id: 'java.m03.a05',
  titulo: 'Java: Strings, datas e Optional',
  objetivo:
    'Manipular textos com String e StringBuilder, usar a API java.time e evitar nulos com Optional.',
  pre: ['java.m03.a04'],
  min: 30,
  diag: mc(
    'Por que Strings em Java são imutáveis?',
    'Porque cada alteração cria um novo objeto, e o original não muda',
    [
      ['Porque só podem ser criadas uma vez por programa', 'Há quantas forem necessárias.'],
      ['Porque não aceitam letras maiúsculas depois de criadas', 'Aceitam; criam outra String.'],
    ],
    'Use StringBuilder para muitas alterações.',
    0,
  ),
  simples: {
    titulo: 'Texto, tempo e ausência',
    texto:
      '**String:** imutável.\n```\nString s = "Java";\ns.length();            // 4\ns.toUpperCase();       // "JAVA"\ns.substring(1, 3);     // "av"\ns.contains("av");      // true\nString.join(", ", List.of("a", "b"));\n"a,b".split(",");\n```\nPara concatenar em laços, use **`StringBuilder`**:\n```\nStringBuilder sb = new StringBuilder();\nsb.append("a").append("b");\nsb.toString();\n```\n\n**Datas (`java.time`):**\n```\nLocalDate hoje = LocalDate.now();\nLocalDate d = LocalDate.of(2026, 11, 30);\nd.plusDays(7);\nChronoUnit.DAYS.between(d1, d2);\n```\nUse `LocalDate`, `LocalDateTime`, `Instant` e `ZonedDateTime`; evite `Date` e `Calendar`.\n\n**Optional:** representa um valor que pode faltar.\n```\nOptional<String> nome = Optional.of("Ana");\nnome.map(String::toUpperCase).orElse("sem nome");\n```',
    essencial:
      'Strings são imutáveis (use StringBuilder em laços), java.time cuida de datas e Optional evita nulos.',
    guiado:
      'Para texto:\n1. Métodos de String.\n2. StringBuilder em laços.\n3. Datas com java.time.\n4. Optional no lugar de null.',
    tecnico:
      'Compare strings com `equals` ou `equalsIgnoreCase`. `String.format` e **text blocks** (`"""`) ajudam em textos longos. `java.time` é **imutável e thread-safe**. Fusos horários exigem `ZoneId`. `Optional` não deve ser usado em atributos nem parâmetros; serve como **retorno**. Prefira `orElseThrow` a `get`.',
  },
  analogia: {
    titulo: 'Bilhete e calendário',
    texto:
      'Uma String é como um bilhete escrito a caneta: para mudar, escreve-se outro. O StringBuilder é um rascunho a lápis. O Optional é uma caixa que pode estar vazia, e avisa antes de você enfiar a mão.',
    limites: 'Na caixa real você vê se está vazia; em Java o Optional obriga a pensar nisso.',
  },
  demo: {
    titulo: 'Inverter um texto',
    instrucoes: 'Mesma ideia do StringBuilder.reverse() em JS.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// Java: new StringBuilder(s).reverse().toString()\nconst inverter = (s) => s.split("").reverse().join("");\nconsole.log(inverter("Java"));',
    },
  },
  tecnica: {
    titulo: 'Lembretes',
    texto:
      '- equals para comparar texto.\n- StringBuilder em laços.\n- java.time, não Date.\n- Optional como retorno.',
  },
  diagrama: {
    titulo: 'Evitando o null',
    nos: [
      { forma: 'inicio', texto: 'Buscar um valor que pode faltar' },
      { forma: 'passo', texto: 'Devolver Optional' },
      { forma: 'passo', texto: 'Usar map e orElse' },
      { forma: 'fim', texto: 'Sem NullPointerException' },
    ],
    descricao: 'Ausência explícita.',
  },
  exemplo: {
    titulo: 'Texto e data',
    codigo: {
      linguagem: 'java',
      fonte:
        'String s = "Java";\nSystem.out.println(s.toUpperCase());\nLocalDate d = LocalDate.of(2026, 11, 30);\nSystem.out.println(d.plusDays(1));',
    },
    comentarios: [
      { linha: 2, texto: 'Mostra JAVA.' },
      { linha: 4, texto: 'Mostra 2026-12-01.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'String s = "Java";\nSystem.out.println(s.substring(1, 3));',
      ['av'],
      'substring pega do índice 1 ao 3 (exclusivo).',
      [{ resposta: 'ava', feedback: 'O fim é exclusivo.' }],
      [],
      'java',
    ),
    mc(
      'Qual classe usar para montar textos em laços?',
      'StringBuilder',
      [
        ['String, concatenando com + a cada volta', 'Cria objetos demais.'],
        ['Scanner, que lê dados do teclado', 'Não monta textos.'],
      ],
      'Evita criar muitos objetos.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'Optional<String> o = Optional.empty();\nSystem.out.println(o.orElse("vazio"));',
      ['vazio'],
      'Sem valor, orElse devolve o padrão.',
      [],
      [],
      'java',
    ),
    mc(
      'Qual API de datas usar em código novo?',
      'java.time, com LocalDate e semelhantes',
      [
        ['java.util.Date, a API original da linguagem', 'É antiga e problemática.'],
        ['Strings com a data digitada pelo usuário', 'Strings não validam datas.'],
      ],
      'API moderna e imutável.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva inverter(texto): devolva o texto com os caracteres em ordem inversa.',
    'function inverter(texto) {\n  // seu código aqui\n}',
    'function inverter(texto) {\n  return texto.split("").reverse().join("");\n}',
    'inverter',
    [
      { argumentos: ['Java'], esperado: 'avaJ' },
      { argumentos: [''], esperado: '' },
      { argumentos: ['a'], esperado: 'a' },
    ],
    ['Quebre em caracteres.', 'Inverta a lista e junte.'],
    'É o que reverse() faz no StringBuilder.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['StringBuilder', 'Montar textos em laços'],
        ['LocalDate', 'Data sem hora'],
        ['Optional', 'Valor que pode faltar'],
        ['equals', 'Comparar conteúdo de textos'],
      ],
      'Texto, datas e ausência.',
    ),
    completar(
      'Complete para comparar textos.',
      'nome.___("Ana")',
      [{ aceitas: ['equals'], feedback: 'equals compara o conteúdo.' }],
      '== compara referências.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar StringBuilder e Optional.',
    modelo:
      'StringBuilder evita criar muitos objetos String imutáveis ao concatenar em laços. Optional torna explícito que um valor pode faltar, reduzindo NullPointerException.',
    rubrica: ['Explicou StringBuilder', 'Explicou Optional', 'Citou imutabilidade ou nulo'],
  },
  resumo: [
    'Strings são imutáveis.',
    'StringBuilder em laços.',
    'java.time para datas.',
    'Optional como retorno.',
  ],
  cards: [
    ['Comparar texto?', 'equals.'],
    ['Data moderna?', 'LocalDate.'],
    ['Valor ausente?', 'Optional.'],
    ['Concatenar em laço?', 'StringBuilder.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: strings e Date.',
      'SQL: tipos de data.',
      'Engenharia de Software: evitar null.',
    ],
    profissional: 'Dominar texto e datas evita bugs clássicos de sistemas de negócio.',
  },
});
