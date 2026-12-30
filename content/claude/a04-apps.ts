import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl04 = montar({
  id: 'claude.m01.a04',
  titulo: 'Claude nos aplicativos: projetos, artefatos, pesquisa e conectores',
  objetivo:
    'Usar bem o Claude no dia a dia: projetos com contexto fixo, artefatos, pesquisa na web, conectores com apps e memória, sabendo o que cada um faz.',
  pre: ['claude.m01.a03'],
  min: 40,
  diag: mc(
    'Para que serve um Projeto no Claude?',
    'Reunir arquivos e instruções que valem para várias conversas',
    [
      ['Para apagar o histórico', 'Não é essa a função.'],
      ['Para trocar de modelo', 'Projeto é sobre contexto.'],
    ],
    'Contexto fixo, reaproveitado.',
    0,
  ),
  simples: {
    titulo: 'O Claude no seu dia a dia',
    texto:
      'Os aplicativos (web, celular e desktop) reúnem recursos que evitam repetir trabalho:\n- **Projetos:** um espaço com arquivos e instruções próprias; todas as conversas dentro dele partem desse contexto.\n- **Artefatos:** conteúdo que o Claude cria ao lado da conversa (documento, página, planilha, diagrama) e que você abre, edita e compartilha.\n- **Pesquisa na web:** o Claude busca e cita fontes atuais, útil para assuntos que mudam.\n- **Conectores:** ligam o Claude a apps como Gmail, Drive ou Notion para ele trabalhar com os seus dados.\n- **Memória e histórico:** o Claude pode guardar preferências e consultar conversas passadas, conforme as suas configurações.\n- **Skills:** pacotes de instruções para tarefas específicas (por exemplo, gerar um arquivo de planilha).\n\nO que está disponível varia por plano e muda com frequência: confira a ajuda oficial e a aba Atualizações.',
    essencial:
      'Projetos fixam contexto; artefatos guardam o produto; pesquisa traz fontes; conectores acessam seus apps.',
    guiado:
      'Para um trabalho recorrente:\n1. Crie um projeto.\n2. Coloque as instruções e arquivos-base.\n3. Converse dentro dele.\n4. Salve o resultado em um artefato.',
    tecnico:
      'O contexto de um projeto ocupa a janela de contexto: arquivos grandes demais deixam menos espaço para a conversa (e podem usar recuperação automática de trechos). Conectores dão acesso aos seus dados, então revise as permissões, evite dar mais acesso que o necessário e desconfie de textos em e-mails ou páginas que "dão ordens" ao Claude: isso é **injeção de prompt**, e instruções vindas de conteúdo lido não são ordens suas. Dados sensíveis merecem as regras da sua empresa: veja as políticas de uso e de privacidade do plano que você usa.',
  },
  analogia: {
    titulo: 'Mesa de trabalho organizada',
    texto:
      'Um projeto é uma mesa já posta com os documentos do trabalho. Cada conversa nova senta nela sem precisar explicar tudo de novo. O artefato é o que sai dessa mesa pronto para entregar.',
    limites: 'A mesa é só sua; no Claude você controla o que fica sobre ela e quem pode ver.',
  },
  demo: {
    titulo: 'O que cabe no projeto',
    instrucoes: 'Execute: escolha arquivos por prioridade até o limite.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const limite = 100;\nconst arquivos = [{ nome: "guia", tokens: 60, prioridade: 3 }, { nome: "faq", tokens: 50, prioridade: 2 }, { nome: "notas", tokens: 30, prioridade: 1 }];\nlet usado = 0;\nconst nomes = [];\nfor (const a of [...arquivos].sort((x, y) => y.prioridade - x.prioridade)) {\n  if (usado + a.tokens <= limite) { usado += a.tokens; nomes.push(a.nome); }\n}\nconsole.log(nomes, usado);',
    },
  },
  tecnica: {
    titulo: 'Instruções curtas e arquivos certos',
    texto:
      'Escreva as instruções do projeto como um briefing de uma página e suba só os arquivos que de fato ajudam. Material demais atrapalha mais do que ajuda.',
  },
  diagrama: {
    titulo: 'Do projeto ao artefato',
    nos: [
      { forma: 'inicio', texto: 'Projeto com instruções e arquivos' },
      { forma: 'passo', texto: 'Conversa dentro do projeto' },
      { forma: 'passo', texto: 'Claude consulta fontes e conectores' },
      { forma: 'fim', texto: 'Resultado em um artefato' },
    ],
    descricao: 'Contexto fixo, resultado reaproveitável.',
  },
  exemplo: {
    titulo: 'Instruções de um projeto',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Projeto: Suporte de TI\n\nPapel: você ajuda analistas júnior a responder chamados.\nTom: claro, passo a passo, em português do Brasil.\nRegras:\n- Cite o artigo da base de conhecimento quando existir.\n- Se faltar informação, pergunte antes de sugerir.\n- Nunca peça senhas.',
    },
    comentarios: [
      { linha: 3, texto: 'Papel e público definidos.' },
      { linha: 4, texto: 'Tom e idioma.' },
      { linha: 6, texto: 'Regra que mantém a resposta verificável.' },
      { linha: 8, texto: 'Limite de segurança explícito.' },
    ],
  },
  extra: {
    contexto:
      'Quem domina esses recursos transforma o Claude de um chat avulso em um assistente que conhece o seu trabalho.',
    fundamentos:
      '**Projeto:** contexto fixo.\n\n**Artefato:** produto editável.\n\n**Conector:** acesso aos seus apps.\n\n**Injeção de prompt:** ordem escondida em conteúdo lido.',
    casos:
      '**Caso 1: relatório semanal.** Projeto + artefato.\n\n**Caso 2: pesquisa de mercado.** Busca na web.\n\n**Caso 3: agenda e e-mails.** Conectores.',
  },
  guiado: [
    mc(
      'O que é injeção de prompt?',
      'Uma ordem escondida em um conteúdo que o Claude lê',
      [
        ['Um erro de internet', 'Não é falha de rede.'],
        ['Um tipo de modelo', 'É um ataque, não um modelo.'],
      ],
      'Dado lido não é ordem sua.',
      0,
    ),
    mc(
      'Qual recurso guarda o resultado para editar e compartilhar?',
      'O artefato',
      [
        ['A memória', 'Memória guarda preferências.'],
        ['O conector', 'Conector acessa dados externos.'],
      ],
      'Artefato é o produto.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quais arquivos entram?',
      'const limite = 100;\nconst a = [{ n: "g", t: 60, p: 3 }, { n: "f", t: 50, p: 2 }, { n: "o", t: 30, p: 1 }];\nlet u = 0; const r = [];\nfor (const x of [...a].sort((x, y) => y.p - x.p)) { if (u + x.t <= limite) { u += x.t; r.push(x.n); } }\nconsole.log(r.join(","));',
      ['g,o'],
      'g (60) entra; f (50) passaria de 100; o (30) cabe: 90.',
      [{ resposta: 'g,f', feedback: '60 + 50 passa de 100.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que revisar as permissões de um conector?',
      'Porque ele dá acesso aos seus dados',
      [
        ['Porque deixa o Claude mais lento', 'Não é desempenho.'],
        ['Porque muda o modelo', 'Não muda.'],
      ],
      'Menor acesso necessário.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva organizarContexto(arquivos, limite): arquivos é uma lista de { nome, tokens, prioridade }. Percorra do MAIOR para o MENOR prioridade (empate: mantenha a ordem original) e inclua um arquivo se ele ainda couber (a soma não pode passar do limite); arquivos que não cabem são pulados e o próximo é tentado. Devolva a lista dos nomes incluídos, na ordem em que foram escolhidos.',
    'function organizarContexto(arquivos, limite) {\n  // seu código aqui\n}\n',
    'function organizarContexto(arquivos, limite) {\n  const ordem = arquivos.map((a, i) => ({ a, i })).sort((x, y) => y.a.prioridade - x.a.prioridade || x.i - y.i);\n  let usado = 0;\n  const nomes = [];\n  for (const { a } of ordem) {\n    if (usado + a.tokens <= limite) {\n      usado += a.tokens;\n      nomes.push(a.nome);\n    }\n  }\n  return nomes;\n}\n',
    'organizarContexto',
    [
      {
        argumentos: [
          [
            { nome: 'guia', tokens: 60, prioridade: 3 },
            { nome: 'faq', tokens: 50, prioridade: 2 },
            { nome: 'notas', tokens: 30, prioridade: 1 },
          ],
          100,
        ],
        esperado: ['guia', 'notas'],
      },
      { argumentos: [[], 100], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'a', tokens: 10, prioridade: 1 },
            { nome: 'b', tokens: 10, prioridade: 1 },
          ],
          15,
        ],
        esperado: ['a'],
      },
      { argumentos: [[{ nome: 'a', tokens: 200, prioridade: 9 }], 100], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'x', tokens: 40, prioridade: 2 },
            { nome: 'y', tokens: 40, prioridade: 5 },
            { nome: 'z', tokens: 40, prioridade: 5 },
          ],
          100,
        ],
        esperado: ['y', 'z'],
      },
    ],
    [
      'Ordene por prioridade decrescente, usando o índice original para desempatar.',
      'Mantenha a soma usada.',
      'Inclua se usado + tokens <= limite; senão pule.',
    ],
    'É um critério guloso, parecido com o que se faz ao decidir o que entra no contexto.',
  ),
  rec: [
    associar(
      'Associe o recurso à função.',
      [
        ['Projeto', 'Contexto e instruções fixos'],
        ['Artefato', 'Conteúdo criado para editar e compartilhar'],
        ['Conector', 'Acesso aos seus apps'],
        ['Pesquisa na web', 'Fontes atuais com citação'],
      ],
      'Recursos dos aplicativos.',
    ),
    completar(
      'Complete: o nome do ataque com ordens escondidas em conteúdo lido.',
      'injeção de ___',
      [{ aceitas: ['prompt'] }],
      'É a injeção de prompt.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique como usar projetos para um trabalho que se repete toda semana.',
    modelo:
      'Crio um projeto com instruções curtas (papel, tom, regras) e os arquivos-base. Cada semana abro uma conversa dentro dele, que já parte desse contexto, e salvo o resultado em um artefato. Assim não repito explicações e mantenho um padrão.',
    rubrica: [
      'Citou instruções e arquivos fixos',
      'Citou reaproveitar o contexto nas conversas',
      'Citou artefato ou padrão do resultado',
    ],
  },
  resumo: [
    'Projetos fixam o contexto.',
    'Artefatos guardam o resultado.',
    'Conectores acessam seus dados: revise as permissões.',
    'Injeção de prompt: conteúdo lido não dá ordens.',
  ],
  cards: [
    ['O que é um projeto?', 'Espaço com arquivos e instruções reaproveitados.'],
    ['O que é um artefato?', 'Conteúdo criado ao lado da conversa.'],
    ['O que é um conector?', 'Ligação com um app seu, como Drive.'],
    ['O que é injeção de prompt?', 'Ordem escondida em conteúdo lido.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: injeção e menor privilégio.',
      'Produtividade: automação do trabalho.',
      'Governança: dados e privacidade.',
    ],
    profissional: 'Usar bem os recursos evita retrabalho e riscos.',
  },
});
