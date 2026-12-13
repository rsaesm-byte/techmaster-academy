import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh04 = montar({
  id: 'github.m01.a04',
  titulo: 'Issues, projetos e conflitos de merge',
  objetivo:
    'Organizar o trabalho com issues e projetos e resolver conflitos de merge entendendo quando duas mudanças colidem.',
  pre: ['github.m01.a03'],
  min: 40,
  diag: mc(
    'Quando ocorre um conflito de merge?',
    'Quando duas branches alteram o mesmo trecho de formas diferentes',
    [
      ['Quando o repositório é grande', 'Tamanho não causa conflito.'],
      ['Quando há muitos commits', 'Quantidade não causa conflito.'],
    ],
    'O Git não sabe qual versão escolher.',
  ),
  simples: {
    titulo: 'Planejar e juntar sem brigar',
    texto:
      'Uma **issue** descreve uma tarefa, bug ou ideia. Com **etiquetas**, **responsáveis** e **marcos**, vira um quadro de trabalho; um **projeto** organiza as issues em colunas (a fazer, em andamento, feito). Escrever "Fecha #12" no PR fecha a issue automaticamente ao mesclar.\n\nQuando duas branches mudam o **mesmo trecho** de formas diferentes, o merge gera um **conflito**: o Git marca as duas versões e pede que você escolha.',
    essencial:
      'Issues organizam o trabalho; conflitos acontecem quando duas mudanças colidem no mesmo ponto.',
    guiado:
      'Para resolver um conflito:\n1. Abra o arquivo e ache os marcadores <<<<<<<, ======= e >>>>>>>.\n2. Decida o conteúdo final (uma versão, outra ou combinação).\n3. Remova os marcadores.\n4. git add e commit.',
    tecnico:
      'O Git faz um merge de três vias: compara base (ancestral comum), a e b. Se só um lado mudou uma linha, usa a mudança; se os dois mudaram para valores diferentes, é conflito; se os dois mudaram para o mesmo valor, não há conflito. Para evitar: branches curtas, `git pull --rebase` frequente e divisão do código em arquivos coesos. Ferramentas de merge (VS Code, `git mergetool`) mostram as três versões.',
  },
  analogia: {
    titulo: 'Dois editores no mesmo parágrafo',
    texto:
      'Duas pessoas reescrevem o mesmo parágrafo em cópias diferentes. Se mexeram em parágrafos diferentes, juntar é fácil; no mesmo parágrafo, alguém precisa decidir.',
    limites: 'O conflito é uma conversa que o Git não pode ter por vocês.',
  },
  demo: {
    titulo: 'Merge de três vias',
    instrucoes: 'Execute e altere uma das versões.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const base = { a: 1, b: 2 }, x = { a: 5, b: 2 }, y = { a: 6, b: 2 };\nconst conflitos = Object.keys(base).filter((k) => x[k] !== base[k] && y[k] !== base[k] && x[k] !== y[k]);\nconsole.log(conflitos);',
    },
  },
  tecnica: {
    titulo: 'Evitar conflitos',
    texto:
      'Integre a main com frequência e mantenha branches curtas. Conflitos pequenos e cedo são baratos de resolver.',
  },
  diagrama: {
    titulo: 'Merge de três vias',
    nos: [
      { forma: 'inicio', texto: 'Base (ancestral comum)' },
      { forma: 'passo', texto: 'Versão A e versão B' },
      { forma: 'passo', texto: 'Só um lado mudou: usa a mudança' },
      { forma: 'fim', texto: 'Os dois mudaram diferente: conflito' },
    ],
    descricao: 'O Git compara cada trecho com a base.',
  },
  exemplo: {
    titulo: 'Marcadores de conflito',
    codigo: {
      linguagem: 'python',
      fonte: '<<<<<<< HEAD\npreco = 10\n=======\npreco = 12\n>>>>>>> feature/reajuste',
    },
    comentarios: [
      { linha: 1, texto: 'Sua versão (a branch atual).' },
      { linha: 3, texto: 'Separador entre as versões.' },
      { linha: 5, texto: 'A versão da outra branch.' },
    ],
  },
  extra: {
    contexto:
      'Issues e projetos fazem o repositório virar o centro do trabalho da equipe; conflitos são parte normal de colaborar.',
    fundamentos:
      '**Issue:** tarefa, bug ou ideia.\n\n**Etiqueta:** classificação.\n\n**Projeto:** quadro de issues.\n\n**Conflito:** duas mudanças incompatíveis.\n\n**Três vias:** base, A e B.',
    casos:
      '**Caso 1: resolver sem entender.** Apagar a mudança de outra pessoa.\n\n**Caso 2: marcador esquecido.** <<<<<<< vai para produção.\n\n**Caso 3: branch longa.** Conflitos enormes no fim.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'base, a, b = 1, 5, 1\nprint(a != base and b != base)',
      ['False'],
      'Só um lado mudou: sem conflito.',
      [{ resposta: 'True', feedback: 'b não mudou.' }],
      [],
      'python',
    ),
    mc(
      'O que significa "Fecha #12" na descrição do PR?',
      'Ao mesclar, a issue 12 é fechada automaticamente',
      [
        ['Apaga o PR', 'Não apaga o PR.'],
        ['Cria a issue 12', 'A issue já existe.'],
      ],
      'Ligação entre PR e issue.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'base, a, b = 1, 5, 5\nprint(a == b)',
      ['True'],
      'Os dois mudaram para o mesmo valor: sem conflito.',
      [{ resposta: 'False', feedback: 'Ambos valem 5.' }],
      [],
      'python',
    ),
    mc(
      'Qual prática reduz conflitos?',
      'Integrar a main com frequência e usar branches curtas',
      [
        ['Trabalhar meses sem integrar', 'Aumenta os conflitos.'],
        ['Editar tudo no mesmo arquivo', 'Mais colisões.'],
      ],
      'Mudanças pequenas e frequentes.',
    ),
  ],
  desafio: programaPy(
    'Escreva detectar_conflitos(base, a, b): os três são dicionários {chave: valor} (a e b derivam de base). Devolva, em ordem alfabética, as chaves em conflito: aquelas em que a e b mudaram em relação à base (inclusive adicionadas ou removidas, tratando ausente como "<ausente>") e para valores diferentes entre si.',
    'def detectar_conflitos(base, a, b):\n    # seu código aqui\n    pass\n',
    'def detectar_conflitos(base, a, b):\n    ausente = "<ausente>"\n    chaves = set()\n    for d in [base, a, b]:\n        for k in d:\n            chaves.add(k)\n    saida = []\n    for k in chaves:\n        vb = base.get(k, ausente)\n        va = a.get(k, ausente)\n        vc = b.get(k, ausente)\n        if va != vb and vc != vb and va != vc:\n            saida.append(k)\n    return sorted(saida)\n',
    'detectar_conflitos',
    [
      {
        argumentos: [
          { x: 1, y: 2 },
          { x: 5, y: 2 },
          { x: 6, y: 2 },
        ],
        esperado: ['x'],
      },
      { argumentos: [{ x: 1 }, { x: 5 }, { x: 5 }], esperado: [] },
      { argumentos: [{ x: 1 }, { x: 5 }, { x: 1 }], esperado: [] },
      { argumentos: [{}, { n: 1 }, { n: 2 }], esperado: ['n'] },
      {
        argumentos: [
          { a: 1, b: 1 },
          { a: 2, b: 3 },
          { a: 3, b: 4 },
        ],
        esperado: ['a', 'b'],
      },
      { argumentos: [{ x: 1 }, {}, { x: 2 }], esperado: ['x'] },
    ],
    [
      'Junte as chaves dos três dicionários.',
      'Use get com um valor "<ausente>" para tratar adicionadas e removidas.',
      'Há conflito se A e B mudaram em relação à base e A é diferente de B.',
    ],
    'É o merge de três vias: cada trecho é comparado com a base e só conflita quando os dois lados mudaram para valores diferentes.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Issue', 'Tarefa, bug ou ideia'],
        ['Etiqueta', 'Classificação da issue'],
        ['Conflito', 'Duas mudanças no mesmo trecho'],
        ['Base', 'Ancestral comum no merge'],
      ],
      'Issues e conflitos.',
    ),
    completar(
      'Complete: o marcador que abre o conflito é ___ HEAD.',
      '<<<<<<< ___',
      [{ aceitas: ['HEAD', 'head'], feedback: 'O marcador mostra a sua versão (HEAD).' }],
      'Versão atual.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique quando um merge gera conflito e como resolver.',
    modelo:
      'O conflito acontece quando duas branches alteram o mesmo trecho para valores diferentes em relação ao ancestral comum. Resolve-se abrindo o arquivo, escolhendo ou combinando as versões, removendo os marcadores, adicionando e fazendo commit.',
    rubrica: [
      'Disse que são mudanças diferentes no mesmo trecho',
      'Citou o ancestral comum',
      'Descreveu escolher, remover marcadores e commitar',
    ],
  },
  resumo: [
    'Issues organizam o trabalho.',
    'Projetos mostram o fluxo.',
    'Conflito: dois lados mudaram o mesmo ponto de formas diferentes.',
    'Integre cedo e com frequência.',
  ],
  cards: [
    ['O que é uma issue?', 'Tarefa, bug ou ideia.'],
    ['Como fechar issue por PR?', '"Fecha #n" na descrição.'],
    ['O que é merge de três vias?', 'Base, A e B.'],
    ['Como evitar conflitos?', 'Branches curtas e integração frequente.'],
  ],
  conexoes: {
    disciplinas: [
      'Projetos: quadros e gestão do trabalho.',
      'Engenharia de Software: Scrum e Kanban.',
      'Estruturas de Dados: comparação de versões.',
    ],
    profissional: 'Resolver conflitos com calma é habilidade esperada em qualquer equipe.',
  },
});
