import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl01 = montar({
  id: 'claude.m01.a01',
  titulo: 'Conhecendo o Claude: família de modelos, janela de contexto e custo',
  objetivo:
    'Saber o que é o Claude, como os modelos se organizam (Haiku, Sonnet, Opus e as faixas acima), o que são janela de contexto e tokens e como escolher o modelo certo.',
  pre: ['prompt.m01.a01'],
  min: 40,
  diag: mc(
    'Quem desenvolve o Claude?',
    'A Anthropic',
    [
      ['A Google', 'O Gemini é do Google.'],
      ['A Microsoft', 'O Copilot é da Microsoft.'],
    ],
    'Claude é a família de modelos da Anthropic.',
    0,
  ),
  simples: {
    titulo: 'Um assistente, vários tamanhos',
    texto:
      'O **Claude** é a família de modelos de linguagem da **Anthropic**. Você o usa de três jeitos: nos **aplicativos** (claude.ai, celular e desktop), no **Claude Code** (programar com um agente) e pela **API** (dentro dos seus próprios sistemas).\n\nOs modelos vêm em tamanhos. Em linhas gerais: o **Haiku** é rápido e barato, bom para tarefas simples e em volume (classificar, extrair, rotear); o **Sonnet** equilibra velocidade e inteligência; o **Opus** é o mais capaz para trabalho longo e difícil. Há ainda faixas acima do Opus, para raciocínio muito exigente. Quanto maior o modelo, em geral maior o custo e a latência.\n\nDois conceitos aparecem o tempo todo. **Token** é o pedaço de texto que o modelo lê e escreve (uma palavra ou parte dela). **Janela de contexto** é o limite de tokens que cabem de uma vez, somando o que você envia e o que ele responde. Os modelos atuais têm janelas de até 1 milhão de tokens.',
    essencial:
      'Claude = família de modelos da Anthropic. Haiku (rápido), Sonnet (equilíbrio), Opus (mais capaz). Tokens medem texto, custo e limite.',
    guiado:
      'Para escolher um modelo:\n1. Comece pelo mais barato que parece bastar.\n2. Teste com exemplos reais seus.\n3. Suba de modelo só se a qualidade não bastar.\n4. Reavalie quando saírem versões novas.',
    tecnico:
      'O preço é cobrado **por milhão de tokens**, com valores diferentes para entrada (o que você envia) e saída (o que ele escreve); a saída costuma custar mais. Por isso economizar contexto e pedir respostas objetivas reduz a conta. Nomes e preços mudam a cada geração: consulte a tabela de modelos da documentação e a aba **Atualizações** deste curso. A documentação recomenda definir critérios de sucesso e testes (avaliações) **antes** de escolher; muitas vezes trocar de modelo melhora custo e velocidade mais do que mexer no prompt.',
  },
  analogia: {
    titulo: 'Equipe com três perfis',
    texto:
      'Pense em uma equipe: o estagiário ágil resolve muita coisa simples rápido e barato (Haiku); o profissional experiente cobre a maior parte do trabalho (Sonnet); o especialista sênior entra nos problemas mais difíceis, mas custa mais por hora (Opus).',
    limites:
      'Na equipe humana você conhece o perfil de cada um; com modelos é preciso testar para saber qual basta.',
  },
  demo: {
    titulo: 'Quanto custa uma requisição',
    instrucoes: 'Execute e troque os números.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const entrada = 12000;\nconst saida = 800;\nconst precoEntrada = 2;\nconst precoSaida = 10;\nconst custo = (entrada * precoEntrada + saida * precoSaida) / 1_000_000;\nconsole.log("US$", custo);',
    },
  },
  tecnica: {
    titulo: 'Escolha por teste, não por palpite',
    texto:
      'Monte de 10 a 20 casos reais, rode no modelo menor e no maior, e compare a qualidade e o custo. Só pague mais quando a diferença aparecer nos seus casos.',
  },
  diagrama: {
    titulo: 'Escolhendo o modelo',
    nos: [
      { forma: 'inicio', texto: 'Tarefa definida' },
      { forma: 'decisao', texto: 'É simples e em volume?' },
      { forma: 'passo', texto: 'Sim: teste o Haiku' },
      { forma: 'fim', texto: 'Não: Sonnet; muito difícil: Opus' },
    ],
    descricao: 'Comece pequeno e suba se precisar.',
  },
  exemplo: {
    titulo: 'Chamando um modelo pela API',
    codigo: {
      linguagem: 'python',
      fonte:
        'import anthropic\n\nclient = anthropic.Anthropic()  # lê ANTHROPIC_API_KEY do ambiente\n\nresposta = client.messages.create(\n    model="claude-sonnet-5-6",\n    max_tokens=500,\n    messages=[{"role": "user", "content": "Explique token em uma frase."}],\n)\nprint(resposta.content[0].text)',
    },
    comentarios: [
      { linha: 3, texto: 'A chave vem de uma variável de ambiente, nunca do código.' },
      { linha: 6, texto: 'O nome do modelo define custo e qualidade.' },
      { linha: 7, texto: 'max_tokens limita o tamanho da resposta.' },
      { linha: 8, texto: 'A conversa é uma lista de mensagens.' },
    ],
  },
  extra: {
    contexto:
      'Escolher bem o modelo é a decisão que mais pesa no custo e na velocidade de qualquer sistema com IA.',
    fundamentos:
      '**Modelo:** a versão do Claude usada.\n\n**Token:** unidade de texto cobrada.\n\n**Janela de contexto:** limite de tokens por requisição.\n\n**Entrada e saída:** duas contas separadas.',
    casos:
      '**Caso 1: triagem de e-mails.** Haiku em volume.\n\n**Caso 2: análise de contrato.** Sonnet ou Opus.\n\n**Caso 3: agente de código.** Opus em tarefas longas.',
  },
  guiado: [
    mc(
      'O que é um token?',
      'Um pedaço de texto que o modelo lê e escreve',
      [
        ['Uma senha de acesso', 'Isso é a chave de API.'],
        ['Um modelo de IA', 'O modelo é o Claude em si.'],
      ],
      'Tokens medem o texto.',
      0,
    ),
    mc(
      'Para classificar milhares de mensagens curtas, qual perfil costuma ser o primeiro a testar?',
      'Haiku, o mais rápido e barato',
      [
        ['Opus, sempre o mais forte', 'Seria caro sem necessidade comprovada.'],
        ['Nenhum modelo serve', 'Classificação é um caso típico do Haiku.'],
      ],
      'Tarefa simples em volume.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quanto custa (em dólares)?',
      'const entrada = 1_000_000;\nconst saida = 100_000;\nconsole.log((entrada * 2 + saida * 10) / 1_000_000);',
      ['3'],
      'Um milhão de tokens de entrada a 2 mais cem mil de saída a 10 dá 2 + 1 = 3.',
      [{ resposta: '2', feedback: 'Faltou somar a saída (1 dólar).' }],
      [],
      'javascript',
    ),
    mc(
      'Por que testar antes de escolher o modelo?',
      'Porque só os seus casos mostram qual modelo basta',
      [
        ['Porque todos os modelos respondem igual', 'Há diferenças de qualidade e custo.'],
        ['Porque testar é obrigatório por lei', 'Não é lei: é boa prática.'],
      ],
      'Decisão baseada em evidência.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva escolherModelo(tarefa): tarefa é { dificuldade: "baixa"|"media"|"alta", volumeAlto: boolean }. Regra didática: "alta" devolve "opus"; "baixa" com volumeAlto verdadeiro devolve "haiku"; todos os outros casos devolvem "sonnet".',
    'function escolherModelo(tarefa) {\n  // seu código aqui\n}\n',
    'function escolherModelo(tarefa) {\n  if (tarefa.dificuldade === "alta") return "opus";\n  if (tarefa.dificuldade === "baixa" && tarefa.volumeAlto) return "haiku";\n  return "sonnet";\n}\n',
    'escolherModelo',
    [
      { argumentos: [{ dificuldade: 'alta', volumeAlto: false }], esperado: 'opus' },
      { argumentos: [{ dificuldade: 'alta', volumeAlto: true }], esperado: 'opus' },
      { argumentos: [{ dificuldade: 'baixa', volumeAlto: true }], esperado: 'haiku' },
      { argumentos: [{ dificuldade: 'baixa', volumeAlto: false }], esperado: 'sonnet' },
      { argumentos: [{ dificuldade: 'media', volumeAlto: true }], esperado: 'sonnet' },
    ],
    [
      'Trate primeiro o caso "alta".',
      'Depois "baixa" junto com volumeAlto.',
      'O resto cai em "sonnet".',
    ],
    'É uma regra didática de partida; na prática você decide com testes.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Haiku', 'Rápido e barato, bom para volume'],
        ['Sonnet', 'Equilíbrio entre velocidade e inteligência'],
        ['Opus', 'Mais capaz para tarefas longas e difíceis'],
        ['Janela de contexto', 'Limite de tokens por requisição'],
      ],
      'Vocabulário do Claude.',
    ),
    completar(
      'Complete: o limite de tokens da resposta.',
      'max_tokens=___',
      [{ aceitas: ['500', '1000', '1024', '200'] }],
      'max_tokens define o teto da resposta.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique como você escolheria o modelo para um novo recurso.',
    modelo:
      'Começo definindo critérios de sucesso e reunindo exemplos reais. Testo primeiro o modelo menor e mais barato. Se a qualidade não bastar nos meus casos, subo para o próximo e comparo custo e velocidade. Reavalio quando saírem versões novas.',
    rubrica: [
      'Citou critérios ou exemplos reais',
      'Citou começar pelo menor e subir',
      'Mencionou custo ou reavaliar',
    ],
  },
  resumo: [
    'Claude é a família de modelos da Anthropic.',
    'Haiku, Sonnet e Opus: velocidade x capacidade.',
    'Tokens medem texto, custo e limite.',
    'Escolha por teste e reavalie sempre.',
  ],
  cards: [
    ['O que é o Claude?', 'A família de modelos da Anthropic.'],
    ['O que é token?', 'Pedaço de texto contado e cobrado.'],
    ['O que é janela de contexto?', 'Limite de tokens por requisição.'],
    ['Quando usar o Haiku?', 'Tarefas simples em grande volume.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: como os LLMs funcionam por dentro.',
      'Engenharia de Prompt: a base deste curso.',
      'Python: a API usa o SDK em Python.',
    ],
    profissional: 'Escolher o modelo é uma decisão técnica e de custo.',
  },
});
