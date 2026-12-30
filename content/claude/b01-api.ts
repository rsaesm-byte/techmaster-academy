import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl05 = montar({
  id: 'claude.m02.a01',
  titulo: 'A API do Claude: mensagens, system prompt, streaming e custo',
  objetivo:
    'Chamar o Claude pela API com o SDK: estrutura da requisição, papel do system prompt, tokens de entrada e saída, streaming e cuidados com a chave de acesso.',
  pre: ['claude.m01.a04', 'python.m01.a01'],
  min: 45,
  diag: mc(
    'Onde deve ficar a chave da API?',
    'Em uma variável de ambiente no servidor, fora do código',
    [
      ['Dentro do código do aplicativo', 'Quem receber o app pode extrair a chave.'],
      ['Em uma página pública', 'Seria exposta a todos.'],
    ],
    'Segredo fora do código.',
    0,
  ),
  simples: {
    titulo: 'Conversando por código',
    texto:
      'A **API de Mensagens** é como o seu programa conversa com o Claude. Você envia: o **model**, um limite **max_tokens**, a lista de **messages** (turnos de `user` e `assistant`) e, opcionalmente, um **system** (instruções gerais, como o papel e as regras). O Claude devolve a resposta em blocos de conteúdo e informa o **uso** (tokens de entrada e saída), que é a base do custo.\n\nA API não guarda a conversa: a cada chamada **você reenvia o histórico**. Para respostas longas, o **streaming** entrega o texto aos poucos (a tela mostra enquanto escreve), em vez de esperar tudo.\n\nHá SDKs oficiais (Python, TypeScript, entre outros) que cuidam dos detalhes. A chave de acesso (`ANTHROPIC_API_KEY`) é um segredo: fica no **servidor**, nunca em aplicativo de celular ou página web.',
    essencial:
      'Envie model, max_tokens, messages e system; receba texto e uso de tokens. Você reenvia o histórico. Chave só no servidor.',
    guiado:
      'Para a primeira chamada:\n1. Crie a chave no console e guarde-a em variável de ambiente.\n2. Instale o SDK.\n3. Envie uma mensagem.\n4. Leia a resposta e o uso de tokens.',
    tecnico:
      'Como a conversa é reenviada, o custo de entrada **cresce** a cada turno: resuma ou corte o histórico antigo. Trate erros: limite de taxa (429), servidor sobrecarregado (529) e entradas inválidas (400); use novas tentativas com espera crescente. Defina `max_tokens` com folga, mas não exagerada. Registre o uso de tokens para acompanhar o custo e defina alertas. Em sistemas com dados pessoais, confira a política de retenção de dados do modelo escolhido. Recursos novos entram primeiro em **beta**, ativados por um cabeçalho: use-os com cautela em produção.',
  },
  analogia: {
    titulo: 'Telefonema sem gravação',
    texto:
      'Cada ligação começa do zero: o atendente não lembra a anterior. Para continuar um assunto, você repete o resumo no início. A conta chega pelo tempo de fala (tokens).',
    limites:
      'Na ligação você pode lembrar o contexto de cabeça; aqui é preciso reenviar o histórico a cada chamada.',
  },
  demo: {
    titulo: 'O histórico cresce',
    instrucoes: 'Execute: a entrada soma o histórico inteiro a cada turno.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const turnos = [200, 150, 180];\nlet historico = 0;\nfor (const t of turnos) {\n  historico += t;\n  console.log("entrada deste turno:", historico);\n}',
    },
  },
  tecnica: {
    titulo: 'Meça antes de escalar',
    texto:
      'Registre tokens de entrada e saída de cada chamada desde o primeiro dia. Quando o uso crescer, você já saberá onde está o custo.',
  },
  diagrama: {
    titulo: 'Uma chamada à API',
    nos: [
      { forma: 'inicio', texto: 'Seu servidor monta a requisição' },
      { forma: 'passo', texto: 'API de Mensagens processa' },
      { forma: 'passo', texto: 'Resposta e uso de tokens' },
      { forma: 'fim', texto: 'Seu servidor mostra o texto e registra o custo' },
    ],
    descricao: 'A chave nunca sai do servidor.',
  },
  exemplo: {
    titulo: 'Mensagem com system prompt',
    codigo: {
      linguagem: 'python',
      fonte:
        'resposta = client.messages.create(\n    model="claude-haiku-5-5",\n    max_tokens=300,\n    system="Você responde em português, em no máximo duas frases.",\n    messages=[\n        {"role": "user", "content": "O que é um token?"},\n    ],\n)\nprint(resposta.content[0].text)\nprint(resposta.usage.input_tokens, resposta.usage.output_tokens)',
    },
    comentarios: [
      { linha: 4, texto: 'O system define regras para toda a conversa.' },
      { linha: 6, texto: 'O histórico é uma lista de turnos.' },
      { linha: 10, texto: 'O uso mostra tokens de entrada e saída.' },
    ],
  },
  extra: {
    contexto:
      'Quase todo produto com IA passa por uma chamada de API. Entender a requisição e o custo é o primeiro passo para construir com segurança.',
    fundamentos:
      '**Messages:** lista de turnos.\n\n**System:** regras gerais.\n\n**Uso:** tokens de entrada e saída.\n\n**Streaming:** texto aos poucos.',
    casos:
      '**Caso 1: chatbot de suporte.** System com regras e histórico.\n\n**Caso 2: extração de dados.** Haiku em lote.\n\n**Caso 3: assistente interno.** Servidor com a chave segura.',
  },
  guiado: [
    mc(
      'A API lembra automaticamente a conversa anterior?',
      'Não: o seu código reenvia o histórico a cada chamada',
      [
        ['Sim, por 24 horas', 'Cada chamada é independente.'],
        ['Sim, sempre', 'A API não guarda o histórico por você.'],
      ],
      'Sem estado entre chamadas.',
      0,
    ),
    mc(
      'Para que serve o streaming?',
      'Mostrar a resposta aos poucos, enquanto é gerada',
      [
        ['Reduzir o preço por token', 'Não muda o preço.'],
        ['Guardar a conversa', 'Não guarda nada.'],
      ],
      'Melhor experiência em respostas longas.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a entrada total do 3º turno?',
      'const turnos = [200, 150, 180];\nlet h = 0, ultimo = 0;\nfor (const t of turnos) { h += t; ultimo = h; }\nconsole.log(ultimo);',
      ['530'],
      '200 + 150 + 180 = 530: o histórico inteiro é reenviado.',
      [{ resposta: '180', feedback: 'O histórico anterior também vai junto.' }],
      [],
      'javascript',
    ),
    mc(
      'Onde fica a chave da API em um app web?',
      'No servidor, nunca no navegador',
      [
        ['No JavaScript da página', 'Qualquer visitante a veria.'],
        ['No título da aba', 'Seria exposta.'],
      ],
      'Segredo no servidor.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva custoRequisicao(uso, preco): uso é { entrada, saida } em tokens e preco é { entrada, saida } em dólares por MILHÃO de tokens. Devolva o custo total em dólares, arredondado para 6 casas decimais (use Math.round(x * 1e6) / 1e6).',
    'function custoRequisicao(uso, preco) {\n  // seu código aqui\n}\n',
    'function custoRequisicao(uso, preco) {\n  const total = (uso.entrada * preco.entrada + uso.saida * preco.saida) / 1_000_000;\n  return Math.round(total * 1e6) / 1e6;\n}\n',
    'custoRequisicao',
    [
      {
        argumentos: [
          { entrada: 1000000, saida: 100000 },
          { entrada: 2, saida: 10 },
        ],
        esperado: 3,
      },
      {
        argumentos: [
          { entrada: 12000, saida: 800 },
          { entrada: 2, saida: 10 },
        ],
        esperado: 0.032,
      },
      {
        argumentos: [
          { entrada: 0, saida: 0 },
          { entrada: 4, saida: 20 },
        ],
        esperado: 0,
      },
      {
        argumentos: [
          { entrada: 1500, saida: 500 },
          { entrada: 4, saida: 20 },
        ],
        esperado: 0.016,
      },
      {
        argumentos: [
          { entrada: 123, saida: 45 },
          { entrada: 0.1, saida: 0.5 },
        ],
        esperado: 3.5e-5,
      },
    ],
    [
      'Multiplique cada quantidade pelo preço e divida por 1.000.000.',
      'Some entrada e saída.',
      'Arredonde no final com Math.round.',
    ],
    'É a conta que aparece na fatura da API.',
  ),
  rec: [
    associar(
      'Associe o campo da requisição ao papel.',
      [
        ['model', 'Qual modelo responde'],
        ['max_tokens', 'Teto da resposta'],
        ['system', 'Regras gerais da conversa'],
        ['messages', 'Histórico de turnos'],
      ],
      'Campos da API.',
    ),
    completar(
      'Complete: ler a chave da variável de ambiente (Python).',
      'os.environ["___"]',
      [{ aceitas: ['ANTHROPIC_API_KEY'] }],
      'O SDK lê essa variável por padrão.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o custo de entrada cresce em uma conversa longa pela API.',
    modelo:
      'Porque a API não guarda a conversa: a cada chamada o código reenvia todo o histórico. Assim, a cada turno a entrada inclui as mensagens anteriores, e o custo cresce. Resumir ou cortar o histórico antigo controla a conta.',
    rubrica: [
      'Disse que a API não guarda o histórico',
      'Disse que o histórico é reenviado',
      'Citou resumir ou cortar para economizar',
    ],
  },
  resumo: [
    'Mensagem = model, max_tokens, messages e system.',
    'Você reenvia o histórico a cada chamada.',
    'O uso de tokens é a base do custo.',
    'Chave de API só no servidor.',
  ],
  cards: [
    ['O que vai na requisição?', 'model, max_tokens, messages e system.'],
    ['A API guarda o histórico?', 'Não: você o reenvia.'],
    ['O que é streaming?', 'Resposta entregue aos poucos.'],
    ['Onde fica a chave?', 'No servidor, em variável de ambiente.'],
  ],
  conexoes: {
    disciplinas: [
      'Python: o SDK da API.',
      'Node.js: o SDK em TypeScript.',
      'APIs com FastAPI: seu servidor intermediário.',
    ],
    profissional: 'A API é a porta de entrada para colocar o Claude nos seus sistemas.',
  },
});
