import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia10 = montar({
  id: 'ia.m02.a05',
  titulo: 'Memória, projetos e instruções personalizadas',
  objetivo:
    'Configurar contexto persistente (instruções, projetos e memória) com eficiência e privacidade.',
  pre: ['ia.m02.a04'],
  min: 25,
  diag: mc(
    'Para que servem as instruções personalizadas de um assistente?',
    'Para guardar preferências que valem para as conversas, sem repeti-las',
    [
      [
        'Para o assistente aprender sozinho tudo o que você faz em outros aplicativos',
        'As instruções são o que você escreve; não monitoram outros apps.',
      ],
      [
        'Para impedir que o assistente cometa qualquer erro nas respostas futuras',
        'Instruções orientam o estilo, mas não eliminam erros.',
      ],
    ],
    'Você escreve uma vez; o assistente as considera em cada conversa.',
    0,
  ),
  simples: {
    titulo: 'Contexto que acompanha você',
    texto:
      'Há três formas de dar **contexto persistente** (os nomes mudam entre Claude e ChatGPT):\n\n- **Instruções personalizadas:** preferências gerais ("responda em português, de forma direta, com exemplos").\n- **Projetos (ou espaços de trabalho):** um conjunto de **conversas, arquivos e instruções** sobre um assunto, como "TCC" ou "chamados de rede".\n- **Memória:** o assistente guarda fatos sobre você ao longo do tempo (em produtos que oferecem).\n\n**Boas práticas:**\n- Escreva instruções **curtas e específicas**.\n- Separe por **projeto**: contextos diferentes não se misturam.\n- Revise e **apague** o que estiver errado ou desatualizado.\n- **Não guarde** segredos nem dados sensíveis.\n\nContexto persistente economiza prompts, mas pode **enviesar** respostas: se algo estranho aparecer, verifique o que está guardado.',
    essencial:
      'Instruções valem para tudo; projetos agrupam contexto por assunto; memória guarda fatos. Seja curto, revise e não guarde segredos.',
    guiado:
      'Para configurar:\n1. Escreva 3 a 5 instruções gerais.\n2. Crie um projeto por assunto.\n3. Anexe arquivos de referência ao projeto.\n4. Revise a memória de tempos em tempos.',
    tecnico:
      'Instruções e conteúdo de projeto entram no **contexto** de cada conversa e consomem **tokens**; instruções longas e contraditórias reduzem a obediência. A **memória** pode ser resumida automaticamente e **influenciar respostas** sem você perceber. Em contas corporativas, existem **controles administrativos** sobre retenção e treinamento. Sempre confirme a **política de privacidade** do serviço e as configurações disponíveis (ativar, pausar ou apagar a memória).',
  },
  analogia: {
    titulo: 'Ficha de cliente',
    texto:
      'Um bom atendente consulta a ficha do cliente e não pergunta tudo de novo. Instruções e projetos são essa ficha. Se ela estiver errada ou velha, o atendimento sai errado.',
    limites:
      'Fichas ficam em um sistema da empresa; a memória do assistente fica no serviço do provedor.',
  },
  demo: {
    titulo: 'Combinando instruções',
    instrucoes: 'Execute: o código junta instruções gerais e de projeto, ignorando as vazias.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const geral = "Responda em português, de forma direta.";\nconst projeto = "Contexto: chamados de rede da empresa.";\nconsole.log([geral, projeto].filter(Boolean).join("\\n"));',
    },
  },
  tecnica: {
    titulo: 'Modelo de instruções',
    texto:
      '- Quem sou eu e o que faço.\n- Idioma e tom.\n- Formato padrão das respostas.\n- O que evitar.\n- Como agir quando não souber.',
  },
  diagrama: {
    titulo: 'Camadas de contexto',
    nos: [
      { forma: 'inicio', texto: 'Instruções gerais' },
      { forma: 'passo', texto: 'Instruções e arquivos do projeto' },
      { forma: 'passo', texto: 'Memória, se ativada' },
      { forma: 'fim', texto: 'Pedido da conversa atual' },
    ],
    descricao: 'Do mais geral ao mais específico.',
  },
  exemplo: {
    titulo: 'Instruções gerais curtas',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Responda em português do Brasil, de forma direta.\n Use tópicos curtos. Dê um exemplo prático.\n Se não souber, diga que não sabe."',
    },
    comentarios: [
      { linha: 1, texto: 'Idioma e tom definidos.' },
      { linha: 2, texto: 'Formato padrão.' },
      { linha: 3, texto: 'Comportamento em caso de dúvida.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const g = "a";\nconst p = "";\nconsole.log([g, p].filter(Boolean).join("|"));',
      ['a'],
      'filter(Boolean) remove a string vazia.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma vantagem de criar um projeto por assunto?',
      'Evitar que contextos diferentes se misturem nas respostas',
      [
        [
          'Fazer o assistente conhecer todos os assuntos ao mesmo tempo',
          'O ponto é separar, não juntar tudo.',
        ],
        [
          'Impedir que o assistente leia os arquivos anexados',
          'Projetos servem justamente para manter arquivos à mão.',
        ],
      ],
      'Separação melhora a relevância das respostas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(["x", "y"].filter(Boolean).join("|"));',
      ['x|y'],
      'Os dois itens são válidos e são unidos por "|".',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que fazer se o assistente começar a responder de forma estranha por causa de algo guardado?',
      'Revisar e corrigir ou apagar a instrução ou a memória responsável',
      [
        ['Ignorar, pois a memória nunca influencia as respostas', 'Ela pode influenciar.'],
        [
          'Reinstalar o aplicativo no celular, sem olhar as configurações',
          'Reinstalar não resolve se o problema está no contexto guardado.',
        ],
      ],
      'Revise o que está guardado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva combinarInstrucoes(geral, projeto): devolva as duas instruções separadas por "\\n". Se uma delas for vazia, devolva só a outra. Se as duas forem vazias, devolva "".',
    'function combinarInstrucoes(geral, projeto) {\n  // seu código aqui\n}',
    'function combinarInstrucoes(geral, projeto) {\n  return [geral, projeto].filter((t) => t !== "").join("\\n");\n}',
    'combinarInstrucoes',
    [
      { argumentos: ['a', 'b'], esperado: 'a\nb' },
      { argumentos: ['a', ''], esperado: 'a' },
      { argumentos: ['', ''], esperado: '' },
    ],
    ['Monte uma lista com as duas instruções.', 'Remova as vazias antes de juntar.'],
    'É a lógica de empilhar camadas de contexto.',
  ),
  rec: [
    associar(
      'Associe o recurso à função.',
      [
        ['Instruções personalizadas', 'Preferências gerais para todas as conversas'],
        ['Projeto', 'Conversas, arquivos e instruções de um assunto'],
        ['Memória', 'Fatos guardados ao longo do tempo'],
        ['Política de privacidade', 'Define retenção e uso dos dados'],
      ],
      'Camadas de contexto persistente.',
    ),
    completar(
      'Complete: não guarde ___ nem dados sensíveis nas instruções.',
      'Instruções e memória não devem guardar senhas, ___ ou dados sensíveis.',
      [
        {
          aceitas: ['segredos', 'chaves', 'segredo'],
          feedback: 'Credenciais não vão no contexto.',
        },
      ],
      'Segredos não pertencem ao contexto do assistente.',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre instruções, projetos e memória e dois cuidados.',
    modelo:
      'Instruções valem para todas as conversas; projetos agrupam conversas, arquivos e instruções de um assunto; memória guarda fatos ao longo do tempo. Cuidados: manter tudo curto e revisado, e não guardar segredos nem dados sensíveis.',
    rubrica: [
      'Diferenciou instruções, projetos e memória',
      'Citou revisar o que está guardado',
      'Citou não guardar segredos',
    ],
  },
  resumo: [
    'Instruções valem para tudo; projetos separam assuntos; memória guarda fatos.',
    'Instruções curtas e específicas funcionam melhor.',
    'Revise e apague o que estiver errado.',
    'Não guarde segredos nem dados sensíveis.',
  ],
  cards: [
    ['O que é um projeto?', 'Conjunto de conversas, arquivos e instruções de um assunto.'],
    ['Para que servem as instruções?', 'Preferências gerais, sem repetir.'],
    ['Risco da memória?', 'Influenciar respostas sem você perceber.'],
    ['O que não guardar?', 'Segredos e dados sensíveis.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: a mensagem de sistema funciona como as instruções.',
      'Fundamentos de Cibersegurança: retenção e privacidade de dados.',
      'UX/UI Design: personalizar a experiência para o usuário.',
    ],
    profissional: 'Um bom conjunto de projetos poupa horas de prompts repetidos.',
  },
  extra: {
    contexto:
      'Repetir o mesmo contexto em toda conversa cansa. **Memória, projetos e instruções personalizadas** deixam o assistente já saber quem você é, como gosta de respostas e do que trata cada trabalho.',
    fundamentos:
      '**Recursos comuns (os nomes variam)**\n- **Instruções personalizadas:** regras fixas ("responda em português, direto, com exemplos").\n- **Memória:** o assistente guarda fatos duradouros entre conversas.\n- **Projetos:** espaço com **instruções e arquivos próprios** de um tema; todas as conversas do projeto herdam esse contexto.\n\n**Quando usar cada um**\n- Preferências **gerais** → instruções personalizadas.\n- Contexto **de um trabalho/estudo** → projeto (com documentos de referência).\n- Fatos **sobre você** que valem sempre → memória.\n\n**Boas práticas**\n1. **Seja específico e curto** nas instruções.\n2. Coloque em projetos **material de referência confiável** e atualizado.\n3. **Revise a memória** de tempos em tempos; apague o que ficou errado.\n4. **Não guarde dados sensíveis** (senhas, documentos, saúde).\n\n**Cuidados:** instruções antigas podem atrapalhar novas tarefas; contexto demais dilui o essencial; você pode desativar ou limpar memória.',
    casos:
      '**Caso 1 — estudo.**\nProjeto "Redes" com seu resumo da matéria e a regra "ensine passo a passo com analogias".\n\n**Caso 2 — preferência errada.**\nA memória guardou algo antigo; corrija ou apague.\n\n**Caso 3 — dado sensível.**\nNão coloque senhas nas instruções ou no projeto.',
  },
});
