import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ad03 = montar({
  id: 'analise-dados.m01.a03',
  titulo: 'Resumir com média, mediana e outliers',
  objetivo:
    'Calcular média e mediana, entender quando cada uma engana e detectar valores atípicos pelo intervalo interquartil.',
  pre: ['analise-dados.m01.a02', 'matematica.m01.a01'],
  min: 35,
  diag: mc(
    'Em uma lista de salários com um valor altíssimo, qual medida representa melhor o "típico"?',
    'A mediana',
    [
      ['A média', 'Um valor extremo puxa a média.'],
      ['A soma', 'A soma não descreve o típico.'],
    ],
    'Qual medida é pouco afetada por extremos?',
  ),
  simples: {
    titulo: 'Um número que resume muitos',
    texto:
      'A **média** soma tudo e divide pela quantidade. A **mediana** é o valor do meio da lista ordenada. Se os dados têm **valores extremos** (outliers), a média é puxada para eles e a mediana continua representando o típico.\n\nPara achar outliers usa-se o **intervalo interquartil (IQR)**: Q1 é a mediana da metade inferior, Q3 a da metade superior e IQR = Q3 − Q1. Valores abaixo de Q1 − 1,5·IQR ou acima de Q3 + 1,5·IQR são considerados atípicos.',
    essencial:
      'Média é sensível a extremos, mediana não. O IQR aponta valores atípicos, que merecem investigação antes de serem apagados.',
    guiado:
      'Para uma lista:\n1. Ordene.\n2. Calcule média e mediana e compare.\n3. Ache Q1 e Q3 e o IQR.\n4. Marque o que ficou fora dos limites.\n5. Investigue cada atípico: erro de digitação ou caso real?',
    tecnico:
      'Existem vários métodos para calcular quartis (interpolação linear, inclusão ou não da mediana nas metades). Aqui usamos o método das metades: com n ímpar, a mediana fica fora das duas metades. Medidas de dispersão complementam: amplitude, variância e desvio padrão. Outliers podem ser erros, mas também podem ser o achado mais importante da análise, como uma fraude.',
  },
  analogia: {
    titulo: 'A fila de um restaurante',
    texto:
      'Se dez pessoas esperam 5 minutos e uma espera 2 horas, o tempo médio parece alto, mas a maioria foi atendida rápido. A mediana conta a experiência típica; a média conta o efeito do caso extremo.',
    limites:
      'Em alguns casos o extremo é justamente o que importa, como o cliente que esperou 2 horas e vai reclamar.',
  },
  demo: {
    titulo: 'Média contra mediana',
    instrucoes: 'Execute, depois troque 95 por 14 e compare as duas medidas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const v = [10, 11, 12, 12, 13, 95].sort((a, b) => a - b);\nconst media = v.reduce((s, x) => s + x, 0) / v.length;\nconst meio = v.length / 2;\nconst mediana = (v[meio - 1] + v[meio]) / 2;\nconsole.log("média:", media.toFixed(2));\nconsole.log("mediana:", mediana);',
    },
  },
  tecnica: {
    titulo: 'Olhe antes de apagar',
    texto:
      'Um outlier não é automaticamente um erro. Pergunte: o valor é possível? Há um motivo de negócio? Só remova quando houver evidência de erro e **registre** a decisão.',
  },
  diagrama: {
    titulo: 'Detectando outliers pelo IQR',
    nos: [
      { forma: 'inicio', texto: 'Ordenar os valores' },
      { forma: 'passo', texto: 'Achar Q1 e Q3 e calcular o IQR' },
      { forma: 'passo', texto: 'Calcular os limites inferior e superior' },
      { forma: 'decisao', texto: 'O valor está fora dos limites?' },
      { forma: 'fim', texto: 'Sim: investigar; não: manter' },
    ],
    descricao: 'O limite é 1,5 vezes o IQR além dos quartis.',
  },
  exemplo: {
    titulo: 'Mediana de uma lista',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'function mediana(lista) {\n  const v = [...lista].sort((a, b) => a - b);\n  const m = Math.floor(v.length / 2);\n  return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;\n}\nconsole.log(mediana([7, 1, 5]));\nconsole.log(mediana([1, 2, 3, 10]));',
    },
    comentarios: [
      { linha: 2, texto: 'Copia e ordena para não alterar a lista original.' },
      { linha: 4, texto: 'Ímpar: o do meio; par: média dos dois centrais.' },
      { linha: 6, texto: 'Imprime 5.' },
      { linha: 7, texto: 'Imprime 2.5.' },
    ],
  },
  extra: {
    contexto:
      'Relatórios de tempo de atendimento, preço de imóveis e renda usam mediana justamente porque poucos valores muito altos distorcem a média.',
    fundamentos:
      '**Média:** soma ÷ quantidade.\n\n**Mediana:** valor central da lista ordenada.\n\n**Quartis:** dividem os dados em quatro partes.\n\n**IQR:** Q3 − Q1.\n\n**Outlier:** valor muito distante do conjunto.',
    casos:
      '**Caso 1: renda média da cidade.** Um bilionário muda a média inteira.\n\n**Caso 2: erro de digitação.** Idade 250 em vez de 25.\n\n**Caso 3: fraude.** Uma transação muito acima do padrão é o alerta que se procurava.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((2 + 4 + 9) / 3);',
      ['5'],
      '15 dividido por 3 é 5.',
      [{ resposta: '15', feedback: 'Falta dividir pela quantidade.' }],
      [],
      'javascript',
    ),
    mc(
      'A mediana de [3, 1, 2] é:',
      '2',
      [
        ['3', 'Esse é o maior valor.'],
        ['1', 'Esse é o menor valor; ordene primeiro.'],
      ],
      'Ordene: 1, 2, 3.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const v = [9, 1, 5].sort((a, b) => a - b);\nconsole.log(v[1]);',
      ['5'],
      'Ordenada fica [1, 5, 9]; o do meio é 5.',
      [{ resposta: '1', feedback: 'v[1] é a segunda posição, não a primeira.' }],
      [],
      'javascript',
    ),
    mc(
      'Um valor fora dos limites do IQR deve ser:',
      'Investigado antes de decidir se é erro',
      [
        ['Apagado sempre', 'Pode ser um caso real importante.'],
        ['Ignorado sempre', 'Pode distorcer a análise.'],
      ],
      'Pergunte o porquê.',
    ),
  ],
  desafio: programaJs(
    'Escreva outliers(valores): devolve os valores atípicos, na ordem original, segundo o IQR. Ordene uma cópia; Q1 é a mediana da metade inferior e Q3 a da metade superior (com quantidade ímpar, a mediana central fica fora das duas metades). Atípico é o valor menor que Q1 − 1,5·IQR ou maior que Q3 + 1,5·IQR. Lista vazia devolve [].',
    'function outliers(valores) {\n  // seu código aqui\n}',
    'function outliers(valores) {\n  if (valores.length === 0) return [];\n  const med = (v) => {\n    const m = Math.floor(v.length / 2);\n    return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;\n  };\n  const v = [...valores].sort((a, b) => a - b);\n  const meio = Math.floor(v.length / 2);\n  const inferior = v.slice(0, meio);\n  const superior = v.slice(v.length % 2 ? meio + 1 : meio);\n  const q1 = med(inferior);\n  const q3 = med(superior);\n  const iqr = q3 - q1;\n  return valores.filter((x) => x < q1 - 1.5 * iqr || x > q3 + 1.5 * iqr);\n}',
    'outliers',
    [
      { argumentos: [[10, 12, 11, 13, 12, 95]], esperado: [95] },
      { argumentos: [[1, 2, 3, 4, 5]], esperado: [] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[50, 1, 10, 11, 12, 13, 12, 1]], esperado: [50] },
    ],
    [
      'Ordene uma cópia para achar os quartis, mas filtre a lista original no final.',
      'Com n ímpar, descarte o elemento central ao montar as metades.',
      'Calcule a mediana de cada metade e use os limites Q1 − 1,5·IQR e Q3 + 1,5·IQR.',
    ],
    'O IQR é robusto: os próprios outliers quase não mudam os quartis.',
  ),
  rec: [
    associar(
      'Associe a medida ao significado.',
      [
        ['Média', 'Soma dividida pela quantidade'],
        ['Mediana', 'Valor central da lista ordenada'],
        ['IQR', 'Q3 menos Q1'],
        ['Outlier', 'Valor muito distante do conjunto'],
      ],
      'Medidas de resumo.',
    ),
    completar(
      'Complete: com valores extremos, a ___ representa melhor o típico do que a média.',
      '// com extremos, a ___ representa melhor o típico',
      [{ aceitas: ['mediana'], feedback: 'A mediana resiste a extremos.' }],
      'Mediana.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que um outlier não deve ser apagado automaticamente e como decidir o que fazer com ele.',
    modelo:
      'Um valor atípico pode ser um erro de digitação, mas também pode ser um caso real e importante, como uma fraude ou um cliente fora do padrão. É preciso investigar a origem e o significado do valor. Só se remove quando há evidência de erro, e a decisão deve ser registrada.',
    rubrica: [
      'Disse que outlier pode ser erro ou caso real',
      'Mencionou investigar a origem',
      'Citou registrar a decisão',
    ],
  },
  resumo: [
    'Média é sensível a extremos; mediana, não.',
    'IQR = Q3 − Q1; limites de 1,5·IQR.',
    'Outlier pede investigação, não remoção automática.',
    'Compare média e mediana para perceber assimetrias.',
  ],
  cards: [
    ['Mediana?', 'Valor central da lista ordenada.'],
    ['Como detectar outliers?', 'Fora de Q1 − 1,5·IQR e Q3 + 1,5·IQR.'],
    ['Média engana quando?', 'Há valores extremos.'],
    ['O que é IQR?', 'Q3 − Q1.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática e Estatística: medidas de posição e dispersão.',
      'IA: dados atípicos afetam o treinamento.',
      'Segurança: anomalias como alertas.',
    ],
    profissional:
      'Detecção de anomalias é usada em fraudes, monitoramento de servidores e controle de qualidade.',
  },
});
