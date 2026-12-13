import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ad05 = montar({
  id: 'analise-dados.m01.a05',
  titulo: 'Visualizar, correlacionar e contar a história',
  objetivo:
    'Escolher o gráfico certo, calcular a correlação entre duas variáveis e comunicar resultados sem confundir correlação com causa.',
  pre: ['analise-dados.m01.a04'],
  min: 35,
  diag: mc(
    'Qual gráfico é mais adequado para mostrar a evolução de um valor ao longo dos meses?',
    'Gráfico de linhas',
    [
      ['Gráfico de pizza', 'Pizza compara partes de um todo, não evolução no tempo.'],
      ['Gráfico de dispersão', 'Dispersão relaciona duas variáveis numéricas.'],
    ],
    'Pense em tempo no eixo horizontal.',
  ),
  simples: {
    titulo: 'Mostrar para convencer sem enganar',
    texto:
      'O gráfico certo depende da pergunta:\n- **Evolução no tempo:** linhas.\n- **Comparar categorias:** barras.\n- **Partes de um todo:** barras empilhadas (pizza só com poucas fatias).\n- **Relação entre duas variáveis:** dispersão.\n- **Distribuição:** histograma.\n\nA **correlação** (de −1 a 1) mede o quanto duas variáveis andam juntas. Perto de 1, sobem juntas; perto de −1, uma sobe e a outra cai; perto de 0, não há relação linear. Mas **correlação não prova causa**.',
    essencial:
      'Escolha o gráfico pela pergunta, comece o eixo das barras em zero e lembre: correlação não é causa.',
    guiado:
      'Ao comunicar:\n1. Escreva a conclusão em uma frase no título.\n2. Escolha o gráfico pela pergunta.\n3. Rotule eixos e unidades.\n4. Evite enfeites e eixos cortados.\n5. Diga o que os dados NÃO mostram.',
    tecnico:
      'O coeficiente de Pearson é a covariância dividida pelo produto dos desvios padrão: r = Σ(xi − x̄)(yi − ȳ) / √(Σ(xi − x̄)² · Σ(yi − ȳ)²). Mede apenas relação linear e é sensível a outliers. Confundidores (uma terceira variável) podem criar correlações sem causa direta: venda de sorvete e afogamentos sobem juntos por causa do calor. Gráficos enganosos usam eixo cortado, escalas diferentes e 3D desnecessário.',
  },
  analogia: {
    titulo: 'Dois dançarinos',
    texto:
      'Correlação alta é como dois dançarinos que se movem juntos: dá para prever um olhando o outro. Isso não diz quem conduz, nem se há um terceiro, como a música, guiando os dois.',
    limites: 'Provar causa exige experimento controlado ou métodos próprios de inferência causal.',
  },
  demo: {
    titulo: 'Correlação de duas séries',
    instrucoes: 'Execute e troque a segunda lista para ver o sinal e a força mudarem.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const x = [1, 2, 3, 4];\nconst y = [1, 3, 2, 4];\nconst mx = x.reduce((s, v) => s + v, 0) / x.length;\nconst my = y.reduce((s, v) => s + v, 0) / y.length;\nlet sxy = 0, sxx = 0, syy = 0;\nfor (let i = 0; i < x.length; i++) {\n  sxy += (x[i] - mx) * (y[i] - my);\n  sxx += (x[i] - mx) ** 2;\n  syy += (y[i] - my) ** 2;\n}\nconsole.log((sxy / Math.sqrt(sxx * syy)).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Título que diz a conclusão',
    texto:
      'Em vez de "Chamados por mês", escreva "Chamados caíram 20% depois da nova ferramenta". O leitor entende o ponto antes de olhar o gráfico. Mostre também a **fonte** e o **período** dos dados.',
  },
  diagrama: {
    titulo: 'Escolha do gráfico',
    nos: [
      { forma: 'inicio', texto: 'Qual é a pergunta?' },
      { forma: 'decisao', texto: 'Tempo, categorias ou relação?' },
      { forma: 'passo', texto: 'Linhas, barras ou dispersão' },
      { forma: 'fim', texto: 'Rotular, simplificar e concluir no título' },
    ],
    descricao: 'O tipo de gráfico vem da pergunta, não do gosto.',
  },
  exemplo: {
    titulo: 'Interpretando r',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function forca(r) {\n  const a = Math.abs(r);\n  if (a >= 0.7) return "forte";\n  if (a >= 0.3) return "moderada";\n  return "fraca";\n}\nconsole.log(forca(-0.85));',
    },
    comentarios: [
      { linha: 2, texto: 'O sinal só mostra a direção; a força vem do valor absoluto.' },
      { linha: 7, texto: 'Imprime "forte": r = −0,85 é uma relação forte e negativa.' },
    ],
  },
  extra: {
    contexto:
      'A parte mais difícil da análise costuma ser comunicar. Uma descoberta que ninguém entende não muda nenhuma decisão. Bons analistas desenham o gráfico para o leitor, não para si.',
    fundamentos:
      '**Correlação:** medida de relação linear entre −1 e 1.\n\n**Causalidade:** uma variável provoca a outra.\n\n**Confundidor:** terceira variável que afeta as duas.\n\n**Dispersão:** pontos de duas variáveis.\n\n**Eixo cortado:** exagera diferenças.',
    casos:
      '**Caso 1: barras com eixo cortado.** Uma diferença de 2% parece enorme.\n\n**Caso 2: sorvete e afogamentos.** Correlacionados pelo calor.\n\n**Caso 3: pizza com 12 fatias.** Ninguém consegue comparar.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(Math.abs(-0.85) > 0.7);',
      ['true'],
      '0,85 é maior que 0,7.',
      [{ resposta: 'false', feedback: 'O valor absoluto de −0,85 é 0,85.' }],
      [],
      'javascript',
    ),
    mc(
      'Duas variáveis têm correlação 0,9. Podemos afirmar que uma causa a outra?',
      'Não: pode haver uma terceira variável ou coincidência',
      [
        ['Sim, 0,9 é muito alto', 'A força não prova causa.'],
        ['Sim, se forem numéricas', 'O tipo não prova causa.'],
      ],
      'Lembre do sorvete e dos afogamentos.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const x = [1, 2, 3];\nconst mx = x.reduce((s, v) => s + v, 0) / x.length;\nconsole.log(mx);',
      ['2'],
      '6 dividido por 3 é 2.',
      [{ resposta: '6', feedback: 'Falta dividir pela quantidade.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que o eixo das barras deve começar em zero?',
      'Porque o comprimento da barra representa o valor',
      [
        ['Porque fica mais bonito', 'O motivo é honestidade, não estética.'],
        ['Porque o Excel exige', 'Nenhuma ferramenta exige isso; é uma boa prática.'],
      ],
      'Barra cortada exagera diferenças.',
    ),
  ],
  desafio: programaJs(
    'Escreva correlacao(x, y): devolve o coeficiente de correlação de Pearson entre as duas listas, arredondado para 2 casas (Math.round(r * 100) / 100). Se as listas tiverem tamanhos diferentes, menos de 2 elementos ou se alguma delas tiver variância zero (todos os valores iguais), devolve 0.',
    'function correlacao(x, y) {\n  // seu código aqui\n}',
    'function correlacao(x, y) {\n  if (x.length !== y.length || x.length < 2) return 0;\n  const n = x.length;\n  const mx = x.reduce((s, v) => s + v, 0) / n;\n  const my = y.reduce((s, v) => s + v, 0) / n;\n  let sxy = 0;\n  let sxx = 0;\n  let syy = 0;\n  for (let i = 0; i < n; i++) {\n    sxy += (x[i] - mx) * (y[i] - my);\n    sxx += (x[i] - mx) ** 2;\n    syy += (y[i] - my) ** 2;\n  }\n  if (sxx === 0 || syy === 0) return 0;\n  return Math.round((sxy / Math.sqrt(sxx * syy)) * 100) / 100;\n}',
    'correlacao',
    [
      {
        argumentos: [
          [1, 2, 3, 4],
          [2, 4, 6, 8],
        ],
        esperado: 1,
      },
      {
        argumentos: [
          [1, 2, 3],
          [3, 2, 1],
        ],
        esperado: -1,
      },
      {
        argumentos: [
          [1, 2, 3, 4],
          [1, 3, 2, 4],
        ],
        esperado: 0.8,
      },
      {
        argumentos: [
          [5, 5, 5],
          [1, 2, 3],
        ],
        esperado: 0,
      },
      { argumentos: [[1, 2], [1]], esperado: 0 },
    ],
    [
      'Calcule as médias de x e de y.',
      'Acumule Σ(xi − mx)(yi − my), Σ(xi − mx)² e Σ(yi − my)².',
      'r = sxy / raiz(sxx · syy); trate variância zero antes de dividir.',
    ],
    'Correlação alta indica que andam juntas, não que uma causa a outra.',
  ),
  rec: [
    associar(
      'Associe a pergunta ao gráfico.',
      [
        ['Evolução ao longo do tempo', 'Linhas'],
        ['Comparar categorias', 'Barras'],
        ['Relação entre duas variáveis', 'Dispersão'],
        ['Distribuição de valores', 'Histograma'],
      ],
      'O gráfico vem da pergunta.',
    ),
    completar(
      'Complete: correlação não implica ___.',
      '// correlação não implica ___',
      [{ aceitas: ['causalidade', 'causa'], feedback: 'Correlação não é causalidade.' }],
      'Causalidade.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique a diferença entre correlação e causalidade com um exemplo e diga como comunicar uma descoberta com honestidade.',
    modelo:
      'Correlação mostra que duas variáveis variam juntas, enquanto causalidade diz que uma provoca a outra. Vendas de sorvete e afogamentos sobem juntas por causa do calor, e não porque uma cause a outra. Ao comunicar, é preciso dizer a conclusão no título, usar gráfico adequado, eixos honestos e deixar claro o que os dados não provam.',
    rubrica: [
      'Diferenciou correlação de causalidade',
      'Deu um exemplo com terceira variável ou coincidência',
      'Citou boas práticas de comunicação honesta',
    ],
  },
  resumo: [
    'O gráfico depende da pergunta.',
    'Correlação vai de −1 a 1 e mede relação linear.',
    'Correlação não prova causa.',
    'Comunique a conclusão e os limites.',
  ],
  cards: [
    ['Gráfico para tempo?', 'Linhas.'],
    ['O que mede a correlação?', 'O quanto duas variáveis andam juntas, de −1 a 1.'],
    ['O que é um confundidor?', 'Uma terceira variável que afeta as duas.'],
    ['Eixo das barras?', 'Deve começar em zero.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: correlação e desvio padrão.',
      'UX e Design: clareza visual.',
      'IA: seleção de variáveis para modelos.',
    ],
    profissional:
      'Analistas de dados e de BI constroem painéis e relatórios e apresentam conclusões a gestores.',
  },
});
