import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia06 = montar({
  id: 'ia.m02.a01',
  titulo: 'Conhecendo os assistentes: Claude e ChatGPT',
  objetivo:
    'Entender o que são os assistentes de IA, o que Claude e ChatGPT têm em comum e como comparar recursos sem depender de marca.',
  pre: ['ia.m01.a05'],
  min: 25,
  diag: mc(
    'O que Claude e ChatGPT têm em comum?',
    'Ambos são assistentes de conversa baseados em modelos de linguagem',
    [
      [
        'Ambos são buscadores que só devolvem links de páginas da internet',
        'São assistentes que geram texto; podem buscar, mas não são só buscadores.',
      ],
      [
        'Ambos são programas que funcionam sem nenhum modelo de linguagem',
        'Os dois dependem de modelos de linguagem.',
      ],
    ],
    'Os dois são assistentes de conversa baseados em LLMs; os detalhes de recursos variam.',
    0,
  ),
  simples: {
    titulo: 'Dois assistentes, a mesma ideia',
    texto:
      'Um **assistente de IA** é um aplicativo de conversa construído sobre um **modelo de linguagem (LLM)**. O **Claude** (da Anthropic) e o **ChatGPT** (da OpenAI) são exemplos. Você escreve um pedido e recebe texto, código, resumos, análises e mais.\n\n**O que quase todos oferecem:**\n- Conversa com histórico.\n- Anexar arquivos e imagens.\n- Busca na web (em alguns modos ou planos).\n- Instruções personalizadas e projetos.\n- Modelos mais rápidos e modelos de raciocínio.\n- Aplicativos para celular e computador.\n\n**O que muda:** nomes dos recursos, limites de uso, planos, estilo das respostas e integrações. **Recursos mudam com frequência**: confirme sempre o que o seu plano oferece. O que você aprende aqui vale para qualquer assistente.',
    essencial:
      'Claude e ChatGPT são assistentes de conversa sobre LLMs. Têm recursos parecidos, com nomes e limites diferentes. Compare pelo que você precisa fazer.',
    guiado:
      'Para escolher:\n1. Liste as tarefas que você faz.\n2. Veja quais recursos elas exigem (arquivos, busca, raciocínio).\n3. Teste o mesmo pedido nos dois.\n4. Fique com o que responde melhor para você.',
    tecnico:
      'Por baixo, cada assistente combina um **modelo** (ou uma família de modelos), uma **interface** e **ferramentas** (busca, execução de código, leitura de arquivos). A qualidade percebida depende do modelo, do prompt e das ferramentas ativas. Planos gratuitos e pagos costumam diferir em **limites de uso**, **acesso a modelos** e **recursos**. Para uso profissional, observe também **política de dados**, **retenção** e **controles administrativos**.',
  },
  analogia: {
    titulo: 'Duas marcas de carro',
    texto:
      'Dois carros diferentes levam você ao mesmo lugar, com volante, pedais e câmbio parecidos. O painel e os recursos extras mudam. Quem sabe dirigir se adapta a qualquer um.',
    limites:
      'Carros têm normas comuns; já os assistentes mudam de recursos de um mês para o outro.',
  },
  demo: {
    titulo: 'Comparando recursos de dois assistentes',
    instrucoes:
      'Execute: o código lista os recursos em comum entre duas listas. Troque os recursos e veja a interseção mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const a = ["chat", "arquivos", "busca", "voz"];\nconst b = ["chat", "arquivos", "projetos"];\nconst emComum = a.filter((r) => b.includes(r));\nconsole.log("Em comum: " + emComum.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Critérios de comparação',
    texto:
      '- Tarefas que cobre bem (escrita, código, análise).\n- Recursos (arquivos, busca, raciocínio, voz).\n- Limites de uso e custo.\n- Privacidade e política de dados.\n- Integrações com as suas ferramentas.',
  },
  diagrama: {
    titulo: 'Escolhendo um assistente',
    nos: [
      { forma: 'inicio', texto: 'Liste as suas tarefas' },
      { forma: 'passo', texto: 'Veja os recursos necessários' },
      { forma: 'passo', texto: 'Teste o mesmo pedido nos dois' },
      { forma: 'fim', texto: 'Escolha pelo resultado, privacidade e custo' },
    ],
    descricao: 'Decida por testes, não por fama.',
  },
  exemplo: {
    titulo: 'Pedido de teste igual nos dois',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Pedido: "Resuma este relatório em 5 tópicos, para a diretoria."\nAssistente A: resposta 1\nAssistente B: resposta 2\nCritérios: fidelidade, clareza, formato e tempo gasto.',
    },
    comentarios: [
      { linha: 1, texto: 'O mesmo pedido garante uma comparação justa.' },
      { linha: 4, texto: 'Critérios definidos antes evitam escolher por impressão.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const a = ["chat", "busca"];\nconst b = ["busca"];\nconsole.log(a.filter((x) => b.includes(x)).join());',
      ['busca'],
      'Só "busca" está nas duas listas.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que conferir os recursos do seu plano antes de decidir?',
      'Porque recursos, limites e planos mudam com frequência',
      [
        [
          'Porque os assistentes só funcionam em um único plano pago',
          'Há planos diferentes, com funcionalidades variadas.',
        ],
        [
          'Porque todos os assistentes oferecem sempre os mesmos recursos',
          'Os recursos variam entre produtos e planos.',
        ],
      ],
      'Informação sobre produtos envelhece rápido.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const r = new Set(["chat", "chat", "voz"]);\nconsole.log(r.size);',
      ['2'],
      'O Set descarta o "chat" repetido.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é a melhor forma de comparar dois assistentes?',
      'Fazer o mesmo pedido nos dois e avaliar com critérios definidos',
      [
        [
          'Ler apenas a propaganda de cada um e escolher o mais famoso',
          'Propaganda não mede o seu caso de uso.',
        ],
        [
          'Usar um por uma semana e o outro por um mês, sem anotar nada',
          'Condições diferentes e sem registro não permitem comparar.',
        ],
      ],
      'Mesmo pedido, mesmos critérios.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva recursosEmComum(a, b): devolva a lista dos recursos de "a" que também estão em "b", mantendo a ordem de "a".',
    'function recursosEmComum(a, b) {\n  // seu código aqui\n}',
    'function recursosEmComum(a, b) {\n  return a.filter((r) => b.includes(r));\n}',
    'recursosEmComum',
    [
      {
        argumentos: [
          ['chat', 'busca'],
          ['busca', 'voz'],
        ],
        esperado: ['busca'],
      },
      { argumentos: [[], ['x']], esperado: [] },
      {
        argumentos: [
          ['a', 'b'],
          ['b', 'a'],
        ],
        esperado: ['a', 'b'],
      },
    ],
    ['filter percorre a lista a.', 'includes confere se o item está em b.'],
    'Comparar por interseção mostra o que é igual e o que diferencia os produtos.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['LLM', 'Modelo de linguagem por trás do assistente'],
        ['Plano', 'Define limites de uso e recursos disponíveis'],
        ['Modelo de raciocínio', 'Pensa em etapas antes de responder'],
        ['Instruções personalizadas', 'Preferências que valem para as conversas'],
      ],
      'Vocabulário dos assistentes.',
    ),
    completar(
      'Complete: o motor dos assistentes é um ___ de linguagem.',
      'O Claude e o ChatGPT são construídos sobre um ___ de linguagem (LLM).',
      [{ aceitas: ['modelo'], feedback: 'Um LLM é um modelo.' }],
      'O assistente é a interface; o modelo é o motor.',
    ),
  ],
  explique: {
    enunciado: 'Explique o que Claude e ChatGPT têm em comum e como escolher entre eles.',
    modelo:
      'Ambos são assistentes de conversa baseados em LLMs, com recursos parecidos como arquivos, busca, projetos e modelos de raciocínio, mas com nomes, limites e estilos diferentes. Para escolher, listo minhas tarefas, testo o mesmo pedido nos dois e comparo qualidade, privacidade e custo.',
    rubrica: [
      'Citou que são assistentes baseados em LLM',
      'Citou recursos em comum ou diferenças',
      'Descreveu um teste comparativo',
    ],
  },
  resumo: [
    'Assistentes de IA são aplicativos sobre modelos de linguagem.',
    'Claude e ChatGPT têm recursos parecidos, com nomes e limites diferentes.',
    'Os recursos mudam com frequência: confirme no seu plano.',
    'Compare com o mesmo pedido e critérios claros.',
  ],
  cards: [
    ['O que é um assistente de IA?', 'App de conversa construído sobre um LLM.'],
    ['O que muda entre assistentes?', 'Recursos, limites, planos e estilo.'],
    ['Como comparar?', 'Mesmo pedido e critérios definidos.'],
    ['O que aprender para qualquer um?', 'Os princípios de uso e de prompt.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: os mesmos princípios valem nos dois assistentes.',
      'Fundamentos de Cibersegurança: leia a política de dados antes de usar no trabalho.',
      'Engenharia de Software: comparar ferramentas por critérios, como em uma prova de conceito.',
    ],
    profissional:
      'Saber comparar ferramentas de IA por critérios ajuda a defender escolhas na empresa.',
  },
  extra: {
    contexto:
      'Assistentes como Claude e ChatGPT são a porta de entrada da IA no dia a dia. Conhecer como funcionam a conversa, o contexto e os limites faz uma enorme diferença na qualidade das respostas.',
    fundamentos:
      '**O que são:** programas de conversa baseados em LLMs. Você escreve (o **prompt**), eles respondem.\n\n**Conceitos-chave**\n- **Contexto:** o assistente só "vê" o que está na conversa (mais instruções/arquivos). **Janela de contexto** é o limite desse espaço; conversas muito longas podem perder detalhes iniciais.\n- **Cada conversa é separada** (salvo recursos de memória/projetos).\n- **Não é buscador:** pode ter ferramenta de busca ligada ou não; confira.\n- **Conhecimento com data de corte:** pode não saber fatos recentes sem busca.\n\n**Como conversar bem**\n1. Diga **o objetivo** e para **quem** é.\n2. Dê **contexto** e exemplos.\n3. Peça o **formato** (lista, tabela, passo a passo).\n4. **Refine** em turnos: "mais curto", "explique como para um iniciante".\n5. Se errar, **corrija** e explique o motivo.\n\n**Limites:** pode errar (alucinar), depende do que você escreveu, e não substitui profissional em decisões de saúde, jurídicas ou financeiras.\n\n**Privacidade:** conheça as configurações de uso de dados da ferramenta.\n\n**Comparar:** mesmo pedido em dois assistentes pode render respostas diferentes; avalie pelo seu objetivo.',
    casos:
      '**Caso 1 — pedido vago x claro.**\n"Fale de redes" rende texto genérico; "Explique sub-redes para quem estuda suporte, em 5 passos com exemplo" rende algo útil.\n\n**Caso 2 — conversa longa.**\nDepois de muitas mensagens ele ignora uma regra do início. Resuma e recomece com o essencial.\n\n**Caso 3 — fato recente.**\nPergunte se a ferramenta pode pesquisar; do contrário, a resposta pode estar desatualizada.',
  },
});
