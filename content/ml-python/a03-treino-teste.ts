import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ml03 = montar({
  id: 'ml-python.m01.a03',
  titulo: 'Treino, teste e overfitting',
  objetivo:
    'Separar dados em treino e teste, reconhecer overfitting e entender por que o desempenho no treino engana.',
  pre: ['ml-python.m01.a02', 'ia.m01.a03'],
  min: 40,
  diag: mc(
    'Por que separar dados de teste antes de treinar?',
    'Para medir o desempenho em dados que o modelo nunca viu',
    [
      ['Para o modelo treinar mais rápido', 'O objetivo é avaliar com honestidade.'],
      ['Para ter menos dados', 'Menos dados não é o objetivo.'],
    ],
    'Uma prova com perguntas já conhecidas não mede nada.',
  ),
  simples: {
    titulo: 'A prova surpresa',
    texto:
      'Se o modelo é avaliado com os mesmos dados em que treinou, ele pode apenas **decorar**. Por isso separamos uma parte dos dados, o **conjunto de teste**, que fica guardada. O modelo treina com o **treino** e é avaliado no **teste**.\n\nQuando o desempenho no treino é ótimo e no teste é ruim, há **overfitting** (sobreajuste): o modelo aprendeu o ruído, não o padrão.',
    essencial: 'Treine num conjunto, avalie em outro. Treino bom e teste ruim = overfitting.',
    guiado:
      'Roteiro:\n1. Embaralhe os dados (se não houver ordem temporal).\n2. Separe, por exemplo, 80% treino e 20% teste.\n3. Treine só com o treino.\n4. Avalie no teste uma única vez no final.',
    tecnico:
      'O erro de generalização é estimado em dados não vistos. Em séries temporais, separe por tempo (sem embaralhar) para evitar vazamento do futuro. Vazamento de dados (data leakage) ocorre quando informação do teste influencia o treino, por exemplo normalizar com a média de todo o conjunto. A validação cruzada (k-fold) usa várias divisões; um conjunto de validação separado serve para escolher hiperparâmetros.',
  },
  analogia: {
    titulo: 'Estudar para a prova',
    texto:
      'Treinar com as questões da prova e depois ser avaliado nas mesmas questões não prova aprendizado. A prova de verdade tem perguntas novas, como o conjunto de teste.',
    limites: 'Se você usar o teste várias vezes para ajustar o modelo, ele deixa de ser "novo".',
  },
  demo: {
    titulo: 'Dividir em treino e teste',
    instrucoes: 'Execute e mude a proporção.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const dados = [1,2,3,4,5,6,7,8,9,10];\nconst n = Math.floor(dados.length * 0.8);\nconst treino = dados.slice(0, n), teste = dados.slice(n);\nconsole.log(treino.length, teste.length);',
    },
  },
  tecnica: {
    titulo: 'Comparar treino e teste',
    texto:
      'Sempre compare as duas métricas. Uma grande distância entre elas é o sinal clássico de overfitting; simplificar o modelo, ter mais dados ou regularizar ajudam.',
  },
  diagrama: {
    titulo: 'Divisão dos dados',
    nos: [
      { forma: 'inicio', texto: 'Todos os dados' },
      { forma: 'passo', texto: 'Separar treino e teste' },
      { forma: 'passo', texto: 'Treinar só com o treino' },
      { forma: 'fim', texto: 'Avaliar no teste e comparar' },
    ],
    descricao: 'O teste simula dados do mundo real.',
  },
  exemplo: {
    titulo: 'Divisão 80/20',
    codigo: {
      linguagem: 'python',
      fonte: 'd = list(range(10))\nn = int(len(d) * 0.8)\nprint(d[:n], d[n:])',
    },
    comentarios: [
      { linha: 2, texto: '8 itens para treino.' },
      { linha: 3, texto: 'Imprime [0..7] e [8, 9].' },
    ],
  },
  extra: {
    contexto:
      'A diferença entre decorar e generalizar é o problema central do aprendizado de máquina. Projetos falham mais por avaliação enganosa do que por falta de algoritmo.',
    fundamentos:
      '**Treino:** dados usados para aprender.\n\n**Teste:** dados guardados para avaliar.\n\n**Validação:** dados para escolher hiperparâmetros.\n\n**Overfitting:** decorou o treino.\n\n**Underfitting:** modelo simples demais.',
    casos:
      '**Caso 1: vazamento.** Normalizar com todos os dados antes de dividir.\n\n**Caso 2: série temporal embaralhada.** O modelo "vê o futuro".\n\n**Caso 3: teste reutilizado.** Ajustar até o teste ficar bom.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'd = [1, 2, 3, 4, 5]\nprint(d[:3], d[3:])',
      ['[1, 2, 3] [4, 5]'],
      'A fatia separa em dois grupos.',
      [{ resposta: '[1, 2, 3, 4, 5] []', feedback: 'O corte é no índice 3.' }],
      [],
      'python',
    ),
    mc(
      'O que indica overfitting?',
      'Acerto altíssimo no treino e baixo no teste',
      [
        ['Acerto igual nos dois', 'Isso indica boa generalização.'],
        ['Acerto baixo nos dois', 'Isso é underfitting.'],
      ],
      'Decorou o treino.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'd = list(range(6))\nn = int(len(d) * 0.5)\nprint(len(d[n:]))',
      ['3'],
      'Metade dos 6 itens.',
      [{ resposta: '6', feedback: 'Só os itens depois do corte contam.' }],
      [],
      'python',
    ),
    mc(
      'O que é vazamento de dados (data leakage)?',
      'Informação do teste influenciando o treino',
      [
        ['Perder dados na rede', 'É sobre informação indevida.'],
        ['Dados duplicados no disco', 'Não é isso.'],
      ],
      'O teste deve ficar isolado.',
    ),
  ],
  desafio: programaPy(
    'Escreva dividir(dados, proporcao): devolve [treino, teste], em que o treino tem os primeiros n = int(len(dados) × proporcao) itens e o teste, o restante, mantendo a ordem.',
    'def dividir(dados, proporcao):\n    # seu código aqui\n    pass\n',
    'def dividir(dados, proporcao):\n    n = int(len(dados) * proporcao)\n    return [dados[:n], dados[n:]]\n',
    'dividir',
    [
      {
        argumentos: [[1, 2, 3, 4, 5], 0.6],
        esperado: [
          [1, 2, 3],
          [4, 5],
        ],
      },
      {
        argumentos: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 0.8],
        esperado: [
          [1, 2, 3, 4, 5, 6, 7, 8],
          [9, 10],
        ],
      },
      { argumentos: [[], 0.5], esperado: [[], []] },
      { argumentos: [[1, 2, 3], 1], esperado: [[1, 2, 3], []] },
      { argumentos: [[1, 2, 3], 0], esperado: [[], [1, 2, 3]] },
    ],
    ['n = int(len(dados) * proporcao).', 'Use fatias: dados[:n] e dados[n:].'],
    'Dividir sem embaralhar mantém a ordem, o que é necessário em séries temporais; com dados independentes você embaralharia antes.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Treino', 'Dados usados para o modelo aprender'],
        ['Teste', 'Dados guardados para avaliar no final'],
        ['Overfitting', 'Decorou o treino e generaliza mal'],
        ['Vazamento', 'Informação do teste entrando no treino'],
      ],
      'Vocabulário de avaliação.',
    ),
    completar(
      'Complete: o modelo é avaliado no conjunto de ___.',
      'avaliar no conjunto de ___',
      [{ aceitas: ['teste'], feedback: 'Avalia-se no conjunto de teste.' }],
      'Dados nunca vistos.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que não se deve avaliar um modelo apenas nos dados de treino.',
    modelo:
      'No treino o modelo pode ter apenas decorado os exemplos, inclusive o ruído. Avaliar em dados nunca vistos (teste) estima se ele generaliza. Uma grande diferença entre treino e teste indica overfitting.',
    rubrica: [
      'Disse que o modelo pode decorar o treino',
      'Citou dados nunca vistos para avaliar',
      'Relacionou a diferença entre treino e teste a overfitting',
    ],
  },
  resumo: [
    'Separe treino e teste.',
    'Avalie o teste uma única vez no final.',
    'Treino bom e teste ruim: overfitting.',
    'Cuidado com vazamento.',
  ],
  cards: [
    ['Para que serve o teste?', 'Estimar o desempenho com dados novos.'],
    ['O que é overfitting?', 'Decorar o treino.'],
    ['E underfitting?', 'Modelo simples demais.'],
    ['O que é k-fold?', 'Várias divisões treino/validação.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: avaliação de modelos.',
      'Estatística: amostras e generalização.',
      'Engenharia de Software: testes e regressão.',
    ],
    profissional:
      'Avaliação honesta evita prometer ao cliente um desempenho que o modelo não terá.',
  },
});
