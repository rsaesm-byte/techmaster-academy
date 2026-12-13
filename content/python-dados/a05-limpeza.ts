import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const pd05 = montar({
  id: 'python-dados.m01.a05',
  titulo: 'pandas: limpeza e valores ausentes',
  objetivo:
    'Detectar, remover e preencher valores ausentes e padronizar textos, decidindo com critério e registrando o que foi feito.',
  pre: ['python-dados.m01.a04', 'analise-dados.m01.a02'],
  min: 35,
  diag: mc(
    'Qual método do pandas mostra quantos valores ausentes há em cada coluna?',
    'df.isna().sum()',
    [
      ['df.mean()', 'mean calcula médias.'],
      ['df.sort_values()', 'sort_values ordena.'],
    ],
    'isna marca os ausentes.',
  ),
  simples: {
    titulo: 'Limpar é decidir e registrar',
    texto:
      'Dados reais têm buracos (**NaN**), duplicatas e textos bagunçados. No pandas: `df.isna().sum()` conta ausentes, `df.dropna()` remove linhas, `df.fillna(valor)` preenche, `df.drop_duplicates()` tira repetidos e `df["nome"].str.strip().str.title()` padroniza textos.\n\nCada escolha muda o resultado, então **anote** o que foi feito e quantas linhas foram afetadas.',
    essencial: 'Conte, decida (remover, preencher ou marcar), aplique e registre.',
    guiado:
      'Roteiro de limpeza:\n1. Conte ausentes e duplicatas.\n2. Decida por coluna: remover, preencher ou manter.\n3. Padronize textos.\n4. Compare antes e depois.',
    tecnico:
      'fillna com média ou mediana (imputação) preserva o tamanho, mas reduz a variância; a mediana resiste a outliers. dropna(subset=[...]) limita a remoção a colunas críticas. Em dados de produção prefira criar uma coluna indicadora (foi_imputado) e nunca sobrescrever a fonte: gere uma cópia limpa.',
  },
  analogia: {
    titulo: 'Revisão de formulários',
    texto:
      'Ao revisar fichas, você conta quantas estão incompletas, decide se descarta ou completa com um valor razoável e anota o critério. Assim outra pessoa entende o que foi feito.',
    limites: 'Preencher é uma estimativa e não substitui o dado real.',
  },
  demo: {
    titulo: 'Preencher com a média',
    instrucoes: 'Execute e troque a média pela mediana.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const v = [10, null, 20, null, 30];\nconst conhecidos = v.filter((x) => x !== null);\nconst media = conhecidos.reduce((a, b) => a + b, 0) / conhecidos.length;\nconsole.log(v.map((x) => (x === null ? media : x)));',
    },
  },
  tecnica: {
    titulo: 'Registrar a limpeza',
    texto:
      'Guarde um resumo: linhas iniciais, ausentes por coluna, o que foi removido ou preenchido e com qual valor. Sem isso, ninguém consegue reproduzir ou questionar a análise.',
  },
  diagrama: {
    titulo: 'Roteiro de limpeza',
    nos: [
      { forma: 'inicio', texto: 'Dados brutos' },
      { forma: 'passo', texto: 'Contar ausentes e duplicatas' },
      { forma: 'passo', texto: 'Decidir: remover, preencher ou manter' },
      { forma: 'fim', texto: 'Dados limpos e registro das decisões' },
    ],
    descricao: 'Limpar é um processo documentado.',
  },
  exemplo: {
    titulo: 'Preencher ausentes com a média',
    codigo: {
      linguagem: 'python',
      fonte:
        'v = [10, None, 20, None, 30]\nok = [x for x in v if x is not None]\nm = sum(ok) / len(ok)\nprint([m if x is None else x for x in v])',
    },
    comentarios: [
      { linha: 3, texto: 'A média dos conhecidos é 20.0.' },
      { linha: 4, texto: 'Imprime [10, 20.0, 20, 20.0, 30].' },
    ],
  },
  extra: {
    contexto:
      'Analistas gastam grande parte do tempo limpando dados. Boas decisões de limpeza evitam conclusões erradas e tornam o trabalho reproduzível.',
    fundamentos:
      '**NaN:** ausente em colunas numéricas do pandas.\n\n**dropna / fillna:** remover / preencher.\n\n**Imputação:** estimar um valor para o ausente.\n\n**Duplicata:** registro repetido.\n\n**Padronização:** maiúsculas, espaços e formatos coerentes.',
    casos:
      '**Caso 1: zero como ausente.** Preencher com 0 distorce a média.\n\n**Caso 2: remover demais.** Perder metade da amostra.\n\n**Caso 3: espaço no fim.** "SP " e "SP" viram categorias diferentes.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'v = [4, None, 8]\nok = [x for x in v if x is not None]\nprint(sum(ok) / len(ok))',
      ['6.0'],
      '(4 + 8) / 2 = 6.',
      [{ resposta: '4.0', feedback: 'O None foi ignorado, a média é de 4 e 8.' }],
      [],
      'python',
    ),
    mc(
      'Por que preencher ausentes com a mediana pode ser melhor que com a média?',
      'A mediana resiste a valores extremos',
      [
        ['A mediana é sempre maior', 'Não é sempre maior.'],
        ['A média não pode ser calculada', 'Pode, mas é sensível a outliers.'],
      ],
      'Outliers puxam a média.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'print(len([x for x in [1, None, 3, None] if x is None]))',
      ['2'],
      'Dois None na lista.',
      [{ resposta: '4', feedback: 'Só os None são contados.' }],
      [],
      'python',
    ),
    mc(
      'O que fazer antes de remover linhas com ausentes?',
      'Contar quantas serão perdidas e avaliar o impacto',
      [
        ['Remover logo para ganhar tempo', 'Pode eliminar boa parte da amostra.'],
        ['Preencher tudo com zero', 'Zero distorce médias.'],
      ],
      'Decida com critério e registre.',
    ),
  ],
  desafio: programaPy(
    'Escreva preencher_media(valores): recebe uma lista de números com None e devolve uma nova lista em que cada None é trocado pela média (com round(x, 2)) dos valores conhecidos. Se não houver valores conhecidos, devolva a lista sem alteração.',
    'def preencher_media(valores):\n    # seu código aqui\n    pass\n',
    'def preencher_media(valores):\n    conhecidos = [x for x in valores if x is not None]\n    if len(conhecidos) == 0:\n        return valores\n    m = round(sum(conhecidos) / len(conhecidos), 2)\n    return [m if x is None else x for x in valores]\n',
    'preencher_media',
    [
      { argumentos: [[10, null, 20]], esperado: [10, 15, 20] },
      { argumentos: [[null, null]], esperado: [null, null] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[1, null, 2, null]], esperado: [1, 1.5, 2, 1.5] },
      { argumentos: [[3, 3, null]], esperado: [3, 3, 3] },
    ],
    [
      'Primeiro monte a lista dos valores conhecidos (x is not None).',
      'Calcule a média só uma vez, antes de percorrer a lista.',
      'Depois troque apenas os None.',
    ],
    'É o df.fillna(df.mean()): estimar com os conhecidos e preencher só onde faltava, mantendo o tamanho da coluna.',
  ),
  rec: [
    associar(
      'Associe o método ao que ele faz.',
      [
        ['isna', 'Marca os valores ausentes'],
        ['dropna', 'Remove linhas com ausentes'],
        ['fillna', 'Preenche ausentes com um valor'],
        ['drop_duplicates', 'Remove linhas repetidas'],
      ],
      'Métodos de limpeza do pandas.',
    ),
    completar(
      'Complete: contar ausentes por coluna.',
      'df.___().sum()',
      [{ aceitas: ['isna', 'isnull'], feedback: 'isna marca os ausentes e sum() conta.' }],
      'Detectar ausentes.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que é importante registrar as decisões de limpeza (o que foi removido ou preenchido).',
    modelo:
      'Cada decisão de limpeza altera o resultado da análise. Registrar quantas linhas foram removidas ou preenchidas e com qual critério permite reproduzir o trabalho, revisar escolhas e avaliar se as conclusões continuam válidas.',
    rubrica: [
      'Disse que a limpeza altera os resultados',
      'Citou reprodutibilidade ou revisão',
      'Citou critério e quantidades afetadas',
    ],
  },
  resumo: [
    'Conte ausentes e duplicatas antes de agir.',
    'Remover, preencher ou manter: decida por coluna.',
    'Mediana resiste a outliers.',
    'Registre tudo e preserve a fonte.',
  ],
  cards: [
    ['Como contar ausentes?', 'df.isna().sum().'],
    ['Preencher com valor?', 'fillna.'],
    ['Por que a mediana?', 'Resiste a extremos.'],
    ['O que registrar?', 'Quantidades e critérios da limpeza.'],
  ],
  conexoes: {
    disciplinas: [
      'Análise de Dados: limpeza e imputação.',
      'Inteligência Artificial: qualidade dos dados de treino.',
      'Bancos de Dados: restrições NOT NULL.',
    ],
    profissional: 'Dados limpos e documentados são a base de painéis confiáveis e modelos de IA.',
  },
});
