import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const lr01 = montar({
  id: 'llm-rag.m01.a01',
  titulo: 'Tokens e janela de contexto na prática',
  objetivo:
    'Entender que o modelo lê tokens, não palavras, e aprender a caber uma conversa na janela de contexto mantendo o que é mais recente.',
  pre: ['ia.m04.a01', 'python.m01.a03'],
  min: 40,
  diag: mc(
    'O que acontece quando a conversa passa do limite da janela de contexto?',
    'Parte do texto precisa ser cortada ou resumida, senão o modelo não a vê',
    [
      ['O modelo aumenta a própria janela', 'A janela é um limite fixo do modelo.'],
      ['Nada, o modelo lembra de tudo', 'Fora da janela o modelo não enxerga o texto.'],
    ],
    'O limite é de tokens somados.',
  ),
  simples: {
    titulo: 'O modelo lê pedaços, e cabe uma quantidade',
    texto:
      'Um **token** é um pedaço de texto: pode ser uma palavra, parte dela ou um sinal. O modelo recebe e produz tokens, e só consegue considerar um número limitado deles de uma vez: a **janela de contexto**. Tudo que você manda (instruções, histórico, documentos) e a resposta dividem esse espaço.\n\nQuando a conversa fica grande, é preciso decidir o que entra. Uma estratégia comum é manter as mensagens mais recentes.',
    essencial:
      'Token = pedaço de texto. Janela = limite de tokens. Passou do limite, corta ou resume.',
    guiado:
      'Para caber no limite:\n1. Conte os tokens de cada mensagem.\n2. Comece pela mais recente e vá voltando.\n3. Pare quando a próxima não couber.\n4. Entregue as mensagens escolhidas na ordem original.',
    tecnico:
      'Os modelos usam tokenizadores (como BPE) que dividem o texto em subpalavras; em português, uma palavra costuma virar de 1 a 3 tokens. O custo e a latência crescem com os tokens de entrada e de saída. Além do corte simples, há resumo de trechos antigos, janela deslizante e recuperação (RAG) de só o que é relevante.',
  },
  analogia: {
    titulo: 'Mesa de estudo',
    texto:
      'A janela de contexto é a mesa onde você espalha os papéis. Cabe um número limitado; para abrir um novo, algum antigo sai da mesa.',
    limites:
      'Na mesa, você escolhe o que sai; no modelo, o que ficou de fora simplesmente não existe para ele.',
  },
  demo: {
    titulo: 'Contar e cortar',
    instrucoes: 'Execute e mude o limite.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const msgs = ["oi tudo bem", "preciso de ajuda com python", "como ordenar uma lista"];\nconst conta = (s) => s.split(" ").length;\nlet total = 0; const ficam = [];\nfor (let i = msgs.length - 1; i >= 0; i--) { if (total + conta(msgs[i]) <= 7) { total += conta(msgs[i]); ficam.unshift(msgs[i]); } else break; }\nconsole.log(total, ficam);',
    },
  },
  tecnica: {
    titulo: 'Reserve espaço para a resposta',
    texto:
      'A janela inclui a resposta. Se você enche a entrada até o limite, sobra pouco espaço para o modelo responder. Deixe uma margem.',
  },
  diagrama: {
    titulo: 'Montando o contexto',
    nos: [
      { forma: 'inicio', texto: 'Histórico de mensagens' },
      { forma: 'passo', texto: 'Contar os tokens de cada mensagem' },
      { forma: 'passo', texto: 'Manter as mais recentes que couberem' },
      { forma: 'fim', texto: 'Enviar ao modelo dentro da janela' },
    ],
    descricao: 'O que não coube não é enviado.',
  },
  exemplo: {
    titulo: 'Contagem aproximada',
    codigo: {
      linguagem: 'python',
      fonte:
        'def tokens(texto):\n    return len(texto.split())\n\nprint(tokens("como ordenar uma lista"))',
    },
    comentarios: [
      { linha: 1, texto: 'Aproximação simples: uma palavra, um token.' },
      { linha: 2, texto: 'Tokenizadores reais contam subpalavras, então o número real é maior.' },
      { linha: 4, texto: 'Mostra a contagem aproximada.' },
    ],
  },
  extra: {
    contexto:
      'Saber caber o contexto evita respostas cortadas, custos altos e o modelo "esquecendo" o começo da conversa.',
    fundamentos:
      '**Token:** pedaço de texto.\n\n**Janela de contexto:** limite de tokens por interação.\n\n**Truncamento:** cortar o que não cabe.\n\n**Resumo:** condensar o antigo.',
    casos:
      '**Caso 1: histórico gigante.** O começo some sem aviso.\n\n**Caso 2: documento longo inteiro.** Caro e diluído.\n\n**Caso 3: sem margem de saída.** Resposta cortada.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'msg = "como ordenar uma lista"\nprint(len(msg.split()))',
      ['4'],
      'Quatro palavras separadas por espaço.',
      [{ resposta: '5', feedback: 'São 4 palavras.' }],
      [],
      'python',
    ),
    mc(
      'O que é a janela de contexto?',
      'O limite de tokens que o modelo considera de uma vez',
      [
        ['O tamanho da tela do aplicativo', 'Não tem relação com a tela.'],
        ['O tempo de resposta', 'É um limite de tokens, não de tempo.'],
      ],
      'Entrada e saída somadas.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'a = ["oi", "tudo bem"]\ntotal = 0\nfor m in a:\n    total = total + len(m.split())\nprint(total)',
      ['3'],
      '1 + 2 palavras.',
      [{ resposta: '2', feedback: 'Duas mensagens, mas 3 palavras.' }],
      [],
      'python',
    ),
    mc(
      'Qual é uma forma de lidar com um histórico maior que a janela?',
      'Manter as mensagens mais recentes e resumir o resto',
      [
        ['Enviar tudo e torcer', 'O que passa do limite é perdido.'],
        ['Apagar a pergunta atual', 'A pergunta atual é a mais importante.'],
      ],
      'Priorize o recente e o relevante.',
    ),
  ],
  desafio: programaPy(
    'Escreva truncar_contexto(mensagens, limite): mensagens é uma lista de textos do mais antigo para o mais recente; o custo de cada mensagem é o número de palavras (texto.split()). Devolva a lista das mensagens mais recentes que cabem no limite, na ordem original. Pare na primeira mensagem (olhando do fim) que não couber.',
    'def truncar_contexto(mensagens, limite):\n    # seu código aqui\n    pass\n',
    'def truncar_contexto(mensagens, limite):\n    total = 0\n    ficam = []\n    i = len(mensagens) - 1\n    while i >= 0:\n        custo = len(mensagens[i].split())\n        if total + custo > limite:\n            break\n        total = total + custo\n        ficam.insert(0, mensagens[i])\n        i = i - 1\n    return ficam\n',
    'truncar_contexto',
    [
      {
        argumentos: [['oi tudo bem', 'preciso de ajuda com python', 'como ordenar uma lista'], 8],
        esperado: ['como ordenar uma lista'],
      },
      { argumentos: [['a b c', 'd e'], 10], esperado: ['a b c', 'd e'] },
      { argumentos: [['a b c', 'd e'], 2], esperado: ['d e'] },
      { argumentos: [['a b c', 'd e'], 1], esperado: [] },
      { argumentos: [[], 5], esperado: [] },
      {
        argumentos: [['um', 'dois tres', 'quatro cinco seis'], 4],
        esperado: ['quatro cinco seis'],
      },
    ],
    [
      'Percorra do fim para o começo.',
      'Some o custo (len(m.split())) e pare ao estourar o limite.',
      'Use insert(0, ...) para manter a ordem original.',
    ],
    'É exatamente o que aplicativos de chat fazem para não estourar a janela: preservar o mais recente e descartar o antigo.',
  ),
  rec: [
    associar(
      'Associe o conceito ao significado.',
      [
        ['Token', 'Pedaço de texto que o modelo lê'],
        ['Janela de contexto', 'Limite de tokens por interação'],
        ['Truncamento', 'Cortar o que não cabe'],
        ['Resumo', 'Condensar o histórico antigo'],
      ],
      'Vocabulário de contexto.',
    ),
    completar(
      'Complete: contar as palavras de uma mensagem.',
      'n = len(texto.___())',
      [{ aceitas: ['split'], feedback: 'split() divide o texto em palavras.' }],
      'Dividir.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que a janela de contexto inclui a resposta do modelo e não só a pergunta.',
    modelo:
      'O limite de tokens vale para a entrada e a saída somadas. Se a entrada ocupa quase toda a janela, sobra pouco espaço para o modelo gerar a resposta, que pode ser cortada. Por isso é preciso deixar margem.',
    rubrica: [
      'Disse que entrada e saída dividem o limite',
      'Disse que a resposta pode ser cortada',
      'Mencionou deixar margem',
    ],
  },
  resumo: [
    'Token é um pedaço de texto.',
    'A janela limita entrada e saída juntas.',
    'Mantenha o recente e resuma o antigo.',
    'Deixe margem para a resposta.',
  ],
  cards: [
    ['O que é um token?', 'Pedaço de texto que o modelo lê.'],
    ['O que é a janela de contexto?', 'Limite de tokens por interação.'],
    ['O que fazer com histórico grande?', 'Manter o recente e resumir o antigo.'],
    ['Por que deixar margem?', 'A resposta usa a mesma janela.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: como os LLMs funcionam por dentro.',
      'Prompt: instruções e contexto.',
      'Python: listas e laços.',
    ],
    profissional: 'Controlar o contexto reduz custo e melhora a qualidade de aplicações com LLM.',
  },
});
