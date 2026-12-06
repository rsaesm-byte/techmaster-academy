import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe03 = montar({
  id: 'prompt.m01.a03',
  titulo: 'Clareza e especificidade',
  objetivo:
    'Trocar pedidos vagos por pedidos específicos, com números, público e critérios de sucesso.',
  pre: ['prompt.m01.a02'],
  min: 25,
  diag: mc(
    'Qual destes pedidos é o mais específico?',
    'Liste 5 riscos de senhas fracas, em frases de até 12 palavras, para iniciantes',
    [
      [
        'Fale sobre segurança de senhas de um jeito legal e interessante para mim',
        'Vago: "legal" não define nada mensurável.',
      ],
      [
        'Me dê algumas informações sobre senhas e riscos',
        'Vago: quantas, para quem e em que formato?',
      ],
    ],
    'Específico tem quantidade, público, tamanho e tema delimitado.',
  ),
  simples: {
    titulo: 'Menos adivinhação, mais precisão',
    texto:
      'Quando o pedido é vago, o modelo escolhe o caminho mais comum. Para guiar a resposta, torne o pedido **específico**:\n\n- **Números:** "5 ideias", "até 100 palavras".\n- **Público:** "para iniciantes", "para a diretoria".\n- **Critério de sucesso:** "deve caber em um slide", "com um exemplo".\n- **Delimitação:** diga o escopo e o que fica de fora.\n\n**Palavras vagas** como "algo", "bom", "legal" e "melhor" pedem uma definição. O que é "bom" para você? Escreva isso.',
    essencial:
      'Troque palavras vagas por números, público e critérios. Defina o que é "bom" no seu caso.',
    guiado:
      'Reescreva assim:\n1. Marque as palavras vagas.\n2. Troque cada uma por algo mensurável.\n3. Diga para quem é.\n4. Diga como saber se ficou bom.',
    tecnico:
      'A ambiguidade aumenta a variância das respostas: várias interpretações são plausíveis, e o modelo amostra entre elas. Critérios de aceitação explícitos também permitem **avaliar** o resultado depois (veremos no módulo de avaliação). Evite contradições entre instruções: o modelo pode seguir só uma delas.',
  },
  analogia: {
    titulo: 'Pedir um café',
    texto:
      '"Um café" pode virar espresso, coado ou com leite. "Um espresso duplo, sem açúcar" tem uma única interpretação. Prompts específicos reduzem as interpretações possíveis.',
    limites:
      'Excesso de detalhes irrelevantes também atrapalha; especifique o que muda o resultado.',
  },
  demo: {
    titulo: 'Detector de palavras vagas',
    instrucoes:
      'Execute: o código conta palavras vagas em um pedido. Reescreva a frase sem elas e veja o resultado cair.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const vagas = ["algo", "coisa", "legal", "bom"];\nconst pedido = "Faça algo legal e bom sobre redes";\nconst achadas = pedido.toLowerCase().split(" ").filter((p) => vagas.includes(p));\nconsole.log("Palavras vagas:", achadas.join(", "));',
    },
  },
  tecnica: {
    titulo: 'Checklist de especificidade',
    texto:
      '- Há um verbo de ação claro?\n- Há quantidade ou tamanho?\n- O público está definido?\n- O sucesso é verificável?\n- O escopo está delimitado?\n- Há instruções contraditórias?',
  },
  diagrama: {
    titulo: 'Do vago ao específico',
    nos: [
      { forma: 'inicio', texto: 'Pedido vago' },
      { forma: 'passo', texto: 'Marcar palavras vagas' },
      { forma: 'passo', texto: 'Trocar por números, público e critérios' },
      { forma: 'fim', texto: 'Pedido específico e testável' },
    ],
    descricao: 'Reescrever até não haver ambiguidade.',
  },
  exemplo: {
    titulo: 'Reescrevendo um pedido',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Antes:  "Faça um texto bom sobre nosso produto."\nDepois: "Escreva um parágrafo de 80 palavras sobre o app,\n         para donos de pequenas lojas, com tom amigável\n         e uma chamada para teste grátis."',
    },
    comentarios: [
      { linha: 1, texto: '"Bom" e "texto" não definem tamanho, público ou tom.' },
      { linha: 2, texto: 'Tamanho, público, tom e objetivo estão claros.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const vagas = ["algo", "bom"];\nconst frase = "faça algo bom";\nconsole.log(vagas.filter((v) => frase.includes(v)).length);`,
      ['2'],
      'Tanto "algo" quanto "bom" aparecem na frase.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é a melhor forma de lidar com a palavra "bom" em um prompt?',
      'Definir o que é bom para o seu caso, com critérios mensuráveis',
      [
        [
          'Repetir a palavra "bom" várias vezes para reforçar o pedido',
          'Repetir não define o critério; o modelo continua sem saber o que você quer.',
        ],
        [
          'Deixar como está, pois o modelo sempre entende o que é bom',
          'O modelo adivinha; critérios claros evitam surpresas.',
        ],
      ],
      'Critério mensurável substitui adjetivo vago.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const prompt = "Liste 5 ideias";\nconsole.log(prompt.match(/\\d+/)[0]);`,
      ['5'],
      'A expressão regular \\d+ encontra o primeiro número do texto.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual instrução contradiz outra em um mesmo prompt?',
      '"Responda em uma única frase" junto com "explique com todos os detalhes"',
      [
        [
          '"Responda em tópicos" junto com "use no máximo 5 itens, curtos e objetivos"',
          'São compatíveis: formato em tópicos com limite de itens.',
        ],
        [
          '"Fale com tom amigável" junto com "use frases curtas"',
          'São compatíveis: tom e tamanho de frase.',
        ],
      ],
      'Instruções contraditórias deixam o modelo sem saber qual seguir.',
    ),
  ],
  desafio: programaJs(
    'Escreva contarVagas(texto, vagas): conte quantas palavras do texto (separadas por espaço, em minúsculas) estão na lista vagas. Palavras repetidas contam cada vez.',
    'function contarVagas(texto, vagas) {\n  // seu código aqui\n}',
    'function contarVagas(texto, vagas) {\n  return texto.toLowerCase().split(" ").filter((p) => vagas.includes(p)).length;\n}',
    'contarVagas',
    [
      { argumentos: ['Faça algo bom', ['algo', 'bom']], esperado: 2 },
      { argumentos: ['Liste 5 ideias', ['algo']], esperado: 0 },
      { argumentos: ['coisa coisa', ['coisa']], esperado: 2 },
    ],
    ['Passe o texto para minúsculas com toLowerCase().', 'Use split(" ") e filter com includes.'],
    'Detectar vagueza automaticamente é um primeiro passo para avaliar prompts.',
  ),
  rec: [
    associar(
      'Associe o problema à correção.',
      [
        ['Palavra vaga ("bom")', 'Definir um critério mensurável'],
        ['Sem público', 'Dizer para quem é a resposta'],
        ['Sem tamanho', 'Informar quantidade ou limite de palavras'],
        ['Instruções contraditórias', 'Revisar e manter uma só direção'],
      ],
      'Cada falha tem uma correção direta.',
    ),
    completar(
      'Complete: trocar "algo bom" por critérios é deixar o pedido mais ___.',
      'Um pedido com números, público e critérios é mais ___.',
      [{ aceitas: ['específico', 'especifico'], feedback: 'O contrário de vago.' }],
      'Especificidade reduz as interpretações possíveis.',
    ),
  ],
  explique: {
    enunciado:
      'Reescreva mentalmente "Faça algo bom sobre redes" e explique o que você acrescentou.',
    modelo:
      'Reescrevo como "Explique o que é DNS em 5 linhas, para iniciantes, com uma analogia". Acrescentei tema delimitado, tamanho, público e um critério (a analogia). Assim há menos interpretações possíveis.',
    rubrica: [
      'Delimitou o tema',
      'Acrescentou tamanho ou quantidade',
      'Definiu público ou critério de sucesso',
    ],
  },
  resumo: [
    'Pedido vago gera resposta genérica.',
    'Use números, público e critérios de sucesso.',
    'Defina o que "bom" significa no seu caso.',
    'Evite instruções contraditórias.',
  ],
  cards: [
    ['Como tornar um pedido específico?', 'Com números, público, critérios e escopo.'],
    ['O que fazer com "bom" e "legal"?', 'Definir critérios mensuráveis.'],
    ['Por que a vagueza é um problema?', 'Há várias interpretações plausíveis.'],
    ['O que são instruções contraditórias?', 'Ordens que não podem ser cumpridas juntas.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: critérios de aceitação deixam um requisito testável.',
      'Lógica de Programação: algoritmos exigem instruções sem ambiguidade.',
      'UX/UI Design: conhecer o público orienta a linguagem.',
    ],
    profissional:
      'Quem especifica bem recebe respostas úteis na primeira tentativa e economiza revisões.',
  },
  extra: {
    contexto:
      'Clareza é a habilidade número 1 do prompt. Um pedido claro economiza tentativas: é a diferença entre "mais ou menos" e "exatamente o que eu queria".',
    fundamentos:
      '**Princípios**\n1. **Seja específico:** em vez de "um texto curto", "3 parágrafos de até 4 linhas".\n2. **Um pedido, uma tarefa:** tarefas misturadas confundem; divida em etapas.\n3. **Diga o que fazer** (melhor do que só o que evitar): "escreva em frases curtas" funciona melhor que "não escreva frases longas".\n4. **Defina termos ambíguos** ("bom", "simples", "profissional"): explique o que significam.\n5. **Dê o contexto necessário**, sem encher de irrelevâncias.\n6. **Critérios de sucesso:** "a resposta é boa se tiver X, Y e Z".\n7. **Permita dúvida:** "se faltar informação, pergunte antes".\n\n**Verbos fortes:** liste, compare, classifique, resuma em N pontos, reescreva para [público], explique passo a passo.\n\n**Evite:** pedidos longos e contraditórios, instruções escondidas no meio de parágrafos, adjetivos vagos.\n\n**Teste:** mostre o prompt a um colega. Se ele ficaria em dúvida sobre o que fazer, a IA também ficará.\n\n**Refine:** leia a resposta, identifique o que faltou e **ajuste o prompt**, não apenas repita.',
    casos:
      '**Caso 1 — vago x específico.**\n"Melhore este texto" x "Reescreva em tom formal, mantendo os fatos, em até 120 palavras".\n\n**Caso 2 — tarefas misturadas.**\n"Resuma, traduza e crie 5 perguntas" rende resultado irregular; faça em etapas.\n\n**Caso 3 — "profissional".**\nDefina: "frases curtas, sem gírias, tratamento por \'você\'".',
  },
});
