import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const en03 = montar({
  id: 'engenharia-dados.m01.a03',
  titulo: 'Formatos e particionamento de dados',
  objetivo:
    'Entender formatos de arquivo para dados (linha e coluna) e agrupar registros por partição.',
  pre: ['engenharia-dados.m01.a02'],
  min: 40,
  diag: mc(
    'Por que particionar dados por data?',
    'Para ler só a parte necessária em vez de tudo',
    [
      ['Para aumentar o tamanho do arquivo', 'O objetivo é ler menos.'],
      ['Para criptografar os dados', 'Particionar não criptografa.'],
    ],
    'Ler menos.',
  ),
  simples: {
    titulo: 'Organizar para achar rápido',
    texto:
      'Arquivos como **CSV** guardam linha por linha, o que é simples e legível. Formatos **colunares** (como Parquet) guardam coluna por coluna, o que comprime melhor e lê só as colunas pedidas em análises.\n\nO **particionamento** separa os dados em pastas por uma chave, como a data. Uma consulta sobre um mês lê só a pasta daquele mês.',
    essencial: 'Colunar lê só as colunas. Partição lê só as pastas necessárias.',
    guiado:
      'Para particionar:\n1. Escolha a chave (ex.: mês).\n2. Para cada registro, leia a chave.\n3. Coloque o registro na lista daquela chave.\n4. Devolva as listas por chave.',
    tecnico:
      'Boas chaves têm cardinalidade moderada: milhões de partições minúsculas atrapalham mais do que ajudam. Datas são comuns porque consultas costumam filtrar por período. Formatos colunares guardam metadados e estatísticas por bloco, o que permite pular blocos inteiros.',
  },
  analogia: {
    titulo: 'Arquivo de escritório',
    texto: 'Pastas por mês facilitam achar as notas de março sem abrir todas as gavetas.',
    limites: 'Pastas demais, vazias ou minúsculas, também dificultam a busca.',
  },
  demo: {
    titulo: 'Agrupar por mês',
    instrucoes: 'Execute e mude os dados.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const rs = [{m: "01", v: 1}, {m: "02", v: 2}, {m: "01", v: 3}];\nconst g = {};\nfor (const r of rs) { (g[r.m] = g[r.m] || []).push(r.v); }\nconsole.log(g);',
    },
  },
  tecnica: {
    titulo: 'Escolha a chave pela consulta',
    texto:
      'Particione pelo campo que as consultas mais filtram. Uma chave que ninguém usa para filtrar não ajuda.',
  },
  diagrama: {
    titulo: 'Particionando',
    nos: [
      { forma: 'inicio', texto: 'Registros' },
      { forma: 'passo', texto: 'Ler a chave de cada um' },
      { forma: 'passo', texto: 'Colocar na lista da chave' },
      { forma: 'fim', texto: 'Partições por chave' },
    ],
    descricao: 'Cada chave vira uma pasta.',
  },
  exemplo: {
    titulo: 'Dicionário de listas',
    codigo: { linguagem: 'python', fonte: 'g = {}\ng.setdefault("jan", []).append(1)\nprint(g)' },
    comentarios: [
      { linha: 1, texto: 'Dicionário vazio.' },
      { linha: 2, texto: 'setdefault cria a lista se a chave não existe.' },
      { linha: 3, texto: 'Imprime {"jan": [1]}.' },
    ],
  },
  extra: {
    contexto:
      'Escolher bem formato e partição pode reduzir a leitura de dados de terabytes para gigabytes e baixar custo e tempo.',
    fundamentos:
      '**Linha:** CSV, JSON.\n\n**Coluna:** Parquet, ORC.\n\n**Partição:** divisão por chave.\n\n**Cardinalidade:** quantidade de valores distintos.',
    casos:
      '**Caso 1: filtro por data sem partição.** Lê tudo.\n\n**Caso 2: partição por id.** Milhões de pastas.\n\n**Caso 3: CSV gigante.** Lento e sem tipos.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'g = {}\ng.setdefault("a", []).append(1)\ng.setdefault("a", []).append(2)\nprint(g)',
      ["{'a': [1, 2]}"],
      'A segunda chamada reaproveita a lista.',
      [{ resposta: "{'a': [2]}", feedback: 'A lista não é recriada.' }],
      [],
      'python',
    ),
    mc(
      'Qual formato lê só as colunas pedidas?',
      'Colunar (como Parquet)',
      [
        ['CSV', 'CSV lê linha por linha.'],
        ['Texto simples', 'Texto simples não tem colunas separadas.'],
      ],
      'Coluna por coluna.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'g = {}\nfor x in [1, 2, 3]:\n    g.setdefault(x % 2, []).append(x)\nprint(g)',
      ['{1: [1, 3], 0: [2]}'],
      'Ímpares têm resto 1.',
      [{ resposta: '{0: [2], 1: [1, 3]}', feedback: 'A primeira chave criada é 1.' }],
      [],
      'python',
    ),
    mc(
      'Quando particionar por uma chave não ajuda?',
      'Quando as consultas não filtram por essa chave',
      [
        ['Quando há muitos dados', 'Muitos dados é o caso ideal.'],
        ['Quando o formato é Parquet', 'Parquet combina bem com partição.'],
      ],
      'Pense nas consultas.',
    ),
  ],
  desafio: programaPy(
    'Escreva particionar(registros, chave): registros é uma lista de dicionários. Devolva um dicionário em que cada valor da chave aponta para a lista dos registros com aquele valor, na ordem original.',
    'def particionar(registros, chave):\n    # seu código aqui\n    pass\n',
    'def particionar(registros, chave):\n    saida = {}\n    for r in registros:\n        k = r[chave]\n        if k not in saida:\n            saida[k] = []\n        saida[k].append(r)\n    return saida\n',
    'particionar',
    [
      {
        argumentos: [
          [
            { mes: '01', v: 1 },
            { mes: '02', v: 2 },
            { mes: '01', v: 3 },
          ],
          'mes',
        ],
        esperado: {
          '01': [
            { mes: '01', v: 1 },
            { mes: '01', v: 3 },
          ],
          '02': [{ mes: '02', v: 2 }],
        },
      },
      { argumentos: [[], 'mes'], esperado: {} },
      { argumentos: [[{ a: 'x' }], 'a'], esperado: { x: [{ a: 'x' }] } },
      {
        argumentos: [
          [
            { c: 'b', n: 1 },
            { c: 'a', n: 2 },
            { c: 'b', n: 3 },
          ],
          'c',
        ],
        esperado: {
          b: [
            { c: 'b', n: 1 },
            { c: 'b', n: 3 },
          ],
          a: [{ c: 'a', n: 2 }],
        },
      },
    ],
    [
      'Crie um dicionário vazio.',
      'Se a chave não existe ainda, crie uma lista vazia.',
      'Acrescente o registro à lista da chave.',
    ],
    'Motores como Spark e Hive gravam partições como pastas ano=2026/mes=12.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['CSV', 'Formato por linha, simples e legível'],
        ['Parquet', 'Formato colunar compactado'],
        ['Partição', 'Divisão dos dados por chave'],
        ['Cardinalidade', 'Quantidade de valores distintos'],
      ],
      'Formatos e partições.',
    ),
    completar(
      'Complete: acrescentar um item a uma lista.',
      'lista.___(item)',
      [{ aceitas: ['append'], feedback: 'append adiciona ao final.' }],
      'Adicionar.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que formatos colunares são bons para análises.',
    modelo:
      'Nas análises costumamos ler poucas colunas de muitas linhas. O formato colunar guarda cada coluna junta, então lê só as colunas necessárias e comprime melhor por ter valores parecidos lado a lado.',
    rubrica: [
      'Disse que lê só as colunas necessárias',
      'Disse que comprime melhor',
      'Contrastou com formato por linha',
    ],
  },
  resumo: [
    'CSV guarda por linha; Parquet por coluna.',
    'Partição separa por chave.',
    'Escolha a chave pelo filtro das consultas.',
    'Cuidado com partições demais.',
  ],
  cards: [
    ['O que é Parquet?', 'Formato colunar compactado.'],
    ['O que é partição?', 'Divisão dos dados por uma chave.'],
    ['Qual chave escolher?', 'A que as consultas mais filtram.'],
    ['Risco de partições demais?', 'Muitos arquivos minúsculos.'],
  ],
  conexoes: {
    disciplinas: [
      'Banco de dados: índices e planos de consulta.',
      'SQL: filtros e agregações.',
      'Infra: armazenamento em nuvem.',
    ],
    profissional: 'Formato e partição definem custo e velocidade de plataformas de dados.',
  },
});
