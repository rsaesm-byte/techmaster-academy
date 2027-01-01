import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const rq2 = montar({
  id: 'requisitos.m01.a02',
  titulo: 'Elicitação: descobrindo as necessidades',
  objetivo:
    'Conhecer as técnicas de elicitação e preparar boas perguntas para entrevistas e oficinas.',
  pre: ['requisitos.m01.a01'],
  min: 30,
  simples: {
    titulo: 'Perguntar, observar, experimentar',
    texto:
      '**Elicitação** é o trabalho de **descobrir** o que as pessoas precisam. Técnicas comuns:\n- **Entrevista:** conversa individual, com roteiro.\n- **Questionário:** muitas pessoas, respostas rápidas.\n- **Observação:** ver o trabalho real acontecendo.\n- **Oficina (workshop):** grupo reunido para decidir junto.\n- **Análise de documentos e sistemas atuais.**\n- **Protótipo:** uma simulação para as pessoas reagirem.\n\nDica: pergunte **por quê**. O que as pessoas **pedem** nem sempre é o que **precisam**. Prefira perguntas **abertas** ("Como você faz isso hoje?") às fechadas ("Você quer um relatório?").',
    essencial:
      'Use entrevistas, observação, oficinas e protótipos. Faça perguntas abertas e pergunte por quê.',
    guiado:
      'Antes da conversa: 1) defina o objetivo; 2) liste perguntas abertas; 3) peça exemplos reais; 4) resuma o que entendeu e confirme.',
    tecnico:
      'Cada técnica tem **custo e alcance** diferentes: entrevistas dão profundidade; questionários, alcance; observação revela o que as pessoas **não dizem** (conhecimento tácito); protótipos reduzem mal-entendidos visuais. Use **mais de uma técnica** para cruzar informações. Registre tudo e devolva um **resumo** para validação. Cuidado com **vieses**: perguntas que induzem a resposta, e a tendência de ouvir só quem fala mais alto.',
  },
  analogia: {
    titulo: 'O detetive e o cliente',
    texto:
      'O detetive não aceita só a primeira versão: pergunta **como, quando, por quê**, visita o local e compara relatos. Assim o analista descobre o problema real por trás do pedido "quero um relatório".',
    limites:
      'Pessoas nem sempre sabem explicar o que precisam; por isso observar e prototipar ajudam.',
  },
  demo: {
    titulo: 'Filtrando perguntas abertas',
    instrucoes: 'Execute e acrescente suas próprias perguntas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const perguntas = [\n  "Como voce registra um chamado hoje?",\n  "Voce usa planilha?",\n  "Quais sao as maiores dificuldades?",\n  "Por que esse passo existe?",\n];\nconst inicios = ["Como", "Quais", "Por que", "O que", "Quando"];\nconst abertas = perguntas.filter((p) => inicios.some((i) => p.startsWith(i)));\nconsole.log(abertas.length + " de " + perguntas.length + " sao abertas");',
    },
  },
  tecnica: {
    titulo: 'Roteiro de entrevista',
    texto:
      '1. **Apresente** o objetivo e o tempo.\n2. Comece pelo **contexto** da pessoa.\n3. Peça **exemplos reais** e o que **dá errado**.\n4. Pergunte **por quê** até chegar na causa.\n5. **Resuma** e confirme o que entendeu.\n6. Agradeça e diga **os próximos passos**.',
  },
  diagrama: {
    titulo: 'Ciclo da elicitação',
    nos: [
      { forma: 'inicio', texto: 'Definir objetivo e partes interessadas' },
      { forma: 'passo', texto: 'Escolher técnicas e preparar perguntas' },
      { forma: 'passo', texto: 'Conduzir e registrar' },
      { forma: 'fim', texto: 'Resumir, validar e transformar em requisitos' },
    ],
    descricao: 'Valide sempre o que você entendeu.',
  },
  exemplo: {
    titulo: 'Perguntas para um setor de suporte',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Objetivo: entender como os chamados são abertos hoje (FICTÍCIO)\n1) Como você recebe um pedido de ajuda?\n2) Quais informações você precisa para resolver?\n3) O que acontece quando faltam dados?\n4) Quais relatórios você consulta e para quê?',
    },
    comentarios: [
      { linha: 2, texto: 'Começa pelo fluxo atual.' },
      { linha: 3, texto: 'Descobre informações necessárias.' },
      { linha: 4, texto: 'Revela problemas e exceções.' },
      { linha: 5, texto: 'Liga relatório a uma decisão.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que é preciso usar mais de uma técnica de elicitação.',
    modelo:
      'Cada técnica tem limites: entrevistas dão profundidade mas alcançam poucos, questionários alcançam muitos mas são rasos, e só a observação mostra o que as pessoas não sabem dizer. Combinar técnicas permite cruzar informações e reduzir omissões.',
    rubrica: ['Citou limites de técnicas', 'Citou combinação', 'Exemplificou'],
  },
  resumo: [
    'Elicitação descobre necessidades reais.',
    'Técnicas: entrevista, questionário, observação, oficina, protótipo.',
    'Perguntas abertas e por quês.',
    'Resuma e valide com as pessoas.',
  ],
  cards: [
    ['Elicitação?', 'Descobrir necessidades.'],
    ['Pergunta aberta?', 'Começa com como, quais, por quê.'],
    ['Conhecimento tácito?', 'O que as pessoas fazem e não sabem explicar.'],
    ['Protótipo?', 'Simulação para validar ideias.'],
  ],
  conexoes: {
    disciplinas: [
      'Comunicação: escuta ativa.',
      'UX: pesquisa com usuários.',
      'Projetos: envolvimento das partes interessadas.',
    ],
    profissional: 'Boas entrevistas evitam semanas de retrabalho em projetos de sistemas.',
  },
  diag: mc(
    'Por que perguntas abertas são úteis em uma entrevista?',
    'Porque estimulam respostas com detalhes que você não previu',
    [
      ['Porque garantem respostas curtas de sim ou não', 'Essas são as perguntas fechadas.'],
      ['Porque dispensam a necessidade de ouvir com atenção', 'Escutar continua sendo essencial.'],
    ],
    'Perguntas abertas revelam necessidades escondidas.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const p = ["Como faz?", "Voce usa?", "Por que?"];\nconsole.log(p.filter((x) => x.startsWith("Como") || x.startsWith("Por que")).length);',
      ['2'],
      'Duas frases começam com Como ou Por que.',
      [{ resposta: '3', feedback: 'A segunda começa com "Voce".' }],
      [],
      'javascript',
    ),
    mc(
      'Qual técnica ajuda a descobrir o que as pessoas não sabem explicar?',
      'Observação do trabalho real',
      [
        ['Questionário com respostas de sim ou não', 'Ele não revela o que não foi perguntado.'],
        ['Leitura do manual de um sistema concorrente', 'Não mostra o trabalho real da equipe.'],
      ],
      'Observar revela o conhecimento tácito.',
      2,
    ),
  ],
  indep: [
    mc(
      'Qual destas é uma pergunta aberta?',
      'Como você resolve isso hoje?',
      [
        ['Você gostaria de um relatório em PDF?', 'Fechada: pede sim ou não.'],
        ['Isso demora mais de 10 minutos?', 'Fechada.'],
      ],
      'Perguntas abertas começam com como, quais, por que.',
      1,
    ),
    mc(
      'Por que resumir o que foi dito ao final da entrevista?',
      'Para confirmar o entendimento e corrigir mal-entendidos',
      [
        ['Para encerrar a reunião mais rápido', 'O objetivo é validar.'],
        ['Para evitar anotações durante a conversa', 'Anotar continua necessário.'],
      ],
      'Validação reduz retrabalho.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva perguntasAbertas(perguntas). Devolva só as perguntas que começam com "Como", "Quais", "Por que", "O que" ou "Quando", mantendo a ordem.',
    'function perguntasAbertas(perguntas) {\n  // seu código aqui\n}',
    'function perguntasAbertas(perguntas) {\n  const inicios = ["Como", "Quais", "Por que", "O que", "Quando"];\n  return perguntas.filter((p) => inicios.some((i) => p.startsWith(i)));\n}',
    'perguntasAbertas',
    [
      {
        argumentos: [['Como faz?', 'Voce usa planilha?', 'Quais dados?']],
        esperado: ['Como faz?', 'Quais dados?'],
      },
      { argumentos: [['Sim?', 'Nao?']], esperado: [] },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [['O que falta?', 'Por que demora?']],
        esperado: ['O que falta?', 'Por que demora?'],
      },
    ],
    ['Crie uma lista com os inícios aceitos.', 'Use filter com some e startsWith.'],
    'Roteiros de entrevista favorecem perguntas abertas.',
  ),
  rec: [
    associar(
      'Associe a técnica ao melhor uso.',
      [
        ['Entrevista', 'Profundidade com uma pessoa'],
        ['Questionário', 'Alcance em muitas pessoas'],
        ['Observação', 'Ver o trabalho real'],
        ['Protótipo', 'Validar telas e fluxos'],
      ],
      'Técnicas se complementam.',
    ),
    ordenar(
      'Ordene a preparação de uma entrevista.',
      [
        'Definir o objetivo',
        'Listar perguntas abertas',
        'Conduzir e registrar',
        'Resumir e validar',
      ],
      'Preparar, conduzir e validar.',
    ),
  ],
});
