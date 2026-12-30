import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const fl01 = montar({
  id: 'flutter.m01.a01',
  titulo: 'Dart: a linguagem do Flutter, tipos e null safety',
  objetivo:
    'Ler e escrever Dart básico: variáveis tipadas, funções, coleções, classes e a segurança contra valores nulos (null safety).',
  pre: ['javascript.m01.a01'],
  min: 40,
  diag: mc(
    'O que o Flutter usa como linguagem de programação?',
    'Dart',
    [
      ['Swift', 'Swift é a linguagem nativa do iOS.'],
      ['Kotlin', 'Kotlin é a linguagem preferida do Android nativo.'],
    ],
    'Flutter = Dart.',
    0,
  ),
  simples: {
    titulo: 'Uma linguagem feita para telas',
    texto:
      'O **Flutter** é o kit do Google para criar aplicativos de **celular, web e desktop com um único código**. A linguagem dele é o **Dart**: tipada como Java e C#, com sintaxe parecida com JavaScript.\n\nO Dart tem **null safety**: por padrão uma variável **não pode ser nula**. Para aceitar nulo, você marca o tipo com `?` (`String? apelido`). Isso elimina uma família inteira de erros (o clássico "null pointer") antes mesmo de o app rodar.\n\nAs funções podem ter **parâmetros nomeados** (`criar(nome: "Ana", idade: 20)`), e os valores de `final` e `const` não mudam depois de definidos.',
    essencial:
      'Dart é tipado, parecido com Java e JavaScript. Null safety: String não é nula; String? pode ser.',
    guiado:
      'Para ler um trecho em Dart:\n1. Veja o tipo de cada variável e se tem `?`.\n2. Siga as funções e os parâmetros nomeados.\n3. Procure `??` e `?.`, que lidam com nulo.\n4. Veja as classes e seus construtores.',
    tecnico:
      'Operadores de nulo: `a ?? b` usa b se a for nulo; `a?.length` só acessa se a não for nulo; `a!` afirma que não é nulo (use com cuidado: se estiver errado, o app quebra). `var` deixa o tipo ser inferido; `final` define uma vez em tempo de execução; `const` é constante em tempo de compilação. Listas (`List<int>`), mapas (`Map<String, int>`) e conjuntos (`Set`) são genéricos. A interpolação usa `$nome` ou `${expressao}`. O Dart compila para código nativo (ARM) em produção e usa recarga rápida (*hot reload*) no desenvolvimento.',
  },
  analogia: {
    titulo: 'Gaveta com etiqueta',
    texto:
      'Em Dart cada gaveta tem uma etiqueta do que guarda (tipo). Uma gaveta comum nunca fica vazia; se ela pode ficar vazia, a etiqueta traz um ponto de interrogação (?). Assim você sabe antes de abrir se precisa checar.',
    limites:
      'Em uma gaveta física você descobre que está vazia ao abrir; em Dart o compilador avisa antes.',
  },
  demo: {
    titulo: 'Valor padrão para nulo',
    instrucoes: 'Execute: o equivalente do ?? em JavaScript.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const apelido = null;\nconst nome = "Ana";\nconsole.log(apelido ?? nome);\nconsole.log(apelido?.length ?? 0);',
    },
  },
  tecnica: {
    titulo: 'Evite o ! sempre que puder',
    texto:
      'Prefira ?? para dar um valor padrão ou um if para tratar o nulo. O ! apenas silencia o compilador, e o erro volta a aparecer com o app em uso.',
  },
  diagrama: {
    titulo: 'Decidindo sobre nulo',
    nos: [
      { forma: 'inicio', texto: 'Variável pode ficar sem valor?' },
      { forma: 'decisao', texto: 'Sim ou não?' },
      { forma: 'passo', texto: 'Sim: tipo com ? e trate o nulo' },
      { forma: 'fim', texto: 'Não: tipo comum, sem ?' },
    ],
    descricao: 'O tipo conta a história.',
  },
  exemplo: {
    titulo: 'Classe e null safety em Dart',
    codigo: {
      linguagem: 'java',
      fonte:
        'class Cliente {\n  final String nome;\n  final String? apelido;\n  Cliente({required this.nome, this.apelido});\n\n  String exibir() => apelido ?? nome;\n}\n\nvoid main() {\n  final c = Cliente(nome: "Ana");\n  print("Olá, ${c.exibir()}");\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Nome obrigatório e nunca nulo.' },
      { linha: 3, texto: 'O ? permite apelido nulo.' },
      { linha: 4, texto: 'Parâmetros nomeados; required obriga o nome.' },
      { linha: 6, texto: '?? usa o nome quando o apelido é nulo.' },
      { linha: 11, texto: 'Interpolação com ${...}.' },
    ],
  },
  extra: {
    contexto:
      'O Flutter é usado por empresas para entregar o mesmo aplicativo em Android e iOS com uma equipe só. Dart é a porta de entrada.',
    fundamentos:
      '**Dart:** a linguagem.\n\n**Null safety:** nulo só onde o tipo permite.\n\n**final / const:** valores que não mudam.\n\n**Hot reload:** ver a mudança sem reiniciar.',
    casos:
      '**Caso 1: app corporativo.** Mesmo código para Android e iOS.\n\n**Caso 2: formulário.** Campos opcionais com ?.\n\n**Caso 3: lista.** Coleções genéricas.',
  },
  guiado: [
    mc(
      'O que significa String? em Dart?',
      'Uma String que pode ser nula',
      [
        ['Uma String obrigatória', 'Sem o ? ela seria obrigatória.'],
        ['Uma String vazia', 'Vazia é "", não nula.'],
      ],
      '? permite nulo.',
      0,
    ),
    mc(
      'O que faz a ?? b?',
      'Usa b quando a for nulo',
      [
        ['Soma a e b', 'Não é soma.'],
        ['Compara a e b', 'A comparação é ==.'],
      ],
      'Valor padrão.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const apelido = null;\nconsole.log(apelido ?? "visitante");',
      ['visitante'],
      'O apelido é nulo, então vale o padrão.',
      [{ resposta: 'null', feedback: 'O ?? troca o nulo pelo padrão.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual declara um valor definido uma vez e nunca alterado?',
      'final',
      [
        ['var', 'var permite mudar o valor.'],
        ['dynamic', 'dynamic aceita qualquer tipo.'],
      ],
      'final não muda.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva primeiroNome(nomeCompleto): se nomeCompleto for nulo, indefinido ou só espaços, devolva "visitante". Senão devolva a primeira palavra, sem espaços nas pontas.',
    'function primeiroNome(nomeCompleto) {\n  // seu código aqui\n}\n',
    'function primeiroNome(nomeCompleto) {\n  const t = (nomeCompleto ?? "").trim();\n  if (t === "") return "visitante";\n  return t.split(/\\s+/)[0];\n}\n',
    'primeiroNome',
    [
      { argumentos: ['Ana Souza'], esperado: 'Ana' },
      { argumentos: ['  Carlos  '], esperado: 'Carlos' },
      { argumentos: [null], esperado: 'visitante' },
      { argumentos: [''], esperado: 'visitante' },
      { argumentos: ['   '], esperado: 'visitante' },
      { argumentos: ['Maria'], esperado: 'Maria' },
    ],
    [
      'Use ?? para trocar o nulo por "".',
      'Tire os espaços das pontas com trim().',
      'Quebre por espaços e pegue o primeiro pedaço.',
    ],
    'É o padrão de null safety: tratar o nulo antes de usar o valor.',
  ),
  rec: [
    associar(
      'Associe o recurso do Dart à função.',
      [
        ['String?', 'Tipo que aceita nulo'],
        ['??', 'Valor padrão se for nulo'],
        ['final', 'Valor definido uma vez'],
        ['required', 'Parâmetro nomeado obrigatório'],
      ],
      'Vocabulário do Dart.',
    ),
    completar(
      'Complete: usar um padrão se o apelido for nulo.',
      'final nome = apelido ___ "visitante";',
      [{ aceitas: ['??'] }],
      '?? troca o nulo pelo padrão.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Explique o que é null safety e por que ela ajuda.',
    modelo:
      'Null safety faz o compilador distinguir variáveis que nunca são nulas das que podem ser (String x String?). Assim, o erro de usar um valor nulo é apontado ao escrever o código, e não com o app já nas mãos do usuário.',
    rubrica: [
      'Disse que o tipo informa se aceita nulo',
      'Citou o ? ou o compilador',
      'Falou em evitar erros em execução',
    ],
  },
  resumo: [
    'Flutter usa Dart.',
    'Tipos não aceitam nulo, a menos que tenham ?.',
    '?? dá um padrão; evite o !.',
    'final e const não mudam.',
  ],
  cards: [
    ['O que é Flutter?', 'Kit do Google para apps multiplataforma.'],
    ['O que é null safety?', 'Tipos que dizem se aceitam nulo.'],
    ['O que faz ??', 'Usa um padrão quando o valor é nulo.'],
    ['O que é hot reload?', 'Ver mudanças sem reiniciar o app.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: sintaxe parecida e ??.',
      'C# e Java: tipagem forte e classes.',
      'POO: classes e construtores.',
    ],
    profissional: 'Dart é a base para tudo o que vem no Flutter.',
  },
});
