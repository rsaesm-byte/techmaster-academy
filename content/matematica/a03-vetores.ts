import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const mt03 = montar({
  id: 'matematica.m01.a03',
  titulo: 'Vetores e similaridade do cosseno',
  objetivo:
    'Representar coisas como listas de números e medir o quanto duas se parecem com o produto escalar e o cosseno.',
  pre: ['matematica.m01.a01'],
  min: 35,
  diag: mc(
    'Qual lista de números melhor descreve um ponto em um mapa 2D?',
    '[x, y]',
    [
      ['[x]', 'Falta a segunda coordenada.'],
      ['"x e y"', 'Texto não permite fazer contas com facilidade.'],
    ],
    'Um ponto no plano precisa de duas coordenadas.',
  ),
  simples: {
    titulo: 'Coisas viram listas de números',
    texto:
      'Um **vetor** é uma lista de números. Pode ser um ponto ([3, 4]), uma pessoa ([idade, altura, peso]) ou o significado de uma palavra (centenas de números).\n\n**Produto escalar:** multiplica posição por posição e soma. Se os vetores "apontam para o mesmo lado", dá grande.\n\n**Similaridade do cosseno:** produto escalar dividido pelos comprimentos. Vai de −1 a 1: 1 = mesma direção, 0 = sem relação, −1 = opostos.',
    essencial: 'Vetor é lista de números; cosseno mede se dois vetores apontam para o mesmo lado.',
    guiado:
      'Para o cosseno entre a e b:\n1. Produto escalar: some a[i] × b[i].\n2. Comprimento de a: raiz da soma dos quadrados.\n3. Comprimento de b: idem.\n4. Divida o produto escalar pelo produto dos comprimentos.',
    tecnico:
      'cos θ = (a·b) / (‖a‖ ‖b‖). Ignora a magnitude e compara só a direção, útil quando o tamanho não importa (documento longo × curto). Embeddings de texto são vetores de centenas ou milhares de dimensões; buscas semânticas e RAG usam cosseno para achar os mais próximos.',
  },
  analogia: {
    titulo: 'Setas num mapa',
    texto:
      'Cada vetor é uma seta saindo da origem. Duas setas quase paralelas "falam da mesma direção" (cosseno perto de 1). Setas em ângulo reto não têm relação (0). Setas contrárias são opostas (−1).',
    limites: 'Em 300 dimensões não dá para visualizar, mas a conta é a mesma.',
  },
  demo: {
    titulo: 'Produto escalar e cosseno',
    instrucoes:
      'Execute e troque o vetor b por [2, 4] (mesma direção de a, dobrado): o cosseno continua 1.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const a = [1, 2];\nconst b = [3, 1];\nconst dot = a.reduce((s, x, i) => s + x * b[i], 0);\nconst norma = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));\nconsole.log("produto escalar:", dot);\nconsole.log("cosseno:", (dot / (norma(a) * norma(b))).toFixed(4));',
    },
  },
  tecnica: {
    titulo: 'Quando o cosseno ajuda',
    texto:
      '**Busca semântica:** compara o embedding da pergunta com o dos documentos.\n**Recomendação:** perfis de gosto parecidos têm cosseno alto.\n**Cuidado:** o cosseno mede direção, não "verdade": textos parecidos podem dizer coisas opostas.',
  },
  diagrama: {
    titulo: 'Do texto ao cosseno',
    nos: [
      { forma: 'inicio', texto: 'Texto ou item' },
      { forma: 'passo', texto: 'Vira vetor (embedding)' },
      { forma: 'passo', texto: 'Produto escalar e comprimentos' },
      { forma: 'fim', texto: 'Cosseno: quão parecidos' },
    ],
    descricao: 'Transformar tudo em vetor permite medir semelhança com contas simples.',
  },
  exemplo: {
    titulo: 'Gosto de filmes',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const ana = [5, 1, 0];\nconst bia = [4, 2, 0];\nconst dot = ana.reduce((s, x, i) => s + x * bia[i], 0);\nconsole.log(dot);',
    },
    comentarios: [
      { linha: 1, texto: 'Notas de Ana para ação, comédia e terror.' },
      { linha: 2, texto: 'Notas de Bia para os mesmos gêneros.' },
      { linha: 3, texto: 'Multiplica posição por posição e soma.' },
    ],
  },
  extra: {
    contexto:
      'Quando a IA "entende" que duas frases se parecem, por baixo há vetores e uma conta como esta.',
    fundamentos:
      '**Dimensão:** quantos números tem o vetor.\n\n**Norma:** o comprimento do vetor.\n\n**Distância euclidiana:** alternativa ao cosseno, mede o quão longe estão os pontos.\n\n**Embedding:** vetor aprendido que coloca itens parecidos perto uns dos outros.',
    casos:
      '**Caso 1: busca semântica.** Achar o manual certo pelo sentido, não pela palavra exata.\n\n**Caso 2: RAG.** Antes de responder, o sistema recupera trechos com cosseno alto.\n\n**Caso 3: recomendação.** "Quem gostou disto também gostou daquilo".',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const a = [1, 2, 3];\nconst b = [4, 5, 6];\nconsole.log(a.reduce((s, x, i) => s + x * b[i], 0));',
      ['32'],
      '1×4 + 2×5 + 3×6 = 4 + 10 + 18 = 32.',
      [{ resposta: '15', feedback: '15 é a soma de b; falta multiplicar posição por posição.' }],
      [],
      'javascript',
    ),
    mc(
      'Dois vetores formam ângulo reto (sem relação). Qual o cosseno?',
      '0',
      [
        ['1', 'Esse é o caso de mesma direção.'],
        ['−1', 'Esse é o caso de direções opostas.'],
      ],
      'Sem relação significa nem a favor nem contra.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const v = [3, 4];\nconsole.log(Math.sqrt(v[0] * v[0] + v[1] * v[1]));',
      ['5'],
      'É o comprimento do vetor: a raiz de 9 + 16 = 25 é 5.',
      [{ resposta: '7', feedback: '7 é a soma simples; o comprimento usa quadrados e raiz.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que usar o cosseno em vez do tamanho bruto para comparar documentos?',
      'Ele compara a direção e ignora se um documento é maior que o outro',
      [
        ['Porque é mais rápido de digitar', 'O motivo é matemático, não de digitação.'],
        ['Porque sempre dá 1', 'Só dá 1 quando a direção é a mesma.'],
      ],
      'Um texto repetido duas vezes tem o dobro do tamanho, mas a mesma direção.',
    ),
  ],
  desafio: programaJs(
    'Escreva cosseno(a, b): devolve a similaridade do cosseno entre dois vetores de mesmo tamanho, arredondada para 4 casas decimais (Math.round(x * 10000) / 10000).',
    'function cosseno(a, b) {\n  // seu código aqui\n}',
    'function cosseno(a, b) {\n  const dot = a.reduce((s, x, i) => s + x * b[i], 0);\n  const n = (v) => Math.sqrt(v.reduce((s, x) => s + x * x, 0));\n  return Math.round((dot / (n(a) * n(b))) * 10000) / 10000;\n}',
    'cosseno',
    [
      {
        argumentos: [
          [1, 0],
          [0, 1],
        ],
        esperado: 0,
      },
      {
        argumentos: [
          [1, 2],
          [2, 4],
        ],
        esperado: 1,
      },
      {
        argumentos: [
          [1, 0],
          [1, 1],
        ],
        esperado: 0.7071,
      },
      {
        argumentos: [
          [3, 4],
          [3, 4],
        ],
        esperado: 1,
      },
    ],
    [
      'Produto escalar: some a[i] × b[i].',
      'Norma: raiz da soma dos quadrados.',
      'Cosseno = produto escalar ÷ (norma de a × norma de b).',
    ],
    'Dobrar um vetor não muda o cosseno: ele mede só a direção.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Vetor', 'Lista de números'],
        ['Produto escalar', 'Soma de multiplicações posição a posição'],
        ['Cosseno', 'Semelhança de direção entre vetores'],
        ['Embedding', 'Vetor que representa o significado de um item'],
      ],
      'Todos giram em torno de listas de números.',
    ),
    completar(
      'Complete: o produto escalar soma a[i] ___ b[i].',
      'soma += a[i] ___ b[i];',
      [
        {
          aceitas: ['*', 'x', '×', 'vezes', 'multiplicado por'],
          feedback: 'São multiplicações posição por posição.',
        },
      ],
      'Multiplica e soma.',
    ),
  ],
  explique: {
    enunciado: 'Explique como a similaridade do cosseno ajuda uma busca semântica.',
    modelo:
      'Cada texto vira um vetor (embedding). A pergunta também. O cosseno mede o quanto as direções coincidem; os textos com cosseno mais alto são os mais parecidos em significado, mesmo sem repetir as mesmas palavras.',
    rubrica: [
      'Falou de vetores ou embeddings',
      'Explicou que o cosseno mede semelhança',
      'Ligou à busca por significado',
    ],
  },
  resumo: [
    'Vetor: lista de números.',
    'Produto escalar: multiplica e soma.',
    'Cosseno: direção, de −1 a 1.',
    'Embeddings usam vetores para representar significado.',
  ],
  cards: [
    ['O que é um vetor?', 'Uma lista de números.'],
    ['O que mede o cosseno?', 'O quanto dois vetores apontam para a mesma direção.'],
    ['Cosseno 1 significa?', 'Mesma direção.'],
    ['O que é embedding?', 'Vetor que representa o significado de algo.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: embeddings, busca semântica e RAG.',
      'Prompt: recuperar contexto antes de perguntar ao modelo.',
      'Estruturas de Dados: o vetor é um array.',
    ],
    profissional:
      'Equipes que montam chatbots com documentos da empresa usam cosseno para achar os trechos certos.',
  },
});
