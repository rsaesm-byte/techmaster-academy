import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const api4 = montar({
  id: 'apis-micro.m01.a04',
  titulo: 'Microsserviços: quando e como dividir',
  objetivo:
    'Comparar monólito e microsserviços, entender comunicação síncrona e assíncrona e planejar tentativas com espera crescente.',
  pre: ['apis-micro.m01.a03'],
  min: 35,
  simples: {
    titulo: 'Vários serviços pequenos, um objetivo',
    texto:
      'Um **monólito** é uma aplicação única; os **microsserviços** dividem o sistema em serviços pequenos, cada um com **uma responsabilidade** (clientes, pedidos, pagamentos) e, em geral, **seu próprio banco**. Vantagens: **publicar e escalar separadamente**, times autônomos, tecnologias variadas. Custos: **rede**, **latência**, **falhas parciais**, **consistência de dados** e mais **operação**.\n\nA comunicação pode ser **síncrona** (uma API chama a outra e espera) ou **assíncrona** (mensagens em uma **fila**, como RabbitMQ ou Kafka, e o serviço responde depois).\n\nComece por um **monólito bem organizado**: divida quando houver motivo real (escala, times, ritmos de mudança).',
    essencial:
      'Microsserviços separam responsabilidades e escalam à parte, mas trazem complexidade de rede e dados.',
    guiado:
      'Antes de dividir, pergunte: 1) existe um limite de negócio claro? 2) o time consegue operar? 3) o ganho supera o custo de rede e dados?',
    tecnico:
      'Desenhe os serviços pelos **contextos do negócio** (DDD). Um serviço **não acessa o banco de outro**: conversa por API ou mensagens. Transações entre serviços viram **sagas** (sequências com compensação). Chamadas de rede podem falhar: use **timeout**, **retry com espera crescente (backoff)** e **idempotência**. Mensagens podem chegar **repetidas**, então os consumidores devem ser idempotentes.',
  },
  analogia: {
    titulo: 'Uma cozinha única ou uma praça de alimentação',
    texto:
      'O **monólito** é uma cozinha única: tudo perto, simples de coordenar, mas um problema para todos. **Microsserviços** são barracas independentes: cada uma cresce sozinha, mas é preciso combinar pedidos, pagamentos e filas entre elas.',
    limites:
      'Se a praça tem muitas barracas mal combinadas, o cliente espera mais do que numa cozinha única.',
  },
  demo: {
    titulo: 'Tentar de novo com espera crescente',
    instrucoes: 'Execute e mude a espera inicial e o número de tentativas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function esperas(tentativas, base) {\n  const lista = [];\n  for (let i = 0; i < tentativas; i++) lista.push(base * 2 ** i);\n  return lista;\n}\nconsole.log(esperas(4, 100).join(" ms, ") + " ms");',
    },
  },
  tecnica: {
    titulo: 'Regras para chamar outro serviço',
    texto:
      '1. Sempre defina **timeout**.\n2. Tente de novo com **espera crescente**, com limite.\n3. Torne a operação **idempotente**.\n4. Tenha um **plano B** (resposta reduzida).\n5. **Registre** e **meça** as chamadas.',
  },
  diagrama: {
    titulo: 'Decidindo dividir',
    nos: [
      { forma: 'inicio', texto: 'Um módulo do monólito cresce ou muda em ritmo diferente' },
      { forma: 'decisao', texto: 'Há limite de negócio claro e time para operar?' },
      { forma: 'passo', texto: 'Sim: extrair como serviço com API própria' },
      { forma: 'fim', texto: 'Não: manter no monólito e melhorar a modularização' },
    ],
    descricao: 'Dividir cedo demais custa caro.',
  },
  exemplo: {
    titulo: 'Pedido em microsserviços',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Serviços (FICTÍCIO): clientes, catalogo, pedidos, pagamentos\nPOST /pedidos -> pedidos chama catalogo (síncrono)\npedidos publica "PedidoCriado" na fila\npagamentos consome a mensagem e cobra\npagamentos publica "PagamentoAprovado"',
    },
    comentarios: [
      { linha: 2, texto: 'Chamada síncrona: espera a resposta.' },
      { linha: 3, texto: 'Evento assíncrono na fila.' },
      { linha: 4, texto: 'Outro serviço reage ao evento.' },
      { linha: 5, texto: 'Cada serviço cuida do seu dado.' },
    ],
  },
  explique: {
    enunciado: 'Explique uma vantagem e um custo de microsserviços e quando evitar dividir.',
    modelo:
      'Vantagem: cada serviço pode ser publicado e escalado de forma independente. Custo: mais complexidade de rede, de dados e de operação. Evita-se dividir quando o sistema é pequeno, o time não consegue operar e não há limite de negócio claro.',
    rubrica: ['Citou uma vantagem', 'Citou um custo', 'Explicou quando evitar'],
  },
  resumo: [
    'Monólito é simples; microsserviços separam e escalam, com custo.',
    'Comunicação síncrona ou por mensagens.',
    'Use timeout, retry com backoff e idempotência.',
    'Cada serviço é dono dos seus dados.',
  ],
  cards: [
    ['Monólito?', 'Aplicação única.'],
    ['Backoff?', 'Esperar cada vez mais entre tentativas.'],
    ['Fila?', 'Mensagens assíncronas entre serviços.'],
    ['Quando dividir?', 'Quando há limite claro e ganho real.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: arquitetura e modularização.',
      'Bancos de Dados: dados por serviço.',
      'DevOps: publicar serviços independentes.',
    ],
    profissional:
      'Entender quando dividir um sistema evita arquiteturas caras e difíceis de operar.',
  },
  diag: mc(
    'Qual é uma vantagem típica de microsserviços?',
    'Cada serviço pode ser publicado e escalado de forma independente',
    [
      ['O sistema fica sempre mais simples de operar', 'Em geral fica mais complexo de operar.'],
      ['Não é preciso se preocupar com falhas de rede', 'A rede passa a ser uma fonte de falhas.'],
    ],
    'Independência tem um custo de complexidade.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const l = [];\nfor (let i = 0; i < 3; i++) l.push(100 * 2 ** i);\nconsole.log(l.join(","));',
      ['100,200,400'],
      'Cada tentativa dobra a espera.',
      [{ resposta: '100,100,100', feedback: 'A espera dobra a cada tentativa.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que mensagens em fila exigem consumidores idempotentes?',
      'Porque uma mensagem pode ser entregue mais de uma vez',
      [
        [
          'Porque as filas apagam as mensagens antes de entregar',
          'Em geral elas entregam ao menos uma vez.',
        ],
        ['Porque idempotência deixa a fila mais barata', 'Não tem relação com o custo.'],
      ],
      'Repetições não devem duplicar efeitos.',
      2,
    ),
  ],
  indep: [
    mc(
      'Em microsserviços, um serviço pode ler direto o banco de outro?',
      'Não: deve usar a API ou mensagens',
      [
        ['Sim, porque é mais rápido e simples', 'Isso cria acoplamento forte.'],
        ['Sim, desde que use o mesmo usuário do banco', 'O problema é o acoplamento, não a senha.'],
      ],
      'Cada serviço é dono dos seus dados.',
      1,
    ),
    mc(
      'Qual é um custo de microsserviços?',
      'Mais complexidade de rede, dados e operação',
      [
        ['Impossibilidade de escalar partes separadas', 'Escalar à parte é vantagem.'],
        ['Necessidade de usar uma só linguagem', 'Permitem linguagens diferentes.'],
      ],
      'Não há bala de prata.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva esperas(tentativas, base). Devolva a lista de esperas, dobrando a cada tentativa: base, base*2, base*4...',
    'function esperas(tentativas, base) {\n  // seu código aqui\n}',
    'function esperas(tentativas, base) {\n  const lista = [];\n  for (let i = 0; i < tentativas; i++) lista.push(base * 2 ** i);\n  return lista;\n}',
    'esperas',
    [
      { argumentos: [4, 100], esperado: [100, 200, 400, 800] },
      { argumentos: [1, 50], esperado: [50] },
      { argumentos: [0, 100], esperado: [] },
      { argumentos: [3, 1], esperado: [1, 2, 4] },
    ],
    ['Use um laço de 0 até tentativas - 1.', 'base * 2 ** i.'],
    'É o backoff exponencial, usado em chamadas entre serviços.',
  ),
  rec: [
    associar(
      'Associe o termo à ideia.',
      [
        ['Monólito', 'Aplicação única'],
        ['Fila', 'Comunicação assíncrona'],
        ['Backoff', 'Espera crescente entre tentativas'],
        ['Saga', 'Transação com compensações'],
      ],
      'Vocabulário de sistemas distribuídos.',
    ),
    ordenar(
      'Ordene a chamada robusta a outro serviço.',
      [
        'Definir timeout',
        'Chamar o serviço',
        'Se falhar, esperar e tentar de novo',
        'Usar plano B se continuar falhando',
      ],
      'Limite o tempo e as tentativas.',
    ),
  ],
});
