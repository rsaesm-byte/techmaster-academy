import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe12 = montar({
  id: 'prompt.m03.a02',
  titulo: 'Contexto longo, RAG e respostas fundamentadas',
  objetivo:
    'Fornecer documentos ao modelo, exigir respostas baseadas neles e entender o básico de RAG.',
  pre: ['prompt.m03.a01'],
  min: 30,
  diag: mc(
    'Você quer que o modelo responda só com base em um documento. Qual instrução ajuda mais?',
    'Responda apenas com base no documento; se a informação não estiver nele, diga que não encontrou',
    [
      [
        'Responda com tudo o que você souber, usando o documento só se achar necessário ou quiser',
        'Isso abre espaço para respostas fora do documento.',
      ],
      [
        'Responda sempre com muita confiança, mesmo sem ter certeza',
        'Confiança sem base aumenta o risco de alucinação.',
      ],
    ],
    'Restringir a fonte e permitir o "não sei" reduz respostas inventadas.',
  ),
  simples: {
    titulo: 'Dar a fonte e exigir que ela seja usada',
    texto:
      'Modelos sabem muito, mas **não sabem o que é seu**: o manual da empresa, o contrato, o chamado de hoje. Para isso você entrega o material no prompt (**contexto**) e pede uma resposta **fundamentada** nele (**grounding**).\n\n**Boas práticas:**\n- Coloque o documento entre tags.\n- Diga: "Responda **apenas** com base no documento."\n- Permita o "**não encontrei**" para o que não estiver lá.\n- Peça **citações** (o trecho usado).\n\n**RAG (Retrieval-Augmented Generation)** faz isso em escala: um sistema **busca** os trechos relevantes em uma base de documentos e os **injeta** no prompt antes de pedir a resposta. Assim, o modelo responde com dados atuais e privados, sem ser retreinado.\n\n**Limite:** contexto muito longo pode diluir a atenção. Mande só o que importa.',
    essencial:
      'Entregue o documento, mande responder só com base nele, permita "não encontrei" e peça citações. RAG busca os trechos certos e os injeta no prompt.',
    guiado:
      'Para fundamentar:\n1. Coloque o documento entre tags.\n2. Restrinja a resposta ao documento.\n3. Autorize o "não encontrei".\n4. Peça a citação do trecho.',
    tecnico:
      'No RAG, os documentos são divididos em **trechos** (chunks), convertidos em **vetores** (embeddings) e guardados em um índice. Para cada pergunta, busca-se por **similaridade** e os melhores trechos entram no prompt. A qualidade depende do **tamanho dos trechos**, da busca e do prompt. Falhas comuns: trecho errado recuperado, trecho cortado no meio e informação conflitante. **Avalie a busca** separadamente da geração.',
  },
  analogia: {
    titulo: 'Prova com consulta',
    texto:
      'Numa prova com consulta, você responde com base no material permitido e, se não achar, assume que não sabe. O RAG é o aluno procurando o trecho certo no caderno antes de responder.',
    limites: 'Se o aluno pegar a página errada, responde bem sobre o assunto errado.',
  },
  demo: {
    titulo: 'Buscando o trecho mais parecido',
    instrucoes:
      'Execute: o código escolhe o trecho com mais palavras em comum com a pergunta (uma busca simplificada). Troque a pergunta e veja outro trecho vencer.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const trechos = ["o gato dorme no sofa", "o cao corre no parque", "a senha expira em 90 dias"];\nconst pergunta = "quando a senha expira".split(" ");\nlet melhor = "";\nlet max = 0;\nfor (const t of trechos) {\n  const comuns = t.split(" ").filter((p) => pergunta.includes(p)).length;\n  if (comuns > max) { max = comuns; melhor = t; }\n}\nconsole.log(melhor);',
    },
  },
  tecnica: {
    titulo: 'Passos do RAG',
    texto:
      '1. **Preparar:** dividir os documentos em trechos.\n2. **Indexar:** gerar vetores e guardar.\n3. **Buscar:** achar os trechos mais próximos da pergunta.\n4. **Montar o prompt:** trechos + pergunta + regras.\n5. **Responder:** com citações.\n6. **Avaliar:** busca e resposta separadamente.',
  },
  diagrama: {
    titulo: 'Fluxo de RAG',
    nos: [
      { forma: 'inicio', texto: 'Pergunta do usuário' },
      { forma: 'passo', texto: 'Buscar trechos relevantes na base' },
      { forma: 'passo', texto: 'Montar o prompt com os trechos' },
      { forma: 'fim', texto: 'Resposta fundamentada, com citações' },
    ],
    descricao: 'A busca decide o que o modelo vai ler.',
  },
  exemplo: {
    titulo: 'Prompt fundamentado',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '<documento>\n...política de senhas da empresa...\n</documento>\nResponda apenas com base no documento. Cite o trecho usado.\nSe a resposta não estiver no documento, diga "Não encontrei".\nPergunta: Qual o tempo de expiração da senha?',
    },
    comentarios: [
      { linha: 1, texto: 'O material vem delimitado.' },
      { linha: 4, texto: 'Fonte restrita e citação exigida.' },
      { linha: 5, texto: 'Permissão explícita para o "não encontrei".' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const trechos = ["gato dorme", "cao corre"];\nconst q = "gato";\nconsole.log(trechos.filter((t) => t.includes(q)).length);`,
      ['1'],
      'Só o primeiro trecho contém "gato".',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que é RAG?',
      'Buscar trechos relevantes em uma base e injetá-los no prompt antes de responder',
      [
        [
          'Treinar novamente o modelo inteiro a cada nova pergunta feita pelo usuário',
          'RAG não retreina o modelo: ele traz trechos para o prompt.',
        ],
        [
          'Um tipo de criptografia usado para proteger os documentos',
          'RAG é uma técnica de recuperação de informação.',
        ],
      ],
      'RAG = recuperação + geração.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const t = "a b c d e f";\nconsole.log(t.split(" ").slice(0, 3).join(" "));`,
      ['a b c'],
      'slice(0, 3) pega as três primeiras palavras.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que permitir que o modelo responda "não encontrei"?',
      'Para evitar que ele invente uma resposta quando a informação não está no documento',
      [
        [
          'Para o modelo responder sempre mais rápido, em qualquer situação e com qualquer pergunta',
          'O objetivo é evitar invenção, não ganhar velocidade.',
        ],
        [
          'Para economizar tokens na resposta, mesmo que ela seja útil',
          'Economizar tokens não é o motivo principal.',
        ],
      ],
      'Dar uma saída honesta reduz alucinações.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva melhorTrecho(trechos, pergunta): devolva o trecho que tem mais palavras em comum com a pergunta (palavras separadas por espaço). Em empate, o primeiro. Se nenhum trecho tiver palavra em comum, devolva "".',
    'function melhorTrecho(trechos, pergunta) {\n  // seu código aqui\n}',
    'function melhorTrecho(trechos, pergunta) {\n  const palavras = pergunta.split(" ");\n  let melhor = "";\n  let max = 0;\n  for (const t of trechos) {\n    const comuns = t.split(" ").filter((p) => palavras.includes(p)).length;\n    if (comuns > max) {\n      max = comuns;\n      melhor = t;\n    }\n  }\n  return melhor;\n}',
    'melhorTrecho',
    [
      {
        argumentos: [['gato dorme no sofa', 'cao corre no parque'], 'onde o gato dorme'],
        esperado: 'gato dorme no sofa',
      },
      { argumentos: [['a b', 'c d'], 'x'], esperado: '' },
      { argumentos: [['x y', 'y z'], 'y z'], esperado: 'y z' },
    ],
    [
      'Conte as palavras do trecho que aparecem na pergunta.',
      'Só troque o melhor quando a contagem for maior que a anterior.',
    ],
    'É uma versão mínima da etapa de busca do RAG.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['RAG', 'Busca trechos e os injeta no prompt'],
        ['Grounding', 'Resposta baseada em uma fonte fornecida'],
        ['Chunk', 'Trecho de documento'],
        ['Embedding', 'Vetor que representa o significado de um texto'],
      ],
      'Vocabulário de contexto e RAG.',
    ),
    completar(
      'Complete: quando a informação não está no documento, o modelo deve dizer que ___.',
      'Se o documento não traz a resposta, o modelo deve dizer "___ encontrei".',
      [{ aceitas: ['não', 'nao'], feedback: 'A saída honesta.' }],
      'Admitir o limite evita invenção.',
    ),
  ],
  explique: {
    enunciado: 'Explique como fazer o modelo responder só com base em um documento e o que é RAG.',
    modelo:
      'Coloco o documento entre tags, instruo a responder apenas com base nele, permito "não encontrei" e peço o trecho citado. RAG automatiza isso: busca os trechos mais relevantes em uma base e os injeta no prompt antes de gerar a resposta.',
    rubrica: [
      'Restringiu a fonte ao documento',
      'Citou o "não encontrei" ou a citação do trecho',
      'Explicou a busca e injeção de trechos do RAG',
    ],
  },
  resumo: [
    'O modelo não conhece seus dados: entregue o material.',
    'Restrinja a resposta ao documento e permita "não encontrei".',
    'Peça citações do trecho usado.',
    'RAG busca os trechos certos e os injeta no prompt.',
  ],
  cards: [
    ['O que é grounding?', 'Responder com base em uma fonte fornecida.'],
    ['O que é RAG?', 'Recuperar trechos e gerar a resposta com eles.'],
    ['Por que permitir "não encontrei"?', 'Para evitar respostas inventadas.'],
    ['O que avaliar em um RAG?', 'A busca e a resposta, separadamente.'],
  ],
  conexoes: {
    disciplinas: [
      'Modelagem e Projeto de Bancos de Dados: índices e busca em bases de dados.',
      'SQL: consultas também recuperam informação.',
      'Fundamentos de Cibersegurança: cuidado com dados confidenciais enviados ao modelo.',
    ],
    profissional: 'Assistentes internos que respondem com base em documentos da empresa usam RAG.',
  },
  extra: {
    contexto:
      'IAs têm limite de texto que cabem no contexto, e não conhecem seus documentos privados. **RAG e boas práticas de contexto longo** resolvem os dois problemas: entregam só o que importa, na hora certa.',
    fundamentos:
      '**Contexto longo:** modelos aceitam muito texto, mas **mais não é sempre melhor**: o custo sobe, a resposta pode ficar mais lenta e informações no meio podem ser "esquecidas".\n\n**Boas práticas**\n1. Coloque **documentos longos no início** e a **pergunta no fim**.\n2. **Delimite** cada documento (`<documento id="1">`).\n3. Peça para **citar trechos** antes de responder.\n4. Inclua **só o relevante**.\n5. Para conversas longas, **resuma** periodicamente.\n\n**RAG (geração com recuperação)**\n1. **Indexar:** dividir os documentos em trechos (*chunks*) e gerar **embeddings** (vetores de significado).\n2. **Recuperar:** para cada pergunta, buscar os trechos mais próximos (banco vetorial).\n3. **Aumentar:** colocar esses trechos no prompt.\n4. **Gerar:** responder **com base nos trechos**, citando a fonte.\n\n**Decisões de projeto:** tamanho dos trechos, sobreposição, quantos trechos recuperar, busca híbrida (palavras + vetores).\n\n**Prompt de RAG:** "Responda apenas com base nos trechos. Se não houver a informação, diga que não sabe."\n\n**Riscos:** recuperar o trecho errado; documentos desatualizados; **prompt injection** em documentos.',
    casos:
      '**Caso 1 — manual interno.**\nPergunta sobre férias recupera a seção de RH e a resposta cita a política.\n\n**Caso 2 — trecho errado.**\nA busca trouxe a regra antiga; mantenha a base atualizada e peça citação.\n\n**Caso 3 — resposta sem base.**\nInstrua: "se não estiver nos trechos, diga que não encontrou".',
  },
});
