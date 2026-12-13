import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pj01 = montar({
  id: 'projetos.m01.a01',
  titulo: 'Projeto, escopo e EAP',
  objetivo:
    'Definir o que é projeto, a tríplice restrição e quebrar o escopo em pacotes de trabalho (EAP).',
  pre: ['sio.m01.a01'],
  min: 30,
  diag: mc(
    'Qual característica define um projeto, diferente de uma atividade rotineira?',
    'Tem começo e fim definidos e gera um resultado único',
    [
      ['Dura para sempre e se repete', 'Isso descreve uma operação contínua.'],
      ['Não tem custo', 'Todo projeto consome recursos.'],
    ],
    'Pense em algo temporário com um entregável.',
  ),
  simples: {
    titulo: 'Fazer uma coisa nova, com começo e fim',
    texto:
      '**Projeto** é um esforço temporário para criar um produto, serviço ou resultado único. Já a **operação** é o trabalho contínuo e repetitivo.\n\nTodo projeto equilibra três coisas, a **tríplice restrição**: **escopo** (o que entregar), **prazo** e **custo**. Mexer em uma afeta as outras.\n\nPara não esquecer nada, o escopo é quebrado em partes menores na **EAP** (Estrutura Analítica do Projeto): do entregável grande até os **pacotes de trabalho**.',
    essencial:
      'Escopo, prazo e custo andam juntos; a EAP divide o escopo em pacotes que se conseguem estimar.',
    guiado:
      'Para montar uma EAP:\n1. Escreva o entregável principal.\n2. Divida em grandes partes.\n3. Divida cada parte até virar pacotes pequenos.\n4. Confira se somar todos os pacotes dá o escopo inteiro.\n5. Atribua um responsável a cada pacote.',
    tecnico:
      'O PMBOK organiza o gerenciamento em áreas (escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições e partes interessadas). A EAP segue a regra dos 100%: inclui todo o trabalho e nada além. O dicionário da EAP descreve cada pacote. O escopo é controlado por uma linha de base; mudanças passam por controle de mudanças. Scope creep é o crescimento não controlado do escopo.',
  },
  analogia: {
    titulo: 'Construir uma casa',
    texto:
      'A casa é o projeto: tem começo e fim. Fundação, paredes e telhado são partes da EAP; assentar tijolos é um pacote de trabalho. Se o cliente pede mais um andar no meio da obra, o prazo e o custo sobem: é a tríplice restrição em ação.',
    limites: 'Em software o escopo muda mais do que em obras, o que pede práticas adaptativas.',
  },
  demo: {
    titulo: 'Contando pacotes da EAP',
    instrucoes: 'Execute e acrescente um pacote em "Testes" para ver o total mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const eap = {\n  Análise: ["Levantar requisitos", "Priorizar"],\n  Desenvolvimento: ["API", "Telas", "Banco"],\n  Testes: ["Plano de testes"],\n};\nlet total = 0;\nfor (const [parte, pacotes] of Object.entries(eap)) {\n  console.log(parte + ": " + pacotes.length + " pacotes");\n  total += pacotes.length;\n}\nconsole.log("total:", total);',
    },
  },
  tecnica: {
    titulo: 'Controle de mudanças',
    texto:
      'Mudança de escopo não é proibida, mas deve ser **avaliada**: qual o impacto em prazo e custo? Quem aprova? Só então entra na linha de base. Sem isso, o projeto sofre **scope creep**.',
  },
  diagrama: {
    titulo: 'Pedido de mudança',
    nos: [
      { forma: 'inicio', texto: 'Cliente pede nova funcionalidade' },
      { forma: 'passo', texto: 'Avaliar impacto em prazo e custo' },
      { forma: 'decisao', texto: 'Aprovada?' },
      { forma: 'fim', texto: 'Sim: atualizar a linha de base; não: registrar' },
    ],
    descricao: 'Toda mudança aprovada altera o plano oficialmente.',
  },
  exemplo: {
    titulo: 'Percentual concluído',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const pacotes = [true, true, false, false, true];\nconst feitos = pacotes.filter(Boolean).length;\nconsole.log((feitos / pacotes.length) * 100 + "% concluído");',
    },
    comentarios: [
      { linha: 2, texto: 'Conta quantos pacotes estão concluídos.' },
      { linha: 3, texto: 'Progresso = concluídos ÷ total.' },
    ],
  },
  extra: {
    contexto:
      'Muitos projetos fracassam por escopo mal definido: cada pessoa imagina uma entrega diferente. A EAP cria um entendimento comum antes de gastar tempo e dinheiro.',
    fundamentos:
      '**Projeto × operação:** temporário × contínuo.\n\n**Tríplice restrição:** escopo, prazo e custo (a qualidade fica no centro).\n\n**EAP:** divisão hierárquica do trabalho.\n\n**Pacote de trabalho:** menor item da EAP, estimável e com responsável.\n\n**Stakeholder:** qualquer parte interessada no projeto.',
    casos:
      '**Caso 1: escopo vago.** "Fazer um sistema de vendas" sem lista de funções gera discussões no fim.\n\n**Caso 2: pedido extra.** Um relatório novo parece pequeno, mas exige dados que não existem.\n\n**Caso 3: EAP incompleta.** Esqueceram a migração de dados; o prazo estoura.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const p = [true, false, true];\nconsole.log(p.filter(Boolean).length);',
      ['2'],
      'Há dois valores verdadeiros.',
      [{ resposta: '3', feedback: 'filter(Boolean) mantém só os verdadeiros.' }],
      [],
      'javascript',
    ),
    mc(
      'O que significa "scope creep"?',
      'O escopo crescendo sem controle durante o projeto',
      [
        ['O cronograma terminando antes', 'Isso é adiantamento, não scope creep.'],
        ['A equipe diminuindo', 'Não tem relação com escopo.'],
      ],
      'Mudanças que entram sem avaliação.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log((3 / 4) * 100);',
      ['75'],
      '3 de 4 é 75%.',
      [{ resposta: '0.75', feedback: 'Multiplicamos por 100.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é o menor item de uma EAP?',
      'O pacote de trabalho',
      [
        ['O projeto', 'É o item mais alto.'],
        ['A fase', 'Fases ainda se dividem em pacotes.'],
      ],
      'O item que se consegue estimar e atribuir.',
    ),
  ],
  desafio: programaJs(
    'Escreva contarPacotes(eap): recebe uma EAP como objeto em que cada chave é uma parte e o valor é a lista de pacotes de trabalho, e devolve o total de pacotes.',
    'function contarPacotes(eap) {\n  // seu código aqui\n}',
    'function contarPacotes(eap) {\n  return Object.values(eap).reduce((s, l) => s + l.length, 0);\n}',
    'contarPacotes',
    [
      { argumentos: [{ A: ['x', 'y'], B: ['z'] }], esperado: 3 },
      { argumentos: [{}], esperado: 0 },
      { argumentos: [{ A: [] }], esperado: 0 },
      { argumentos: [{ A: ['a'], B: ['b', 'c', 'd'] }], esperado: 4 },
    ],
    ['Object.values devolve as listas.', 'Some o tamanho (length) de cada lista.'],
    'Contar os pacotes é o primeiro passo para estimar esforço e acompanhar o progresso.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['EAP', 'Divisão hierárquica do trabalho'],
        ['Pacote de trabalho', 'Menor item da EAP'],
        ['Scope creep', 'Crescimento descontrolado do escopo'],
        ['Stakeholder', 'Parte interessada no projeto'],
      ],
      'Vocabulário básico de projetos.',
    ),
    completar(
      'Complete: as três restrições de um projeto são escopo, prazo e ___.',
      'restricoes = ["escopo", "prazo", "___"]',
      [{ aceitas: ['custo', 'custos'], feedback: 'Custo, a terceira ponta do triângulo.' }],
      'Custo.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que dividir o escopo em uma EAP ajuda a planejar melhor um projeto.',
    modelo:
      'Dividir o escopo em partes pequenas deixa claro o que precisa ser entregue, evita esquecer trabalho e permite estimar prazo e custo de cada pacote e atribuir responsáveis. A soma dos pacotes representa o projeto inteiro e facilita acompanhar o progresso.',
    rubrica: [
      'Explicou que a EAP detalha o escopo',
      'Relacionou à estimativa de prazo e custo',
      'Citou responsáveis ou acompanhamento',
    ],
  },
  resumo: [
    'Projeto é temporário e gera algo único.',
    'Escopo, prazo e custo se influenciam.',
    'A EAP divide o escopo em pacotes de trabalho.',
    'Mudanças passam por controle.',
  ],
  cards: [
    ['O que é projeto?', 'Esforço temporário que gera um resultado único.'],
    ['O que é EAP?', 'Estrutura que divide o escopo em partes menores.'],
    ['Tríplice restrição?', 'Escopo, prazo e custo.'],
    ['O que é scope creep?', 'Escopo que cresce sem controle.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: requisitos e backlog.',
      'SI nas Organizações: processos e sistemas.',
      'Governança de TI: portfólio e controle.',
    ],
    profissional:
      'Gerentes de projetos e analistas de PMO planejam escopo, prazo e custo e acompanham a execução.',
  },
});
