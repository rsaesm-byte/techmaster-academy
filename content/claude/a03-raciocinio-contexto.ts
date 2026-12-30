import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl03 = montar({
  id: 'claude.m01.a03',
  titulo: 'Raciocínio, esforço e contexto: como o Claude pensa e lembra',
  objetivo:
    'Entender o raciocínio adaptativo e o parâmetro de esforço, gerenciar a janela de contexto e lidar com limites, alucinações e conversas longas.',
  pre: ['claude.m01.a02'],
  min: 45,
  diag: mc(
    'O que o raciocínio (thinking) faz antes da resposta?',
    'Deixa o modelo pensar passo a passo antes de responder',
    [
      ['Apaga a conversa', 'Não apaga nada.'],
      ['Envia a pergunta a um humano', 'É o próprio modelo que raciocina.'],
    ],
    'Pensar antes de responder.',
    0,
  ),
  simples: {
    titulo: 'Pensar mais, só quando vale a pena',
    texto:
      'Nas versões mais novas o Claude pode **raciocinar** antes de responder. A forma recomendada é o **raciocínio adaptativo**: o próprio modelo decide quanto pensar, e você influencia com o parâmetro **esforço** (*effort*): mais esforço, mais profundidade (e mais custo e tempo); menos esforço, respostas mais rápidas.\n\nO esforço **orienta**, mas não é um teto: o limite rígido de tamanho continua sendo o `max_tokens`. Em vez de roteiros rígidos de passo a passo, a documentação sugere instruções gerais, como "pense com cuidado".\n\nO **contexto** também é um recurso finito. Conversas muito longas custam mais e podem diluir o que importa. Resuma o que já foi decidido, abra uma conversa nova para um assunto novo e mantenha o histórico enxuto.',
    essencial:
      'Raciocínio adaptativo: o modelo decide quanto pensar; esforço orienta. max_tokens é o teto. Contexto é finito: mantenha enxuto.',
    guiado:
      'Para ajustar profundidade e custo:\n1. Comece com o esforço padrão.\n2. Teste esforço menor em tarefas simples.\n3. Suba o esforço só se a qualidade pedir.\n4. Defina max_tokens como teto de segurança.',
    tecnico:
      'O parâmetro antigo `budget_tokens` (orçamento fixo de raciocínio) deixou de ser aceito nos modelos 4.7 em diante (a API devolve erro 400): use raciocínio adaptativo com `output_config.effort`. Nos modelos com raciocínio preservado, mantenha o histórico **somente de acréscimo** e devolva os blocos de raciocínio sem alterar. **Alucinação** é quando o modelo afirma algo falso com confiança: reduza dando a fonte no contexto, pedindo que cite trechos e permitindo "não sei". Para código, peça que ele **leia os arquivos antes** de responder sobre eles. Cada modelo tem particularidades de comportamento; o guia oficial de prompts lista as de cada versão, e elas aparecem resumidas na aba Atualizações.',
  },
  analogia: {
    titulo: 'Prova com tempo',
    texto:
      'Em uma prova, você gasta pouco tempo nas questões fáceis e mais nas difíceis. O esforço é o quanto de tempo o modelo se permite gastar; o max_tokens é o relógio que encerra a prova de qualquer jeito.',
    limites: 'O aluno decide sozinho onde gastar tempo; com o esforço você só indica a tendência.',
  },
  demo: {
    titulo: 'Orçamento de contexto',
    instrucoes: 'Execute e adicione mensagens.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const limite = 1000;\nconst mensagens = [400, 300, 250, 200];\nlet usado = 0;\nconst mantidas = [];\nfor (const t of [...mensagens].reverse()) {\n  if (usado + t > limite) break;\n  usado += t;\n  mantidas.unshift(t);\n}\nconsole.log(mantidas, usado);',
    },
  },
  tecnica: {
    titulo: 'Dê uma saída honesta ao modelo',
    texto:
      'Inclua no prompt: "se a resposta não estiver nos documentos, diga que não sabe". Isso reduz invenções e facilita a revisão.',
  },
  diagrama: {
    titulo: 'Gastando raciocínio',
    nos: [
      { forma: 'inicio', texto: 'Pedido chega' },
      { forma: 'decisao', texto: 'É difícil?' },
      { forma: 'passo', texto: 'Sim: mais esforço' },
      { forma: 'fim', texto: 'Não: esforço menor, resposta rápida' },
    ],
    descricao: 'Profundidade sob medida.',
  },
  exemplo: {
    titulo: 'Pedindo raciocínio na API',
    codigo: {
      linguagem: 'python',
      fonte:
        'resposta = client.messages.create(\n    model="claude-opus-5-6",\n    max_tokens=4000,\n    thinking={"type": "adaptive"},\n    output_config={"effort": "medium"},\n    messages=[{"role": "user", "content": pergunta}],\n)',
    },
    comentarios: [
      { linha: 3, texto: 'max_tokens é o teto rígido.' },
      { linha: 4, texto: 'Raciocínio adaptativo: o modelo decide quanto pensar.' },
      { linha: 5, texto: 'O esforço orienta a profundidade.' },
    ],
  },
  extra: {
    contexto:
      'Controlar o raciocínio e o contexto é o que equilibra custo, velocidade e qualidade em produção.',
    fundamentos:
      '**Raciocínio adaptativo:** o modelo escolhe quanto pensar.\n\n**Esforço:** orienta profundidade e custo.\n\n**Alucinação:** afirmação falsa com confiança.\n\n**Contexto enxuto:** só o que importa.',
    casos:
      '**Caso 1: perguntas simples.** Esforço baixo.\n\n**Caso 2: análise complexa.** Esforço alto.\n\n**Caso 3: conversa muito longa.** Resumir e recomeçar.',
  },
  guiado: [
    mc(
      'O esforço (effort) é um teto rígido de tokens?',
      'Não: ele orienta a profundidade; o teto é o max_tokens',
      [
        ['Sim, é o limite exato', 'O teto rígido é o max_tokens.'],
        ['Ele só vale para imagens', 'Vale para o raciocínio.'],
      ],
      'Esforço orienta; max_tokens limita.',
      0,
    ),
    mc(
      'Como reduzir alucinações em perguntas sobre documentos?',
      'Dar os documentos, pedir citações e permitir dizer "não sei"',
      [
        ['Pedir mais criatividade', 'Aumenta o risco de invenção.'],
        ['Esconder a fonte', 'Sem fonte o risco sobe.'],
      ],
      'Fonte e honestidade.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quantas mensagens cabem (mais recentes primeiro)?',
      'const limite = 1000;\nconst msgs = [400, 300, 250, 200];\nlet usado = 0, n = 0;\nfor (const t of [...msgs].reverse()) { if (usado + t > limite) break; usado += t; n++; }\nconsole.log(n);',
      ['3'],
      '200 + 250 + 300 = 750; somar 400 daria 1150, passa do limite.',
      [{ resposta: '4', feedback: 'Somar as quatro passa de 1000.' }],
      [],
      'javascript',
    ),
    mc(
      'O que fazer quando a conversa fica muito longa?',
      'Resumir as decisões e começar uma conversa nova',
      [
        ['Colar tudo de novo', 'Aumenta o custo e dilui o foco.'],
        ['Esperar o modelo esquecer', 'Não é um processo controlável.'],
      ],
      'Contexto enxuto.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva ajustarContexto(mensagens, limite): mensagens é uma lista de { texto, tokens }. Mantenha as mensagens MAIS RECENTES (do fim da lista) enquanto a soma de tokens não passar do limite, preservando a ordem original. Devolva a lista dos textos mantidos.',
    'function ajustarContexto(mensagens, limite) {\n  // seu código aqui\n}\n',
    'function ajustarContexto(mensagens, limite) {\n  const mantidas = [];\n  let usado = 0;\n  for (let i = mensagens.length - 1; i >= 0; i--) {\n    if (usado + mensagens[i].tokens > limite) break;\n    usado += mensagens[i].tokens;\n    mantidas.unshift(mensagens[i].texto);\n  }\n  return mantidas;\n}\n',
    'ajustarContexto',
    [
      {
        argumentos: [
          [
            { texto: 'a', tokens: 400 },
            { texto: 'b', tokens: 300 },
            { texto: 'c', tokens: 250 },
            { texto: 'd', tokens: 200 },
          ],
          1000,
        ],
        esperado: ['b', 'c', 'd'],
      },
      { argumentos: [[{ texto: 'a', tokens: 50 }], 100], esperado: ['a'] },
      { argumentos: [[{ texto: 'a', tokens: 500 }], 100], esperado: [] },
      { argumentos: [[], 10], esperado: [] },
      {
        argumentos: [
          [
            { texto: 'a', tokens: 10 },
            { texto: 'b', tokens: 90 },
          ],
          100,
        ],
        esperado: ['a', 'b'],
      },
    ],
    [
      'Percorra a lista do fim para o começo.',
      'Pare ao passar do limite.',
      'Use unshift para manter a ordem original.',
    ],
    'É a ideia de uma janela deslizante: o mais recente tem prioridade.',
  ),
  rec: [
    associar(
      'Associe o item à função.',
      [
        ['max_tokens', 'Teto rígido da resposta'],
        ['effort', 'Orienta a profundidade do raciocínio'],
        ['Raciocínio adaptativo', 'O modelo decide quanto pensar'],
        ['Alucinação', 'Afirmação falsa dita com confiança'],
      ],
      'Controle do raciocínio.',
    ),
    completar(
      'Complete: ligar o raciocínio adaptativo.',
      'thinking={"type": "___"}',
      [{ aceitas: ['adaptive'] }],
      'O tipo adaptive deixa o modelo decidir.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre esforço e max_tokens.',
    modelo:
      'O esforço orienta o quanto o modelo raciocina e se aprofunda, mas não é um limite exato. O max_tokens é o teto rígido de tokens da resposta: ao atingi-lo, a geração é cortada. Uso o esforço para equilibrar qualidade e custo e o max_tokens como proteção.',
    rubrica: [
      'Disse que esforço orienta',
      'Disse que max_tokens é o teto rígido',
      'Ligou a custo ou qualidade',
    ],
  },
  resumo: [
    'Raciocínio adaptativo: o modelo decide quanto pensar.',
    'Esforço orienta; max_tokens limita.',
    'Contexto é finito: mantenha enxuto.',
    'Dê fontes e permita "não sei".',
  ],
  cards: [
    ['O que é esforço?', 'Orientação da profundidade do raciocínio.'],
    ['O que é max_tokens?', 'Teto rígido da resposta.'],
    ['O que é alucinação?', 'Afirmação falsa dita com confiança.'],
    ['Como lidar com conversa longa?', 'Resumir e começar de novo.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: limites dos modelos.',
      'Engenharia de Prompt: alucinação e viés.',
      'Algoritmos: janela deslizante.',
    ],
    profissional: 'Controlar custo e qualidade exige conhecer esses botões.',
  },
});
