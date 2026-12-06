import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe14 = montar({
  id: 'prompt.m03.a04',
  titulo: 'Parâmetros, janela de contexto e custo',
  objetivo:
    'Entender temperatura, limite de tokens, janela de contexto e como estimar custo e latência.',
  pre: ['prompt.m03.a03'],
  min: 30,
  diag: mc(
    'O que uma temperatura mais baixa tende a produzir?',
    'Respostas mais previsíveis e consistentes',
    [
      [
        'Respostas mais criativas e variadas a cada tentativa',
        'É o contrário: temperatura alta aumenta a variedade.',
      ],
      [
        'Respostas sempre corretas, sem nenhum erro',
        'Temperatura baixa dá consistência, não garantia de acerto.',
      ],
    ],
    'Temperatura controla o quanto a escolha do próximo token varia.',
  ),
  simples: {
    titulo: 'Os botões de controle',
    texto:
      'Além do texto, alguns parâmetros ajustam o comportamento (em APIs e em alguns recursos de apps; a disponibilidade varia por modelo e produto):\n\n- **Temperatura:** baixa = previsível e consistente; alta = variada e criativa.\n- **Máximo de tokens:** limite do tamanho da resposta.\n- **Sequências de parada:** textos que encerram a geração.\n- **Janela de contexto:** quanto texto (entrada + saída) cabe de uma vez.\n\n**Regras práticas:**\n- Extração, classificação e código: temperatura **baixa**.\n- Ideias e textos criativos: temperatura **mais alta**.\n\n**Custo e tempo:** a cobrança costuma ser **por token** (entrada e saída, com preços diferentes), e respostas longas demoram mais. Prompts enxutos economizam dinheiro e tempo.',
    essencial:
      'Temperatura baixa para precisão, alta para criatividade. A janela de contexto limita o tamanho. Custo é por token.',
    guiado:
      'Antes de ajustar:\n1. Defina se a tarefa pede precisão ou criatividade.\n2. Escolha a temperatura.\n3. Limite o tamanho da resposta.\n4. Estime o custo em tokens.',
    tecnico:
      'A temperatura reescala as probabilidades antes da amostragem: valores baixos concentram a massa nos tokens mais prováveis. **Top-p** limita a escolha ao conjunto de tokens cuja probabilidade acumulada atinge p. Algumas famílias de modelos fixam ou restringem esses parâmetros. A janela de contexto inclui **prompt + resposta**, então prompts muito longos deixam menos espaço para a saída. Recursos como **cache de prompt** reduzem custo e latência quando partes do prompt se repetem.',
  },
  analogia: {
    titulo: 'Quanto arriscar no improviso',
    texto:
      'Um músico tocando a partitura (temperatura baixa) repete o mesmo resultado. Em um solo de improviso (temperatura alta), cada execução é diferente, às vezes brilhante, às vezes desafinada.',
    limites: 'A temperatura altera a variação, não o conhecimento do modelo.',
  },
  demo: {
    titulo: 'Temperatura e probabilidades',
    instrucoes:
      'Execute: o código mostra como a temperatura muda a distribuição de probabilidade entre três opções. Compare T = 1 com T = 0,5.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function distribuicao(logits, t) {\n  const exp = logits.map((x) => Math.exp(x / t));\n  const soma = exp.reduce((a, b) => a + b, 0);\n  return exp.map((e) => (e / soma).toFixed(2));\n}\nconsole.log("T = 1.0:", distribuicao([2, 1, 0], 1).join(" "));\nconsole.log("T = 0.5:", distribuicao([2, 1, 0], 0.5).join(" "));',
    },
  },
  tecnica: {
    titulo: 'Estimando custo',
    texto:
      '**Custo ≈ (tokens de entrada × preço de entrada + tokens de saída × preço de saída) / 1.000.000**, com preços por milhão de tokens.\nConfira sempre a tabela de preços atual do provedor.',
  },
  diagrama: {
    titulo: 'Escolhendo a temperatura',
    nos: [
      { forma: 'inicio', texto: 'Qual é a tarefa?' },
      { forma: 'decisao', texto: 'Precisa de precisão e consistência?' },
      { forma: 'passo', texto: 'Sim: temperatura baixa' },
      { forma: 'fim', texto: 'Não, quer variedade: temperatura mais alta' },
    ],
    descricao: 'Precisão pede baixa; criatividade pede alta.',
  },
  exemplo: {
    titulo: 'Configurações típicas',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Classificar chamados:   temperatura baixa, resposta curta\nGerar ideias de nome:   temperatura mais alta\nResumo de contrato:     temperatura baixa, limite de tokens',
    },
    comentarios: [
      { linha: 1, texto: 'Tarefa de precisão: previsibilidade.' },
      { linha: 2, texto: 'Tarefa criativa: variedade.' },
      { linha: 3, texto: 'Limite de tokens evita respostas longas demais.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const t = [3, 1];\nconst soma = t.reduce((a, b) => a + b);\nconsole.log(t[0] / soma);`,
      ['0.75'],
      '3 dividido por 4 dá 0,75.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual temperatura é mais indicada para extrair dados de um texto?',
      'Baixa, para respostas consistentes e previsíveis',
      [
        [
          'Alta, para o modelo ser mais criativo ao copiar os dados',
          'Extração pede fidelidade, não criatividade.',
        ],
        [
          'Tanto faz, pois a temperatura nunca afeta o resultado',
          'A temperatura altera a variação das respostas.',
        ],
      ],
      'Tarefas de precisão pedem baixa variação.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `console.log((500000 * 4) / 1000000);`,
      ['2'],
      '500.000 tokens a 4 por milhão custam 2.',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que a janela de contexto limita?',
      'A quantidade total de texto, entrada e saída juntas, considerada de uma vez',
      [
        [
          'Só o número de perguntas que você pode fazer por dia no plano contratado',
          'Isso seria um limite de uso, não a janela de contexto.',
        ],
        [
          'Apenas o tamanho do arquivo que você pode baixar',
          'A janela de contexto se refere ao texto processado pelo modelo.',
        ],
      ],
      'Prompt mais resposta precisam caber na janela.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva estimarCusto(tokensEntrada, tokensSaida, precoEntrada, precoSaida): os preços são por milhão de tokens. Devolva (entrada × precoEntrada + saída × precoSaida) / 1000000.',
    'function estimarCusto(tokensEntrada, tokensSaida, precoEntrada, precoSaida) {\n  // seu código aqui\n}',
    'function estimarCusto(tokensEntrada, tokensSaida, precoEntrada, precoSaida) {\n  return (tokensEntrada * precoEntrada + tokensSaida * precoSaida) / 1000000;\n}',
    'estimarCusto',
    [
      { argumentos: [1000000, 0, 3, 15], esperado: 3 },
      { argumentos: [1000000, 1000000, 3, 15], esperado: 18 },
      { argumentos: [0, 500000, 3, 15], esperado: 7.5 },
    ],
    ['Multiplique cada quantidade pelo seu preço.', 'Some os dois valores e divida por 1000000.'],
    'Estimar custo antes de escalar evita surpresas na fatura.',
  ),
  rec: [
    associar(
      'Associe o parâmetro à função.',
      [
        ['Temperatura', 'Controla a variação das respostas'],
        ['Máximo de tokens', 'Limita o tamanho da resposta'],
        ['Janela de contexto', 'Limite de texto considerado de uma vez'],
        ['Cache de prompt', 'Reaproveita partes repetidas para economizar'],
      ],
      'Os controles principais.',
    ),
    completar(
      'Complete: a cobrança dos modelos costuma ser por ___.',
      'O custo de uso de um modelo costuma ser calculado por ___ de entrada e de saída.',
      [{ aceitas: ['token', 'tokens'], feedback: 'A unidade de leitura do modelo.' }],
      'Tokens definem custo e limite.',
    ),
  ],
  explique: {
    enunciado:
      'Explique como escolher a temperatura para duas tarefas diferentes e como estimar o custo.',
    modelo:
      'Para classificar chamados uso temperatura baixa, buscando consistência; para gerar ideias de nome, uso mais alta, buscando variedade. O custo é a soma de tokens de entrada e de saída vezes seus preços por milhão, dividida por um milhão.',
    rubrica: [
      'Associou temperatura baixa à precisão',
      'Associou temperatura alta à criatividade',
      'Explicou o cálculo do custo por tokens',
    ],
  },
  resumo: [
    'Temperatura baixa: consistência. Alta: variedade.',
    'A janela de contexto inclui prompt e resposta.',
    'O custo é por token, com preços de entrada e saída.',
    'Prompts enxutos economizam custo e tempo.',
  ],
  cards: [
    ['O que a temperatura controla?', 'A variação das respostas.'],
    ['O que a janela de contexto limita?', 'O texto total considerado de uma vez.'],
    ['Como se calcula o custo?', 'Tokens vezes preço por milhão, para entrada e saída.'],
    ['Que tarefas pedem temperatura baixa?', 'Extração, classificação e código.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: distribuições de probabilidade e amostragem.',
      'Lógica de Programação: cálculo de custos com funções.',
      'Engenharia de Software: custo e desempenho como requisitos.',
    ],
    profissional:
      'Entender custo e latência é essencial para colocar IA em produção sem estourar o orçamento.',
  },
  extra: {
    contexto:
      'Além do texto do prompt, há **parâmetros** que controlam a geração e **limites** (janela de contexto, tokens, custo). Entendê-los permite ajustar criatividade, tamanho e orçamento.',
    fundamentos:
      '**Parâmetros comuns**\n- **Temperatura:** controle de aleatoriedade. **Baixa (0–0,3):** consistente (fatos, código, extração). **Alta (0,7+):** criativo (ideias, textos).\n- **Top-p:** considera só as opções mais prováveis até somar p; outro modo de controlar variedade (em geral ajuste **um** dos dois).\n- **Máximo de tokens de saída:** limite do tamanho da resposta (pode **cortar** o texto).\n- **Sequências de parada:** textos em que a geração termina.\n\n**Janela de contexto:** total de tokens (entrada + saída) que cabem. Se estourar, é preciso resumir ou usar RAG.\n\n**Custo (APIs):** cobrança por **token de entrada e de saída**; saída costuma custar mais.\n- Reduza com **prompts enxutos**, **modelo adequado**, cache de prompt, limites de saída.\n\n**Latência:** modelos maiores e saídas longas demoram mais; use *streaming* para melhorar a percepção.\n\n**Boas práticas:** meça tokens, defina orçamento, escolha o menor modelo que atende à qualidade exigida, teste temperatura em exemplos reais.\n\n**Aviso:** temperatura baixa **não** garante verdade, só maior consistência.',
    casos:
      '**Caso 1 — extração de dados.**\nTemperatura baixa para respostas estáveis.\n\n**Caso 2 — resposta cortada.**\nO limite de saída foi curto; aumente ou peça mais conciso.\n\n**Caso 3 — custo alto.**\nPrompt de 20 mil tokens em toda chamada; use RAG ou cache.',
  },
});
