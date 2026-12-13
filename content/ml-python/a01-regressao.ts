import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ml01 = montar({
  id: 'ml-python.m01.a01',
  titulo: 'Regressão linear: ajustando uma reta aos dados',
  objetivo:
    'Entender a regressão linear simples, calcular a reta de mínimos quadrados à mão e interpretar inclinação e intercepto.',
  pre: ['python-dados.m01.a02', 'matematica.m01.a05'],
  min: 40,
  diag: mc(
    'O que uma regressão linear simples tenta encontrar?',
    'A reta que melhor se aproxima dos pontos',
    [
      ['O ponto mais alto dos dados', 'Isso é um máximo, não um ajuste.'],
      ['A média de todas as colunas', 'A média resume, mas não relaciona duas variáveis.'],
    ],
    'Pense em passar uma régua entre os pontos.',
  ),
  simples: {
    titulo: 'Uma reta para prever',
    texto:
      'Quando duas variáveis andam juntas (horas de estudo e nota, área e preço), podemos resumir a relação com uma **reta** `y = a·x + b`. A **inclinação** `a` diz quanto y muda quando x sobe uma unidade; o **intercepto** `b` é o valor de y quando x é zero.\n\nA reta "melhor" é a que **minimiza a soma dos erros ao quadrado** entre o que ela prevê e o que realmente aconteceu (mínimos quadrados).',
    essencial: 'y = a·x + b; os mínimos quadrados escolhem a e b com o menor erro total.',
    guiado:
      'Para ajustar:\n1. Calcule as médias de x e de y.\n2. a = soma((x - mx)(y - my)) / soma((x - mx)²).\n3. b = my - a·mx.\n4. Use a reta para prever novos valores.',
    tecnico:
      'O estimador de mínimos quadrados ordinários minimiza SSE = Σ(yᵢ - (a·xᵢ + b))². Para uma variável há solução fechada: a = cov(x, y) / var(x) e b = ȳ - a·x̄. Com várias variáveis usa-se a equação normal (XᵀX)⁻¹Xᵀy ou métodos iterativos. Correlação não implica causa, e a reta só vale dentro da faixa observada de x.',
  },
  analogia: {
    titulo: 'Régua entre os pontos',
    texto:
      'Imagine uma régua apoiada sobre pontos espalhados num papel. Você a ajusta até ficar o mais perto possível de todos. A regressão faz isso com contas.',
    limites: 'Se os pontos formam uma curva, uma reta não descreve bem a relação.',
  },
  demo: {
    titulo: 'Ajustar uma reta',
    instrucoes: 'Execute e mude os pontos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const xs = [1, 2, 3, 4];\nconst ys = [2, 4, 6, 8];\nconst mx = xs.reduce((a, b) => a + b) / xs.length;\nconst my = ys.reduce((a, b) => a + b) / ys.length;\nlet num = 0, den = 0;\nxs.forEach((x, i) => { num += (x - mx) * (ys[i] - my); den += (x - mx) ** 2; });\nconst a = num / den;\nconsole.log("a =", a, "b =", my - a * mx);',
    },
  },
  tecnica: {
    titulo: 'Olhar antes de ajustar',
    texto:
      'Faça um gráfico de dispersão antes de qualquer reta. Se a nuvem não parece uma linha, ou há pontos muito fora do padrão, o ajuste enganará.',
  },
  diagrama: {
    titulo: 'Ajuste por mínimos quadrados',
    nos: [
      { forma: 'inicio', texto: 'Pontos (x, y)' },
      { forma: 'passo', texto: 'Médias de x e de y' },
      { forma: 'passo', texto: 'Inclinação a e intercepto b' },
      { forma: 'fim', texto: 'Reta de previsão y = a·x + b' },
    ],
    descricao: 'Duas contas dão a reta de menor erro quadrático.',
  },
  exemplo: {
    titulo: 'Inclinação em Python',
    codigo: {
      linguagem: 'python',
      fonte:
        'xs = [1, 2, 3]\nys = [2, 4, 6]\nmx = sum(xs) / len(xs)\nmy = sum(ys) / len(ys)\nnum = sum((x - mx) * (y - my) for x, y in zip(xs, ys))\nden = sum((x - mx) ** 2 for x in xs)\nprint(num / den)',
    },
    comentarios: [
      { linha: 5, texto: 'Numerador: covariância entre x e y.' },
      { linha: 6, texto: 'Denominador: variância de x.' },
      { linha: 7, texto: 'Imprime 2.0: y dobra a cada passo de x.' },
    ],
  },
  extra: {
    contexto:
      'A regressão linear é o modelo mais simples de aprendizado supervisionado e serve de base para entender modelos mais complexos, incluindo redes neurais.',
    fundamentos:
      '**Variável de entrada (x):** o que usamos para prever.\n\n**Alvo (y):** o que queremos prever.\n\n**Inclinação:** efeito de uma unidade de x.\n\n**Intercepto:** valor de y quando x é zero.\n\n**Resíduo:** diferença entre o real e o previsto.',
    casos:
      '**Caso 1: x constante.** O denominador é zero e a reta não existe.\n\n**Caso 2: outlier.** Um ponto fora puxa a reta.\n\n**Caso 3: extrapolar.** Prever muito além dos dados observados.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'xs = [1, 2, 3]\nprint(sum(xs) / len(xs))',
      ['2.0'],
      'A média de 1, 2 e 3 é 2.',
      [{ resposta: '6.0', feedback: '6 é a soma; falta dividir.' }],
      [],
      'python',
    ),
    mc(
      'O que o intercepto b representa em y = a·x + b?',
      'O valor previsto de y quando x é zero',
      [
        ['A inclinação da reta', 'A inclinação é o a.'],
        ['O erro médio', 'O erro é medido pelos resíduos.'],
      ],
      'Onde a reta cruza o eixo y.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'xs = [0, 1]\nys = [1, 3]\na = (3 - 1) / (1 - 0)\nprint(1 - a * 0)',
      ['1.0'],
      'b = y quando x = 0, ou seja, 1.',
      [{ resposta: '2.0', feedback: '2 é a inclinação, não o intercepto.' }],
      [],
      'python',
    ),
    mc(
      'Por que um outlier atrapalha a regressão linear?',
      'Os erros ao quadrado dão muito peso a ele',
      [
        ['Ele é ignorado pelo cálculo', 'Não é ignorado.'],
        ['Ele zera a inclinação', 'Não necessariamente.'],
      ],
      'O quadrado amplifica erros grandes.',
    ),
  ],
  desafio: programaPy(
    'Escreva ajustar_reta(xs, ys): devolve [a, b] da reta y = a·x + b pelos mínimos quadrados, com os dois valores arredondados a 2 casas (round(x, 2)). Se todos os x forem iguais, devolva [0, média de y arredondada].',
    'def ajustar_reta(xs, ys):\n    # seu código aqui\n    pass\n',
    'def ajustar_reta(xs, ys):\n    n = len(xs)\n    mx = sum(xs) / n\n    my = sum(ys) / n\n    den = sum((x - mx) ** 2 for x in xs)\n    if den == 0:\n        return [0, round(my, 2)]\n    num = sum((xs[i] - mx) * (ys[i] - my) for i in range(n))\n    a = num / den\n    b = my - a * mx\n    return [round(a, 2), round(b, 2)]\n',
    'ajustar_reta',
    [
      {
        argumentos: [
          [1, 2, 3, 4],
          [2, 4, 6, 8],
        ],
        esperado: [2.0, 0.0],
      },
      {
        argumentos: [
          [0, 1],
          [1, 3],
        ],
        esperado: [2.0, 1.0],
      },
      {
        argumentos: [
          [1, 2, 3],
          [3, 5, 4],
        ],
        esperado: [0.5, 3.0],
      },
      {
        argumentos: [
          [2, 2, 2],
          [1, 2, 3],
        ],
        esperado: [0, 2.0],
      },
      {
        argumentos: [
          [1, 2, 3, 4, 5],
          [10, 8, 6, 4, 2],
        ],
        esperado: [-2.0, 12.0],
      },
    ],
    [
      'Calcule as médias mx e my primeiro.',
      'O denominador é a soma dos (x - mx) ao quadrado; trate o caso zero.',
      'b = my - a * mx.',
    ],
    'É a solução fechada dos mínimos quadrados: duas somas, uma divisão e o intercepto, o mesmo que a função de ajuste de uma biblioteca faz.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Inclinação', 'Quanto y muda por unidade de x'],
        ['Intercepto', 'Valor de y quando x é zero'],
        ['Resíduo', 'Diferença entre o real e o previsto'],
        ['Mínimos quadrados', 'Minimizar a soma dos erros ao quadrado'],
      ],
      'Vocabulário da regressão.',
    ),
    completar(
      'Complete: o intercepto é b = my - a * ___.',
      'b = my - a * ___',
      [{ aceitas: ['mx'], feedback: 'O intercepto usa a média de x.' }],
      'Média de x.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique o que a regressão linear faz e por que é preciso olhar os dados antes de confiar na reta.',
    modelo:
      'A regressão linear encontra a reta que minimiza a soma dos erros ao quadrado entre previsões e valores reais. É preciso olhar os dados antes porque a reta só descreve bem relações aproximadamente lineares e é sensível a outliers; um gráfico revela curvas e pontos atípicos.',
    rubrica: [
      'Descreveu a reta de menor erro quadrático',
      'Citou relação aproximadamente linear',
      'Citou outliers ou a necessidade de gráfico',
    ],
  },
  resumo: [
    'y = a·x + b.',
    'Mínimos quadrados minimizam o erro ao quadrado.',
    'Inclinação e intercepto têm significado.',
    'Olhe os dados antes de ajustar.',
  ],
  cards: [
    ['O que é inclinação?', 'Variação de y por unidade de x.'],
    ['Fórmula de a?', 'soma((x-mx)(y-my)) / soma((x-mx)²).'],
    ['Fórmula de b?', 'my - a·mx.'],
    ['Risco de extrapolar?', 'A reta pode não valer fora dos dados.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: derivadas e mínimos.',
      'Python para Dados: médias e arrays.',
      'Inteligência Artificial: aprendizado supervisionado.',
    ],
    profissional:
      'Estimar demanda, preço ou prazo a partir de histórico costuma começar por uma regressão simples.',
  },
});
