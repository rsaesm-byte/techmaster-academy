import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct4 = montar({
  id: 'ctfl.m01.a04',
  titulo: 'Testes estáticos: revisões e análise estática',
  objetivo:
    'Diferenciar teste estático e dinâmico, descrever o processo de revisão, seus papéis e os tipos de revisão.',
  pre: ['ctfl.m01.a03'],
  min: 35,
  simples: {
    titulo: 'Achar defeitos sem executar o software',
    texto:
      '**Teste estático** examina artefatos **sem executá-los**: requisitos, histórias, código, planos, modelos. Inclui **revisões** (feitas por pessoas) e **análise estática** (feita por ferramentas). O **teste dinâmico** executa o software. Os dois se **complementam**: o estático acha defeitos como ambiguidade e inconsistência; o dinâmico revela falhas de comportamento.\n\n**Benefícios do feedback antecipado:** defeitos corrigidos mais baratos, melhor alinhamento das partes interessadas, menos retrabalho.\n\n**Processo de revisão:** planejamento, início da revisão, **revisão individual**, **comunicação e análise** (reunião, discussão), **correção e relatório**.\n\n**Papéis:** gerente, **autor**, **moderador/facilitador**, **escriba**, **revisor**, líder da revisão.\n\n**Tipos:** **informal**, **walkthrough** (conduzido pelo autor), **revisão técnica** (pares técnicos, consenso) e **inspeção** (mais formal, com regras, papéis e métricas).',
    essencial:
      'Estático não executa; dinâmico executa. Revisão tem cinco atividades, papéis definidos e quatro tipos: informal, walkthrough, técnica e inspeção.',
    guiado:
      'Para cada questão: 1) verifique se há execução 2) identifique o artefato 3) se for revisão, pense em formalidade, condutor e objetivo.',
    tecnico:
      'Ferramentas de **análise estática** acham defeitos como variáveis não usadas, violações de padrão e vulnerabilidades sem rodar o código. Fatores de sucesso das revisões: objetivos claros, tipo adequado ao artefato, revisar em pequenos trechos, **clima de confiança** (criticar o artefato, não a pessoa), tempo suficiente e apoio da gestão. A **inspeção** é o tipo mais formal e costuma ter métricas de eficácia.',
  },
  analogia: {
    titulo: 'Revisar o texto antes de imprimir',
    texto:
      'Reler o texto e marcar erros **antes** de imprimir mil cópias é muito mais barato do que descobrir o erro depois. Uma pessoa atenta (revisão) e um corretor ortográfico (ferramenta estática) pegam tipos de erro diferentes.',
    limites: 'Revisão não substitui testar o comportamento do sistema em execução.',
  },
  demo: {
    titulo: 'Eficácia de uma revisão',
    instrucoes: 'Execute e compare defeitos encontrados por hora em duas revisões.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const revisoes = [\n  { nome: "Informal", defeitos: 4, horas: 2 },\n  { nome: "Inspecao", defeitos: 12, horas: 4 },\n];\nfor (const r of revisoes) {\n  console.log(r.nome + ": " + (r.defeitos / r.horas).toFixed(1) + " defeitos/hora");\n}',
    },
  },
  tecnica: {
    titulo: 'Escolhendo o tipo de revisão',
    texto:
      '1. Precisa ser **rápida e barata**? Informal.\n2. O **autor apresenta** e explica? Walkthrough.\n3. Precisa de **consenso técnico**? Revisão técnica.\n4. Exige **processo formal e métricas**? Inspeção.',
  },
  diagrama: {
    titulo: 'Processo de revisão',
    nos: [
      { forma: 'inicio', texto: 'Planejamento e início' },
      { forma: 'passo', texto: 'Revisão individual' },
      { forma: 'passo', texto: 'Comunicação e análise' },
      { forma: 'fim', texto: 'Correção e relatório' },
    ],
    descricao: 'Os papéis atuam ao longo das etapas.',
  },
  exemplo: {
    titulo: 'Registro de revisão (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Artefato: história de usuário US-14 (FICTÍCIO)\nTipo: revisão técnica\nAchados: 3 ambiguidades, 1 critério não testável\nDecisão: autor corrige e moderador confirma\nMétrica: 4 defeitos em 1 hora',
    },
    comentarios: [
      { linha: 2, texto: 'Tipo adequado a artefato de requisitos.' },
      { linha: 3, texto: 'Defeitos típicos de teste estático.' },
      { linha: 4, texto: 'Responsabilidades claras.' },
      { linha: 5, texto: 'Métrica ajuda a melhorar o processo.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que revisar requisitos economiza dinheiro.',
    modelo:
      'Defeitos encontrados no início são corrigidos antes de virar código e testes, o que evita retrabalho e custo maior de correção depois. Também alinha as partes interessadas antes da construção.',
    rubrica: [
      'Citou custo menor de correção',
      'Citou defeito antes de virar código',
      'Citou alinhamento entre as partes',
    ],
  },
  resumo: [
    'Estático não executa; dinâmico executa.',
    'Revisão e análise estática se complementam.',
    'Cinco atividades e papéis de revisão.',
    'Quatro tipos: informal, walkthrough, técnica, inspeção.',
  ],
  cards: [
    ['Teste estático?', 'Examina artefatos sem executá-los.'],
    ['Inspeção?', 'Revisão mais formal com papéis e métricas.'],
    ['Walkthrough?', 'Conduzido pelo autor.'],
    ['Clima de confiança?', 'Criticar o artefato, não a pessoa.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Requisitos: revisão de requisitos.',
      'GitHub: revisão de código em pull requests.',
      'Qualidade: análise estática.',
    ],
    profissional:
      'Revisão de código e de requisitos é rotina em equipes de desenvolvimento e de qualidade.',
  },
  diag: mc(
    'Qual é uma vantagem típica do teste estático?',
    'Achar defeitos cedo em artefatos que ainda não podem ser executados',
    [
      ['Medir o desempenho do sistema em produção', 'Isso depende de execução (dinâmico).'],
      ['Substituir todos os testes dinâmicos', 'O estático complementa o dinâmico.'],
    ],
    'Requisitos e código podem ser examinados sem executar.',
    2,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'console.log((12 / 4).toFixed(1));',
      ['3.0'],
      '12 defeitos em 4 horas são 3,0 por hora.',
      [{ resposta: '3', feedback: 'toFixed(1) mostra uma casa decimal: 3.0.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual papel registra as decisões e os achados durante a reunião de revisão?',
      'Escriba',
      [
        ['Autor, que criou o artefato', 'O autor explica e corrige.'],
        ['Gerente, que decide recursos', 'O gerente não registra a reunião.'],
      ],
      'Anota o que foi discutido.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual tipo de revisão é o mais formal, com papéis definidos e métricas?',
      'Inspeção',
      [
        ['Revisão informal, sem processo definido', 'É a menos formal.'],
        ['Walkthrough, conduzido pelo autor', 'Tem menos formalidade que a inspeção.'],
      ],
      'Regras, papéis e métricas.',
      0,
    ),
    mc(
      'Qual destes é um defeito tipicamente achado por análise estática?',
      'Variável declarada e nunca usada',
      [
        ['Tempo de resposta acima do limite sob carga', 'Precisa de execução.'],
        ['Falha de cálculo apenas com dados específicos em execução', 'Precisa de execução.'],
      ],
      'Aparece no código sem rodar.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva eficienciaRevisao(defeitos, horas). Devolva defeitos por hora arredondado para 1 casa decimal. Se horas for 0, devolva 0.',
    'function eficienciaRevisao(defeitos, horas) {\n  // seu código aqui\n}',
    'function eficienciaRevisao(defeitos, horas) {\n  if (horas === 0) return 0;\n  return Math.round((defeitos / horas) * 10) / 10;\n}',
    'eficienciaRevisao',
    [
      { argumentos: [12, 4], esperado: 3 },
      { argumentos: [5, 2], esperado: 2.5 },
      { argumentos: [7, 3], esperado: 2.3 },
      { argumentos: [3, 0], esperado: 0 },
    ],
    ['Trate horas igual a zero.', 'Multiplique por 10, arredonde e divida por 10.'],
    'Métricas ajudam a comparar revisões.',
  ),
  rec: [
    associar(
      'Associe o tipo de revisão à característica.',
      [
        ['Informal', 'Sem processo definido'],
        ['Walkthrough', 'Conduzido pelo autor'],
        ['Revisão técnica', 'Pares técnicos buscando consenso'],
        ['Inspeção', 'Mais formal, com métricas'],
      ],
      'Formalidade crescente.',
    ),
    ordenar(
      'Ordene as atividades do processo de revisão.',
      ['Planejamento', 'Revisão individual', 'Comunicação e análise', 'Correção e relatório'],
      'Do plano ao relatório.',
    ),
  ],
});
