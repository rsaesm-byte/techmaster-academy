import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ml04 = montar({
  id: 'ml-python.m01.a04',
  titulo: 'Classificação e métricas: precisão e revocação',
  objetivo:
    'Ler uma matriz de confusão e calcular acurácia, precisão e revocação, escolhendo a métrica certa para o problema.',
  pre: ['ml-python.m01.a03'],
  min: 40,
  diag: mc(
    'Num problema com 99% de casos negativos, por que a acurácia pode enganar?',
    'Um modelo que sempre diz "negativo" já acerta 99%',
    [
      [
        'Porque a acurácia só funciona com regressão',
        'Funciona em classificação, mas pode enganar.',
      ],
      ['Porque ela ignora o teste', 'Não é isso.'],
    ],
    'Classes desbalanceadas.',
  ),
  simples: {
    titulo: 'Acertar não é tudo',
    texto:
      'Num classificador de duas classes, cada previsão cai em um destes grupos: **verdadeiro positivo (VP)**, **falso positivo (FP)**, **falso negativo (FN)** ou **verdadeiro negativo (VN)**. Isso é a **matriz de confusão**.\n\n**Precisão** = VP / (VP + FP): dos que o modelo marcou como positivos, quantos eram. **Revocação** = VP / (VP + FN): dos positivos reais, quantos o modelo achou.',
    essencial: 'Precisão evita alarmes falsos; revocação evita perder casos reais.',
    guiado:
      'Para calcular:\n1. Conte VP, FP e FN.\n2. Precisão = VP / (VP + FP).\n3. Revocação = VP / (VP + FN).\n4. Se o denominador for zero, defina 0.',
    tecnico:
      'Acurácia = (VP+VN)/total engana com classes desbalanceadas. F1 = 2·P·R/(P+R) é a média harmônica de precisão e revocação. O limiar de decisão troca precisão por revocação: baixar o limiar aumenta a revocação e reduz a precisão. Para triagem médica prioriza-se a revocação; para filtros que bloqueiam usuários, a precisão. Curvas ROC e PR resumem todos os limiares.',
  },
  analogia: {
    titulo: 'Rede de pesca',
    texto:
      'Uma rede apertada traz só peixes grandes (alta precisão), mas deixa escapar muitos (baixa revocação). Uma rede larga pega quase todos, mas traz muito lixo.',
    limites: 'Na prática o custo de cada erro depende do negócio.',
  },
  demo: {
    titulo: 'Contando acertos',
    instrucoes: 'Execute e mude as previsões.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const reais = [1, 0, 1, 1, 0], prev = [1, 1, 1, 0, 0];\nlet vp = 0, fp = 0, fn = 0;\nreais.forEach((r, i) => {\n  if (prev[i] === 1 && r === 1) vp++;\n  if (prev[i] === 1 && r === 0) fp++;\n  if (prev[i] === 0 && r === 1) fn++;\n});\nconsole.log({ vp, fp, fn, precisao: vp / (vp + fp), revocacao: vp / (vp + fn) });',
    },
  },
  tecnica: {
    titulo: 'Escolher a métrica pelo custo do erro',
    texto:
      'Pergunte: o que custa mais, um falso alarme ou um caso perdido? A resposta diz se priorizar precisão ou revocação.',
  },
  diagrama: {
    titulo: 'Matriz de confusão',
    nos: [
      { forma: 'inicio', texto: 'Reais × previstos' },
      { forma: 'passo', texto: 'Contar VP, FP, FN e VN' },
      { forma: 'passo', texto: 'Calcular precisão e revocação' },
      { forma: 'fim', texto: 'Escolher a métrica pelo custo do erro' },
    ],
    descricao: 'As métricas vêm das mesmas quatro contagens.',
  },
  exemplo: {
    titulo: 'Precisão em Python',
    codigo: {
      linguagem: 'python',
      fonte:
        'reais = [1, 0, 1, 1]\nprev = [1, 1, 1, 0]\nvp = sum(1 for r, p in zip(reais, prev) if r == 1 and p == 1)\nfp = sum(1 for r, p in zip(reais, prev) if r == 0 and p == 1)\nprint(vp / (vp + fp))',
    },
    comentarios: [
      { linha: 3, texto: 'VP = 2.' },
      { linha: 4, texto: 'FP = 1.' },
      { linha: 5, texto: 'Imprime 0.666...' },
    ],
  },
  extra: {
    contexto:
      'Em fraude, saúde e segurança as classes são raras e os erros têm custos diferentes. Por isso olhar só a acurácia é um erro comum e caro.',
    fundamentos:
      '**VP / VN:** acertos nas duas classes.\n\n**FP:** alarme falso.\n\n**FN:** caso perdido.\n\n**Precisão e revocação:** duas visões do acerto.\n\n**F1:** média harmônica das duas.',
    casos:
      '**Caso 1: nenhum positivo previsto.** A precisão tem denominador zero.\n\n**Caso 2: classes desbalanceadas.** Acurácia alta sem utilidade.\n\n**Caso 3: limiar padrão.** Pode não servir ao negócio.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'vp, fp, fn = 8, 2, 4\nprint(vp / (vp + fn))',
      ['0.6666666666666666'],
      '8 / 12.',
      [{ resposta: '0.8', feedback: '0.8 seria a precisão, VP/(VP+FP).' }],
      [],
      'python',
    ),
    mc(
      'Num exame de triagem, o que priorizar?',
      'Revocação, para não perder doentes',
      [
        ['Só a acurácia', 'Pode esconder casos perdidos.'],
        ['Precisão, ignorando perdidos', 'Perder doentes costuma custar mais.'],
      ],
      'Falso negativo é caro.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'vp, fp = 3, 1\nprint(vp / (vp + fp))',
      ['0.75'],
      '3 / 4.',
      [{ resposta: '0.25', feedback: '0.25 seria FP/(VP+FP).' }],
      [],
      'python',
    ),
    mc(
      'O que acontece com a revocação ao baixar o limiar de decisão?',
      'Em geral aumenta, e a precisão tende a cair',
      [
        ['A precisão sobe sempre', 'Normalmente cai.'],
        ['Nada muda', 'O limiar altera as previsões.'],
      ],
      'Mais itens são marcados como positivos.',
    ),
  ],
  desafio: programaPy(
    'Escreva metricas(reais, previstos): para listas de 0 e 1 (1 é a classe positiva), devolva [precisao, revocacao] arredondados a 2 casas. Se um denominador for zero, essa métrica vale 0.',
    'def metricas(reais, previstos):\n    # conte vp, fp e fn\n    pass\n',
    'def metricas(reais, previstos):\n    vp = 0\n    fp = 0\n    fn = 0\n    for i in range(len(reais)):\n        if previstos[i] == 1 and reais[i] == 1:\n            vp += 1\n        elif previstos[i] == 1 and reais[i] == 0:\n            fp += 1\n        elif previstos[i] == 0 and reais[i] == 1:\n            fn += 1\n    precisao = vp / (vp + fp) if vp + fp > 0 else 0\n    revocacao = vp / (vp + fn) if vp + fn > 0 else 0\n    return [round(precisao, 2), round(revocacao, 2)]\n',
    'metricas',
    [
      {
        argumentos: [
          [1, 0, 1, 1],
          [1, 1, 1, 0],
        ],
        esperado: [0.67, 0.67],
      },
      {
        argumentos: [
          [0, 0, 0],
          [0, 0, 0],
        ],
        esperado: [0, 0],
      },
      {
        argumentos: [
          [1, 1, 1],
          [1, 1, 1],
        ],
        esperado: [1.0, 1.0],
      },
      {
        argumentos: [
          [1, 0, 0, 0],
          [0, 0, 0, 0],
        ],
        esperado: [0, 0.0],
      },
      {
        argumentos: [
          [1, 0, 1, 0, 1],
          [1, 0, 0, 0, 1],
        ],
        esperado: [1.0, 0.67],
      },
    ],
    [
      'Percorra as duas listas pelo índice contando VP, FP e FN.',
      'Proteja cada divisão contra denominador zero.',
      'round(x, 2) no final.',
    ],
    'Dois denominadores diferentes explicam por que precisão e revocação respondem perguntas distintas sobre o mesmo modelo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Precisão', 'Dos marcados como positivos, quantos eram'],
        ['Revocação', 'Dos positivos reais, quantos foram achados'],
        ['Falso negativo', 'Caso real que o modelo perdeu'],
        ['Falso positivo', 'Alarme falso'],
      ],
      'Métricas de classificação.',
    ),
    completar(
      'Complete: precisão = VP / (VP + ___).',
      'VP / (VP + ___)',
      [{ aceitas: ['FP', 'fp'], feedback: 'A precisão usa os falsos positivos.' }],
      'Alarmes falsos.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que a acurácia pode ser enganosa e quando priorizar precisão ou revocação.',
    modelo:
      'Com classes desbalanceadas, um modelo que sempre prevê a classe majoritária tem acurácia alta sem ser útil. Priorizamos a revocação quando perder um caso real é caro (triagem médica) e a precisão quando alarmes falsos são caros (bloquear usuários).',
    rubrica: [
      'Citou classes desbalanceadas',
      'Relacionou revocação a casos perdidos',
      'Relacionou precisão a alarmes falsos',
    ],
  },
  resumo: [
    'Matriz de confusão: VP, FP, FN, VN.',
    'Precisão = VP/(VP+FP).',
    'Revocação = VP/(VP+FN).',
    'Escolha pelo custo do erro.',
  ],
  cards: [
    ['O que é FP?', 'Alarme falso.'],
    ['O que é FN?', 'Caso real perdido.'],
    ['O que mede o F1?', 'Equilíbrio entre precisão e revocação.'],
    ['Acurácia engana quando?', 'Classes muito desbalanceadas.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: avaliação de modelos.',
      'Cibersegurança: detecção de fraude e intrusão.',
      'Governança: risco e custo do erro.',
    ],
    profissional: 'Escolher a métrica certa é decisão de negócio, não apenas técnica.',
  },
});
