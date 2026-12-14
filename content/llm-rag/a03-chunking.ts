import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const lr03 = montar({
  id: 'llm-rag.m01.a03',
  titulo: 'Chunking: dividir documentos em pedaços úteis',
  objetivo:
    'Entender por que documentos longos são divididos em pedaços (chunks) com sobreposição e como escolher o tamanho.',
  pre: ['llm-rag.m01.a02'],
  min: 40,
  diag: mc(
    'Por que dividir um documento longo em pedaços antes de indexar?',
    'Para recuperar só o trecho relevante e caber na janela de contexto',
    [
      ['Para deixar o documento mais bonito', 'Não é estética.'],
      ['Porque o modelo só lê uma palavra por vez', 'O modelo lê vários tokens de uma vez.'],
    ],
    'Pedaços menores são mais precisos.',
  ),
  simples: {
    titulo: 'Cortar sem perder o fio',
    texto:
      'Um manual de 200 páginas não cabe na janela de contexto, e mandar tudo dilui a resposta. Por isso dividimos em **chunks** (pedaços). Cada chunk vira um embedding e pode ser recuperado sozinho.\n\nSe cortamos seco, uma ideia pode ser dividida no meio. Por isso usamos **sobreposição**: o fim de um pedaço se repete no começo do próximo.',
    essencial: 'Chunk = pedaço indexável. Sobreposição evita perder ideias no corte.',
    guiado:
      'Para dividir:\n1. Separe o texto em palavras.\n2. Pegue um bloco de tamanho fixo.\n3. Avance menos que o tamanho (tamanho - sobreposição).\n4. Repita até chegar ao fim.',
    tecnico:
      'Pedaços muito pequenos perdem contexto; muito grandes diluem a relevância e gastam tokens. Tamanhos típicos ficam entre 200 e 1000 tokens, com 10 a 20 por cento de sobreposição. Estratégias melhores respeitam a estrutura (títulos, parágrafos, frases) em vez de cortar por contagem fixa.',
  },
  analogia: {
    titulo: 'Folhas de fichário',
    texto:
      'Em vez de levar o livro inteiro, você recorta fichas por assunto. Repetir a última frase da ficha anterior na próxima ajuda a não perder o fio.',
    limites: 'Fichas boas respeitam capítulos; recortes aleatórios podem separar o que é junto.',
  },
  demo: {
    titulo: 'Janelas deslizantes',
    instrucoes: 'Execute e mude o tamanho e a sobreposição.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const p = "a b c d e f g".split(" ");\nconst tam = 4, sob = 1, passo = tam - sob;\nconst out = [];\nfor (let i = 0; i < p.length; i += passo) { out.push(p.slice(i, i + tam).join(" ")); if (i + tam >= p.length) break; }\nconsole.log(out);',
    },
  },
  tecnica: {
    titulo: 'Corte por estrutura quando der',
    texto:
      'Prefira cortar em fins de parágrafo ou de frase. A contagem fixa é um começo simples, mas pode partir uma ideia ao meio.',
  },
  diagrama: {
    titulo: 'Dividindo com sobreposição',
    nos: [
      { forma: 'inicio', texto: 'Texto longo' },
      { forma: 'passo', texto: 'Pegar um bloco de N palavras' },
      { forma: 'passo', texto: 'Avançar N menos a sobreposição' },
      { forma: 'fim', texto: 'Lista de chunks para indexar' },
    ],
    descricao: 'Cada chunk vira um vetor.',
  },
  exemplo: {
    titulo: 'Fatia de palavras',
    codigo: { linguagem: 'python', fonte: 'palavras = "a b c d e".split()\nprint(palavras[1:4])' },
    comentarios: [
      { linha: 1, texto: 'Divide o texto em uma lista de palavras.' },
      { linha: 2, texto: 'Fatia da posição 1 até a 3: b, c, d.' },
    ],
  },
  extra: {
    contexto:
      'A qualidade do RAG depende muito do chunking: pedaços bem cortados trazem a resposta certa para o modelo.',
    fundamentos:
      '**Chunk:** pedaço indexável.\n\n**Sobreposição:** trecho repetido entre pedaços.\n\n**Tamanho:** equilíbrio entre contexto e precisão.\n\n**Metadados:** de onde o pedaço veio.',
    casos:
      '**Caso 1: chunks gigantes.** Relevância diluída.\n\n**Caso 2: sem sobreposição.** Ideia cortada ao meio.\n\n**Caso 3: perder a fonte.** Sem metadados não dá para citar.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'p = "a b c d e".split()\nprint(p[1:3])',
      ["['b', 'c']"],
      'A fatia vai da posição 1 até a 2.',
      [{ resposta: "['a', 'b']", feedback: 'Começa na posição 1, não na 0.' }],
      [],
      'python',
    ),
    mc(
      'Para que serve a sobreposição entre chunks?',
      'Evitar que uma ideia seja cortada ao meio',
      [
        ['Gastar mais tokens de propósito', 'É um custo, não o objetivo.'],
        ['Ordenar os documentos', 'Não ordena nada.'],
      ],
      'Continuidade.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'tamanho = 5\nsobre = 2\nprint(tamanho - sobre)',
      ['3'],
      'O passo é tamanho menos sobreposição.',
      [{ resposta: '2', feedback: '5 - 2 = 3.' }],
      [],
      'python',
    ),
    mc(
      'Qual é o risco de chunks enormes?',
      'A relevância fica diluída e gasta muitos tokens',
      [
        ['O modelo se recusa a ler', 'Ele lê, mas com menos foco.'],
        ['O arquivo fica corrompido', 'Não corrompe.'],
      ],
      'Pedaços precisos ajudam.',
    ),
  ],
  desafio: programaPy(
    'Escreva dividir(texto, tamanho, sobreposicao): separe o texto em palavras (split) e devolva uma lista de chunks, cada um com até tamanho palavras unidas por espaço. O início de cada chunk avança tamanho - sobreposicao palavras. Pare quando um chunk alcançar o fim do texto. Texto vazio devolve lista vazia.',
    'def dividir(texto, tamanho, sobreposicao):\n    # seu código aqui\n    pass\n',
    'def dividir(texto, tamanho, sobreposicao):\n    palavras = texto.split()\n    passo = tamanho - sobreposicao\n    chunks = []\n    i = 0\n    while i < len(palavras):\n        chunks.append(" ".join(palavras[i:i + tamanho]))\n        if i + tamanho >= len(palavras):\n            break\n        i = i + passo\n    return chunks\n',
    'dividir',
    [
      { argumentos: ['a b c d e f g', 4, 1], esperado: ['a b c d', 'd e f g'] },
      { argumentos: ['a b c', 5, 1], esperado: ['a b c'] },
      { argumentos: ['', 3, 1], esperado: [] },
      { argumentos: ['um dois três quatro', 2, 0], esperado: ['um dois', 'três quatro'] },
      { argumentos: ['a b c d e f', 3, 1], esperado: ['a b c', 'c d e', 'e f'] },
      { argumentos: ['a b c d', 4, 0], esperado: ['a b c d'] },
    ],
    [
      'Calcule passo = tamanho - sobreposicao.',
      'Fatie palavras[i:i + tamanho] e una com " ".join(...).',
      'Pare se i + tamanho já alcançou o fim.',
    ],
    'Bibliotecas de RAG têm divisores de texto que fazem isto, com opções de respeitar parágrafos e frases.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Chunk', 'Pedaço indexável de um documento'],
        ['Sobreposição', 'Trecho repetido entre pedaços'],
        ['Metadados', 'Informações de origem do pedaço'],
        ['Tamanho do chunk', 'Equilíbrio entre contexto e precisão'],
      ],
      'Chunking.',
    ),
    completar(
      'Complete: unir palavras com espaço.',
      'texto = " ".___(lista)',
      [{ aceitas: ['join'], feedback: 'join une os itens com o separador.' }],
      'Unir.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar sobreposição entre chunks.',
    modelo:
      'Se o texto é cortado em tamanho fixo, uma ideia pode ficar dividida entre dois pedaços e nenhum deles teria o sentido completo. A sobreposição repete o fim de um chunk no começo do próximo, preservando a continuidade.',
    rubrica: [
      'Disse que o corte pode dividir uma ideia',
      'Disse que a sobreposição repete trecho',
      'Relacionou à continuidade do sentido',
    ],
  },
  resumo: [
    'Chunks são pedaços indexáveis.',
    'Sobreposição preserva a continuidade.',
    'Tamanho equilibra contexto e precisão.',
    'Guarde a origem em metadados.',
  ],
  cards: [
    ['O que é um chunk?', 'Pedaço de documento indexável.'],
    ['Para que serve a sobreposição?', 'Não cortar ideias ao meio.'],
    ['Chunk grande demais?', 'Relevância diluída e custo alto.'],
    ['Por que guardar metadados?', 'Para citar a fonte.'],
  ],
  conexoes: {
    disciplinas: [
      'Python: fatias e strings.',
      'Prompt: contexto relevante.',
      'Banco de Dados: indexação.',
    ],
    profissional: 'O chunking é uma das decisões que mais afetam a qualidade de um sistema RAG.',
  },
});
