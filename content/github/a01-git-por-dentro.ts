import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh01 = montar({
  id: 'github.m01.a01',
  titulo: 'Git por dentro: commits, branches e histórico',
  objetivo:
    'Entender o histórico do Git como um grafo de commits e saber o que são branches, HEAD e ancestrais.',
  pre: ['engsoft.m01.a02', 'fundamentos.m04.a04'],
  min: 40,
  diag: mc(
    'O que é um commit no Git?',
    'Um registro do projeto naquele momento, ligado ao commit anterior',
    [
      ['Um arquivo temporário', 'Um commit é permanente no histórico.'],
      ['Uma cópia da internet', 'Commits são locais até serem enviados.'],
    ],
    'Cada commit aponta para o(s) pai(s).',
  ),
  simples: {
    titulo: 'O histórico é um grafo',
    texto:
      'Cada **commit** guarda uma foto do projeto, uma mensagem e uma ligação com o commit **pai**. Seguindo os pais, você refaz o histórico. Uma **branch** é só um ponteiro com nome que aponta para um commit; o **HEAD** diz em qual branch você está.\n\nCriar uma branch é barato: apenas um novo ponteiro. É por isso que o Git incentiva trabalhar em ramos.',
    essencial: 'Commit = foto + pai. Branch = ponteiro para um commit. HEAD = onde você está.',
    guiado:
      'Para entender o histórico:\n1. Comece em um commit.\n2. Siga o(s) pai(s) até o primeiro commit.\n3. Os commits visitados são os ancestrais.\n4. Branch e merge só movem ponteiros ou criam commits com dois pais.',
    tecnico:
      'Cada commit é identificado por um hash SHA-1/SHA-256 do seu conteúdo, autor, data e pais, formando um grafo acíclico dirigido (DAG). Um merge cria um commit com dois pais. `git log --graph` desenha o grafo; `git reflog` registra onde o HEAD já esteve, o que permite recuperar commits aparentemente perdidos.',
  },
  analogia: {
    titulo: 'Árvore genealógica',
    texto:
      'Cada commit é uma pessoa com ligação ao pai. A branch é uma etiqueta colada em uma pessoa da árvore; o HEAD é o dedo apontando qual etiqueta você está usando.',
    limites: 'Num merge, o commit tem dois pais, como uma união de duas famílias.',
  },
  demo: {
    titulo: 'Ancestrais de um commit',
    instrucoes: 'Execute e troque o commit inicial.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const pais = { c: ["b"], b: ["a"], a: [], d: ["b"] };\nfunction anc(x, vistos = new Set()) {\n  for (const p of pais[x]) { if (!vistos.has(p)) { vistos.add(p); anc(p, vistos); } }\n  return [...vistos].sort();\n}\nconsole.log(anc("c"), anc("d"));',
    },
  },
  tecnica: {
    titulo: 'Commits pequenos e mensagens claras',
    texto:
      'Um commit por ideia, com mensagem no imperativo e curta no título. Isso torna o histórico legível e facilita desfazer.',
  },
  diagrama: {
    titulo: 'Branches são ponteiros',
    nos: [
      { forma: 'inicio', texto: 'Commit A' },
      { forma: 'passo', texto: 'Commit B (pai A)' },
      { forma: 'passo', texto: 'Branch main aponta para B; feature para C (pai B)' },
      { forma: 'fim', texto: 'HEAD indica a branch atual' },
    ],
    descricao: 'O histórico não muda ao criar branches.',
  },
  exemplo: {
    titulo: 'Comandos básicos',
    codigo: {
      linguagem: 'python',
      fonte:
        'git switch -c nova-ideia\ngit add .\ngit commit -m "Adiciona validação de CPF"\ngit log --oneline --graph',
    },
    comentarios: [
      { linha: 1, texto: 'Cria a branch nova-ideia e muda para ela.' },
      { linha: 3, texto: 'Registra a foto atual com uma mensagem.' },
      { linha: 4, texto: 'Mostra o histórico em forma de grafo.' },
    ],
  },
  extra: {
    contexto:
      'Entender o grafo evita medo do Git: quase tudo é desfazível porque o histórico só cresce.',
    fundamentos:
      '**Commit:** foto + pai(s).\n\n**Branch:** ponteiro com nome.\n\n**HEAD:** posição atual.\n\n**Ancestral:** commit alcançável seguindo os pais.\n\n**Merge:** commit com dois pais.',
    casos:
      '**Caso 1: HEAD solto.** Commits fora de branch podem se perder.\n\n**Caso 2: reescrever histórico publicado.** Quebra os colegas.\n\n**Caso 3: commits gigantes.** Difíceis de revisar.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'pais = {"c": ["b"], "b": ["a"], "a": []}\nprint(len(pais["c"]))',
      ['1'],
      'c tem um pai: b.',
      [{ resposta: '2', feedback: 'Só b é pai de c.' }],
      [],
      'python',
    ),
    mc(
      'O que é uma branch?',
      'Um ponteiro com nome para um commit',
      [
        ['Uma cópia completa do projeto', 'Branch não copia arquivos.'],
        ['Um tipo de arquivo', 'É só um ponteiro.'],
      ],
      'Barata de criar.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'pais = {"m": ["a", "b"]}\nprint(len(pais["m"]))',
      ['2'],
      'Um merge tem dois pais.',
      [{ resposta: '1', feedback: 'Num merge há dois pais.' }],
      [],
      'python',
    ),
    mc(
      'Para que serve o HEAD?',
      'Indica a branch ou commit em que você está',
      [
        ['Apaga commits', 'Não apaga nada.'],
        ['Envia ao servidor', 'Isso é o push.'],
      ],
      'Posição atual.',
    ),
  ],
  desafio: programaPy(
    'Escreva ancestrais(pais, commit): pais é um dicionário {commit: [lista de commits pai]}. Devolva a lista, em ordem alfabética e sem repetições, de todos os ancestrais de commit (pais, avós, etc.), sem incluir o próprio commit.',
    'def ancestrais(pais, commit):\n    # seu código aqui\n    pass\n',
    'def ancestrais(pais, commit):\n    vistos = set()\n    fila = list(pais[commit])\n    while len(fila) > 0:\n        atual = fila.pop()\n        if atual not in vistos:\n            vistos.add(atual)\n            for p in pais[atual]:\n                fila.append(p)\n    return sorted(vistos)\n',
    'ancestrais',
    [
      { argumentos: [{ c: ['b'], b: ['a'], a: [] }, 'c'], esperado: ['a', 'b'] },
      { argumentos: [{ a: [] }, 'a'], esperado: [] },
      { argumentos: [{ m: ['a', 'b'], a: [], b: [] }, 'm'], esperado: ['a', 'b'] },
      { argumentos: [{ d: ['b'], c: ['b'], b: ['a'], a: [] }, 'd'], esperado: ['a', 'b'] },
      {
        argumentos: [{ m: ['x', 'y'], x: ['r'], y: ['r'], r: [] }, 'm'],
        esperado: ['r', 'x', 'y'],
      },
    ],
    [
      'Use uma lista como fila e um conjunto de vistos.',
      'Tire um commit da fila e acrescente os pais dele.',
      'sorted(vistos) devolve em ordem alfabética.',
    ],
    'Percorrer os pais até a raiz é a mesma travessia que o git log faz para mostrar o histórico de uma branch.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Commit', 'Foto do projeto com ligação ao pai'],
        ['Branch', 'Ponteiro com nome para um commit'],
        ['HEAD', 'Onde você está agora'],
        ['Merge', 'Commit com dois pais'],
      ],
      'Vocabulário do Git.',
    ),
    completar(
      'Complete: criar e mudar para uma branch.',
      'git switch ___ nova-ideia',
      [{ aceitas: ['-c'], feedback: 'A opção -c cria a branch.' }],
      'Create.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que criar branches no Git é uma operação barata.',
    modelo:
      'Uma branch é apenas um ponteiro com nome para um commit. Criar uma branch não copia arquivos nem histórico, só cria uma nova referência, por isso é instantâneo e incentiva trabalhar em ramos separados.',
    rubrica: [
      'Disse que branch é ponteiro',
      'Disse que não copia arquivos',
      'Relacionou ao uso incentivado de ramos',
    ],
  },
  resumo: [
    'Commit = foto + pai.',
    'Branch = ponteiro.',
    'HEAD = posição atual.',
    'Merge = commit com dois pais.',
  ],
  cards: [
    ['O que é HEAD?', 'Posição atual.'],
    ['O que é branch?', 'Ponteiro para commit.'],
    ['O que é um ancestral?', 'Commit alcançável pelos pais.'],
    ['Como ver o grafo?', 'git log --graph.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: versionamento.',
      'Estruturas de Dados: grafos.',
      'Fundamentos: controle de versão.',
    ],
    profissional: 'Quem entende o grafo resolve conflitos e recupera trabalho com segurança.',
  },
});
