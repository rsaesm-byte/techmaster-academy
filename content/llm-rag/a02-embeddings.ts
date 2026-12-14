import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const lr02 = montar({
  id: 'llm-rag.m01.a02',
  titulo: 'Embeddings e similaridade de significado',
  objetivo:
    'Entender embeddings como vetores que representam significado e usar a similaridade de cosseno para achar o texto mais próximo.',
  pre: ['llm-rag.m01.a01', 'matematica.m01.a03'],
  min: 45,
  diag: mc(
    'Para que serve um embedding?',
    'Representar um texto como números para comparar significados',
    [
      ['Comprimir arquivos', 'Não é compressão.'],
      ['Traduzir para outro idioma', 'Embedding não traduz.'],
    ],
    'Vetores de números.',
  ),
  simples: {
    titulo: 'Significado virou posição',
    texto:
      'Um **embedding** transforma um texto em uma lista de números (um **vetor**). Textos com significado parecido ficam com vetores apontando para direções parecidas. Para medir o quanto dois vetores se parecem, usamos a **similaridade de cosseno**: perto de 1 é muito parecido, perto de 0 é sem relação.\n\nÉ assim que uma busca "por significado" acha "carro" ao procurar "automóvel", mesmo sem as mesmas letras.',
    essencial: 'Embedding = texto virou vetor. Cosseno alto = significado parecido.',
    guiado:
      'Para achar o mais parecido:\n1. Gere o vetor da pergunta.\n2. Calcule o cosseno com o vetor de cada documento.\n3. Escolha o de maior cosseno.',
    tecnico:
      'O cosseno é o produto escalar dividido pelo produto das normas: cos(a,b) = a·b / (|a||b|). Ignora o tamanho e compara só a direção. Modelos de embedding reais geram centenas ou milhares de dimensões; aqui usamos vetores pequenos para ver a conta. Bancos vetoriais guardam milhões de vetores com índices aproximados para buscar rápido.',
  },
  analogia: {
    titulo: 'Mapa de ideias',
    texto:
      'Imagine um mapa onde ideias parecidas ficam perto. O embedding é a coordenada de cada texto nesse mapa, e a busca é achar o ponto mais próximo da sua pergunta.',
    limites: 'O mapa real tem centenas de dimensões, que não dá para desenhar.',
  },
  demo: {
    titulo: 'Cosseno de dois vetores',
    instrucoes: 'Execute e mude os vetores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const a = [1, 2, 0], b = [2, 4, 0], c = [0, 0, 3];\nconst dot = (x, y) => x.reduce((s, v, i) => s + v * y[i], 0);\nconst norma = (x) => Math.sqrt(dot(x, x));\nconst cos = (x, y) => dot(x, y) / (norma(x) * norma(y));\nconsole.log(cos(a, b).toFixed(2), cos(a, c).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Compare direção, não tamanho',
    texto:
      'O cosseno ignora o comprimento do vetor. Dois textos com o mesmo significado, um longo e um curto, continuam próximos.',
  },
  diagrama: {
    titulo: 'Busca por significado',
    nos: [
      { forma: 'inicio', texto: 'Pergunta vira vetor' },
      { forma: 'passo', texto: 'Calcular o cosseno com cada documento' },
      { forma: 'passo', texto: 'Ordenar do maior para o menor' },
      { forma: 'fim', texto: 'Devolver o mais parecido' },
    ],
    descricao: 'Os documentos já têm vetores guardados.',
  },
  exemplo: {
    titulo: 'Cosseno em Python',
    codigo: {
      linguagem: 'python',
      fonte:
        'def produto(a, b):\n    t = 0\n    for i in range(len(a)):\n        t = t + a[i] * b[i]\n    return t\n\nprint(produto([1, 2], [3, 4]))',
    },
    comentarios: [
      { linha: 1, texto: 'Produto escalar: multiplica posição a posição e soma.' },
      { linha: 5, texto: 'Resultado: 1*3 + 2*4 = 11.' },
    ],
  },
  extra: {
    contexto:
      'Embeddings são a base da busca semântica e do RAG: é como o sistema decide quais textos são relevantes para sua pergunta.',
    fundamentos:
      '**Vetor:** lista de números.\n\n**Embedding:** vetor que representa o significado.\n\n**Cosseno:** mede o ângulo entre vetores.\n\n**Busca semântica:** acha por significado.',
    casos:
      '**Caso 1: vetores de modelos diferentes.** Não são comparáveis.\n\n**Caso 2: vetor zero.** Divisão por zero.\n\n**Caso 3: acreditar em 1.0 como verdade.** Parecido não é correto.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'a = [1, 2]\nb = [3, 4]\nprint(a[0] * b[0] + a[1] * b[1])',
      ['11'],
      '1*3 + 2*4.',
      [{ resposta: '7', feedback: 'É 3 + 8 = 11.' }],
      [],
      'python',
    ),
    mc(
      'O que significa um cosseno próximo de 1?',
      'Os vetores apontam em direções parecidas',
      [
        ['Os textos são idênticos letra por letra', 'Pode ter palavras diferentes.'],
        ['Os textos não têm relação', 'Isso seria perto de 0.'],
      ],
      'Direção parecida.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'a = [1, 0]\nb = [0, 1]\nprint(a[0] * b[0] + a[1] * b[1])',
      ['0'],
      'Vetores perpendiculares têm produto 0.',
      [{ resposta: '1', feedback: '1*0 + 0*1 = 0.' }],
      [],
      'python',
    ),
    mc(
      'Por que usar o cosseno e não só a distância?',
      'Ele compara a direção e ignora o tamanho do vetor',
      [
        ['Porque é mais fácil de digitar', 'Não é esse o motivo.'],
        ['Porque a distância não existe', 'Existe, mas mede outra coisa.'],
      ],
      'Direção importa mais.',
    ),
  ],
  desafio: programaPy(
    'Escreva mais_parecido(consulta, docs): consulta é um vetor (lista de números); docs é um dicionário {nome: vetor}. Calcule a similaridade de cosseno (produto escalar dividido pelo produto das normas, onde a norma é a raiz quadrada da soma dos quadrados, use ** 0.5) e devolva o nome do documento com maior cosseno. Em caso de empate, devolva o primeiro nome em ordem alfabética.',
    'def mais_parecido(consulta, docs):\n    # seu código aqui\n    pass\n',
    'def mais_parecido(consulta, docs):\n    melhor = None\n    melhor_nota = -2\n    for nome in sorted(docs):\n        v = docs[nome]\n        dot = 0\n        na = 0\n        nb = 0\n        for i in range(len(v)):\n            dot = dot + consulta[i] * v[i]\n            na = na + consulta[i] ** 2\n            nb = nb + v[i] ** 2\n        nota = dot / ((na ** 0.5) * (nb ** 0.5))\n        if nota > melhor_nota:\n            melhor_nota = nota\n            melhor = nome\n    return melhor\n',
    'mais_parecido',
    [
      { argumentos: [[1, 0], { gato: [0.9, 0.1], carro: [0.1, 0.9] }], esperado: 'gato' },
      { argumentos: [[0, 1], { gato: [0.9, 0.1], carro: [0.1, 0.9] }], esperado: 'carro' },
      { argumentos: [[1, 1], { a: [2, 2], b: [1, 0] }], esperado: 'a' },
      { argumentos: [[2, 4], { x: [1, 2], y: [4, 2] }], esperado: 'x' },
      { argumentos: [[1, 2, 0], { p: [0, 0, 5], q: [3, 6, 0], r: [1, 0, 0] }], esperado: 'q' },
    ],
    [
      'Percorra os nomes com sorted(docs).',
      'Calcule produto escalar e as duas somas de quadrados no mesmo laço.',
      'Só troque o melhor quando a nota for estritamente maior (assim o empate fica com o primeiro).',
    ],
    'Bancos vetoriais fazem essa mesma comparação, com índices que evitam comparar a consulta com todos os documentos.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Embedding', 'Vetor que representa o significado'],
        ['Cosseno', 'Mede a direção parecida'],
        ['Busca semântica', 'Acha por significado'],
        ['Banco vetorial', 'Guarda vetores para buscar rápido'],
      ],
      'Busca por significado.',
    ),
    completar(
      'Complete: a norma de um vetor.',
      'norma = soma_dos_quadrados ___ 0.5',
      [{ aceitas: ['**'], feedback: 'Elevar a 0,5 é a raiz quadrada.' }],
      'Potência.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que uma busca por embeddings acha "automóvel" ao procurar "carro".',
    modelo:
      'Os embeddings representam o significado como vetores: palavras e frases de sentido parecido ficam próximas. A busca compara o vetor da pergunta com os dos textos usando o cosseno, então acha o parecido mesmo sem as mesmas letras.',
    rubrica: [
      'Disse que embeddings representam significado',
      'Disse que significados parecidos ficam próximos',
      'Citou a comparação por cosseno',
    ],
  },
  resumo: [
    'Embedding é texto virando vetor.',
    'Cosseno mede a direção parecida.',
    'Busca semântica acha por significado.',
    'Parecido não garante correto.',
  ],
  cards: [
    ['O que é um embedding?', 'Vetor que representa o significado.'],
    ['O que mede o cosseno?', 'A semelhança de direção.'],
    ['Cosseno perto de 0?', 'Sem relação.'],
    ['O que é busca semântica?', 'Busca por significado, não por letras.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: vetores e produto escalar.',
      'Machine Learning: representações.',
      'Banco de Dados: índices.',
    ],
    profissional: 'Embeddings sustentam busca, recomendação e RAG em produtos reais.',
  },
});
