import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ad04 = montar({
  id: 'analise-dados.m01.a04',
  titulo: 'Agrupar e agregar: o GROUP BY na prática',
  objetivo:
    'Agrupar registros por uma categoria e calcular contagens, somas e médias por grupo, em JavaScript e em SQL.',
  pre: ['analise-dados.m01.a03', 'sql.m01.a01'],
  min: 35,
  diag: mc(
    'Qual pergunta exige agrupar os dados?',
    'Qual é o tempo médio de atendimento por setor?',
    [
      ['Qual é o tempo total de todos os chamados?', 'Um único total não precisa de grupos.'],
      ['Qual é o maior tempo registrado?', 'Também é uma única medida geral.'],
    ],
    'Procure a palavra "por".',
  ),
  simples: {
    titulo: 'Uma conta para cada grupo',
    texto:
      '**Agrupar** é separar os registros por uma categoria (setor, mês, cidade) e calcular um resumo **dentro de cada grupo**: contagem, soma, média, mínimo ou máximo. Isso responde perguntas com "por": tempo médio **por setor**, vendas **por mês**.\n\nEm SQL isso é o `GROUP BY`; em planilhas, a tabela dinâmica; em Python, o `groupby` do pandas. A ideia é a mesma.',
    essencial: 'Separe por categoria, resuma cada grupo e compare os grupos entre si.',
    guiado:
      'Para uma pergunta "por":\n1. Escolha a coluna de grupo.\n2. Escolha a coluna a resumir e a medida (soma, média, contagem).\n3. Calcule por grupo.\n4. Ordene o resultado e compare.',
    tecnico:
      'Implementação: percorrer os registros acumulando em um dicionário chave → agregados (n, soma). A média é soma ÷ n, calculada no fim. Em SQL: SELECT setor, COUNT(*), AVG(tempo) FROM chamados GROUP BY setor; condições sobre o resultado agregado usam HAVING. Cuidado com grupos pequenos: médias de poucos registros são instáveis.',
  },
  analogia: {
    titulo: 'Separar a correspondência por caixa',
    texto:
      'Imagine separar cartas em caixas por bairro e depois contar quantas há em cada caixa. O GROUP BY separa as linhas em caixas e aplica uma conta em cada uma.',
    limites:
      'No SQL, a "caixa" é definida por um valor de coluna; linhas com o mesmo valor caem juntas.',
  },
  demo: {
    titulo: 'Soma por setor',
    instrucoes: 'Execute e acrescente um registro para ver o total mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const chamados = [\n  { setor: "TI", min: 20 },\n  { setor: "RH", min: 10 },\n  { setor: "TI", min: 40 },\n];\nconst total = {};\nfor (const c of chamados) {\n  total[c.setor] = (total[c.setor] ?? 0) + c.min;\n}\nconsole.log(total);',
    },
  },
  tecnica: {
    titulo: 'Médias de grupos pequenos',
    texto:
      'Mostre sempre a **contagem** ao lado da média. Uma média de 2 registros e uma de 2.000 não merecem a mesma confiança.',
  },
  diagrama: {
    titulo: 'Agrupar e agregar',
    nos: [
      { forma: 'inicio', texto: 'Tabela de registros' },
      { forma: 'passo', texto: 'Separar pela coluna de grupo' },
      { forma: 'passo', texto: 'Calcular contagem, soma ou média em cada grupo' },
      { forma: 'fim', texto: 'Tabela resumo com uma linha por grupo' },
    ],
    descricao: 'O resultado tem uma linha por grupo.',
  },
  exemplo: {
    titulo: 'Contagem por grupo',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const setores = ["TI", "RH", "TI", "TI"];\nconst contagem = {};\nfor (const s of setores) {\n  contagem[s] = (contagem[s] ?? 0) + 1;\n}\nconsole.log(contagem.TI);',
    },
    comentarios: [
      { linha: 4, texto: 'Se o grupo ainda não existe, começa em 0 e soma 1.' },
      { linha: 6, texto: 'Imprime 3.' },
    ],
  },
  extra: {
    contexto:
      'Quase todo relatório de negócio é uma agregação: vendas por região, chamados por categoria, acessos por hora. Saber agrupar é a habilidade mais usada de quem analisa dados.',
    fundamentos:
      '**Agregação:** resumir vários valores em um.\n\n**Grupo:** conjunto de registros com o mesmo valor na coluna escolhida.\n\n**GROUP BY:** cláusula SQL que agrupa.\n\n**HAVING:** filtro aplicado depois da agregação.\n\n**Tabela dinâmica:** agrupamento interativo em planilhas.',
    casos:
      '**Caso 1: média sem contagem.** Um setor com 1 chamado parece o mais lento.\n\n**Caso 2: grupos mal escritos.** "ti" e "TI" viram dois grupos.\n\n**Caso 3: média das médias.** Calcular a média de médias de grupos de tamanhos diferentes.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const t = {};\nfor (const s of ["A", "B", "A"]) t[s] = (t[s] ?? 0) + 1;\nconsole.log(t.A);',
      ['2'],
      'A aparece duas vezes.',
      [{ resposta: '3', feedback: 'A lista tem três itens, mas só dois são "A".' }],
      [],
      'javascript',
    ),
    mc(
      'Qual cláusula SQL filtra os grupos depois da agregação?',
      'HAVING',
      [
        ['WHERE', 'O WHERE filtra linhas antes de agrupar.'],
        ['ORDER BY', 'O ORDER BY ordena o resultado.'],
      ],
      'Filtro sobre COUNT ou AVG.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const t = {};\nfor (const [g, v] of [["X", 5], ["Y", 2], ["X", 3]]) t[g] = (t[g] ?? 0) + v;\nconsole.log(t.X);',
      ['8'],
      'X acumula 5 e 3.',
      [{ resposta: '5', feedback: 'Falta somar o segundo valor de X.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que mostrar a contagem junto da média por grupo?',
      'Porque médias de poucos registros são pouco confiáveis',
      [
        [
          'Porque a média precisa dela para ser calculada no SQL',
          'O banco calcula a média sem exibir a contagem.',
        ],
        ['Porque deixa a tabela mais longa', 'O motivo é a confiança, não o tamanho.'],
      ],
      'Pense em um grupo com 1 registro.',
    ),
  ],
  desafio: programaJs(
    'Escreva mediaPorGrupo(registros, chave, campo): recebe uma lista de objetos e devolve um objeto em que cada valor de registro[chave] aponta para a média de registro[campo] dentro do grupo, arredondada para 2 casas (Math.round(x * 100) / 100). Lista vazia devolve {}.',
    'function mediaPorGrupo(registros, chave, campo) {\n  // seu código aqui\n}',
    'function mediaPorGrupo(registros, chave, campo) {\n  const acc = {};\n  for (const r of registros) {\n    const g = r[chave];\n    if (!acc[g]) acc[g] = { n: 0, soma: 0 };\n    acc[g].n += 1;\n    acc[g].soma += r[campo];\n  }\n  const saida = {};\n  for (const g of Object.keys(acc)) {\n    saida[g] = Math.round((acc[g].soma / acc[g].n) * 100) / 100;\n  }\n  return saida;\n}',
    'mediaPorGrupo',
    [
      {
        argumentos: [
          [
            { setor: 'TI', min: 10 },
            { setor: 'TI', min: 20 },
            { setor: 'RH', min: 5 },
          ],
          'setor',
          'min',
        ],
        esperado: { TI: 15, RH: 5 },
      },
      { argumentos: [[], 'setor', 'min'], esperado: {} },
      {
        argumentos: [
          [
            { r: 'Sul', v: 10 },
            { r: 'Sul', v: 10 },
            { r: 'Sul', v: 11 },
          ],
          'r',
          'v',
        ],
        esperado: { Sul: 10.33 },
      },
      {
        argumentos: [
          [
            { m: 'jan', v: 100 },
            { m: 'fev', v: 80 },
            { m: 'jan', v: 50 },
            { m: 'fev', v: 40 },
          ],
          'm',
          'v',
        ],
        esperado: { jan: 75, fev: 60 },
      },
    ],
    [
      'Guarde, para cada grupo, a quantidade e a soma.',
      'Use r[chave] como nome do grupo e r[campo] como valor.',
      'No fim, divida soma por quantidade e arredonde com Math.round(x * 100) / 100.',
    ],
    'Guardar n e soma por grupo é o mesmo que o banco faz no GROUP BY com AVG.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['GROUP BY', 'Agrupa linhas pela coluna escolhida'],
        ['HAVING', 'Filtra grupos depois de agregar'],
        ['Agregação', 'Resumir vários valores em um'],
        ['Tabela dinâmica', 'Agrupamento interativo em planilhas'],
      ],
      'Termos de agrupamento.',
    ),
    completar(
      'Complete: para o tempo médio por setor, usa-se AVG(tempo) com ___ setor.',
      'SELECT setor, AVG(tempo) FROM chamados ___ setor;',
      [{ aceitas: ['GROUP BY', 'group by'], feedback: 'GROUP BY.' }],
      'GROUP BY.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que uma média por grupo deve vir acompanhada da contagem de registros do grupo.',
    modelo:
      'Uma média calculada com poucos registros varia muito e pode enganar, enquanto a de muitos registros é mais estável. Mostrar a contagem permite avaliar a confiança no número e evita concluir que um grupo é melhor ou pior por acaso.',
    rubrica: [
      'Disse que poucos registros dão média instável',
      'Relacionou a contagem à confiança no resultado',
      'Evitou conclusões por acaso',
    ],
  },
  resumo: [
    'Agrupar responde perguntas com "por".',
    'Acumule contagem e soma por grupo.',
    'HAVING filtra grupos; WHERE filtra linhas.',
    'Sempre mostre a contagem do grupo.',
  ],
  cards: [
    ['O que faz GROUP BY?', 'Agrupa linhas pela coluna escolhida.'],
    ['WHERE ou HAVING depois de agrupar?', 'HAVING.'],
    ['Como calcular média por grupo?', 'Soma e contagem por grupo, depois divisão.'],
    ['Por que mostrar a contagem?', 'Para avaliar a confiança na média.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: GROUP BY, HAVING e funções de agregação.',
      'Python: dicionários e o groupby do pandas.',
      'Bancos de Dados: relatórios e visões.',
    ],
    profissional:
      'Relatórios gerenciais, painéis e indicadores de desempenho são agregações por categoria e por período.',
  },
});
