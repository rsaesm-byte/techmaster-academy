import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const en01 = montar({
  id: 'engenharia-dados.m01.a01',
  titulo: 'ETL: extrair, transformar e carregar',
  objetivo:
    'Entender o fluxo ETL e escrever uma transformação que limpa e converte registros brutos.',
  pre: ['python.m01.a03'],
  min: 40,
  diag: mc(
    'O que faz a etapa de transformação de um ETL?',
    'Limpa, converte e padroniza os dados antes de carregar',
    [
      ['Apaga a fonte original', 'A fonte costuma ficar intacta.'],
      ['Só copia os arquivos sem mudar nada', 'Isso seria só extração e carga.'],
    ],
    'Entre ler e gravar.',
  ),
  simples: {
    titulo: 'Buscar, arrumar e guardar',
    texto:
      '**ETL** são três etapas: **extrair** (ler da fonte: arquivo, API, banco), **transformar** (limpar, converter tipos, padronizar) e **carregar** (gravar no destino, como um banco de análise).\n\nA transformação é onde está o trabalho: texto vira número, datas ganham um formato único, linhas inválidas saem.',
    essencial: 'ETL = extrair, transformar, carregar. A transformação deixa o dado utilizável.',
    guiado:
      'Para transformar:\n1. Percorra cada registro bruto.\n2. Limpe os textos (strip, lower).\n3. Converta tipos (texto para número).\n4. Descarte o que não tem como aproveitar.',
    tecnico:
      'Em ELT a carga vem antes: o dado bruto é gravado no destino e transformado lá, aproveitando o poder do banco analítico. A escolha depende do volume, do custo e de quanto o dado bruto precisa ser preservado.',
  },
  analogia: {
    titulo: 'Cozinha de restaurante',
    texto:
      'Você recebe os ingredientes (extrair), lava, corta e tempera (transformar) e leva o prato à mesa (carregar).',
    limites:
      'Na cozinha o ingrediente estragado volta ao fornecedor; no ETL é preciso decidir o que fazer com registros ruins.',
  },
  demo: {
    titulo: 'Limpar um registro',
    instrucoes: 'Execute e mude o valor bruto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const bruto = {nome: "  ANA ", valor: "12,50"};\nconst limpo = {nome: bruto.nome.trim().toLowerCase(), valor: Number(bruto.valor.replace(",", "."))};\nconsole.log(limpo);',
    },
  },
  tecnica: {
    titulo: 'Guarde o bruto',
    texto:
      'Mantenha uma cópia do dado bruto. Se a regra de transformação mudar, você reprocessa sem precisar extrair de novo.',
  },
  diagrama: {
    titulo: 'Fluxo ETL',
    nos: [
      { forma: 'inicio', texto: 'Fonte (arquivo, API, banco)' },
      { forma: 'passo', texto: 'Extrair' },
      { forma: 'passo', texto: 'Transformar' },
      { forma: 'passo', texto: 'Carregar' },
      { forma: 'fim', texto: 'Destino analítico' },
    ],
    descricao: 'A transformação fica no meio.',
  },
  exemplo: {
    titulo: 'Converter valor',
    codigo: {
      linguagem: 'python',
      fonte: 'bruto = "12,50"\nvalor = float(bruto.replace(",", "."))\nprint(valor)',
    },
    comentarios: [
      { linha: 1, texto: 'Valor vindo como texto, com vírgula decimal.' },
      { linha: 2, texto: 'Troca a vírgula por ponto e converte para número.' },
      { linha: 3, texto: 'Imprime 12.5.' },
    ],
  },
  extra: {
    contexto:
      'Quase todo projeto de dados começa com um ETL: sem dado limpo e padronizado, análise e modelos falham.',
    fundamentos:
      '**Extração:** ler da fonte.\n\n**Transformação:** limpar e converter.\n\n**Carga:** gravar no destino.\n\n**ELT:** carga antes da transformação.',
    casos:
      '**Caso 1: vírgula decimal.** "12,50" não vira número sozinho.\n\n**Caso 2: espaços e caixa.** "ANA " e "ana" parecem pessoas diferentes.\n\n**Caso 3: linha sem valor.** Precisa de uma regra.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'print("  Ana ".strip().lower())',
      ['ana'],
      'strip tira os espaços e lower deixa minúsculo.',
      [{ resposta: '  ana ', feedback: 'strip remove os espaços das pontas.' }],
      [],
      'python',
    ),
    mc(
      'Qual etapa do ETL converte "12,50" em número?',
      'Transformação',
      [
        ['Extração', 'Extrair só lê o dado.'],
        ['Carga', 'Carregar só grava no destino.'],
      ],
      'Mudar o tipo é transformar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'print(float("3,5".replace(",", ".")))',
      ['3.5'],
      'Troca a vírgula por ponto e converte.',
      [{ resposta: '3,5', feedback: 'Foi convertido para número.' }],
      [],
      'python',
    ),
    mc(
      'Por que guardar o dado bruto?',
      'Para reprocessar se a regra mudar',
      [
        ['Para ocupar mais espaço', 'Não é o objetivo.'],
        ['Para evitar qualquer limpeza', 'A limpeza continua necessária.'],
      ],
      'Reprocessar sem extrair de novo.',
    ),
  ],
  desafio: programaPy(
    'Escreva transformar(registros): cada registro é um dicionário com "nome" (texto) e "valor" (texto com vírgula decimal, ou vazio). Devolva uma lista de dicionários com "nome" sem espaços nas pontas e em minúsculas, e "valor" como número (float, trocando vírgula por ponto). Descarte registros com valor vazio.',
    'def transformar(registros):\n    # seu código aqui\n    pass\n',
    'def transformar(registros):\n    saida = []\n    for r in registros:\n        v = r["valor"].strip()\n        if v == "":\n            continue\n        saida.append({"nome": r["nome"].strip().lower(), "valor": float(v.replace(",", "."))})\n    return saida\n',
    'transformar',
    [
      {
        argumentos: [
          [
            { nome: '  ANA ', valor: '12,50' },
            { nome: 'Beto', valor: '' },
          ],
        ],
        esperado: [{ nome: 'ana', valor: 12.5 }],
      },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[{ nome: 'Cris', valor: '3' }]], esperado: [{ nome: 'cris', valor: 3.0 }] },
      {
        argumentos: [
          [
            { nome: ' DUDA', valor: '1,5' },
            { nome: 'edu ', valor: '10,25' },
          ],
        ],
        esperado: [
          { nome: 'duda', valor: 1.5 },
          { nome: 'edu', valor: 10.25 },
        ],
      },
      { argumentos: [[{ nome: 'X', valor: '  ' }]], esperado: [] },
    ],
    [
      'Percorra os registros e limpe o valor com strip().',
      'Pule (continue) quando o valor ficar vazio.',
      'Use float(v.replace(",", ".")).',
    ],
    'Pipelines reais fazem exatamente isto em escala, com regras para o que fazer com registros rejeitados.',
  ),
  rec: [
    associar(
      'Associe a etapa à função.',
      [
        ['Extrair', 'Ler da fonte'],
        ['Transformar', 'Limpar e converter'],
        ['Carregar', 'Gravar no destino'],
        ['ELT', 'Carga antes da transformação'],
      ],
      'Etapas do ETL.',
    ),
    completar(
      'Complete: tirar espaços das pontas.',
      'limpo = nome.___()',
      [{ aceitas: ['strip'], feedback: 'strip remove espaços das pontas.' }],
      'Tirar espaços.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre ETL e ELT.',
    modelo:
      'No ETL os dados são transformados antes de serem carregados no destino. No ELT eles são carregados brutos e transformados dentro do destino, usando o poder do banco analítico. ELT preserva o dado bruto e é comum em armazéns de dados modernos.',
    rubrica: [
      'Disse que ETL transforma antes de carregar',
      'Disse que ELT carrega antes de transformar',
      'Mencionou o dado bruto ou o poder do destino',
    ],
  },
  resumo: [
    'ETL: extrair, transformar, carregar.',
    'A transformação limpa e converte tipos.',
    'Guarde o dado bruto.',
    'ELT carrega antes de transformar.',
  ],
  cards: [
    ['O que é ETL?', 'Extrair, transformar e carregar dados.'],
    ['O que a transformação faz?', 'Limpa, converte e padroniza.'],
    ['O que é ELT?', 'Carga antes da transformação.'],
    ['Por que guardar o bruto?', 'Permite reprocessar.'],
  ],
  conexoes: {
    disciplinas: [
      'Python para dados: limpeza com pandas.',
      'SQL: carregar e consultar no destino.',
      'Banco de dados: modelagem do destino.',
    ],
    profissional: 'Pipelines de ETL são a base do trabalho de engenharia de dados.',
  },
});
