import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl02 = montar({
  id: 'claude.m01.a02',
  titulo: 'Prompts para o Claude: clareza, contexto, exemplos e XML',
  objetivo:
    'Aplicar ao Claude as práticas oficiais de prompt: ser claro e direto, dar contexto e motivo, usar exemplos, estruturar com tags XML e definir um papel.',
  pre: ['claude.m01.a01', 'prompt.m01.a03'],
  min: 45,
  diag: mc(
    'Qual é um bom teste para saber se o prompt está claro?',
    'Um colega sem contexto o entenderia?',
    [
      ['Se ele é bem curto', 'Curto demais pode faltar contexto.'],
      ['Se tem muitas letras maiúsculas', 'Gritar não deixa mais claro.'],
    ],
    'Clareza para alguém sem contexto.',
    0,
  ),
  simples: {
    titulo: 'Fale com ele como com um colega novo',
    texto:
      'A documentação do Claude resume o bom prompt em poucas práticas:\n- **Seja claro e direto:** diga o resultado que você quer; use passos numerados quando a ordem importa.\n- **Dê contexto e motivo:** explicar *por que* uma regra existe ajuda o Claude a generalizar. "Isto será lido por um leitor de tela" funciona melhor que "NUNCA use reticências".\n- **Use exemplos:** de 3 a 5, relevantes e variados, dentro de tags `<example>`.\n- **Estruture com tags XML:** `<instrucoes>`, `<contexto>`, `<entrada>`. Elas separam o que é ordem do que é dado.\n- **Dê um papel:** uma frase no *system prompt* já ajusta o tom e o foco.\n\nE prefira dizer o que fazer, não o que evitar: "escreva em parágrafos corridos" em vez de "não use listas".',
    essencial:
      'Clareza, contexto com motivo, 3 a 5 exemplos, tags XML e um papel. Diga o que fazer, não o que evitar.',
    guiado:
      'Monte o prompt assim:\n1. Papel em uma frase.\n2. Contexto e objetivo, com o motivo.\n3. Dados dentro de tags.\n4. Exemplos variados.\n5. Formato de saída desejado.',
    tecnico:
      '**Contexto longo** (mais de 20 mil tokens): coloque os documentos no **topo** e a pergunta no **fim**; a documentação cita ganho de qualidade com essa ordem. Embrulhe cada documento em tags com a fonte e peça ao Claude que cite os trechos relevantes antes de responder. Para ação, seja explícito: "melhore esta função" gera edições, "o que você sugere?" pode gerar só sugestões. Evite linguagem agressiva ("CRÍTICO: você DEVE"): modelos recentes obedecem bem e podem exagerar. **Preenchimento prévio** da resposta (prefill) não é mais aceito a partir do Claude 4.6; use instruções claras de formato ou saída estruturada.',
  },
  analogia: {
    titulo: 'Briefing para um colega',
    texto:
      'Ao passar uma tarefa a um colega que não conhece o projeto, você explica o objetivo, o motivo, dá um exemplo de trabalho bom e diz como quer a entrega. Quanto menos ele precisar adivinhar, melhor sai.',
    limites:
      'Um colega pergunta quando está confuso; o modelo costuma tentar adivinhar, então o briefing precisa ser completo.',
  },
  demo: {
    titulo: 'Montando um prompt com tags',
    instrucoes: 'Execute e preencha os campos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const campos = { instrucoes: "Resuma em 3 tópicos.", contexto: "Leitores são gerentes.", entrada: "Texto longo aqui..." };\nconst prompt = Object.entries(campos)\n  .map(([tag, valor]) => `<${tag}>\\n${valor}\\n</${tag}>`)\n  .join("\\n");\nconsole.log(prompt);',
    },
  },
  tecnica: {
    titulo: 'Explique o porquê',
    texto:
      'Ao escrever uma regra, acrescente uma frase com o motivo. O Claude passa a seguir o espírito da regra, inclusive em casos que você não previu.',
  },
  diagrama: {
    titulo: 'Anatomia de um bom prompt',
    nos: [
      { forma: 'inicio', texto: 'Papel e objetivo' },
      { forma: 'passo', texto: 'Contexto com o motivo' },
      { forma: 'passo', texto: 'Dados em tags e exemplos' },
      { forma: 'fim', texto: 'Formato de saída esperado' },
    ],
    descricao: 'Cada parte reduz uma adivinhação.',
  },
  exemplo: {
    titulo: 'Prompt estruturado',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Você é um analista de suporte.\n\n<contexto>\nOs textos abaixo são chamados de clientes. A equipe lê os resumos em celulares, então precisa de brevidade.\n</contexto>\n\n<exemplo>\nChamado: "Não consigo entrar no sistema desde ontem."\nResumo: Falha de login desde ontem.\n</exemplo>\n\n<chamado>\n{texto_do_chamado}\n</chamado>\n\nResuma em até 10 palavras.',
    },
    comentarios: [
      { linha: 1, texto: 'Papel em uma frase.' },
      { linha: 3, texto: 'O contexto explica o motivo da brevidade.' },
      { linha: 7, texto: 'Um exemplo mostra o padrão esperado.' },
      { linha: 12, texto: 'O formato pedido é objetivo e mensurável.' },
    ],
  },
  extra: {
    contexto:
      'Os prompts são a parte mais barata de melhorar em um sistema com IA. Aplicar as práticas oficiais evita a maior parte do retrabalho.',
    fundamentos:
      '**Clareza:** o pedido não deixa dúvida.\n\n**Contexto e motivo:** o porquê da regra.\n\n**Exemplos:** de 3 a 5 e variados.\n\n**Tags XML:** separam instrução e dado.',
    casos:
      '**Caso 1: resumos de chamados.** Exemplos fixam o padrão.\n\n**Caso 2: análise de documentos.** Documentos no topo, pergunta no fim.\n\n**Caso 3: ajuste de tom.** Papel no system prompt.',
  },
  guiado: [
    mc(
      'Qual instrução tende a funcionar melhor?',
      'Escreva em parágrafos corridos',
      [
        ['Não use listas', 'Dizer o que fazer costuma funcionar melhor que o que evitar.'],
        ['LISTAS SÃO PROIBIDAS!', 'Linguagem agressiva não ajuda e pode exagerar.'],
      ],
      'Positivo e claro.',
      0,
    ),
    mc(
      'Em prompts com documentos longos, onde ficam os documentos?',
      'No topo, com a pergunta no fim',
      [
        ['Depois da pergunta', 'A ordem recomendada é o contrário.'],
        ['Em qualquer lugar, tanto faz', 'A ordem influencia a qualidade.'],
      ],
      'Documentos primeiro.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quantas linhas tem o prompt montado?',
      'const campos = { a: "x", b: "y" };\nconst p = Object.entries(campos).map(([t, v]) => `<${t}>\\n${v}\\n</${t}>`).join("\\n");\nconsole.log(p.split("\\n").length);',
      ['6'],
      'Cada campo vira 3 linhas (abre, valor, fecha): 3 + 3 = 6.',
      [{ resposta: '2', feedback: 'Cada campo ocupa 3 linhas, não 1.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que servem as tags XML no prompt?',
      'Separar claramente instruções, contexto e dados',
      [
        ['Deixar o prompt mais bonito', 'O ganho é a separação de papéis.'],
        ['Criptografar o conteúdo', 'Não criptografam nada.'],
      ],
      'Estrutura.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva montarPrompt(campos): campos é um objeto { papel, contexto, tarefa, formato } com textos (qualquer um pode estar vazio ou ausente). Devolva o prompt com uma linha por parte presente, na ordem papel, contexto, tarefa, formato: o papel sem tag e as demais como "<contexto>texto</contexto>", "<tarefa>texto</tarefa>" e "<formato>texto</formato>", unidas por quebra de linha ("\\n"). Partes vazias ou ausentes são omitidas.',
    'function montarPrompt(campos) {\n  // seu código aqui\n}\n',
    'function montarPrompt(campos) {\n  const partes = [];\n  if (campos.papel) partes.push(campos.papel);\n  for (const tag of ["contexto", "tarefa", "formato"]) {\n    if (campos[tag]) partes.push("<" + tag + ">" + campos[tag] + "</" + tag + ">");\n  }\n  return partes.join("\\n");\n}\n',
    'montarPrompt',
    [
      {
        argumentos: [
          {
            papel: 'Você é analista.',
            contexto: 'Leitores gerentes.',
            tarefa: 'Resuma.',
            formato: '3 tópicos',
          },
        ],
        esperado:
          'Você é analista.\n<contexto>Leitores gerentes.</contexto>\n<tarefa>Resuma.</tarefa>\n<formato>3 tópicos</formato>',
      },
      { argumentos: [{ tarefa: 'Traduza.' }], esperado: '<tarefa>Traduza.</tarefa>' },
      {
        argumentos: [{ papel: '', contexto: 'x', tarefa: '', formato: 'y' }],
        esperado: '<contexto>x</contexto>\n<formato>y</formato>',
      },
      { argumentos: [{}], esperado: '' },
    ],
    [
      'O papel entra sem tags.',
      'Para as outras três, só monte a tag se o texto existir.',
      'Una as linhas com "\\n".',
    ],
    'É o que um bom gerador de prompts faz: ignora o vazio e mantém a estrutura.',
  ),
  rec: [
    associar(
      'Associe a prática ao benefício.',
      [
        ['Contexto e motivo', 'O modelo generaliza a regra'],
        ['Exemplos variados', 'Fixam o padrão de saída'],
        ['Tags XML', 'Separam instrução e dado'],
        ['Papel no system prompt', 'Ajusta tom e foco'],
      ],
      'Práticas de prompt.',
    ),
    completar(
      'Complete: abrir um exemplo no prompt.',
      '<___>Entrada e saída esperadas</___>',
      [{ aceitas: ['example', 'exemplo'] }, { aceitas: ['example', 'exemplo'] }],
      'A documentação sugere a tag example, aberta e fechada.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que dar o motivo de uma regra melhora o resultado.',
    modelo:
      'Porque o Claude entende o objetivo por trás da regra e consegue aplicá-lo a casos que o prompt não previu. Uma regra solta é seguida ao pé da letra ou mal interpretada; com o motivo, ele escolhe a melhor forma de cumprir o propósito.',
    rubrica: [
      'Citou entender o objetivo ou propósito',
      'Citou generalizar para casos novos',
      'Contrastou com a regra solta',
    ],
  },
  resumo: [
    'Seja claro, com contexto e motivo.',
    'Use de 3 a 5 exemplos variados.',
    'Estruture com tags XML.',
    'Diga o que fazer, não o que evitar.',
  ],
  cards: [
    ['Quantos exemplos usar?', 'De 3 a 5, variados.'],
    ['Onde ficam documentos longos?', 'No topo, com a pergunta no fim.'],
    ['O que é prefill?', 'Começo da resposta já escrito; não é aceito a partir do 4.6.'],
    ['Por que dar o motivo?', 'Para o modelo generalizar a regra.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: o curso geral de técnicas.',
      'Comunicação: briefing claro.',
      'JSON e XML: formatos estruturados.',
    ],
    profissional: 'Um prompt claro é o jeito mais barato de melhorar qualquer resultado.',
  },
});
