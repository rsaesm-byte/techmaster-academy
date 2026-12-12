import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const mt05 = montar({
  id: 'matematica.m01.a05',
  titulo: 'Derivada e gradiente descendente',
  objetivo:
    'Entender a derivada como inclinação e usar o gradiente descendente para achar o mínimo de uma função, a ideia do treino de IA.',
  pre: ['matematica.m01.a01'],
  min: 40,
  diag: mc(
    'Você está num morro com neblina e quer chegar ao vale. Qual a estratégia?',
    'Dar um passo para o lado em que o chão desce',
    [
      ['Dar um passo para onde o chão sobe', 'Isso leva ao topo, não ao vale.'],
      ['Ficar parado', 'Sem se mover, você não chega ao vale.'],
    ],
    'Sinta a inclinação sob os pés.',
  ),
  simples: {
    titulo: 'Descer a ladeira aos poucos',
    texto:
      'A **derivada** diz o quão inclinada está uma função num ponto. Para f(x) = x², a derivada é 2x: em x = 4 a inclinação é 8 (sobe rápido).\n\n**Gradiente descendente:** para achar o menor valor de uma função, repita: calcule a inclinação, dê um passo no sentido contrário, de tamanho `taxa × inclinação`.\n\nA **taxa de aprendizagem** controla o tamanho do passo: pequena demais demora, grande demais passa do ponto.',
    essencial:
      'Derivada = inclinação; gradiente descendente = andar contra a inclinação até o vale.',
    guiado:
      'Algoritmo:\n1. Comece num x qualquer.\n2. Calcule a derivada d em x.\n3. Atualize: x = x − taxa × d.\n4. Repita por vários passos.',
    tecnico:
      'Para minimizar uma função de perda L(w), atualiza-se w ← w − η·∇L(w), em que η é a taxa de aprendizagem e ∇L é o vetor de derivadas parciais. Com η grande o processo diverge; com η pequena converge devagar. Redes neurais usam variantes (SGD, Adam) e calculam gradientes por retropropagação.',
  },
  analogia: {
    titulo: 'Descendo o morro no escuro',
    texto:
      'Você sente com o pé para que lado o chão desce e dá um passo. Passos pequenos demais cansam; passos enormes podem fazer você pular o vale e subir o outro lado.',
    limites: 'Funções reais têm muitos vales; o método pode parar num vale que não é o mais fundo.',
  },
  demo: {
    titulo: 'Descendo até o mínimo de (x − 3)²',
    instrucoes:
      'Execute e veja x chegar perto de 3. Troque a taxa para 1.1 e observe a divergência.',
    simulacao: {
      tipo: 'js',
      codigo:
        'let x = 0;\nconst taxa = 0.25;\nfor (let passo = 1; passo <= 6; passo++) {\n  const derivada = 2 * (x - 3);\n  x = x - taxa * derivada;\n  console.log("passo", passo, "x =", x.toFixed(4));\n}',
    },
  },
  tecnica: {
    titulo: 'Escolhendo a taxa',
    texto:
      '**Muito pequena:** converge, mas devagar.\n**Boa:** desce rápido e estabiliza.\n**Muito grande:** oscila ou diverge (o erro cresce).\nNa prática testa-se várias taxas e observa-se a curva do erro.',
  },
  diagrama: {
    titulo: 'Laço do gradiente descendente',
    nos: [
      { forma: 'inicio', texto: 'Valor inicial' },
      { forma: 'passo', texto: 'Calcula a derivada' },
      { forma: 'passo', texto: 'x = x − taxa × derivada' },
      { forma: 'decisao', texto: 'Já está perto do mínimo?' },
      { forma: 'fim', texto: 'Sim: terminou' },
    ],
    descricao: 'Se ainda não está perto do mínimo, volta ao cálculo da derivada.',
  },
  exemplo: {
    titulo: 'Um passo de treino',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'let peso = 0;\nconst alvo = 3;\nconst taxa = 0.5;\nconst erroGradiente = 2 * (peso - alvo);\npeso = peso - taxa * erroGradiente;\nconsole.log(peso);',
    },
    comentarios: [
      { linha: 1, texto: 'O "peso" do modelo começa em zero.' },
      { linha: 4, texto: 'Inclinação do erro (peso − alvo)².' },
      { linha: 5, texto: 'Anda contra a inclinação.' },
    ],
  },
  extra: {
    contexto:
      'Treinar uma IA é, no fundo, descer uma ladeira de erro milhões de vezes. O gradiente descendente é o motor desse processo.',
    fundamentos:
      '**Função de perda:** mede o erro do modelo; treinar é minimizá-la.\n\n**Derivada parcial:** inclinação em relação a um parâmetro, mantendo os outros fixos.\n\n**Gradiente:** vetor com todas as derivadas parciais; aponta para onde a função mais sobe.\n\n**Mínimo local:** vale que não é o mais fundo; um risco do método.',
    casos:
      '**Caso 1: regressão.** Ajustar uma reta aos dados minimizando o erro quadrático.\n\n**Caso 2: redes neurais.** Cada passo de treino ajusta milhões de pesos.\n\n**Caso 3: taxa mal escolhida.** O erro explode em vez de cair; sinal de taxa grande demais.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'let x = 4;\nconst taxa = 0.25;\nx = x - taxa * 2 * x;\nconsole.log(x);',
      ['2'],
      'A derivada de x² em 4 é 8; o passo é 0,25 × 8 = 2; 4 − 2 = 2.',
      [{ resposta: '4', feedback: 'O valor muda: x − taxa × derivada.' }],
      [],
      'javascript',
    ),
    mc(
      'Com a taxa de aprendizagem muito grande, o que costuma acontecer?',
      'Os passos pulam o mínimo e o erro pode crescer',
      [
        ['Converge mais rápido sempre', 'Passos grandes demais ultrapassam o vale.'],
        ['Nada muda', 'A taxa controla o tamanho do passo.'],
      ],
      'Pense em pular o vale e subir do outro lado.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'let x = 0;\nconst d = 2 * (x - 3);\nconsole.log(d);',
      ['-6'],
      'Em x = 0: 2 × (0 − 3) = −6. Negativo: a função desce para a direita.',
      [{ resposta: '6', feedback: 'O sinal importa: 0 − 3 é negativo.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que subtraímos a derivada (e não somamos)?',
      'Queremos descer, e a derivada aponta para onde a função sobe',
      [
        ['Por convenção, sem motivo', 'Há um motivo: a direção de descida.'],
        ['Para sempre dar zero', 'Não dá zero; chega perto dele no mínimo.'],
      ],
      'O gradiente aponta para a subida.',
    ),
  ],
  desafio: programaJs(
    'Escreva descer(x0, taxa, passos): aplica o gradiente descendente à função f(x) = (x − 3)², cuja derivada é 2·(x − 3), por `passos` vezes a partir de x0, e devolve o x final arredondado para 4 casas decimais (Math.round(x * 10000) / 10000).',
    'function descer(x0, taxa, passos) {\n  // seu código aqui\n}',
    'function descer(x0, taxa, passos) {\n  let x = x0;\n  for (let i = 0; i < passos; i++) {\n    x = x - taxa * 2 * (x - 3);\n  }\n  return Math.round(x * 10000) / 10000;\n}',
    'descer',
    [
      { argumentos: [0, 0.5, 1], esperado: 3 },
      { argumentos: [0, 0.25, 1], esperado: 1.5 },
      { argumentos: [0, 0.25, 2], esperado: 2.25 },
      { argumentos: [0, 0, 5], esperado: 0 },
    ],
    [
      'Comece com x = x0.',
      'Repita `passos` vezes: x = x − taxa × 2 × (x − 3).',
      'Arredonde só no final.',
    ],
    'Com taxa 0,5 chega ao mínimo em um passo porque a função é uma parábola perfeita; em geral são necessários muitos passos.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Derivada', 'Inclinação da função num ponto'],
        ['Taxa de aprendizagem', 'Tamanho do passo na descida'],
        ['Função de perda', 'Mede o erro do modelo'],
        ['Mínimo local', 'Vale que não é o mais fundo'],
      ],
      'Cada termo é uma peça do treino.',
    ),
    completar(
      'Complete: a atualização é x = x ___ taxa × derivada.',
      'x = x ___ taxa * derivada;',
      [
        {
          aceitas: ['-', 'menos', 'subtrai', '−'],
          feedback: 'Subtrai, para andar contra a inclinação.',
        },
      ],
      'Contra a subida.',
    ),
  ],
  explique: {
    enunciado: 'Explique com suas palavras como o gradiente descendente "treina" um modelo.',
    modelo:
      'O modelo tem uma função de erro. Em cada passo calcula-se a inclinação do erro em relação aos pesos e ajustam-se os pesos um pouco no sentido contrário, reduzindo o erro. Repetido muitas vezes, o erro cai e o modelo melhora. A taxa de aprendizagem controla o tamanho de cada ajuste.',
    rubrica: [
      'Falou da função de erro',
      'Explicou o passo contra a inclinação',
      'Citou a taxa de aprendizagem ou repetição',
    ],
  },
  resumo: [
    'Derivada: inclinação num ponto.',
    'Gradiente descendente: x = x − taxa × derivada.',
    'Taxa: pequena demais é lenta, grande demais diverge.',
    'Treino de IA é minimizar o erro assim.',
  ],
  cards: [
    ['O que é a derivada?', 'A inclinação da função num ponto.'],
    ['Fórmula do passo?', 'x = x − taxa × derivada.'],
    ['O que é taxa de aprendizagem?', 'O tamanho do passo.'],
    ['O que é função de perda?', 'Medida do erro do modelo.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: treino de redes neurais e regressão.',
      'Lógica: laços repetem o passo.',
      'Estruturas de Dados: o custo de cada passo depende do tamanho dos dados.',
    ],
    profissional:
      'Quem treina ou ajusta modelos monitora a curva de erro e ajusta a taxa de aprendizagem.',
  },
});
