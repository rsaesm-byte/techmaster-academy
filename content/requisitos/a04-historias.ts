import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const rq4 = montar({
  id: 'requisitos.m01.a04',
  titulo: 'Histórias de usuário e casos de uso',
  objetivo:
    'Escrever histórias de usuário com critérios de aceite e entender casos de uso e cenários.',
  pre: ['requisitos.m01.a03'],
  min: 30,
  simples: {
    titulo: 'Contando o que a pessoa quer fazer',
    texto:
      'Em métodos ágeis, os requisitos costumam virar **histórias de usuário**: frases curtas na voz de quem usa.\n\n**Como** *[papel]*, **quero** *[ação]*, **para** *[benefício]*.\n\nExemplo: "Como atendente, quero filtrar chamados por situação, para achar rapidamente os pendentes."\n\nA história é um **convite à conversa**; os detalhes vêm nos **critérios de aceite**. Boas histórias seguem o **INVEST**: **I**ndependente, **N**egociável, **V**aliosa, **E**stimável, **S**mall (pequena) e **T**estável.\n\nUm **caso de uso** descreve a **interação** entre um **ator** e o sistema em passos: fluxo principal, fluxos alternativos e exceções.',
    essencial:
      'História: Como papel, quero ação, para benefício. Boas histórias seguem INVEST e têm critérios de aceite.',
    guiado:
      'Escreva: 1) o papel; 2) a ação; 3) o benefício; 4) três critérios de aceite; 5) confira o INVEST.',
    tecnico:
      'Histórias grandes (**épicos**) são divididas em menores. O **benefício** ("para...") ajuda a questionar se a funcionalidade é necessária. Casos de uso trazem: **ator**, **pré-condições**, **fluxo principal**, **fluxos alternativos**, **exceções** e **pós-condições**. Diagramas UML de casos de uso mostram atores e funcionalidades. Histórias e casos de uso se complementam: a história é leve; o caso de uso detalha fluxos complexos.',
  },
  analogia: {
    titulo: 'O bilhete de pedido',
    texto:
      'Um bilhete curto "Como cliente, quero pagar no cartão, para não precisar de dinheiro" basta para começar a conversa na cozinha; os detalhes (bandeiras aceitas, limite) vêm depois.',
    limites: 'Se a história não é conversada, ela vira uma especificação vaga.',
  },
  demo: {
    titulo: 'Montando a frase',
    instrucoes: 'Execute e troque o papel, a ação e o benefício.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function montarHistoria(papel, acao, beneficio) {\n  return "Como " + papel + ", quero " + acao + ", para " + beneficio + ".";\n}\nconsole.log(montarHistoria("atendente", "filtrar chamados por situacao", "achar os pendentes"));',
    },
  },
  tecnica: {
    titulo: 'Receita de boas histórias',
    texto:
      '1. Identifique o **papel**.\n2. Escreva a **ação** sem citar tecnologia.\n3. Explique o **benefício**.\n4. Se for grande, **divida**.\n5. Acrescente **critérios de aceite**.',
  },
  diagrama: {
    titulo: 'Da necessidade à história pronta',
    nos: [
      { forma: 'inicio', texto: 'Necessidade de um usuário' },
      { forma: 'passo', texto: 'Escrever Como, quero, para' },
      { forma: 'decisao', texto: 'A história é pequena e testável?' },
      { forma: 'fim', texto: 'Sim: adicionar critérios de aceite. Não: dividir' },
    ],
    descricao: 'Histórias pequenas cabem em um ciclo de trabalho.',
  },
  exemplo: {
    titulo: 'História com critérios',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Como atendente, quero filtrar chamados por situação,\npara achar rapidamente os pendentes.   (FICTÍCIO)\n\nCritérios de aceite:\n- Dado que existem chamados abertos e encerrados,\n  quando escolho "Abertos", então vejo só os abertos.\n- Quando limpo o filtro, vejo todos.',
    },
    comentarios: [
      { linha: 1, texto: 'Papel e ação.' },
      { linha: 2, texto: 'Benefício.' },
      { linha: 5, texto: 'Critério verificável.' },
      { linha: 7, texto: 'Outro cenário.' },
    ],
  },
  explique: {
    enunciado:
      'Escreva uma história de usuário e dois critérios de aceite para um sistema de biblioteca.',
    modelo:
      'Como leitor, quero renovar um empréstimo, para não pagar multa. Critérios: dado um livro sem reserva, quando renovo, então a data de devolução é estendida; dado um livro reservado por outra pessoa, quando tento renovar, então o sistema recusa e informa o motivo.',
    rubrica: ['Usou Como, quero, para', 'Escreveu critérios de aceite', 'Critérios verificáveis'],
  },
  resumo: [
    'História: Como papel, quero ação, para benefício.',
    'INVEST avalia a qualidade da história.',
    'Critérios de aceite dizem quando está pronta.',
    'Caso de uso detalha fluxos e exceções.',
  ],
  cards: [
    ['Modelo da história?', 'Como, quero, para.'],
    ['INVEST?', 'Independente, Negociável, Valiosa, Estimável, Small, Testável.'],
    ['Épico?', 'História grande, a dividir.'],
    ['Caso de uso?', 'Interação ator e sistema em passos.'],
  ],
  conexoes: {
    disciplinas: [
      'Métodos ágeis: backlog e sprints.',
      'UX: personas e jornadas.',
      'Testes: critérios viram casos de teste.',
    ],
    profissional: 'Em times ágeis, analistas escrevem e refinam histórias com a área de negócio.',
  },
  diag: mc(
    'Qual o modelo clássico de uma história de usuário?',
    'Como [papel], quero [ação], para [benefício]',
    [
      ['O sistema deve [ação] em até [tempo]', 'Esse é o estilo de requisito tradicional.'],
      [
        'Dado [situação], quando [evento], então [resultado]',
        'Esse é o formato do critério de aceite.',
      ],
    ],
    'A história diz quem, o quê e por quê.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const h = (p, a) => "Como " + p + ", quero " + a + ".";\nconsole.log(h("aluno", "ver notas"));',
      ['Como aluno, quero ver notas.'],
      'A função junta as partes do modelo.',
      [{ resposta: 'Como aluno quero ver notas', feedback: 'Há vírgula e ponto final.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa o "E" do INVEST?',
      'Estimável: dá para estimar o esforço',
      [
        ['Essencial: nenhuma história pode ser retirada', 'Não é o sentido de INVEST.'],
        ['Eterna: a história nunca muda', 'Histórias são negociáveis.'],
      ],
      'Estimar exige clareza suficiente.',
      2,
    ),
  ],
  indep: [
    mc(
      'O que o trecho "para ..." de uma história revela?',
      'O benefício, ajudando a validar se vale a pena',
      [
        ['A tecnologia que será usada', 'Histórias evitam citar tecnologia.'],
        ['O prazo de entrega', 'Prazo é outra informação.'],
      ],
      'Sem benefício, talvez não seja necessário.',
      1,
    ),
    mc(
      'Qual é a diferença entre história e caso de uso?',
      'A história é curta e leve; o caso de uso detalha fluxos, alternativas e exceções',
      [
        ['Histórias só servem para sistemas móveis', 'Servem para qualquer sistema.'],
        ['Casos de uso só existem em projetos pequenos', 'São úteis em fluxos complexos.'],
      ],
      'Eles se complementam.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva montarHistoria(papel, acao, beneficio). Devolva o texto "Como PAPEL, quero ACAO, para BENEFICIO." (com vírgulas e ponto final).',
    'function montarHistoria(papel, acao, beneficio) {\n  // seu código aqui\n}',
    'function montarHistoria(papel, acao, beneficio) {\n  return "Como " + papel + ", quero " + acao + ", para " + beneficio + ".";\n}',
    'montarHistoria',
    [
      {
        argumentos: ['atendente', 'filtrar chamados', 'achar pendentes'],
        esperado: 'Como atendente, quero filtrar chamados, para achar pendentes.',
      },
      {
        argumentos: ['aluno', 'ver notas', 'acompanhar meu desempenho'],
        esperado: 'Como aluno, quero ver notas, para acompanhar meu desempenho.',
      },
    ],
    ['Junte as partes com +.', 'Atenção às vírgulas e ao ponto final.'],
    'Padronizar a frase facilita a leitura do backlog.',
  ),
  rec: [
    associar(
      'Associe o elemento ao papel.',
      [
        ['Papel', 'Quem usa'],
        ['Ação', 'O que quer fazer'],
        ['Benefício', 'Por que quer'],
        ['Critério de aceite', 'Quando está pronto'],
      ],
      'Partes de uma boa história.',
    ),
    ordenar(
      'Ordene a construção de uma história.',
      [
        'Identificar o papel',
        'Escrever ação e benefício',
        'Verificar tamanho e testabilidade',
        'Escrever critérios de aceite',
      ],
      'Do papel ao critério.',
    ),
  ],
});
