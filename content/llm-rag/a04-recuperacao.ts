import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const lr04 = montar({
  id: 'llm-rag.m01.a04',
  titulo: 'Recuperação: achar os trechos certos para a pergunta',
  objetivo:
    'Entender a etapa de recuperação do RAG: pontuar os trechos pela relevância e escolher os k melhores.',
  pre: ['llm-rag.m01.a02', 'llm-rag.m01.a03'],
  min: 45,
  diag: mc(
    'Qual é a função da etapa de recuperação em um RAG?',
    'Escolher os trechos mais relevantes para a pergunta',
    [
      ['Escrever a resposta final', 'Quem escreve é o modelo.'],
      ['Treinar o modelo', 'O RAG não treina o modelo.'],
    ],
    'Busca antes de gerar.',
  ),
  simples: {
    titulo: 'Buscar antes de responder',
    texto:
      'No **RAG** (geração aumentada por recuperação), o sistema primeiro **recupera** os trechos mais relevantes de uma base de conhecimento e só depois pede ao modelo que responda usando esses trechos. A recuperação dá nota a cada trecho (por exemplo pelo cosseno dos embeddings, ou por palavras em comum) e devolve os **k** melhores.\n\nSe a recuperação falha, o modelo responde sem a informação certa, por mais capaz que seja.',
    essencial: 'RAG = buscar os melhores k trechos e entregar ao modelo.',
    guiado:
      'Para recuperar:\n1. Dê uma nota a cada trecho.\n2. Ordene da maior para a menor nota.\n3. Em empate, mantenha a ordem original.\n4. Fique com os k primeiros que têm nota maior que zero.',
    tecnico:
      'Há recuperação lexical (BM25, palavras em comum), semântica (embeddings) e híbrida (as duas). Métricas como recall@k medem se o trecho certo aparece entre os k devolvidos. Reordenadores (rerankers) refinam os candidatos. O valor de k equilibra cobertura e ruído: k alto traz mais ruído e gasta janela.',
  },
  analogia: {
    titulo: 'Bibliotecário',
    texto:
      'Antes de responder sua dúvida, o bibliotecário separa os 3 livros mais relevantes da estante. A resposta só será boa se ele separar os livros certos.',
    limites: 'Um bibliotecário que erra a estante leva você a uma resposta errada com confiança.',
  },
  demo: {
    titulo: 'Nota por palavras em comum',
    instrucoes: 'Execute e mude a pergunta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const docs = ["python tem listas", "git guarda historico", "listas e dicionarios em python"];\nconst q = new Set("listas em python".split(" "));\nconst nota = (d) => new Set(d.split(" ")).size && [...new Set(d.split(" "))].filter((w) => q.has(w)).length;\nconsole.log(docs.map(nota));',
    },
  },
  tecnica: {
    titulo: 'Meça a recuperação separada da resposta',
    texto:
      'Quando a resposta está errada, verifique primeiro se o trecho certo foi recuperado. Muitas falhas de RAG são de recuperação, não do modelo.',
  },
  diagrama: {
    titulo: 'Fluxo do RAG',
    nos: [
      { forma: 'inicio', texto: 'Pergunta do usuário' },
      { forma: 'passo', texto: 'Recuperar os k trechos mais relevantes' },
      { forma: 'passo', texto: 'Montar o prompt com os trechos' },
      { forma: 'fim', texto: 'O modelo responde com base neles' },
    ],
    descricao: 'A recuperação vem antes da geração.',
  },
  exemplo: {
    titulo: 'Ordenar pela nota',
    codigo: {
      linguagem: 'python',
      fonte:
        'notas = [(2, 0), (5, 1), (5, 2)]\nordem = sorted(notas, key=lambda x: (-x[0], x[1]))\nprint(ordem[0])',
    },
    comentarios: [
      { linha: 2, texto: 'Ordena pela nota maior primeiro e, no empate, pelo índice menor.' },
      { linha: 3, texto: 'O melhor é (5, 1).' },
    ],
  },
  extra: {
    contexto:
      'A recuperação decide o teto de qualidade do RAG: o modelo só pode usar o que receber.',
    fundamentos:
      '**Nota de relevância:** quão ligado à pergunta.\n\n**k:** quantos trechos devolver.\n\n**Lexical e semântica:** por palavras ou por significado.\n\n**Recall@k:** o certo apareceu entre os k?',
    casos:
      '**Caso 1: k pequeno demais.** O trecho certo fica de fora.\n\n**Caso 2: k grande demais.** Ruído e custo.\n\n**Caso 3: base desatualizada.** Resposta antiga com confiança.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'notas = [3, 1, 2]\nprint(sorted(notas, reverse=True)[0])',
      ['3'],
      'A maior nota vem primeiro.',
      [{ resposta: '1', feedback: 'Em ordem decrescente a maior é a primeira.' }],
      [],
      'python',
    ),
    mc(
      'O que é o k na recuperação?',
      'A quantidade de trechos que serão devolvidos',
      [
        ['O tamanho do vetor', 'Isso é a dimensão.'],
        ['A nota máxima', 'Isso é a pontuação.'],
      ],
      'Top-k.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'q = {"python", "listas"}\nd = "listas em python".split()\nprint(len([w for w in d if w in q]))',
      ['2'],
      'Duas palavras da pergunta aparecem no texto.',
      [{ resposta: '3', feedback: 'O texto tem 3 palavras, mas só 2 estão na pergunta.' }],
      [],
      'python',
    ),
    mc(
      'Se a resposta do RAG está errada, o que checar primeiro?',
      'Se o trecho correto foi recuperado',
      [
        ['Trocar o modelo por um maior', 'Pode não resolver se o trecho não chegou.'],
        ['Aumentar a temperatura', 'Isso aumenta a variação, não a correção.'],
      ],
      'Depure a recuperação.',
    ),
  ],
  desafio: programaPy(
    'Escreva recuperar(pergunta, docs, k): docs é uma lista de textos. A nota de um texto é o número de palavras distintas da pergunta (em minúsculas, via split) que aparecem entre as palavras do texto (também em minúsculas). Devolva a lista dos índices dos k textos de maior nota, do melhor para o pior; em empate, o índice menor vem primeiro. Ignore os textos com nota zero.',
    'def recuperar(pergunta, docs, k):\n    # seu código aqui\n    pass\n',
    'def recuperar(pergunta, docs, k):\n    q = set(pergunta.lower().split())\n    notas = []\n    for i in range(len(docs)):\n        palavras = set(docs[i].lower().split())\n        n = 0\n        for w in q:\n            if w in palavras:\n                n = n + 1\n        if n > 0:\n            notas.append([-n, i])\n    notas = sorted(notas)\n    saida = []\n    for par in notas[:k]:\n        saida.append(par[1])\n    return saida\n',
    'recuperar',
    [
      {
        argumentos: [
          'listas em python',
          ['python tem listas', 'git guarda historico', 'listas e dicionarios em python'],
          2,
        ],
        esperado: [2, 0],
      },
      { argumentos: ['git', ['python tem listas', 'git guarda historico'], 3], esperado: [1] },
      { argumentos: ['xyz', ['a b', 'c d'], 2], esperado: [] },
      { argumentos: ['Python Listas', ['listas em python', 'python'], 1], esperado: [0] },
      { argumentos: ['a b', ['a', 'a b', 'b a c', 'b'], 3], esperado: [1, 2, 0] },
      { argumentos: ['x', [], 2], esperado: [] },
    ],
    [
      'Use set(...) para as palavras distintas, em minúsculas.',
      'Guarde pares [-nota, indice] e ordene: a nota maior (menos negativa) e o índice menor vêm primeiro.',
      'Fatie com [:k] e ignore as notas zero.',
    ],
    'Mecanismos reais usam BM25 ou embeddings, mas a estrutura é igual: pontuar, ordenar e ficar com o top-k.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Recuperação', 'Escolher os trechos mais relevantes'],
        ['k', 'Quantos trechos devolver'],
        ['Recall@k', 'O trecho certo apareceu entre os k?'],
        ['Reranker', 'Reordena os candidatos com mais precisão'],
      ],
      'Recuperação.',
    ),
    completar(
      'Complete: ordenar do maior para o menor.',
      'sorted(notas, ___=True)',
      [{ aceitas: ['reverse'], feedback: 'reverse=True inverte a ordem.' }],
      'Decrescente.',
      'python',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que, quando um RAG responde errado, vale verificar primeiro a recuperação.',
    modelo:
      'O modelo só pode usar o que recebe no contexto. Se o trecho com a informação certa não foi recuperado, a resposta tende a ser errada ou inventada, mesmo com um modelo muito capaz. Verificar a recuperação separa o problema da busca do problema da geração.',
    rubrica: [
      'Disse que o modelo usa o que recebe',
      'Disse que sem o trecho certo a resposta erra',
      'Separou busca de geração',
    ],
  },
  resumo: [
    'Recuperar vem antes de gerar.',
    'Nota, ordenar e pegar o top-k.',
    'Lexical, semântica ou híbrida.',
    'Depure a recuperação primeiro.',
  ],
  cards: [
    ['O que é recuperação?', 'Achar os trechos relevantes.'],
    ['O que é k?', 'Quantos trechos devolver.'],
    ['O que é recall@k?', 'O certo está entre os k?'],
    ['O que fazer se erra?', 'Ver se recuperou o trecho certo.'],
  ],
  conexoes: {
    disciplinas: [
      'IA: RAG e agentes.',
      'Banco de Dados: índices e busca.',
      'Python: ordenação e conjuntos.',
    ],
    profissional:
      'Equipes de IA gastam grande parte do tempo melhorando a recuperação, não o modelo.',
  },
});
