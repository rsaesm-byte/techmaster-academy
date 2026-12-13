import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const mt01 = montar({
  id: 'matematica.m01.a01',
  titulo: 'Estatística descritiva: média, mediana e desvio',
  objetivo:
    'Resumir uma lista de números com média, mediana e desvio padrão e saber quando cada um engana.',
  pre: ['logica.m01.a03'],
  min: 30,
  diag: mc(
    'Cinco pessoas ganham 2, 2, 3, 3 e 90 mil. Qual medida descreve melhor o salário "típico"?',
    'A mediana (3 mil)',
    [
      ['A média (20 mil)', 'Um valor extremo puxa a média para longe do que é típico.'],
      ['O maior valor (90 mil)', 'O máximo não representa o grupo.'],
    ],
    'Pense no valor que fica no meio da lista ordenada.',
  ),
  simples: {
    titulo: 'Resumir muitos números em poucos',
    texto:
      '**Média:** soma de tudo dividida pela quantidade.\n\n**Mediana:** o valor do meio da lista ordenada (se a quantidade for par, a média dos dois do meio).\n\n**Desvio padrão:** quanto os valores costumam se afastar da média. Pequeno = valores parecidos; grande = valores espalhados.',
    essencial:
      'Média resume o centro, mediana resiste a valores extremos, desvio mostra o espalhamento.',
    guiado:
      'Para calcular o desvio padrão:\n1. Ache a média.\n2. Para cada valor, calcule (valor − média)².\n3. Tire a média desses quadrados (variância).\n4. Tire a raiz quadrada.',
    tecnico:
      'Variância populacional: σ² = Σ(xᵢ − μ)² / n. Para amostras usa-se n − 1 (correção de Bessel). A mediana é robusta a outliers; a média não. Em dados assimétricos (renda, tempo de resposta) a mediana e os percentis descrevem melhor que a média.',
  },
  analogia: {
    titulo: 'Altura numa sala de aula',
    texto:
      'A média é a "altura típica" da sala. A mediana é a altura de quem está no meio da fila ordenada por altura. O desvio diz se todos têm quase a mesma altura ou se há crianças e adultos misturados. Se um jogador de basquete entra, a média sobe; a mediana quase não muda.',
    limites:
      'Os números de uma sala são poucos; em dados reais a forma da distribuição importa muito.',
  },
  demo: {
    titulo: 'Média, mediana e desvio',
    instrucoes: 'Execute e depois troque o 90 por 3: veja a média cair e a mediana ficar igual.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const v = [2, 2, 3, 3, 90];\nconst media = v.reduce((s, x) => s + x, 0) / v.length;\nconst ord = [...v].sort((a, b) => a - b);\nconst mediana = ord[Math.floor(ord.length / 2)];\nconst variancia = v.reduce((s, x) => s + (x - media) ** 2, 0) / v.length;\nconsole.log("média:", media);\nconsole.log("mediana:", mediana);\nconsole.log("desvio:", Math.sqrt(variancia).toFixed(2));',
    },
  },
  tecnica: {
    titulo: 'Qual medida usar',
    texto:
      '**Dados simétricos e sem extremos:** média e desvio.\n**Valores extremos (outliers) ou assimetria:** mediana e percentis.\n**Sempre:** olhe a quantidade de dados e um gráfico antes de confiar em um único número.',
  },
  diagrama: {
    titulo: 'Passos do desvio padrão',
    nos: [
      { forma: 'inicio', texto: 'Lista de valores' },
      { forma: 'passo', texto: 'Média' },
      { forma: 'passo', texto: 'Quadrado das diferenças' },
      { forma: 'passo', texto: 'Média dos quadrados (variância)' },
      { forma: 'fim', texto: 'Raiz: desvio padrão' },
    ],
    descricao:
      'O quadrado evita que diferenças positivas e negativas se cancelem; a raiz devolve a unidade original.',
  },
  exemplo: {
    titulo: 'Tempo de resposta de um sistema',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const ms = [120, 130, 125, 118, 2400];\nconst media = ms.reduce((s, x) => s + x, 0) / ms.length;\nconst ord = [...ms].sort((a, b) => a - b);\nconst mediana = ord[Math.floor(ord.length / 2)];\nconsole.log(media, mediana);',
    },
    comentarios: [
      { linha: 2, texto: 'Soma e divide pela quantidade.' },
      { linha: 3, texto: 'Cópia ordenada: sort altera o array, por isso copiamos.' },
      { linha: 4, texto: 'Valor do meio: não sofre com o 2400.' },
    ],
  },
  extra: {
    contexto:
      'Antes de qualquer modelo de IA existe a pergunta "como são os meus dados?". Média, mediana e desvio respondem isso em segundos.',
    fundamentos:
      '**Moda:** valor mais frequente.\n\n**Percentis:** o P95 de tempo de resposta é o valor abaixo do qual ficam 95% das medições.\n\n**Outlier:** valor muito afastado do resto; pode ser erro ou fato raro importante.\n\n**População × amostra:** dividir por n ou por n − 1 muda o desvio.',
    casos:
      '**Caso 1: suporte.** Tempo médio de atendimento de 40 min esconde que a maioria resolve em 10 e poucos chamados levam dias.\n\n**Caso 2: salários.** A mediana reflete melhor o salário típico.\n\n**Caso 3: normalização.** Muitos modelos subtraem a média e dividem pelo desvio antes de treinar.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const v = [2, 4, 4, 4, 5, 5, 7, 9];\nconst soma = v.reduce((s, x) => s + x, 0);\nconsole.log(soma / v.length);',
      ['5'],
      'A soma é 40 e são 8 valores: 40 / 8 = 5.',
      [{ resposta: '4', feedback: '4 é a moda (o valor que mais se repete), não a média.' }],
      [],
      'javascript',
    ),
    mc(
      'Um valor extremo entra na lista. O que acontece?',
      'A média muda bastante; a mediana muda pouco',
      [
        ['As duas ficam iguais', 'A média é sensível a extremos.'],
        ['A mediana muda mais que a média', 'É o contrário: a mediana é robusta.'],
      ],
      'Compare a média e a mediana no exemplo dos salários.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const v = [10, 20, 30];\nconst m = v.reduce((s, x) => s + x, 0) / v.length;\nconsole.log(v.map((x) => x - m)[0]);',
      ['-10'],
      'A média é 20; o primeiro valor, 10, fica 10 − 20 = −10, ou seja, 10 abaixo da média.',
      [{ resposta: '10', feedback: 'A diferença é valor − média, então fica negativa.' }],
      [],
      'javascript',
    ),
    mc(
      'Dois grupos têm a mesma média, mas desvios 1 e 20. O que isso diz?',
      'O segundo grupo é muito mais espalhado',
      [
        ['Os dois grupos são iguais', 'A média igual não significa dados parecidos.'],
        ['O primeiro grupo tem mais dados', 'O desvio não mede a quantidade.'],
      ],
      'O desvio mede espalhamento.',
    ),
  ],
  desafio: programaJs(
    'Escreva mediana(lista): devolve a mediana de uma lista de números (sem alterar a lista original). Se a quantidade for par, é a média dos dois valores do meio.',
    'function mediana(lista) {\n  // seu código aqui\n}',
    'function mediana(lista) {\n  const ord = [...lista].sort((a, b) => a - b);\n  const m = Math.floor(ord.length / 2);\n  return ord.length % 2 === 1 ? ord[m] : (ord[m - 1] + ord[m]) / 2;\n}',
    'mediana',
    [
      { argumentos: [[3, 1, 2]], esperado: 2 },
      { argumentos: [[4, 1, 3, 2]], esperado: 2.5 },
      { argumentos: [[5]], esperado: 5 },
      { argumentos: [[10, 1, 100]], esperado: 10 },
    ],
    [
      'Copie e ordene numericamente: sort((a, b) => a - b).',
      'Se o tamanho é ímpar, pegue o item do meio.',
      'Se é par, some os dois do meio e divida por 2.',
    ],
    'O sort sem comparador ordena como texto: [10, 9] ficaria errado. O comparador numérico é essencial.',
  ),
  rec: [
    associar(
      'Associe a medida ao que ela mostra.',
      [
        ['Média', 'Centro dos valores, sensível a extremos'],
        ['Mediana', 'Valor do meio, resistente a extremos'],
        ['Desvio padrão', 'Espalhamento em torno da média'],
        ['Outlier', 'Valor muito afastado dos demais'],
      ],
      'Cada medida responde a uma pergunta diferente.',
    ),
    completar(
      'Complete: a variância é a média dos ___ das diferenças em relação à média.',
      'variância = média((x − m) ___)',
      [
        {
          aceitas: ['quadrados', 'quadrado', '2', '²'],
          feedback: 'O quadrado impede que positivos e negativos se anulem.',
        },
      ],
      'Elevamos ao quadrado.',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que a mediana pode descrever melhor o "típico" que a média e dê um exemplo.',
    modelo:
      'A média é puxada por valores extremos; a mediana é o valor do meio e quase não muda com eles. Em salários ou tempos de resposta, alguns valores muito grandes distorcem a média, e a mediana mostra o que a maioria vive.',
    rubrica: ['Explicou a sensibilidade da média', 'Explicou a mediana', 'Deu um exemplo concreto'],
  },
  resumo: [
    'Média: soma dividida pela quantidade.',
    'Mediana: valor do meio da lista ordenada.',
    'Desvio padrão: espalhamento em torno da média.',
    'Olhe os dados antes de confiar em um número só.',
  ],
  cards: [
    ['O que é a mediana?', 'O valor do meio da lista ordenada.'],
    ['Quando preferir a mediana?', 'Quando há outliers ou assimetria.'],
    ['O que mede o desvio padrão?', 'Quanto os valores se espalham em torno da média.'],
    ['O que é outlier?', 'Valor muito afastado dos demais.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: normalizar dados antes de treinar usa média e desvio.',
      'Infra e Suporte: SLAs e tempos de atendimento usam mediana e percentis.',
      'Bancos de Dados: AVG e funções de agregação calculam estas medidas.',
    ],
    profissional:
      'Analistas de dados e engenheiros de confiabilidade (SRE) reportam mediana e P95 em vez de só a média.',
  },
});
