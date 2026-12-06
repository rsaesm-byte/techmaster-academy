import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia09 = montar({
  id: 'ia.m02.a04',
  titulo: 'Pesquisa e estudo com IA',
  objetivo:
    'Usar assistentes para pesquisar com fontes e estudar de forma ativa, sem terceirizar o aprendizado.',
  pre: ['ia.m02.a03'],
  min: 25,
  diag: mc(
    'Qual uso da IA ajuda mais a aprender de verdade?',
    'Pedir que ela me faça perguntas e corrija as minhas respostas',
    [
      [
        'Pedir que ela faça todas as tarefas e copiar as respostas prontas',
        'Copiar não gera aprendizado nem entendimento.',
      ],
      [
        'Pedir só o resumo de tudo e nunca mais abrir o material original',
        'Resumos sem estudo ativo geram ilusão de aprendizado.',
      ],
    ],
    'Estudo ativo, com perguntas e correção, fixa melhor o conteúdo.',
    0,
  ),
  simples: {
    titulo: 'IA como tutor, não como atalho',
    texto:
      'Para **pesquisar**:\n- Use a **busca** e peça **fontes**; abra e confira as principais.\n- Peça **pontos de vista diferentes** e **limitações**.\n- Cruze informações importantes com fontes oficiais.\n\nPara **estudar**:\n- **Explique em camadas:** "explique como para um iniciante, depois com mais detalhes".\n- **Teste-me:** peça perguntas, responda **antes** de ver a resposta e peça correção.\n- **Flashcards:** peça pares de pergunta e resposta e revise com intervalos.\n- **Plano de estudos:** peça um cronograma e ajuste-o.\n- **Explique com suas palavras** e peça ao modelo para apontar lacunas.\n\n**Cuidado:** a IA pode errar e puxar para a resposta fácil. Se você não tentar primeiro, o aprendizado diminui. Trate-a como **tutor**, não como colega que faz a prova por você.',
    essencial:
      'Pesquise com fontes e confira. Estude de forma ativa: peça perguntas, responda antes e peça correção. Não copie respostas prontas.',
    guiado:
      'Para estudar com IA:\n1. Peça uma explicação em camadas.\n2. Peça 5 perguntas sobre o tema.\n3. Responda sem consultar.\n4. Peça correção e pontos fracos.\n5. Revise com flashcards.',
    tecnico:
      'Estudo ativo e **recuperação espaçada** são das técnicas com melhor evidência de aprendizado. A IA ajuda a gerar perguntas e a dar **feedback**, mas pode errar conteúdos: confirme em livros e fontes da disciplina. Evite o excesso de apoio, que reduz o esforço mental necessário para aprender (a "dificuldade desejável"). Em trabalhos acadêmicos, siga as **regras da instituição** sobre uso de IA e **cite** quando exigido.',
  },
  analogia: {
    titulo: 'Personal trainer',
    texto:
      'Um personal trainer orienta, corrige a postura e aumenta a carga, mas quem levanta o peso é você. Se ele levantar por você, ele fica forte e você não.',
    limites: 'Um tutor de IA pode errar a técnica: confira conteúdos importantes.',
  },
  demo: {
    titulo: 'Gerando flashcards de um texto',
    instrucoes:
      'Execute: o código transforma linhas "pergunta: resposta" em cartões. Adicione linhas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const texto = "Capital do Brasil: Brasília\\nMaior planeta: Júpiter";\nconst cartoes = texto.split("\\n").map((l) => {\n  const i = l.indexOf(": ");\n  return { frente: l.slice(0, i), verso: l.slice(i + 2) };\n});\nconsole.log(JSON.stringify(cartoes));',
    },
  },
  tecnica: {
    titulo: 'Prompts de estudo',
    texto:
      '- "Explique X para um iniciante e depois com mais detalhes."\n- "Faça 5 perguntas sobre X, uma por vez, e corrija as minhas respostas."\n- "Aponte o que ficou faltando na minha explicação."\n- "Crie 10 flashcards sobre X."',
  },
  diagrama: {
    titulo: 'Ciclo de estudo ativo',
    nos: [
      { forma: 'inicio', texto: 'Estude o material' },
      { forma: 'passo', texto: 'Peça perguntas à IA' },
      { forma: 'passo', texto: 'Responda sem consultar' },
      { forma: 'fim', texto: 'Receba correção e revise os pontos fracos' },
    ],
    descricao: 'Tentar antes de ver a resposta é o que ensina.',
  },
  exemplo: {
    titulo: 'Pedido de quiz',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Faça 5 perguntas sobre sub-redes, uma por vez.\n Espere a minha resposta antes da próxima.\n No final, mostre os meus erros e o que revisar."',
    },
    comentarios: [
      { linha: 1, texto: 'Perguntas uma por vez.' },
      { linha: 2, texto: 'Espera a sua resposta: você tenta antes.' },
      { linha: 3, texto: 'Fecha com um diagnóstico dos pontos fracos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log("Capital: Brasília".split(": ")[1]);',
      ['Brasília'],
      'split por ": " separa pergunta e resposta; a posição 1 é a resposta.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que responder ANTES de ver a resposta do tutor de IA?',
      'Porque o esforço de lembrar fixa mais o conteúdo',
      [
        [
          'Porque assim o modelo gasta menos tokens na próxima resposta',
          'O motivo é a sua aprendizagem, não os tokens.',
        ],
        [
          'Porque o modelo só corrige respostas que foram enviadas em lote',
          'Ele corrige uma resposta por vez, sem esse limite.',
        ],
      ],
      'Recuperar da memória é estudo ativo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const linhas = "a: b\\nc".split("\\n");\nconsole.log(linhas.filter((l) => l.includes(": ")).length);',
      ['1'],
      'Só a primeira linha tem ": ".',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que fazer com uma informação importante dada pela IA em uma pesquisa?',
      'Conferir em fontes confiáveis, como documentos oficiais',
      [
        [
          'Aceitar, pois o modelo cita fontes na maioria das respostas',
          'Citação sem conferência não garante nada.',
        ],
        [
          'Repetir a pergunta até a resposta ficar igual e confiar nela',
          'Respostas iguais não provam que estejam certas.',
        ],
      ],
      'Fonte primária é a melhor conferência.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva gerarFlashcards(texto): cada linha com ": " vira um objeto {frente, verso} (frente é o que vem antes do primeiro ": " e verso, o que vem depois). Ignore linhas sem ": ".',
    'function gerarFlashcards(texto) {\n  // seu código aqui\n}',
    'function gerarFlashcards(texto) {\n  return texto\n    .split("\\n")\n    .filter((l) => l.includes(": "))\n    .map((l) => {\n      const i = l.indexOf(": ");\n      return { frente: l.slice(0, i), verso: l.slice(i + 2) };\n    });\n}',
    'gerarFlashcards',
    [
      { argumentos: ['A: B'], esperado: [{ frente: 'A', verso: 'B' }] },
      {
        argumentos: ['A: B\nC: D'],
        esperado: [
          { frente: 'A', verso: 'B' },
          { frente: 'C', verso: 'D' },
        ],
      },
      { argumentos: [''], esperado: [] },
    ],
    ['Quebre o texto em linhas.', 'indexOf acha a posição do primeiro ": ".'],
    'Gerar flashcards por código mostra como apps de estudo funcionam.',
  ),
  rec: [
    associar(
      'Associe a técnica ao benefício.',
      [
        ['Estudo ativo', 'Fixar mais pelo esforço de lembrar'],
        ['Flashcards', 'Revisão espaçada de pontos-chave'],
        ['Explicar em camadas', 'Entender do simples ao detalhado'],
        ['Conferir fontes', 'Evitar erros do modelo'],
      ],
      'Técnicas de estudo com IA.',
    ),
    completar(
      'Complete: revisar em intervalos crescentes é a recuperação ___.',
      'A revisão em intervalos crescentes é chamada de recuperação ___.',
      [{ aceitas: ['espaçada', 'espacada'], feedback: 'Intervalos aumentam com o tempo.' }],
      'Técnica de boa evidência.',
    ),
  ],
  explique: {
    enunciado: 'Explique como estudar um tema com IA sem terceirizar o aprendizado.',
    modelo:
      'Peço uma explicação em camadas, depois perguntas sobre o tema, uma por vez, respondo antes de ver a resposta e peço correção e pontos fracos. Faço flashcards para revisar e confiro conteúdos importantes em fontes confiáveis.',
    rubrica: [
      'Citou perguntas e resposta antes da correção',
      'Citou revisão (flashcards ou espaçamento)',
      'Citou conferir fontes',
    ],
  },
  resumo: [
    'Use a IA como tutor, não como atalho.',
    'Peça perguntas e responda antes de ver a resposta.',
    'Flashcards e revisão espaçada fixam o conteúdo.',
    'Confira informações importantes em fontes confiáveis.',
  ],
  cards: [
    ['O que é estudo ativo?', 'Tentar lembrar antes de ver a resposta.'],
    ['O que a IA faz bem no estudo?', 'Perguntas, feedback e explicações em camadas.'],
    ['Risco principal?', 'Copiar respostas prontas.'],
    ['O que conferir?', 'Informações importantes, em fontes confiáveis.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: praticar resolvendo exercícios por conta própria.',
      'UX/UI Design: acessibilidade e formatos diferentes de aprender.',
      'Engenharia de Software: aprender revisando e testando.',
    ],
    profissional: 'Quem aprende de forma ativa se adapta mais rápido a novas tecnologias.',
  },
  extra: {
    contexto:
      'A IA acelera a pesquisa e o estudo, mas só ajuda de verdade se você **verifica** e **participa**. Usada para pensar junto (e não para copiar), ela é um tutor excelente.',
    fundamentos:
      '**Estudar com IA**\n- **Explicações em níveis:** "explique como para iniciante", depois "agora de forma técnica".\n- **Analogias e exemplos** sob medida.\n- **Quiz:** "faça 5 perguntas sobre isso e corrija minhas respostas".\n- **Resumos e fichas** a partir do seu material.\n- **Método socrático:** peça que ela pergunte antes de explicar.\n\n**Pesquisar com IA**\n1. Use modo de **busca** para informações atuais e exija **fontes com link**.\n2. **Abra e confira** as fontes: a IA pode citar errado.\n3. **Compare** mais de uma fonte.\n4. Prefira **fontes primárias** (órgãos oficiais, artigos).\n\n**Armadilhas**\n- Aceitar sem checar (alucinação).\n- Usar para **evitar pensar**: você aprende menos.\n- **Plágio:** cumpra as regras da sua escola/trabalho e cite a ferramenta quando exigido.\n\n**Boa rotina:** tentar sozinho → pedir ajuda onde travou → explicar com as próprias palavras → pedir correção.',
    casos:
      '**Caso 1 — tutor.**\n"Me pergunte sobre sub-redes, uma pergunta por vez, e só explique depois da minha resposta."\n\n**Caso 2 — fonte falsa.**\nA IA cita uma lei; abra o site oficial e confirme o número e o texto.\n\n**Caso 3 — resumo próprio.**\nEscreva seu resumo e peça à IA para apontar lacunas.',
  },
});
