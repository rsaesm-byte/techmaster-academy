import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe01 = montar({
  id: 'prompt.m01.a01',
  titulo: 'Como a IA lê o seu prompt',
  objetivo:
    'Entender o que é um prompt, como o modelo o recebe (tokens e contexto) e por que a mesma ideia vale para Claude, ChatGPT e outros assistentes.',
  pre: ['ia.m01.a05'],
  min: 25,
  diag: mc(
    'Qual é a melhor definição de prompt?',
    'O texto e o contexto que você entrega ao modelo para guiar a resposta',
    [
      [
        'Um comando de terminal que reinicia o assistente sempre que ele trava',
        'Prompt não tem relação com terminal: é o que você escreve para o modelo.',
      ],
      [
        'A senha que libera o acesso ao assistente de IA',
        'Senha é autenticação. Prompt é a instrução e o contexto enviados ao modelo.',
      ],
    ],
    'Prompt é tudo o que o modelo recebe de você: instrução, contexto, exemplos e formato esperado.',
  ),
  simples: {
    titulo: 'O prompt é o seu briefing',
    texto:
      'Um **prompt** é o que você entrega ao modelo de IA: a **instrução**, o **contexto** e, se quiser, **exemplos** e o **formato** da resposta. O modelo não lê a sua mente: ele só tem o que está no prompt (e na conversa até ali).\n\nPor dentro, o texto é cortado em pedaços chamados **tokens**, e o modelo escolhe, um token por vez, a continuação mais provável. Isso vale igualmente para **Claude**, **ChatGPT** e outros assistentes: os detalhes mudam, mas o princípio é o mesmo.\n\n**Consequências práticas:**\n- Prompt vago gera resposta genérica.\n- Faltou contexto? O modelo preenche com suposições.\n- A mesma pergunta pode render respostas diferentes: há variação.\n- O que você não pede, não vem (formato, tamanho, tom).',
    essencial:
      'Prompt = instrução + contexto (+ exemplos + formato). O modelo só enxerga o que está nele. Prompt vago, resposta genérica.',
    guiado:
      'Antes de enviar, pergunte:\n1. O que eu quero que ele faça?\n2. O que ele precisa saber para acertar?\n3. Como quero a resposta (formato e tamanho)?',
    tecnico:
      'O texto vira **tokens** (pedaços de palavras) e o modelo calcula uma distribuição de probabilidade sobre o próximo token, dado todo o **contexto** da conversa. O contexto tem limite (a **janela de contexto**). Em geral, 1 token equivale a cerca de 4 caracteres em inglês e um pouco menos em português. Como a escolha do próximo token envolve amostragem, a mesma entrada pode gerar saídas diferentes.',
  },
  analogia: {
    titulo: 'Briefing para um profissional novo',
    texto:
      'Imagine contratar um profissional muito rápido e muito culto, que acabou de entrar na empresa e não sabe nada sobre o seu projeto. Se o briefing for "faça um relatório", ele fará algo genérico. Se disser para quem é, com que dados e em que formato, o resultado melhora muito.',
    limites:
      'Diferente de uma pessoa, o modelo não pergunta de volta por conta própria e pode responder com confiança mesmo sem ter entendido.',
  },
  demo: {
    titulo: 'Quantos tokens tem o seu prompt?',
    instrucoes:
      'Execute: o código estima os tokens dividindo os caracteres por 4. Troque o texto e veja o tamanho mudar. Contadores reais variam por modelo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const prompt = "Resuma o texto abaixo em 3 tópicos.";\nconst tokens = Math.ceil(prompt.length / 4);\nconsole.log(prompt.length + " caracteres, cerca de " + tokens + " tokens");',
    },
  },
  tecnica: {
    titulo: 'O que o modelo enxerga',
    texto:
      '**Entra:** instruções, contexto, exemplos, histórico da conversa e arquivos anexados.\n**Não entra:** o que você pensou e não escreveu, o que aconteceu em outra conversa (a menos que haja memória) e o que está fora da janela de contexto.\n**Regra:** se é importante, escreva no prompt.',
  },
  diagrama: {
    titulo: 'Do prompt à resposta',
    nos: [
      { forma: 'inicio', texto: 'Você escreve o prompt' },
      { forma: 'passo', texto: 'O texto vira tokens' },
      { forma: 'passo', texto: 'O modelo prevê o próximo token, várias vezes' },
      { forma: 'fim', texto: 'Os tokens viram a resposta' },
    ],
    descricao: 'Quem define o ponto de partida é o prompt.',
  },
  exemplo: {
    titulo: 'Mesmo pedido, dois prompts',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Vago:   "Me ajude com meu currículo."\nClaro:  "Revise meu currículo para vaga de analista de suporte.\n         Aponte 3 melhorias, em tópicos curtos."',
    },
    comentarios: [
      { linha: 1, texto: 'Sem tarefa, vaga ou formato: a resposta será genérica.' },
      { linha: 2, texto: 'Tarefa, objetivo, quantidade e formato definidos.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const instrucao = "Explique";\nconst contexto = "para uma criança";\nconsole.log(instrucao + " " + contexto);',
      ['Explique para uma criança'],
      'O prompt final é a junção da instrução com o contexto, separados por um espaço.',
      [
        {
          resposta: 'Explicepara uma criança',
          feedback: 'Faltou o espaço entre as partes: há " " na concatenação.',
        },
      ],
      [],
      'javascript',
    ),
    mc(
      'Por que um prompt vago costuma gerar uma resposta genérica?',
      'Porque o modelo só tem o que está no prompt e preenche o resto com suposições',
      [
        [
          'Porque o modelo é programado para responder pouco quando a pergunta é curta',
          'O tamanho da resposta não é uma punição: falta informação para ele acertar o seu caso.',
        ],
        [
          'Porque o modelo lê a sua mente e escolhe ignorar o que você não disse',
          'O modelo não lê a mente: ele depende do que foi escrito.',
        ],
      ],
      'Sem contexto, o modelo escolhe o caminho mais comum, que costuma ser genérico.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const prompt = "abcdefgh";\nconsole.log(Math.ceil(prompt.length / 4));',
      ['2'],
      'São 8 caracteres; 8 dividido por 4 dá exatamente 2.',
      [{ resposta: '8', feedback: '8 é o número de caracteres; a estimativa divide por 4.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual destas informações o modelo NÃO enxerga se você não escrevê-la no prompt?',
      'O público para quem o texto será usado',
      [
        ['As palavras que você digitou na mensagem atual', 'Isso ele enxerga: está no prompt.'],
        [
          'As mensagens anteriores da mesma conversa, dentro da janela de contexto',
          'Dentro da janela de contexto, o histórico também conta.',
        ],
      ],
      'O que só está na sua cabeça não chega ao modelo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva estimarTokens(texto): devolva a quantidade estimada de tokens, calculada como o número de caracteres dividido por 4, arredondado para cima.',
    'function estimarTokens(texto) {\n  // seu código aqui\n}',
    'function estimarTokens(texto) {\n  return Math.ceil(texto.length / 4);\n}',
    'estimarTokens',
    [
      { argumentos: ['abcd'], esperado: 1 },
      { argumentos: ['abcde'], esperado: 2 },
      { argumentos: [''], esperado: 0 },
    ],
    ['Use texto.length para contar os caracteres.', 'Math.ceil arredonda para cima.'],
    'Estimar tokens ajuda a prever custo e a caber na janela de contexto.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Prompt', 'Instrução e contexto enviados ao modelo'],
        ['Token', 'Pedaço de texto processado pelo modelo'],
        ['Janela de contexto', 'Quanto texto o modelo consegue considerar de uma vez'],
        ['Contexto', 'Informação de apoio que ajuda o modelo a acertar'],
      ],
      'Vocabulário básico de prompts.',
    ),
    completar(
      'Complete: o modelo divide o texto em pedaços chamados ___.',
      'O texto do prompt é dividido em ___ antes de ser processado.',
      [{ aceitas: ['tokens', 'token'], feedback: 'Pedaços de palavras.' }],
      'Tokens são a unidade de leitura e de cobrança dos modelos.',
    ),
  ],
  explique: {
    enunciado: 'Explique com suas palavras o que é um prompt e por que o contexto importa.',
    modelo:
      'Prompt é o que entrego ao modelo para guiar a resposta: instrução, contexto, exemplos e formato. O modelo só enxerga o que está nele, então, sem contexto, ele preenche lacunas com suposições e a resposta fica genérica ou errada para o meu caso.',
    rubrica: [
      'Definiu prompt como a entrada enviada ao modelo',
      'Explicou que o modelo só usa o que recebe',
      'Ligou a falta de contexto a respostas genéricas',
    ],
  },
  resumo: [
    'Prompt = instrução + contexto + exemplos + formato.',
    'O texto vira tokens; o modelo prevê o próximo token.',
    'O modelo só enxerga o que está no prompt e na conversa.',
    'O princípio vale para Claude, ChatGPT e outros.',
  ],
  cards: [
    [
      'O que é um prompt?',
      'O que você entrega ao modelo: instrução, contexto, exemplos e formato.',
    ],
    ['O que é um token?', 'Pedaço de texto que o modelo processa.'],
    ['O que é a janela de contexto?', 'O limite de texto que o modelo considera de uma vez.'],
    ['Por que prompts vagos falham?', 'Faltam informações e o modelo preenche com suposições.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: os modelos de linguagem preveem o próximo token.',
      'Lógica de Programação: instruções claras e em ordem, como em um algoritmo.',
      'Fundamentos de Cibersegurança: o que vai no prompt pode ser exposto; evite dados sensíveis.',
    ],
    profissional:
      'Escrever bons prompts economiza tempo em qualquer função e é a base para automações com IA.',
  },
  extra: {
    contexto:
      'Para escrever bons prompts, primeiro entenda **como a IA lê** o que você escreve. Ela não "entende" como uma pessoa: transforma seu texto em números e prevê a continuação mais provável.',
    fundamentos:
      '**Tokens:** o texto é quebrado em pedaços (tokens). Cada token consome espaço do **limite de contexto** e entra no **custo**.\n\n**Previsão da próxima palavra:** a IA gera a resposta token a token, escolhendo continuações prováveis dado **tudo o que está no contexto** (suas instruções, a conversa, os arquivos).\n- Consequência: **o que você escreve molda diretamente o que sai**. Detalhes, tom e exemplos do prompt aparecem na resposta.\n\n**A IA não lê mente:** só tem o que está escrito. O que é óbvio para você (público, objetivo, formato) **precisa estar no prompt**.\n\n**Ambiguidade:** "resuma isso" pode virar 1 linha ou 1 página. Quanto mais vago, mais ela **preenche com suposições**.\n\n**Ordem e destaque:** o início e o fim do prompt costumam pesar mais; instruções críticas devem ser **claras e, se importante, repetidas no final**.\n\n**Cada resposta é uma amostra:** o mesmo prompt pode render respostas diferentes (aleatoriedade). Para consistência, seja específico e use exemplos.\n\n**Sem memória implícita:** além do contexto, ela não lembra de conversas anteriores (salvo recursos de memória).\n\n**Regra de ouro:** escreva como se a IA fosse um colega competente que **nunca ouviu falar do seu projeto**.',
    casos:
      '**Caso 1 — vago.**\n"Fale sobre segurança" produz algo genérico. "Explique 3 riscos de senhas fracas para um funcionário de escritório" é direcionado.\n\n**Caso 2 — suposição errada.**\nSem dizer o público, a IA escolhe um nível. Informe: "para iniciantes".\n\n**Caso 3 — variação.**\nPediu "ideias de nome" duas vezes e obteve listas diferentes: normal. Peça 10 por vez.',
  },
});
