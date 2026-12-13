import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ml05 = montar({
  id: 'ml-python.m01.a05',
  titulo: 'Agrupamento (k-means): aprender sem rótulos',
  objetivo:
    'Entender o aprendizado não supervisionado e o algoritmo k-means: atribuir pontos aos centros e recalcular os centros.',
  pre: ['ml-python.m01.a04'],
  min: 40,
  diag: mc(
    'O que diferencia o aprendizado não supervisionado do supervisionado?',
    'Os dados não têm rótulos (resposta) conhecidos',
    [
      ['Usa menos matemática', 'Não é essa a diferença.'],
      ['Só funciona com imagens', 'Funciona com vários tipos de dados.'],
    ],
    'Sem "gabarito".',
  ),
  simples: {
    titulo: 'Achar grupos sozinho',
    texto:
      'No **k-means**, você escolhe quantos grupos quer (k) e o algoritmo os descobre. Ele repete dois passos: **(1)** cada ponto vai para o centro mais próximo; **(2)** cada centro vira a média dos pontos do seu grupo. Quando os centros param de mudar, terminou.\n\nÉ útil para segmentar clientes, organizar documentos e resumir grandes conjuntos.',
    essencial: 'Atribuir ao centro mais próximo; recalcular os centros como médias; repetir.',
    guiado:
      'Uma rodada:\n1. Para cada ponto, ache o centro mais próximo.\n2. Junte os pontos de cada centro.\n3. Novo centro = média do grupo.\n4. Se um grupo ficar vazio, mantenha o centro antigo.',
    tecnico:
      'O k-means minimiza a soma das distâncias quadráticas aos centros (inércia), mas converge para um mínimo local que depende da inicialização; k-means++ melhora o sorteio inicial. Exige escolher k (método do cotovelo, silhueta), é sensível a escalas (padronize as variáveis) e assume grupos aproximadamente esféricos. A distância usual é a euclidiana.',
  },
  analogia: {
    titulo: 'Pontos de encontro',
    texto:
      'Imagine escolher k pontos de encontro para uma cidade: cada pessoa vai ao mais próximo, e depois você move cada ponto para o centro das pessoas que o escolheram. Repetindo, os pontos se acomodam.',
    limites: 'Mudar os pontos iniciais pode levar a arranjos diferentes.',
  },
  demo: {
    titulo: 'Uma rodada de k-means',
    instrucoes: 'Execute e troque os centros iniciais.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const pts = [1, 2, 10, 11], cs = [0, 5];\nconst grupos = cs.map(() => []);\npts.forEach((p) => {\n  let m = 0;\n  cs.forEach((c, i) => { if (Math.abs(p - c) < Math.abs(p - cs[m])) m = i; });\n  grupos[m].push(p);\n});\nconsole.log(grupos.map((g) => g.reduce((a, b) => a + b, 0) / g.length));',
    },
  },
  tecnica: {
    titulo: 'Padronizar antes de agrupar',
    texto:
      'Se uma variável vai de 0 a 1 e outra de 0 a 100000, a distância ignora a primeira. Normalize antes e teste diferentes valores de k.',
  },
  diagrama: {
    titulo: 'Laço do k-means',
    nos: [
      { forma: 'inicio', texto: 'Escolher k centros iniciais' },
      { forma: 'passo', texto: 'Atribuir cada ponto ao centro mais próximo' },
      { forma: 'passo', texto: 'Recalcular cada centro como a média do grupo' },
      { forma: 'fim', texto: 'Repetir até estabilizar' },
    ],
    descricao: 'Dois passos que se alternam.',
  },
  exemplo: {
    titulo: 'Centro mais próximo',
    codigo: {
      linguagem: 'python',
      fonte: 'cs = [0, 10]\np = 7\nd = [abs(p - c) for c in cs]\nprint(d.index(min(d)))',
    },
    comentarios: [
      { linha: 3, texto: 'Distância do ponto a cada centro.' },
      { linha: 4, texto: 'Imprime 1: o centro 10 está mais perto.' },
    ],
  },
  extra: {
    contexto:
      'Agrupamento é a base de segmentação de clientes, detecção de anomalias e compressão de imagens por cores.',
    fundamentos:
      '**k:** número de grupos.\n\n**Centroide:** média do grupo.\n\n**Inércia:** soma das distâncias quadráticas aos centros.\n\n**Não supervisionado:** sem rótulos.\n\n**Escala:** unidades diferentes distorcem a distância.',
    casos:
      '**Caso 1: grupo vazio.** Nenhum ponto escolhe um centro.\n\n**Caso 2: empate.** Um ponto equidistante de dois centros.\n\n**Caso 3: k errado.** Grupos misturados ou fragmentados.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'g = [1, 2, 3]\nprint(sum(g) / len(g))',
      ['2.0'],
      'Média do grupo = novo centro.',
      [{ resposta: '6.0', feedback: '6 é a soma.' }],
      [],
      'python',
    ),
    mc(
      'O que o segundo passo do k-means faz?',
      'Recalcula cada centro como a média do seu grupo',
      [
        ['Sorteia novos pontos', 'Os pontos são os dados, não mudam.'],
        ['Remove o centro mais distante', 'Nenhum centro é removido.'],
      ],
      'Centro = média.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'cs = [2, 8]\np = 4\nprint(abs(p - cs[0]) < abs(p - cs[1]))',
      ['True'],
      '|4-2| = 2 e |4-8| = 4.',
      [{ resposta: 'False', feedback: 'O centro 2 está mais perto.' }],
      [],
      'python',
    ),
    mc(
      'Por que padronizar as variáveis antes do k-means?',
      'Para que nenhuma variável domine a distância pela escala',
      [
        ['Para tornar os dados menores no disco', 'Não é sobre armazenamento.'],
        ['Para criar rótulos', 'O algoritmo não usa rótulos.'],
      ],
      'Distância depende da escala.',
    ),
  ],
  desafio: programaPy(
    'Escreva atualizar_centros(pontos, centros): para pontos e centros em uma dimensão, atribua cada ponto ao centro mais próximo (distância abs; em empate, o de menor índice) e devolva a lista dos novos centros, cada um a média (round(x, 2)) dos pontos do seu grupo. Se um grupo ficar vazio, mantenha o centro antigo.',
    'def atualizar_centros(pontos, centros):\n    # seu código aqui\n    pass\n',
    'def atualizar_centros(pontos, centros):\n    grupos = [[] for c in centros]\n    for p in pontos:\n        melhor = 0\n        for i in range(len(centros)):\n            if abs(p - centros[i]) < abs(p - centros[melhor]):\n                melhor = i\n        grupos[melhor].append(p)\n    novos = []\n    for i in range(len(centros)):\n        if len(grupos[i]) == 0:\n            novos.append(centros[i])\n        else:\n            novos.append(round(sum(grupos[i]) / len(grupos[i]), 2))\n    return novos\n',
    'atualizar_centros',
    [
      {
        argumentos: [
          [1, 2, 10, 11],
          [0, 5],
        ],
        esperado: [1.5, 10.5],
      },
      {
        argumentos: [
          [1, 2, 3],
          [0, 100],
        ],
        esperado: [2.0, 100],
      },
      {
        argumentos: [
          [5, 5],
          [5, 5],
        ],
        esperado: [5.0, 5],
      },
      {
        argumentos: [
          [1, 4, 6, 9],
          [2, 8],
        ],
        esperado: [2.5, 7.5],
      },
      { argumentos: [[], [3, 4]], esperado: [3, 4] },
    ],
    [
      'Crie uma lista de grupos, uma por centro.',
      'Para cada ponto ache o índice do centro de menor distância.',
      'Calcule a média só dos grupos não vazios.',
    ],
    'Essa é exatamente uma iteração do k-means: repetir a função até os centros pararem de mudar é o algoritmo completo.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['k', 'Número de grupos desejados'],
        ['Centroide', 'Média dos pontos de um grupo'],
        ['Inércia', 'Soma das distâncias quadráticas aos centros'],
        ['Não supervisionado', 'Aprender sem rótulos'],
      ],
      'Vocabulário de agrupamento.',
    ),
    completar(
      'Complete: o novo centro é a ___ dos pontos do grupo.',
      'novo_centro = ___(grupo) / len(grupo)',
      [{ aceitas: ['sum'], feedback: 'A média é a soma dividida pela quantidade.' }],
      'Soma / quantidade.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique os dois passos que o k-means repete e por que a escolha de k e a padronização importam.',
    modelo:
      'O k-means atribui cada ponto ao centro mais próximo e depois recalcula cada centro como a média do seu grupo, repetindo até estabilizar. O valor de k define quantos grupos existem e a padronização evita que variáveis com escalas grandes dominem a distância.',
    rubrica: [
      'Descreveu atribuição e recálculo de centros',
      'Mencionou a escolha de k',
      'Mencionou a escala das variáveis',
    ],
  },
  resumo: [
    'k-means alterna atribuir e recalcular.',
    'Centro = média do grupo.',
    'Escolha k e padronize as escalas.',
    'Resultado depende dos centros iniciais.',
  ],
  cards: [
    ['O que é k?', 'Número de grupos.'],
    ['Passo 1?', 'Atribuir ao centro mais próximo.'],
    ['Passo 2?', 'Recalcular centros como médias.'],
    ['Por que padronizar?', 'Evitar que uma escala domine.'],
  ],
  conexoes: {
    disciplinas: [
      'Python para Dados: arrays e médias.',
      'Inteligência Artificial: aprendizado não supervisionado.',
      'Marketing e negócios: segmentação.',
    ],
    profissional: 'Segmentar clientes sem rótulos prévios é um uso clássico de agrupamento.',
  },
});
