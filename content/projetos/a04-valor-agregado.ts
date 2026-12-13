import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pj04 = montar({
  id: 'projetos.m01.a04',
  titulo: 'Controle por valor agregado (EVM)',
  objetivo: 'Medir se o projeto está adiantado e dentro do orçamento com os índices SPI e CPI.',
  pre: ['projetos.m01.a02', 'matematica.m01.a01'],
  min: 30,
  diag: mc(
    'Um projeto gastou 80% do orçamento, mas concluiu só 50% do trabalho. Como ele está?',
    'Acima do custo previsto para o que entregou',
    [
      ['Dentro do orçamento', 'Gastou mais do que o trabalho feito justifica.'],
      ['Adiantado', 'Isso depende do cronograma; o dado fala de custo.'],
    ],
    'Compare o trabalho feito com o dinheiro gasto.',
  ),
  simples: {
    titulo: 'Gastar e entregar andam juntos?',
    texto:
      'O **valor agregado** (EVM) compara três números:\n- **VP** (valor planejado): quanto deveria estar pronto até hoje.\n- **VA** (valor agregado): quanto realmente está pronto, em valor.\n- **CR** (custo real): quanto foi gasto.\n\nDeles saem dois índices:\n- **IDP (SPI)** = VA ÷ VP: abaixo de 1, está **atrasado**.\n- **IDC (CPI)** = VA ÷ CR: abaixo de 1, está **gastando demais**.',
    essencial: 'Índice abaixo de 1 é sinal de alerta; acima de 1 é bom sinal.',
    guiado:
      'Para controlar:\n1. Veja quanto deveria estar pronto (VP).\n2. Veja quanto está pronto de fato (VA).\n3. Veja quanto foi gasto (CR).\n4. Calcule VA÷VP e VA÷CR.\n5. Se algum for menor que 1, investigue e corrija.',
    tecnico:
      'Variações: VPR = VA − VP (prazo) e VC = VA − CR (custo). Previsões: ENT = orçamento total ÷ IDC (estimativa no término, se o desempenho de custo continuar); ENT = CR + (ONT − VA) se o resto seguir o plano. IDPT (TCPI) mostra o desempenho necessário para fechar no orçamento. O VA é medido pelo progresso real ponderado pelo orçamento de cada entrega.',
  },
  analogia: {
    titulo: 'Reforma da casa',
    texto:
      'Você planejou gastar 50 mil até hoje para ter metade da obra pronta (VP = 50). Hoje só 40% está pronto (VA = 40) e você já gastou 60 (CR = 60). IDP = 0,8 (atrasado) e IDC = 0,67 (gastando demais).',
    limites: 'Vale quando o progresso é medido com critérios claros, não por impressão.',
  },
  demo: {
    titulo: 'Calculando IDP e IDC',
    instrucoes: 'Execute e mude o custo real para 40 para ver o IDC passar de 1.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const VP = 50, VA = 40, CR = 60;\nconst idp = VA / VP;\nconst idc = VA / CR;\nconsole.log("IDP:", idp.toFixed(2), idp < 1 ? "atrasado" : "ok");\nconsole.log("IDC:", idc.toFixed(2), idc < 1 ? "gastando demais" : "ok");',
    },
  },
  tecnica: {
    titulo: 'Agir cedo',
    texto:
      'Os índices são úteis porque **avisam cedo**. Um IDC de 0,7 no início dificilmente se corrige sozinho: projete o custo final e decida se reduz o escopo, renegocia ou pede reserva.',
  },
  diagrama: {
    titulo: 'Leitura dos índices',
    nos: [
      { forma: 'inicio', texto: 'Medir VP, VA e CR' },
      { forma: 'passo', texto: 'Calcular IDP e IDC' },
      { forma: 'decisao', texto: 'Algum abaixo de 1?' },
      { forma: 'fim', texto: 'Sim: investigar e corrigir o rumo' },
    ],
    descricao: 'Sem ação corretiva, o desvio tende a crescer.',
  },
  exemplo: {
    titulo: 'Previsão de custo final',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const orcamento = 100;\nconst idc = 0.8;\nconsole.log("custo final previsto:", orcamento / idc);',
    },
    comentarios: [
      { linha: 1, texto: 'Orçamento total aprovado.' },
      { linha: 3, texto: 'Se o desempenho continuar igual, o custo final sobe.' },
    ],
  },
  extra: {
    contexto:
      'Olhar só o gasto engana: gastar pouco pode significar atraso, e gastar muito pode significar muito entregue. O valor agregado junta custo e progresso.',
    fundamentos:
      '**VP:** valor planejado.\n\n**VA:** valor agregado.\n\n**CR:** custo real.\n\n**IDP/SPI:** VA ÷ VP.\n\n**IDC/CPI:** VA ÷ CR.\n\n**ENT/EAC:** estimativa no término.',
    casos:
      '**Caso 1: gasto baixo.** Gastou 30 de 50, parece ótimo, mas só 20 de valor foi entregue (IDC 0,67).\n\n**Caso 2: adiantado e caro.** IDP 1,2 e IDC 0,8: entrega rápido, mas custa mais.\n\n**Caso 3: relatório subjetivo.** "90% pronto" por semanas indica falta de critério de medição.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(40 / 50);',
      ['0.8'],
      '40 ÷ 50 = 0,8.',
      [{ resposta: '1.25', feedback: 'Foi o inverso; o IDP é VA ÷ VP.' }],
      [],
      'javascript',
    ),
    mc(
      'IDC igual a 0,8 significa que o projeto está...',
      'Gastando mais do que o valor entregue',
      [
        ['Adiantado', 'Adiantamento é medido pelo IDP.'],
        ['Dentro do orçamento com folga', 'Abaixo de 1 indica gasto excessivo.'],
      ],
      'IDC = VA ÷ CR.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(100 / 0.8);',
      ['125'],
      '100 ÷ 0,8 = 125.',
      [{ resposta: '80', feedback: '80 seria 100 × 0,8.' }],
      [],
      'javascript',
    ),
    mc(
      'IDP maior que 1 indica...',
      'Projeto adiantado em relação ao planejado',
      [
        ['Projeto atrasado', 'Atraso é IDP menor que 1.'],
        ['Projeto cancelado', 'O índice não indica isso.'],
      ],
      'VA acima do VP.',
    ),
  ],
  desafio: programaJs(
    'Escreva indices(vp, va, cr): devolve um objeto { idp, idc } com IDP = va / vp e IDC = va / cr, cada um arredondado para 2 casas decimais (Math.round(x * 100) / 100). Se o divisor for 0, o índice é 0.',
    'function indices(vp, va, cr) {\n  // seu código aqui\n}',
    'function indices(vp, va, cr) {\n  const r = (a, b) => (b === 0 ? 0 : Math.round((a / b) * 100) / 100);\n  return { idp: r(va, vp), idc: r(va, cr) };\n}',
    'indices',
    [
      { argumentos: [50, 40, 60], esperado: { idp: 0.8, idc: 0.67 } },
      { argumentos: [100, 100, 100], esperado: { idp: 1, idc: 1 } },
      { argumentos: [0, 10, 5], esperado: { idp: 0, idc: 2 } },
      { argumentos: [20, 30, 0], esperado: { idp: 1.5, idc: 0 } },
    ],
    [
      'Crie uma função auxiliar que divide e trata o divisor zero.',
      'IDP usa vp; IDC usa cr.',
      'Arredonde a 2 casas: Math.round(x * 100) / 100.',
    ],
    'IDP e IDC resumem em dois números se o projeto está no prazo e no custo.',
  ),
  rec: [
    associar(
      'Associe a sigla ao significado.',
      [
        ['VP', 'Valor planejado'],
        ['VA', 'Valor agregado'],
        ['CR', 'Custo real'],
        ['IDC', 'Índice de desempenho de custos'],
      ],
      'Siglas do valor agregado.',
    ),
    completar(
      'Complete: o IDP é calculado como VA dividido por ___.',
      'idp = va / ___',
      [{ aceitas: ['vp'], feedback: 'VA ÷ VP.' }],
      'VP.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que acompanhar só o dinheiro gasto não basta para saber se um projeto vai bem.',
    modelo:
      'O gasto isolado não mostra quanto trabalho foi entregue. Gastar pouco pode significar atraso; gastar muito pode ser compatível com muita entrega. O valor agregado compara o trabalho feito com o planejado e com o custo real, gerando os índices IDP e IDC que mostram atraso e excesso de custo.',
    rubrica: [
      'Mostrou que gasto sozinho engana',
      'Citou o valor agregado ou os índices',
      'Relacionou prazo e custo',
    ],
  },
  resumo: [
    'VP, VA e CR são a base do EVM.',
    'IDP = VA ÷ VP mede o prazo.',
    'IDC = VA ÷ CR mede o custo.',
    'Abaixo de 1: alerta.',
  ],
  cards: [
    ['O que é IDP?', 'VA dividido por VP; mede desempenho de prazo.'],
    ['O que é IDC?', 'VA dividido por CR; mede desempenho de custo.'],
    ['IDC menor que 1?', 'Gastando mais do que o valor entregue.'],
    ['O que é VA?', 'Valor do trabalho realmente concluído.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: razões e proporções.',
      'Governança de TI: indicadores e controle.',
      'SI nas Organizações: painéis de BI de projetos.',
    ],
    profissional:
      'PMOs e gerentes de projetos reportam IDP e IDC à diretoria para decidir sobre correções de rumo.',
  },
});
