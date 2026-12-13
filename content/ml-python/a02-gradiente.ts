import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ml02 = montar({
  id: 'ml-python.m01.a02',
  titulo: 'Gradiente descendente: aprender por passos',
  objetivo:
    'Ver como um modelo ajusta seus parâmetros descendo a ladeira do erro, e o papel da taxa de aprendizagem.',
  pre: ['ml-python.m01.a01'],
  min: 40,
  diag: mc(
    'No gradiente descendente, o que a taxa de aprendizagem controla?',
    'O tamanho de cada passo',
    [
      ['O número de dados', 'Isso não é a taxa.'],
      ['A cor do gráfico', 'Não tem relação.'],
    ],
    'Passo grande ou pequeno na descida.',
  ),
  simples: {
    titulo: 'Descer a ladeira do erro',
    texto:
      'Em vez de uma fórmula pronta, o computador pode **aprender por tentativa**: começa com um palpite para o parâmetro `w`, mede o erro e dá um pequeno passo na direção que **diminui** o erro. Repete muitas vezes.\n\nO tamanho do passo é a **taxa de aprendizagem**. Pequena demais: demora. Grande demais: pula por cima do mínimo e pode divergir.',
    essencial: 'Repetir: calcular o gradiente do erro e atualizar w = w - taxa × gradiente.',
    guiado:
      'Para uma reta y = w·x:\n1. Comece com w = 0.\n2. Calcule o gradiente médio de 2·x·(w·x - y).\n3. Atualize w = w - taxa × gradiente.\n4. Repita por vários passos.',
    tecnico:
      'Para a perda MSE L(w) = média((w·x - y)²), o gradiente é dL/dw = média(2·x·(w·x - y)). A atualização w ← w - η·∇L converge para funções convexas se η for pequeno o bastante (η < 2/L, com L a constante de Lipschitz do gradiente). Variantes: estocástico (uma amostra), mini-lote e otimizadores com momento (Adam). Normalizar as entradas melhora a convergência.',
  },
  analogia: {
    titulo: 'Descer a montanha no nevoeiro',
    texto:
      'No nevoeiro você só sente a inclinação sob os pés. Você dá um passo para o lado mais baixo, sente de novo, e repete. Passos enormes fazem você pular o vale.',
    limites: 'Em terrenos com vários vales, você pode parar num vale que não é o mais fundo.',
  },
  demo: {
    titulo: 'Descida em ação',
    instrucoes: 'Execute e troque a taxa por 0.5 para ver a divergência.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const xs = [1, 2, 3], ys = [2, 4, 6];\nlet w = 0;\nconst taxa = 0.05;\nfor (let i = 0; i < 20; i++) {\n  let g = 0;\n  xs.forEach((x, k) => { g += 2 * x * (w * x - ys[k]); });\n  w -= taxa * (g / xs.length);\n}\nconsole.log(w.toFixed(3));',
    },
  },
  tecnica: {
    titulo: 'Acompanhar o erro',
    texto:
      'Registre o erro a cada passo. Se ele cai de forma suave, a taxa está boa; se oscila ou cresce, reduza a taxa.',
  },
  diagrama: {
    titulo: 'Laço de treinamento',
    nos: [
      { forma: 'inicio', texto: 'Parâmetro inicial w' },
      { forma: 'passo', texto: 'Medir o erro e o gradiente' },
      { forma: 'passo', texto: 'w = w - taxa × gradiente' },
      { forma: 'fim', texto: 'Repetir até o erro estabilizar' },
    ],
    descricao: 'Todo treino de modelo repete esse laço.',
  },
  exemplo: {
    titulo: 'Um passo de descida',
    codigo: {
      linguagem: 'python',
      fonte:
        'w = 0\nxs = [1, 2]\nys = [2, 4]\ng = sum(2 * x * (w * x - y) for x, y in zip(xs, ys)) / len(xs)\nw = w - 0.1 * g\nprint(w)',
    },
    comentarios: [
      { linha: 4, texto: 'Gradiente médio: -10.' },
      { linha: 5, texto: 'Passo para o lado que reduz o erro.' },
      { linha: 6, texto: 'Imprime 1.0.' },
    ],
  },
  extra: {
    contexto:
      'O gradiente descendente é o motor do treinamento de redes neurais, de modelos de linguagem e de quase todo o aprendizado de máquina moderno.',
    fundamentos:
      '**Perda (loss):** número que mede o erro.\n\n**Gradiente:** direção de maior aumento da perda.\n\n**Taxa de aprendizagem:** tamanho do passo.\n\n**Época:** uma passada completa pelos dados.\n\n**Convergência:** o erro para de melhorar.',
    casos:
      '**Caso 1: taxa alta.** O erro cresce a cada passo.\n\n**Caso 2: taxa baixa.** Muitos passos para pouco ganho.\n\n**Caso 3: escalas diferentes.** Entradas não normalizadas deixam o treino lento.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'w = 5\nw = w - 0.5 * 4\nprint(w)',
      ['3.0'],
      '5 - 2 = 3.',
      [{ resposta: '7.0', feedback: 'O passo vai no sentido contrário ao gradiente.' }],
      [],
      'python',
    ),
    mc(
      'Se o erro cresce a cada passo, o que provavelmente está errado?',
      'A taxa de aprendizagem está alta demais',
      [
        ['Há dados demais', 'Dados demais não fazem o erro divergir.'],
        ['O gradiente é zero', 'Se fosse zero, w não mudaria.'],
      ],
      'Passos grandes ultrapassam o mínimo.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'w = 0\nfor _ in range(3):\n    w = w + 1\nprint(w)',
      ['3'],
      'Soma 1 três vezes.',
      [{ resposta: '1', feedback: 'O laço roda três vezes.' }],
      [],
      'python',
    ),
    mc(
      'Para que serve uma época no treino?',
      'Uma passada completa pelos dados de treino',
      [
        ['Um tipo de erro', 'Época é uma contagem de passadas.'],
        ['Um modelo pronto', 'É um período do treinamento.'],
      ],
      'Épocas repetem o treino.',
    ),
  ],
  desafio: programaPy(
    'Escreva descer(xs, ys, taxa, passos): ajusta w em y = w·x por gradiente descendente começando com w = 0. A cada passo, calcule g = média de 2·x·(w·x - y) sobre todos os pontos e atualize w = w - taxa·g. Devolva w arredondado a 2 casas.',
    'def descer(xs, ys, taxa, passos):\n    w = 0\n    # repita passos vezes\n    return round(w, 2)\n',
    'def descer(xs, ys, taxa, passos):\n    w = 0\n    n = len(xs)\n    for _ in range(passos):\n        g = sum(2 * xs[i] * (w * xs[i] - ys[i]) for i in range(n)) / n\n        w = w - taxa * g\n    return round(w, 2)\n',
    'descer',
    [
      { argumentos: [[1, 2, 3], [2, 4, 6], 0.05, 50], esperado: 2.0 },
      { argumentos: [[1, 2], [3, 6], 0.1, 30], esperado: 3.0 },
      { argumentos: [[1, 2, 3], [2, 4, 6], 0.05, 0], esperado: 0 },
      { argumentos: [[1, 2, 3], [1, 2, 3], 0.1, 100], esperado: 1.0 },
      { argumentos: [[1, 2, 3], [3, 6, 9], 0.1, 1], esperado: 2.8 },
    ],
    [
      'Comece com w = 0 e repita o cálculo passos vezes.',
      'O gradiente é a média de 2·x·(w·x - y) sobre todos os pontos.',
      'Atualize w depois de calcular o gradiente.',
    ],
    'Esse laço é o coração do treino de qualquer modelo: medir o erro, calcular a direção de descida e dar um passo controlado pela taxa.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Perda', 'Número que mede o erro do modelo'],
        ['Gradiente', 'Direção em que a perda mais cresce'],
        ['Taxa de aprendizagem', 'Tamanho do passo de atualização'],
        ['Época', 'Passada completa pelos dados'],
      ],
      'Vocabulário do treinamento.',
    ),
    completar(
      'Complete a atualização do parâmetro.',
      'w = w ___ taxa * g',
      [{ aceitas: ['-'], feedback: 'Subtrai-se o gradiente para descer.' }],
      'Descida.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique o que acontece quando a taxa de aprendizagem é muito alta e quando é muito baixa.',
    modelo:
      'Com taxa muito alta, os passos ultrapassam o mínimo e o erro oscila ou cresce (divergência). Com taxa muito baixa, o erro diminui, mas devagar, exigindo muitos passos. A taxa ideal faz o erro cair de forma suave e estável.',
    rubrica: [
      'Citou divergência ou oscilação na taxa alta',
      'Citou lentidão na taxa baixa',
      'Mencionou buscar equilíbrio',
    ],
  },
  resumo: [
    'Aprender é repetir passos na direção que reduz o erro.',
    'w = w - taxa × gradiente.',
    'Taxa alta diverge; taxa baixa demora.',
    'Acompanhe o erro a cada passo.',
  ],
  cards: [
    ['O que é gradiente?', 'Direção de maior aumento da perda.'],
    ['Por que subtrair?', 'Para ir no sentido que reduz a perda.'],
    ['Taxa alta faz o quê?', 'Pode divergir.'],
    ['O que é época?', 'Uma passada pelos dados.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: derivadas.',
      'Inteligência Artificial: redes neurais.',
      'Python para Dados: arrays e vetorização.',
    ],
    profissional: 'Entender a taxa e a convergência ajuda a depurar treinos que não aprendem.',
  },
});
