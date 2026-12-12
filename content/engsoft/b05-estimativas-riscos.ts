import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const es10 = montar({
  id: 'engsoft.m02.a05',
  titulo: 'Estimativas e riscos',
  objetivo:
    'Estimar esforço com três pontos (PERT) e priorizar riscos por probabilidade e impacto.',
  pre: ['engsoft.m02.a04'],
  min: 35,
  diag: mc(
    'Por que uma estimativa de prazo com um único número costuma falhar?',
    'Porque esconde a incerteza: o trabalho pode variar bastante',
    [
      ['Porque estimar nunca é útil', 'Estimar ajuda a planejar, desde que se mostre a incerteza.'],
      ['Porque o cliente sempre mente', 'O problema é a incerteza do trabalho, não má-fé.'],
    ],
    'Números únicos passam falsa precisão.',
  ),
  simples: {
    titulo: 'Estimar com honestidade, gerir o que pode dar errado',
    texto:
      '**Estimativa por três pontos (PERT):** para cada tarefa dê três valores: **otimista (O)**, **mais provável (M)** e **pessimista (P)**.\n\n`estimativa = (O + 4M + P) / 6`\n\nA fórmula dá mais peso ao mais provável e puxa um pouco para o lado do pessimista. O **desvio** aproximado é `(P - O) / 6`: quanto maior, mais incerta é a tarefa.\n\n**Riscos:** eventos incertos que, se acontecerem, afetam o projeto. Cada um tem **probabilidade** (0 a 1) e **impacto** (por exemplo, em dias). A **exposição** é `probabilidade × impacto`, e ela ordena o que tratar primeiro.',
    essencial: 'PERT = (O + 4M + P) / 6. Exposição do risco = probabilidade × impacto.',
    guiado:
      'Para estimar e gerir riscos:\n1. Quebre o trabalho em tarefas pequenas.\n2. Dê O, M e P para cada uma.\n3. Calcule a estimativa PERT e some.\n4. Liste riscos com probabilidade e impacto.\n5. Trate primeiro os de maior exposição (mitigar, evitar, transferir ou aceitar).',
    tecnico:
      'Técnicas: **Planning Poker**, **pontos de função**, **estimativa análoga e paramétrica**, **COCOMO**. O **cone da incerteza** mostra que estimativas no início do projeto variam muito e estreitam com o tempo. Respostas a riscos: **mitigar**, **evitar**, **transferir** (seguro, contrato) e **aceitar**. Um **registro de riscos** é revisado a cada sprint ou marco.',
  },
  analogia: {
    titulo: 'Previsão de viagem',
    texto:
      'Para chegar a uma cidade, você diz: "No melhor caso, 2 h; normalmente, 3 h; se pegar acidente, 6 h". O risco (acidente) tem chance e custo, e você sai mais cedo se a chance for alta.',
    limites:
      'Projetos de software têm muito mais riscos que uma viagem, e muitos só aparecem no caminho.',
  },
  demo: {
    titulo: 'Estimativa PERT',
    instrucoes: 'Execute e mude os três valores para ver a estimativa mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const otimista = 4;\nconst provavel = 6;\nconst pessimista = 14;\nconst pert = (otimista + 4 * provavel + pessimista) / 6;\nconst desvio = (pessimista - otimista) / 6;\nconsole.log("Estimativa (dias):", pert.toFixed(1));\nconsole.log("Desvio:", desvio.toFixed(1));',
    },
  },
  tecnica: {
    titulo: 'Respostas a um risco',
    texto:
      '**Mitigar:** reduzir probabilidade ou impacto (testes, protótipo).\n**Evitar:** mudar o plano para o risco deixar de existir.\n**Transferir:** passar para terceiros (seguro, contrato).\n**Aceitar:** conviver com ele, com reserva de tempo e dinheiro.',
  },
  diagrama: {
    titulo: 'Gestão de um risco',
    nos: [
      { forma: 'inicio', texto: 'Identificar o risco' },
      { forma: 'passo', texto: 'Estimar probabilidade e impacto' },
      { forma: 'decisao', texto: 'Exposição alta?' },
      { forma: 'fim', texto: 'Sim: planejar resposta e acompanhar; não: monitorar' },
    ],
    descricao: 'O risco é reavaliado a cada marco.',
  },
  exemplo: {
    titulo: 'Registro de riscos',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'R1 integração com o banco atrasa   prob 0,4  impacto 10 dias  exposição 4,0\nR2 membro-chave sai do time        prob 0,1  impacto 20 dias  exposição 2,0\nR3 requisito muda no meio          prob 0,6  impacto 5 dias   exposição 3,0',
    },
    comentarios: [
      { linha: 1, texto: 'Maior exposição: tratar primeiro.' },
      { linha: 2, texto: 'Impacto alto, mas probabilidade baixa: exposição menor.' },
    ],
  },
  guiado: [
    prever(
      'Qual é a estimativa PERT? (O=2, M=5, P=8)',
      'pert = (O + 4*M + P) / 6',
      ['5'],
      '(2 + 20 + 8) / 6 = 5.',
      [
        {
          resposta: '15',
          feedback: '15 é a soma de 2, 5 e 8; a fórmula pesa o provável e divide por 6.',
        },
      ],
    ),
    mc(
      'Um risco tem probabilidade 0,5 e impacto de 10 dias. Qual é a exposição?',
      '5 dias',
      [
        ['10 dias', 'Falta multiplicar pela probabilidade.'],
        ['0,5 dia', 'Isso seria 0,5 × 1, não × 10.'],
      ],
      '0,5 × 10 = 5.',
    ),
  ],
  indep: [
    mc(
      'Contratar um seguro contra falhas de um fornecedor é qual resposta a risco?',
      'Transferir',
      [
        ['Mitigar', 'Mitigar reduz probabilidade ou impacto por ações próprias.'],
        ['Aceitar', 'Aceitar é não agir além de reservar folga.'],
      ],
      'O custo do risco passa a outra parte.',
    ),
    mc(
      'O que o "cone da incerteza" mostra?',
      'Estimativas no início variam muito e estreitam ao longo do projeto',
      [
        ['Que o prazo nunca muda', 'É o oposto: no início a incerteza é grande.'],
        ['Que riscos desaparecem sozinhos', 'Eles precisam ser geridos.'],
      ],
      'Aprender reduz a incerteza.',
    ),
  ],
  desafio: programaJs(
    'Escreva prioridadeRiscos(riscos): cada risco é [nome, probabilidade, impacto]. Devolva os nomes ordenados da maior para a menor exposição (probabilidade × impacto). Em caso de empate, mantenha a ordem recebida.',
    'function prioridadeRiscos(riscos) {\n  // seu código aqui\n}',
    'function prioridadeRiscos(riscos) {\n  return riscos\n    .map(([nome, p, i], idx) => ({ nome, exp: p * i, idx }))\n    .sort((a, b) => b.exp - a.exp || a.idx - b.idx)\n    .map((r) => r.nome);\n}',
    'prioridadeRiscos',
    [
      {
        argumentos: [
          [
            ['A', 0.4, 10],
            ['B', 0.1, 20],
            ['C', 0.6, 5],
          ],
        ],
        esperado: ['A', 'C', 'B'],
      },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            ['X', 0.5, 4],
            ['Y', 0.25, 8],
          ],
        ],
        esperado: ['X', 'Y'],
      },
      { argumentos: [[['Só', 1, 1]]], esperado: ['Só'] },
    ],
    [
      'Calcule a exposição de cada risco.',
      'Guarde o índice original para desempatar.',
      'Ordene do maior para o menor.',
    ],
    'Ordenar por exposição diz onde gastar a atenção primeiro.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Otimista', 'Menor prazo se tudo der certo'],
        ['Exposição', 'Probabilidade × impacto'],
        ['Mitigar', 'Reduzir probabilidade ou impacto'],
        ['Transferir', 'Passar o risco a terceiros'],
      ],
      'Termos de estimativa e risco.',
    ),
    completar(
      'Complete a fórmula PERT: (O + 4M + P) / ___.',
      'pert = (O + 4*M + P) / ___',
      [{ aceitas: ['6'], feedback: 'Os pesos somam 1 + 4 + 1 = 6.' }],
      'Divide-se por 6.',
    ),
  ],
  explique: {
    enunciado: 'Explique a estimativa PERT e como se calcula a exposição de um risco.',
    modelo:
      'No PERT dão-se três valores (otimista, mais provável e pessimista) e a estimativa é (O + 4M + P) / 6, dando mais peso ao provável. A exposição de um risco é a probabilidade multiplicada pelo impacto, e serve para decidir quais riscos tratar primeiro.',
    rubrica: [
      'Citou os três valores e a fórmula',
      'Explicou probabilidade × impacto',
      'Ligou a exposição à priorização',
    ],
  },
  resumo: [
    'PERT: (O + 4M + P) / 6.',
    'Mostre a incerteza, não um número só.',
    'Exposição = probabilidade × impacto.',
    'Respostas: mitigar, evitar, transferir, aceitar.',
  ],
  cards: [
    ['Fórmula PERT?', '(O + 4M + P) / 6.'],
    ['Exposição de risco?', 'Probabilidade × impacto.'],
    ['Quatro respostas a risco?', 'Mitigar, evitar, transferir, aceitar.'],
    ['Planning Poker?', 'Técnica de estimar em grupo com cartas.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e estatística: média ponderada e desvio.',
      'Gestão de projetos: cronograma, custo e reserva de contingência.',
      'Segurança: riscos de segurança seguem a mesma lógica de probabilidade e impacto.',
    ],
    profissional:
      'Líderes e analistas são cobrados por prazos: saber estimar com faixa e gerir riscos protege a credibilidade.',
  },
});
