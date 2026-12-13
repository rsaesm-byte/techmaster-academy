import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ig02 = montar({
  id: 'integrador.m01.a02',
  titulo: 'Histórias de usuário e critérios de aceite',
  objetivo: 'Escrever requisitos como histórias de usuário com critérios de aceite verificáveis.',
  pre: ['integrador.m01.a01', 'engsoft.m01.a01'],
  min: 30,
  diag: mc(
    'Qual é o formato clássico de uma história de usuário?',
    'Como [quem], quero [o quê] para [por quê]',
    [
      [
        'O sistema deve usar banco relacional',
        'Isso é uma decisão técnica, não uma necessidade do usuário.',
      ],
      ['Tela de login com botão azul', 'Descreve a solução, não a necessidade.'],
    ],
    'Pense em quem precisa, do que e para quê.',
  ),
  simples: {
    titulo: 'Dizer o que o usuário precisa',
    texto:
      'Uma **história de usuário** descreve uma necessidade em uma frase:\n\n**Como** *[tipo de usuário]*, **quero** *[ação]* **para** *[benefício]*.\n\nExemplo: "Como atendente, quero buscar um cliente pelo telefone para abrir o cadastro rápido."\n\nA história diz **o quê** e **por quê**, não **como** programar. Para saber se está pronta, ela tem **critérios de aceite**: condições verificáveis, como "ao digitar 8 dígitos, a lista mostra só clientes com esse número".',
    essencial:
      'História = quem, o quê e por quê; critério de aceite = como saber que ficou pronto.',
    guiado:
      'Para escrever bem:\n1. Identifique o usuário real.\n2. Escreva a ação que ele quer.\n3. Escreva o benefício.\n4. Liste 2 a 4 critérios verificáveis.\n5. Confira se cabe em poucos dias de trabalho; se não, divida.',
    tecnico:
      'O modelo INVEST descreve boas histórias: independente, negociável, valiosa, estimável, pequena (small) e testável. Critérios podem ser escritos em Gherkin (Dado… Quando… Então…), que vira teste automatizado. Épicos são histórias grandes que se dividem em histórias menores. A definição de pronto (DoD) vale para todas as histórias; o critério de aceite vale para cada uma.',
  },
  analogia: {
    titulo: 'Pedido no restaurante',
    texto:
      '"Como cliente com pressa, quero um prato pronto em 15 minutos para voltar ao trabalho." Os critérios: aparece no cardápio como "rápido" e sai em até 15 minutos. O cozinheiro decide como fazer; o pedido diz o que importa.',
    limites: 'Histórias não substituem a conversa com o usuário; elas a resumem.',
  },
  demo: {
    titulo: 'Validando o formato',
    instrucoes: 'Execute e apague "para" da segunda história para ver o resultado mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const ok = (t) => /^Como .+, quero .+ para .+$/i.test(t.trim());\nconsole.log(ok("Como atendente, quero buscar por telefone para agilizar o cadastro"));\nconsole.log(ok("Tela de login azul"));',
    },
  },
  tecnica: {
    titulo: 'Critérios que dá para testar',
    texto:
      'Evite "rápido" ou "fácil". Prefira números e comportamentos observáveis: "responde em até 2 segundos", "mostra mensagem de erro se o e-mail for inválido".',
  },
  diagrama: {
    titulo: 'Da necessidade ao teste',
    nos: [
      { forma: 'inicio', texto: 'Conversar com o usuário' },
      { forma: 'passo', texto: 'Escrever a história e os critérios' },
      { forma: 'decisao', texto: 'Cabe em poucos dias?' },
      { forma: 'fim', texto: 'Sim: construir e testar; não: dividir' },
    ],
    descricao: 'Histórias grandes viram histórias menores.',
  },
  exemplo: {
    titulo: 'Critério vira teste',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function emailValido(e) {\n  return /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(e);\n}\nconsole.log(emailValido("ana@x.com"), emailValido("ana@x"));',
    },
    comentarios: [{ linha: 2, texto: 'Critério de aceite: e-mail precisa de @ e domínio.' }],
  },
  extra: {
    contexto:
      'Requisitos vagos geram retrabalho: cada pessoa entende uma coisa. Histórias curtas com critérios claros alinham quem pede e quem constrói.',
    fundamentos:
      '**História de usuário:** necessidade em uma frase.\n\n**Critério de aceite:** condição verificável de pronto.\n\n**INVEST:** independente, negociável, valiosa, estimável, pequena, testável.\n\n**Épico:** história grande demais, para dividir.\n\n**Gherkin:** Dado, Quando, Então.',
    casos:
      '**Caso 1: solução disfarçada.** "Quero um botão vermelho" esconde a necessidade real.\n\n**Caso 2: critério vago.** "Tem que ser rápido" cada um mede de um jeito.\n\n**Caso 3: história gigante.** "Gerir estoque" precisa virar várias histórias.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(/^Como .+, quero .+$/.test("Como aluno, quero revisar"));',
      ['true'],
      'A frase segue o formato "Como …, quero …".',
      [{ resposta: 'false', feedback: 'O texto casa com o padrão.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é um critério de aceite?',
      'Uma condição verificável que mostra que a história está pronta',
      [
        ['Uma opinião sobre o código', 'Critério descreve o comportamento esperado.'],
        ['O nome da tela', 'Isso não diz quando a história está pronta.'],
      ],
      'Pense em teste.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("Como a, quero b para c".includes(" para "));',
      ['true'],
      'O texto contém " para ".',
      [{ resposta: 'false', feedback: 'A palavra "para" está presente.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual critério é mais verificável?',
      'A busca devolve resultados em até 2 segundos',
      [
        ['A busca é rápida', '"Rápida" é vago.'],
        ['A busca é agradável', 'Não dá para testar.'],
      ],
      'Números e comportamentos observáveis.',
    ),
  ],
  desafio: programaJs(
    'Escreva historiaValida(texto): devolve true se o texto seguir o formato "Como X, quero Y para Z" (com X, Y e Z não vazios, ignorando maiúsculas e espaços nas pontas) e false caso contrário.',
    'function historiaValida(texto) {\n  // seu código aqui\n}',
    'function historiaValida(texto) {\n  return /^como .+, quero .+ para .+$/i.test(texto.trim());\n}',
    'historiaValida',
    [
      { argumentos: ['Como atendente, quero buscar por telefone para agilizar'], esperado: true },
      { argumentos: ['  como aluno, quero revisar para lembrar  '], esperado: true },
      { argumentos: ['Como aluno, quero revisar'], esperado: false },
      { argumentos: ['Tela de login azul'], esperado: false },
      { argumentos: [''], esperado: false },
    ],
    [
      'Uma expressão regular resolve em uma linha.',
      'Use .+ para exigir algum texto em cada parte.',
      'A flag i ignora maiúsculas; trim remove espaços nas pontas.',
    ],
    'Validar o formato é um primeiro filtro para requisitos escritos de modo claro.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['História de usuário', 'Necessidade em uma frase'],
        ['Critério de aceite', 'Condição verificável de pronto'],
        ['Épico', 'História grande, a dividir'],
        ['Gherkin', 'Escrita Dado, Quando, Então'],
      ],
      'Vocabulário de requisitos.',
    ),
    completar(
      'Complete: a história começa com "Como [usuário], quero [ação] ___ [benefício]".',
      '"Como aluno, quero revisar ___ lembrar"',
      [{ aceitas: ['para'], feedback: 'Para [benefício].' }],
      'Para.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que histórias de usuário devem dizer o que o usuário precisa e não como programar.',
    modelo:
      'A história descreve a necessidade e o benefício, deixando a equipe livre para escolher a melhor solução técnica. Se já traz a solução, esconde o problema real e limita alternativas. Os critérios de aceite tornam a necessidade verificável, alinhando quem pede e quem constrói.',
    rubrica: [
      'Diferenciou necessidade de solução',
      'Citou o benefício ao usuário',
      'Mencionou critérios de aceite ou testabilidade',
    ],
  },
  resumo: [
    'Como [quem], quero [o quê] para [por quê].',
    'Critério de aceite deve ser verificável.',
    'Histórias pequenas cabem em poucos dias.',
    'Épicos se dividem.',
  ],
  cards: [
    ['Formato da história?', 'Como [quem], quero [o quê] para [por quê].'],
    ['O que é critério de aceite?', 'Condição verificável de pronto.'],
    ['O que é INVEST?', 'Características de uma boa história.'],
    ['O que é épico?', 'História grande que precisa ser dividida.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: requisitos e testes.',
      'UX/UI Design: pesquisa com usuários.',
      'Lógica: expressões regulares simples.',
    ],
    profissional:
      'Analistas de requisitos e product owners escrevem histórias e critérios que guiam toda a equipe.',
  },
});
