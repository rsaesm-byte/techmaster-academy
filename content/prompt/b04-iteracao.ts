import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe09 = montar({
  id: 'prompt.m02.a04',
  titulo: 'Iteração e refinamento',
  objetivo:
    'Tratar o prompt como um processo: testar, ajustar uma coisa por vez e comparar versões.',
  pre: ['prompt.m02.a03'],
  min: 25,
  diag: mc(
    'A primeira resposta não ficou boa. Qual é a melhor atitude?',
    'Dizer o que ajustar, com feedback específico, e testar de novo',
    [
      [
        'Começar uma conversa nova com o mesmo prompt, esperando outro resultado',
        'Sem mudança no prompt, a causa do problema continua.',
      ],
      [
        'Escrever "melhore" repetidamente até a resposta ficar boa',
        'Feedback vago leva a ajustes vagos.',
      ],
    ],
    'Prompt bom costuma ser resultado de iteração, com feedback claro.',
  ),
  simples: {
    titulo: 'Prompt é rascunho',
    texto:
      'Quase ninguém acerta o prompt na primeira vez, e tudo bem. O caminho é **iterar**:\n\n1. **Teste** o prompt com um caso real.\n2. **Diagnostique:** o que saiu errado? Faltou contexto? Formato? Tom?\n3. **Ajuste uma coisa por vez** (para saber o que melhorou).\n4. **Compare** com a versão anterior.\n5. **Guarde** a melhor versão.\n\n**Dentro da conversa**, dê feedback específico: "Ficou longo: reduza para 3 linhas e mantenha o exemplo." Evite "melhore" ou "não gostei".\n\nSe a conversa ficou confusa, **recomece** com um prompt limpo que já inclua o que você aprendeu.',
    essencial: 'Teste, diagnostique, ajuste uma coisa por vez e compare. Dê feedback específico.',
    guiado:
      'Ao refinar:\n1. Aponte o problema com precisão.\n2. Diga o que quer no lugar.\n3. Mude uma variável por vez.\n4. Guarde a melhor versão.',
    tecnico:
      'Mudar várias coisas ao mesmo tempo impede saber o que funcionou. Como as respostas variam, **teste em mais de um caso** antes de concluir que uma versão é melhor. Conversas longas acumulam contexto que pode confundir: um prompt novo e limpo muitas vezes rende mais do que dez correções. Esse ciclo é a base da **avaliação sistemática** (módulo 4).',
  },
  analogia: {
    titulo: 'Afinar um violão',
    texto:
      'Você ajusta uma corda, toca, escuta e ajusta de novo. Girar todas as tarraxas de uma vez deixaria impossível saber qual corda melhorou.',
    limites: 'Com modelos, a "escuta" precisa de critérios claros e vários testes.',
  },
  demo: {
    titulo: 'Comparando duas versões',
    instrucoes:
      'Execute: o código confere quais critérios cada versão do prompt cumpre. Ajuste a versão 1 até empatar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const criterios = ["tarefa", "formato", "publico"];\nconst versoes = {\n  v1: "tarefa e formato",\n  v2: "tarefa, formato e publico",\n};\nfor (const nome in versoes) {\n  const cumpridos = criterios.filter((c) => versoes[nome].includes(c));\n  console.log(nome + ": " + cumpridos.length + " de " + criterios.length);\n}',
    },
  },
  tecnica: {
    titulo: 'Diário de prompts',
    texto:
      'Anote: versão, o que mudou, caso de teste, resultado e nota. Assim você não repete experimentos e consegue voltar a uma versão anterior.',
  },
  diagrama: {
    titulo: 'Ciclo de refinamento',
    nos: [
      { forma: 'inicio', texto: 'Escrever a primeira versão' },
      { forma: 'passo', texto: 'Testar em casos reais' },
      { forma: 'decisao', texto: 'Atende aos critérios?' },
      { forma: 'fim', texto: 'Se sim, guardar; se não, ajustar uma coisa e repetir' },
    ],
    descricao: 'Um ciclo curto e repetido.',
  },
  exemplo: {
    titulo: 'Feedback vago e feedback específico',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Vago:        "Não gostei, melhore."\nEspecífico:  "Está longo. Reduza para 3 linhas, mantenha o\n              exemplo do café e use um tom mais direto."',
    },
    comentarios: [
      { linha: 1, texto: 'Não diz o problema nem o que fazer.' },
      { linha: 2, texto: 'Aponta o problema, o que manter e o tom desejado.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const criterios = ["tarefa", "formato", "publico"];\nconst prompt = "tarefa e formato";\nconsole.log(criterios.filter((c) => prompt.includes(c)).length);`,
      ['2'],
      '"tarefa" e "formato" aparecem; "publico" não.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que ajustar uma coisa de cada vez?',
      'Para saber qual mudança melhorou ou piorou o resultado',
      [
        [
          'Porque o modelo só aceita uma alteração por conversa',
          'Não há esse limite: é uma questão de método.',
        ],
        [
          'Porque várias mudanças sempre pioram a resposta do modelo',
          'Podem até melhorar, mas você não saberá o motivo.',
        ],
      ],
      'Uma variável por vez torna o resultado interpretável.',
      2,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const versoes = [{ v: 1, nota: 6 }, { v: 2, nota: 8 }];\nconst melhor = versoes.reduce((a, b) => (b.nota > a.nota ? b : a));\nconsole.log(melhor.v);`,
      ['2'],
      'A versão 2 tem a maior nota.',
      [{ resposta: '8', feedback: '8 é a nota; o código imprime o número da versão.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual feedback ajuda mais a refinar uma resposta?',
      '"Reduza para 3 linhas e mantenha o exemplo"',
      [
        ['"Não gostei, tente de novo com mais capricho"', 'Não diz o que mudar.'],
        [
          '"Está ruim" e nada além disso, para o modelo adivinhar',
          'Sem direção, a próxima resposta pode piorar.',
        ],
      ],
      'Feedback bom aponta o problema e o que fazer.',
    ),
  ],
  desafio: programaJs(
    'Escreva melhorVersao(versoes): receba uma lista de objetos {versao, nota} e devolva a "versao" com a maior nota. Em empate, devolva a primeira.',
    'function melhorVersao(versoes) {\n  // seu código aqui\n}',
    'function melhorVersao(versoes) {\n  let melhor = versoes[0];\n  for (const v of versoes) {\n    if (v.nota > melhor.nota) melhor = v;\n  }\n  return melhor.versao;\n}',
    'melhorVersao',
    [
      {
        argumentos: [
          [
            { versao: 1, nota: 6 },
            { versao: 2, nota: 8 },
          ],
        ],
        esperado: 2,
      },
      {
        argumentos: [
          [
            { versao: 'a', nota: 5 },
            { versao: 'b', nota: 5 },
          ],
        ],
        esperado: 'a',
      },
      { argumentos: [[{ versao: 3, nota: 1 }]], esperado: 3 },
    ],
    [
      'Comece com a primeira versão como melhor.',
      'Troque só quando a nota for estritamente maior.',
    ],
    'Comparar versões por nota é o primeiro passo para avaliar prompts.',
  ),
  rec: [
    associar(
      'Associe a prática ao motivo.',
      [
        ['Mudar uma coisa por vez', 'Saber o que causou a melhora'],
        ['Feedback específico', 'Dizer ao modelo o que ajustar'],
        ['Vários casos de teste', 'Evitar concluir por um único acaso'],
        ['Diário de prompts', 'Voltar a versões anteriores'],
      ],
      'Práticas de refinamento.',
    ),
    completar(
      'Complete: ajustar, testar e comparar repetidamente é ___ o prompt.',
      'O ciclo de testar e ajustar o prompt é chamado de ___.',
      [{ aceitas: ['iteração', 'iteracao', 'iterar'], feedback: 'Repetir o ciclo para melhorar.' }],
      'Iteração é a regra do bom prompt.',
    ),
  ],
  explique: {
    enunciado: 'Descreva como você refinaria um prompt cuja resposta saiu longa demais.',
    modelo:
      'Eu diria exatamente o que ajustar ("reduza para 3 linhas e mantenha o exemplo") e mudaria só isso. Depois testaria em outro caso, compararia com a versão anterior e guardaria a melhor.',
    rubrica: [
      'Deu feedback específico',
      'Mudou uma coisa por vez',
      'Testou e comparou com a versão anterior',
    ],
  },
  resumo: [
    'Prompt é rascunho: teste, diagnostique e ajuste.',
    'Mude uma coisa por vez.',
    'Dê feedback específico.',
    'Compare versões e guarde a melhor.',
  ],
  cards: [
    ['O que é iterar?', 'Testar, ajustar e comparar em ciclos.'],
    ['Quantas coisas mudar por vez?', 'Uma, para saber o efeito.'],
    ['O que é bom feedback?', 'Aponta o problema e o que fazer.'],
    ['Quando recomeçar a conversa?', 'Quando o contexto acumulado confunde.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: ciclos curtos e iterativos, como no Scrum.',
      'UX/UI Design: testar com usuários e melhorar em rodadas.',
      'Lógica de Programação: depurar é isolar uma variável por vez.',
    ],
    profissional:
      'Quem itera com método chega a prompts confiáveis mais rápido do que quem tenta no improviso.',
  },
  extra: {
    contexto:
      'Raramente o primeiro prompt é perfeito. **Iterar** (testar, observar, ajustar) é o processo normal, e quem faz isso de forma sistemática melhora muito mais rápido.',
    fundamentos:
      '**Ciclo de iteração**\n1. **Escreva** o prompt.\n2. **Teste** em casos variados (não só um).\n3. **Observe** o que falhou e por quê.\n4. **Ajuste** uma coisa por vez.\n5. **Reteste** e compare com a versão anterior.\n\n**Diagnóstico por sintoma**\n- Muito genérico → mais contexto/exemplos.\n- Longo demais → limite de tamanho.\n- Ignorou uma regra → destaque/repita no final, simplifique.\n- Formato errado → mostre um modelo.\n- Inconsistente → exemplos e menor temperatura.\n\n**Boas práticas**\n- **Uma mudança por vez** (senão não sabe o que ajudou).\n- Mantenha um **conjunto de casos de teste** (inclua os difíceis).\n- **Versione** os prompts (v1, v2) com notas.\n- Peça à própria IA: "o que está ambíguo no meu prompt?" ou "reescreva-o melhor".\n- Em conversa, dê feedback **específico**: "o segundo parágrafo ficou técnico; simplifique" (não só "melhore").\n\n**Pare quando:** atingir o critério de qualidade definido.',
    casos:
      '**Caso 1 — feedback vago x específico.**\n"Não gostei" não ajuda; "troque os termos técnicos por exemplos do dia a dia" sim.\n\n**Caso 2 — mudar tudo.**\nAlterou 5 coisas e piorou: reverta e mude uma por vez.\n\n**Caso 3 — caso difícil.**\nFunciona em 9 de 10 exemplos; investigue o 10º e ajuste.',
  },
});
