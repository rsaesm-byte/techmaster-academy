import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia16 = montar({
  id: 'ia.m04.a01',
  titulo: 'LLMs por dentro: tokens, embeddings e atenção',
  objetivo: 'Entender em alto nível como modelos de linguagem representam texto e geram respostas.',
  pre: ['ia.m03.a05'],
  min: 30,
  diag: mc(
    'O que é um embedding?',
    'Uma lista de números que representa o significado de um texto',
    [
      [
        'Uma cópia do texto original guardada em um arquivo compactado',
        'Embeddings são números, não texto compactado.',
      ],
      [
        'Uma regra gramatical usada pelo modelo para corrigir seus erros',
        'Não é regra gramatical.',
      ],
    ],
    'Embeddings colocam textos semelhantes perto no espaço de números.',
    0,
  ),
  simples: {
    titulo: 'Do texto aos números e de volta',
    texto:
      'Um **LLM** trabalha em etapas:\n\n1. **Tokenização:** o texto é dividido em **tokens** (pedaços de palavras).\n2. **Embeddings:** cada token vira uma lista de números que captura significado.\n3. **Atenção:** o modelo pondera quais partes do contexto importam para cada palavra.\n4. **Previsão:** ele calcula as **probabilidades** do próximo token e escolhe um (a **temperatura** controla o quanto arrisca).\n5. **Repetição:** o token escolhido entra no contexto e o processo continua.\n\n**Consequências práticas:**\n- O modelo **não "sabe"**: ele prevê texto plausível.\n- Há uma **janela de contexto** limitada.\n- Treino em grande escala dá o conhecimento; **ajustes** (como feedback humano) moldam o comportamento.\n- Os mesmos princípios valem para Claude, ChatGPT e outros.',
    essencial:
      'Texto vira tokens, tokens viram números (embeddings), a atenção pondera o contexto e o modelo prevê o próximo token, repetidamente.',
    guiado:
      'Resumo do processo:\n1. Tokens.\n2. Embeddings.\n3. Atenção.\n4. Próximo token.\n5. Repetir.',
    tecnico:
      'A arquitetura dominante é o **transformer**, em que a **auto-atenção** relaciona todos os tokens do contexto. Os embeddings permitem medir **similaridade** (por exemplo, pelo **cosseno** entre vetores), base da **busca semântica** e do RAG. O treino tem fases: **pré-treino** (prever o próximo token em muito texto) e **alinhamento** (ajuste com exemplos e feedback). A saída é amostrada de uma **distribuição de probabilidades**, o que explica a variação entre execuções.',
  },
  analogia: {
    titulo: 'Mapa de significados',
    texto:
      'Imagine um mapa onde palavras de sentido parecido ficam próximas: "carro" perto de "automóvel". O embedding é a coordenada da palavra nesse mapa, e a atenção decide para onde olhar a cada passo.',
    limites: 'Um mapa tem 2 dimensões; embeddings reais têm centenas ou milhares.',
  },
  demo: {
    titulo: 'Similaridade entre vetores',
    instrucoes:
      'Execute: o código calcula o cosseno entre dois vetores. Valores perto de 1 indicam direções parecidas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function cos(a, b) {\n  const dot = a.reduce((s, x, i) => s + x * b[i], 0);\n  const n = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));\n  return dot / (n(a) * n(b));\n}\nconsole.log(cos([3, 4], [3, 4]));\nconsole.log(cos([1, 0], [0, 1]));',
    },
  },
  tecnica: {
    titulo: 'Lembretes práticos',
    texto:
      '- Tokens contam custo e limite de contexto.\n- Temperatura baixa: respostas mais estáveis.\n- Embeddings: busca por significado.\n- O modelo prevê, não consulta uma base de fatos.',
  },
  diagrama: {
    titulo: 'Geração de uma resposta',
    nos: [
      { forma: 'inicio', texto: 'Texto vira tokens' },
      { forma: 'passo', texto: 'Tokens viram embeddings' },
      { forma: 'passo', texto: 'Atenção pondera o contexto' },
      { forma: 'fim', texto: 'Escolhe o próximo token e repete' },
    ],
    descricao: 'Um token de cada vez.',
  },
  exemplo: {
    titulo: 'Busca semântica',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Pergunta: "como trocar a senha?"\nDocumento A: "Redefinição de credenciais" (similaridade alta)\nDocumento B: "Política de férias" (similaridade baixa)',
    },
    comentarios: [
      { linha: 1, texto: 'Pergunta convertida em embedding.' },
      { linha: 2, texto: 'Sentido parecido, palavras diferentes.' },
      { linha: 3, texto: 'Assunto distante: similaridade baixa.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log([1, 2, 3].reduce((s, x) => s + x * x, 0));',
      ['14'],
      '1 + 4 + 9 = 14.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que o modelo pode dar respostas diferentes à mesma pergunta?',
      'Porque o próximo token é amostrado de uma distribuição de probabilidades',
      [
        [
          'Porque ele consulta um banco de dados diferente a cada execução',
          'Não há consulta a um banco a cada resposta.',
        ],
        [
          'Porque ele apaga o que aprendeu quando a conversa é reiniciada',
          'O conhecimento do treino não é apagado.',
        ],
      ],
      'Amostragem gera variação.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.sqrt(3 * 3 + 4 * 4));',
      ['5'],
      'A raiz de 25 é 5.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Para que servem embeddings em uma busca?',
      'Para achar textos de sentido parecido, mesmo com outras palavras',
      [
        [
          'Para encontrar apenas textos com as mesmas palavras exatas',
          'Isso seria busca por palavra-chave.',
        ],
        ['Para traduzir os documentos antes de mostrar os resultados', 'Não é a função deles.'],
      ],
      'Busca semântica compara significados.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva similaridadeCosseno(a, b): devolva o produto escalar dividido pelo produto das normas dos vetores.',
    'function similaridadeCosseno(a, b) {\n  // seu código aqui\n}',
    'function similaridadeCosseno(a, b) {\n  const dot = a.reduce((s, x, i) => s + x * b[i], 0);\n  const n = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));\n  return dot / (n(a) * n(b));\n}',
    'similaridadeCosseno',
    [
      {
        argumentos: [
          [1, 0],
          [0, 1],
        ],
        esperado: 0,
      },
      {
        argumentos: [
          [3, 4],
          [3, 4],
        ],
        esperado: 1,
      },
      {
        argumentos: [
          [2, 0],
          [5, 0],
        ],
        esperado: 1,
      },
    ],
    ['Produto escalar: some a[i] * b[i].', 'A norma é a raiz da soma dos quadrados.'],
    'É a base da busca semântica e do RAG.',
  ),
  rec: [
    associar(
      'Associe o conceito à descrição.',
      [
        ['Token', 'Pedaço de texto processado pelo modelo'],
        ['Embedding', 'Vetor numérico que representa significado'],
        ['Atenção', 'Mecanismo que pondera o contexto'],
        ['Temperatura', 'Controla o quanto a escolha arrisca'],
      ],
      'Conceitos centrais dos LLMs.',
    ),
    completar(
      'Complete: o modelo calcula as ___ do próximo token.',
      'O modelo calcula as ___ do próximo token e escolhe um.',
      [
        {
          aceitas: ['probabilidades', 'probabilidade'],
          feedback: 'Distribuição sobre os tokens possíveis.',
        },
      ],
      'A escolha é amostrada.',
    ),
  ],
  explique: {
    enunciado: 'Explique em poucas frases como um LLM gera uma resposta.',
    modelo:
      'O texto vira tokens, que viram embeddings. A atenção pondera o contexto e o modelo calcula as probabilidades do próximo token, escolhe um e repete até terminar a resposta.',
    rubrica: [
      'Citou tokens e embeddings',
      'Citou atenção ou probabilidades',
      'Descreveu a repetição token a token',
    ],
  },
  resumo: [
    'Texto vira tokens e depois embeddings.',
    'A atenção pondera o contexto.',
    'O modelo prevê o próximo token por probabilidade.',
    'Embeddings viabilizam busca semântica.',
  ],
  cards: [
    ['O que é token?', 'Pedaço de texto.'],
    ['O que é embedding?', 'Vetor que representa significado.'],
    ['O que faz a atenção?', 'Pondera o contexto.'],
    ['Por que respostas variam?', 'Amostragem de probabilidades.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: redes neurais e IA generativa (módulo 1).',
      'Engenharia de Prompt: tokens, contexto e temperatura.',
      'Fundamentos da Computação: representação numérica de dados.',
    ],
    profissional:
      'Entender o mecanismo ajuda a prever limites e a depurar comportamentos estranhos.',
  },
  extra: {
    contexto:
      'Para usar bem os LLMs, ajuda saber **o que acontece por dentro**: como o texto vira números, como o modelo decide a próxima palavra e por que ele erra do jeito que erra.',
    fundamentos:
      '**Tokens:** o texto é dividido em pedaços (palavras ou partes de palavras). O modelo trabalha com **tokens**, não com letras. Idiomas diferentes gastam mais ou menos tokens.\n\n**Embeddings:** cada token vira um vetor de números que representa **significado**; palavras parecidas ficam próximas.\n\n**Transformer e atenção:** o mecanismo de **atenção** deixa o modelo pesar quais partes do texto importam para cada palavra (por exemplo, a que "ela" se refere).\n\n**Treino em etapas**\n1. **Pré-treino:** prever a próxima palavra em enorme quantidade de texto.\n2. **Ajuste fino/instruções:** aprender a seguir pedidos.\n3. **Alinhamento (RLHF e similares):** preferir respostas úteis e seguras segundo avaliações humanas.\n\n**Geração:** a cada passo calcula-se uma **distribuição de probabilidade** sobre o próximo token e escolhe-se um.\n- **Temperatura:** baixa = mais previsível; alta = mais variada/criativa.\n\n**Janela de contexto:** quantos tokens o modelo considera de uma vez.\n\n**Consequências práticas:** erros em contas e contagem de letras (pensa em tokens), alucinações (plausível ≠ verdadeiro), sensibilidade à forma do prompt, **sem memória própria** além do contexto.\n\n**Parâmetros:** bilhões de números aprendidos; ninguém os lê para entender uma decisão.',
    casos:
      '**Caso 1 — contar letras.**\nErrar quantos "r" há em uma palavra: o modelo vê tokens, não letras.\n\n**Caso 2 — temperatura.**\nPara respostas de fatos use baixa; para ideias de nomes, alta.\n\n**Caso 3 — contexto.**\nEm conversa longa, reafirme as regras importantes.',
  },
});
