import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe08 = montar({
  id: 'prompt.m02.a03',
  titulo: 'Mensagem de sistema, papéis e persona',
  objetivo:
    'Separar regras fixas (sistema) do pedido do momento (usuário) e usar personas com critério.',
  pre: ['prompt.m02.a02'],
  min: 25,
  diag: mc(
    'Em uma API de chat, onde ficam as regras que valem para toda a conversa?',
    'Na mensagem de sistema, separada das mensagens do usuário',
    [
      [
        'Na última mensagem do usuário, repetida a cada pergunta',
        'Repetir regras a cada mensagem é frágil; o lugar delas é o sistema.',
      ],
      [
        'No nome do arquivo que você envia junto com a pergunta',
        'O nome de arquivo não define regras para o modelo.',
      ],
    ],
    'A mensagem de sistema guarda as instruções estáveis: papel, tom, limites e formato.',
  ),
  simples: {
    titulo: 'Regras fixas e pedido do momento',
    texto:
      'As conversas com modelos usam **papéis** (roles):\n\n- **Sistema (system):** as regras estáveis. Quem o modelo é, como deve responder, o que não pode fazer.\n- **Usuário (user):** o pedido do momento.\n- **Assistente (assistant):** as respostas do modelo.\n\nNos aplicativos de chat, o equivalente do sistema aparece como **instruções personalizadas** ou **instruções de projeto**, no Claude e no ChatGPT. Em APIs, é um campo próprio.\n\n**Persona:** dar um papel ("você é um professor paciente de redes") muda o vocabulário e a profundidade. Funciona melhor com **contexto real** (público, objetivo) do que sozinha. Evite personas que pedem ao modelo para "fingir saber" o que ele não sabe.',
    essencial:
      'Sistema = regras fixas. Usuário = pedido do momento. Persona ajuda no tom e na profundidade, mas não substitui contexto.',
    guiado:
      'Para organizar:\n1. Regras que valem sempre vão no sistema.\n2. O pedido de agora vai na mensagem do usuário.\n3. Defina papel, tom, limites e formato no sistema.\n4. Teste com perguntas fora do esperado.',
    tecnico:
      'Em APIs, as mensagens formam uma lista `[{role, content}, ...]`. O modelo é treinado para dar mais peso às instruções de sistema, mas elas **não são uma barreira de segurança**: um usuário pode tentar contorná-las (veremos injeção de prompt). Mantenha o prompt de sistema **curto e claro**: instruções demais e contraditórias reduzem a obediência.',
  },
  analogia: {
    titulo: 'Regimento e pedido do cliente',
    texto:
      'O regimento da empresa vale para todos os atendimentos; o pedido de cada cliente muda a cada ligação. O sistema é o regimento e a mensagem do usuário é o pedido.',
    limites: 'O regimento não é um cofre: não coloque segredos nele.',
  },
  demo: {
    titulo: 'Montando as mensagens',
    instrucoes:
      'Execute: o código monta a lista de mensagens com sistema e usuário. Troque o texto do sistema e veja o JSON.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const mensagens = [\n  { role: "system", content: "Você é um professor paciente de redes. Responda em até 4 linhas." },\n  { role: "user", content: "O que é DNS?" },\n];\nconsole.log(JSON.stringify(mensagens, null, 2));',
    },
  },
  tecnica: {
    titulo: 'O que colocar no prompt de sistema',
    texto:
      '- Papel e público.\n- Tom e idioma.\n- Formato padrão das respostas.\n- O que fazer quando não souber ("diga que não sabe").\n- Limites de escopo.\n\n**Não coloque:** senhas, chaves ou dados sigilosos.',
  },
  diagrama: {
    titulo: 'Papéis em uma conversa',
    nos: [
      { forma: 'inicio', texto: 'Sistema: regras fixas' },
      { forma: 'passo', texto: 'Usuário: pedido do momento' },
      { forma: 'passo', texto: 'Assistente: resposta do modelo' },
      { forma: 'fim', texto: 'Novo pedido, com o histórico anterior' },
    ],
    descricao: 'O sistema vale para toda a conversa.',
  },
  exemplo: {
    titulo: 'Prompt de sistema e pedido',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'SISTEMA: Você é o assistente de suporte de TI da empresa.\n         Responda em português, em até 5 linhas. Se não souber,\n         diga que vai encaminhar ao time.\nUSUÁRIO: Meu e-mail não abre no celular.',
    },
    comentarios: [
      { linha: 1, texto: 'Papel definido no sistema.' },
      { linha: 2, texto: 'Idioma, tamanho e comportamento para o caso de dúvida.' },
      { linha: 4, texto: 'O pedido do momento fica separado.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const msgs = [{ role: "system", content: "a" }, { role: "user", content: "b" }];\nconsole.log(msgs[1].role);`,
      ['user'],
      'A posição 1 é a segunda mensagem, do usuário.',
      [{ resposta: 'system', feedback: 'system está na posição 0.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é a mensagem de sistema?',
      'Instruções estáveis, como papel, tom e limites da conversa',
      [
        [
          'A primeira pergunta que o usuário faz ao modelo',
          'A pergunta do usuário vai na mensagem de usuário.',
        ],
        [
          'Um aviso do sistema operacional sobre o uso de memória',
          'Aqui "sistema" é o papel de instruções, não o sistema operacional.',
        ],
      ],
      'Sistema = regras que valem para toda a conversa.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const m = [{ role: "user" }, { role: "assistant" }, { role: "user" }];\nconsole.log(m.filter((x) => x.role === "user").length);`,
      ['2'],
      'Há duas mensagens do usuário.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é um cuidado ao escrever o prompt de sistema?',
      'Não colocar senhas ou dados sigilosos, pois ele pode vazar',
      [
        [
          'Escrever o máximo de regras possível, mesmo que se contradigam',
          'Regras demais e contraditórias reduzem a obediência.',
        ],
        [
          'Guardar chaves de acesso nele, para o modelo usar quando precisar',
          'Segredos no prompt podem ser extraídos por um usuário insistente.',
        ],
      ],
      'O prompt de sistema não é um cofre.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva montarMensagens(sistema, usuario): devolva uma lista de objetos {role, content}. Se "sistema" não for vazio, a primeira mensagem tem role "system"; depois vem a mensagem com role "user". Se "sistema" for vazio, devolva só a mensagem do usuário.',
    'function montarMensagens(sistema, usuario) {\n  // seu código aqui\n}',
    'function montarMensagens(sistema, usuario) {\n  const msgs = [];\n  if (sistema !== "") msgs.push({ role: "system", content: sistema });\n  msgs.push({ role: "user", content: usuario });\n  return msgs;\n}',
    'montarMensagens',
    [
      {
        argumentos: ['Seja breve', 'Oi'],
        esperado: [
          { role: 'system', content: 'Seja breve' },
          { role: 'user', content: 'Oi' },
        ],
      },
      { argumentos: ['', 'Oi'], esperado: [{ role: 'user', content: 'Oi' }] },
    ],
    ['Comece com uma lista vazia.', 'Adicione o sistema só se não for vazio.'],
    'É o formato de mensagens usado pela maioria das APIs de chat.',
  ),
  rec: [
    associar(
      'Associe o papel à função.',
      [
        ['system', 'Regras fixas da conversa'],
        ['user', 'Pedido do momento'],
        ['assistant', 'Resposta do modelo'],
        ['Persona', 'Papel que muda o tom e a profundidade'],
      ],
      'Os papéis de uma conversa.',
    ),
    completar(
      'Complete: as regras fixas ficam na mensagem de ___.',
      'Regras que valem para toda a conversa ficam na mensagem de ___.',
      [{ aceitas: ['sistema', 'system'], feedback: 'O papel das instruções estáveis.' }],
      'O sistema define as regras do jogo.',
    ),
  ],
  explique: {
    enunciado:
      'Explique a diferença entre a mensagem de sistema e a do usuário e dê um cuidado ao escrever o sistema.',
    modelo:
      'A mensagem de sistema guarda regras estáveis (papel, tom, formato e limites) que valem para toda a conversa; a do usuário traz o pedido do momento. Um cuidado é não colocar segredos nem excesso de regras contraditórias, porque o prompt pode vazar e perde eficácia.',
    rubrica: [
      'Diferenciou regras fixas e pedido do momento',
      'Citou o que vai no sistema',
      'Citou um cuidado (segredos ou regras demais)',
    ],
  },
  resumo: [
    'Sistema: regras fixas. Usuário: pedido do momento.',
    'Nos apps, o sistema aparece como instruções personalizadas ou de projeto.',
    'Persona ajuda, mas precisa de contexto real.',
    'Não coloque segredos no prompt.',
  ],
  cards: [
    ['O que é a mensagem de sistema?', 'Instruções estáveis para toda a conversa.'],
    ['O que é a mensagem de usuário?', 'O pedido do momento.'],
    ['Persona substitui contexto?', 'Não: ela complementa o contexto.'],
    ['O sistema é um cofre?', 'Não: não guarde segredos nele.'],
  ],
  conexoes: {
    disciplinas: [
      'Fundamentos de Cibersegurança: o prompt de sistema pode vazar; trate-o como informação pública.',
      'Engenharia de Software: separar configuração de entrada de dados.',
      'UX/UI Design: o tom do assistente faz parte da experiência.',
    ],
    profissional:
      'Quem monta assistentes para uma equipe escreve, sobretudo, um bom prompt de sistema.',
  },
  extra: {
    contexto:
      'Você pode configurar **como a IA se comporta** antes mesmo da pergunta: com instruções de **sistema** e **papéis**. Isso garante tom, regras e limites consistentes em todas as respostas.',
    fundamentos:
      '**Prompt de sistema:** instruções de alto nível, fixas, que definem o comportamento (identidade, regras, estilo, limites). Em APIs é um campo separado (`system`); em apps, são as instruções personalizadas ou de um projeto.\n\n**Papéis (roles):** `system` (regras), `user` (pedido da pessoa), `assistant` (respostas anteriores do modelo).\n\n**Persona:** "Você é um engenheiro sênior que ensina iniciantes". Define vocabulário, profundidade e tom.\n- **Útil:** ajusta o nível e o estilo.\n- **Limite:** não dá conhecimento que o modelo não tem.\n\n**O que colocar no sistema**\n1. **Papel e objetivo.**\n2. **Regras e limites** (o que fazer e **não** fazer).\n3. **Tom e formato** padrão.\n4. **Como lidar com dúvida** ("se não souber, diga").\n5. **Escopo** (assuntos permitidos).\n\n**Boas práticas**\n- Seja **claro e conciso**; priorize as regras mais importantes.\n- **Explique o porquê** das regras: o modelo generaliza melhor.\n- **Teste** com entradas difíceis e tentativas de contorno.\n- **Não coloque segredos** no prompt de sistema (podem vazar).\n\n**Hierarquia:** instruções do sistema devem prevalecer, mas **não são infalíveis** contra manipulação.',
    casos:
      '**Caso 1 — tutor.**\nSistema: "Ensine passo a passo, sem dar o gabarito; peça que o aluno tente primeiro".\n\n**Caso 2 — suporte.**\nSistema com escopo: só responder sobre o produto; fora disso, indicar o canal humano.\n\n**Caso 3 — segredo no sistema.**\nChaves ou senhas no prompt podem ser extraídas. Mantenha-as fora.',
  },
});
