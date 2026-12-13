import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh02 = montar({
  id: 'github.m01.a02',
  titulo: 'GitHub: repositório remoto, clone, push e fork',
  objetivo:
    'Entender o GitHub como repositório remoto, e o fluxo clone, commit, push, pull e fork, comparando o estado local e o remoto.',
  pre: ['github.m01.a01'],
  min: 40,
  diag: mc(
    'Qual é a diferença entre Git e GitHub?',
    'Git é a ferramenta de versionamento; GitHub é um serviço que hospeda repositórios Git',
    [
      ['São o mesmo programa', 'Git é a ferramenta; GitHub é uma plataforma.'],
      ['GitHub é uma linguagem', 'GitHub não é linguagem.'],
    ],
    'Git funciona sem GitHub.',
  ),
  simples: {
    titulo: 'Sua cópia e a cópia da nuvem',
    texto:
      'O **Git** guarda o histórico no seu computador. O **GitHub** hospeda uma cópia na nuvem, o **remoto** (normalmente chamado `origin`). `git clone` baixa o repositório; `git push` envia seus commits; `git pull` traz os novos. Um **fork** é uma cópia do repositório de outra pessoa na sua conta, para você propor mudanças sem ter permissão no original.',
    essencial: 'Local e remoto são duas cópias do mesmo histórico: push envia, pull traz.',
    guiado:
      'Para sincronizar:\n1. git pull traz o que há de novo.\n2. Trabalhe e faça commits locais.\n3. git push envia.\n4. Se o remoto avançou, faça pull antes do push.',
    tecnico:
      '`git fetch` baixa objetos e atualiza as referências remotas (origin/main) sem mexer na sua branch; `git pull` é fetch + merge (ou rebase). Quando local e remoto têm commits que o outro não tem, o histórico divergiu e o push é recusado (non-fast-forward). Autenticação usa HTTPS com token ou chave SSH; senhas não são mais aceitas.',
  },
  analogia: {
    titulo: 'Rascunho e documento compartilhado',
    texto:
      'Seu repositório local é o rascunho no seu caderno; o remoto é a versão compartilhada na nuvem. Você só atualiza a nuvem quando envia (push) e só vê o que os outros fizeram quando busca (pull).',
    limites: 'Se dois mudaram a mesma coisa, é preciso combinar antes.',
  },
  demo: {
    titulo: 'Comparar local e remoto',
    instrucoes: 'Execute e mude as listas de commits.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const local = ["a", "b", "c"], remoto = ["a", "b"];\nconst adiantado = local.length > remoto.length && remoto.every((x, i) => local[i] === x);\nconsole.log(adiantado ? "faça push" : "outra situação");',
    },
  },
  tecnica: {
    titulo: 'Pull antes de push',
    texto:
      'Traga as novidades do remoto antes de enviar as suas. Assim você resolve diferenças no seu computador, não na frente de todos.',
  },
  diagrama: {
    titulo: 'Fluxo local e remoto',
    nos: [
      { forma: 'inicio', texto: 'git clone: baixa o repositório' },
      { forma: 'passo', texto: 'Editar e git commit (local)' },
      { forma: 'passo', texto: 'git pull: traz novidades do remoto' },
      { forma: 'fim', texto: 'git push: envia seus commits' },
    ],
    descricao: 'Dois repositórios, um histórico compartilhado.',
  },
  exemplo: {
    titulo: 'Fluxo de fork',
    codigo: {
      linguagem: 'python',
      fonte:
        'git clone https://github.com/voce/projeto.git\ngit remote add upstream https://github.com/original/projeto.git\ngit fetch upstream\ngit push origin minha-branch',
    },
    comentarios: [
      { linha: 2, texto: 'upstream aponta para o repositório original.' },
      { linha: 3, texto: 'Busca as novidades do original.' },
      { linha: 4, texto: 'Envia sua branch para o seu fork.' },
    ],
  },
  extra: {
    contexto:
      'O GitHub é onde a maior parte do software aberto colabora; entender o fluxo remoto é requisito de qualquer vaga de desenvolvimento.',
    fundamentos:
      '**origin:** o remoto padrão.\n\n**clone:** baixar um repositório.\n\n**push / pull / fetch:** enviar, trazer e buscar.\n\n**fork:** cópia na sua conta.\n\n**upstream:** o original de um fork.',
    casos:
      '**Caso 1: push recusado.** O remoto tem commits que você não tem.\n\n**Caso 2: token vazado.** Repositório público com credenciais.\n\n**Caso 3: trabalhar na main do fork.** Fica difícil acompanhar o original.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'local = ["a", "b", "c"]\nremoto = ["a", "b"]\nprint(len(local) - len(remoto))',
      ['1'],
      'Há 1 commit local ainda não enviado.',
      [{ resposta: '0', feedback: 'Local tem um commit a mais.' }],
      [],
      'python',
    ),
    mc(
      'O que faz git push?',
      'Envia seus commits para o repositório remoto',
      [
        ['Baixa o repositório', 'Isso é clone.'],
        ['Apaga a branch', 'Push não apaga por padrão.'],
      ],
      'Local para remoto.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'remoto = ["a", "b", "x"]\nlocal = ["a", "b", "y"]\nprint(remoto[2] == local[2])',
      ['False'],
      'Os últimos commits diferem: divergiram.',
      [{ resposta: 'True', feedback: 'x e y são diferentes.' }],
      [],
      'python',
    ),
    mc(
      'Para que serve um fork?',
      'Ter uma cópia sua para propor mudanças sem permissão no original',
      [
        ['Apagar o projeto original', 'O fork não altera o original.'],
        ['Trocar a linguagem', 'Não tem relação.'],
      ],
      'Base do fluxo de contribuição aberta.',
    ),
  ],
  desafio: programaPy(
    'Escreva comparar_remoto(local, remoto): ambos são listas de ids de commits na ordem do histórico. Devolva "sincronizado" se forem iguais; "adiantado" se remoto for um prefixo de local (local tem commits a mais); "atrasado" se local for prefixo de remoto; senão "divergente".',
    'def comparar_remoto(local, remoto):\n    # seu código aqui\n    pass\n',
    'def comparar_remoto(local, remoto):\n    if local == remoto:\n        return "sincronizado"\n    n = min(len(local), len(remoto))\n    if local[:n] != remoto[:n]:\n        return "divergente"\n    if len(local) > len(remoto):\n        return "adiantado"\n    return "atrasado"\n',
    'comparar_remoto',
    [
      {
        argumentos: [
          ['a', 'b'],
          ['a', 'b'],
        ],
        esperado: 'sincronizado',
      },
      {
        argumentos: [
          ['a', 'b', 'c'],
          ['a', 'b'],
        ],
        esperado: 'adiantado',
      },
      { argumentos: [['a'], ['a', 'b']], esperado: 'atrasado' },
      {
        argumentos: [
          ['a', 'b', 'x'],
          ['a', 'b', 'y'],
        ],
        esperado: 'divergente',
      },
      { argumentos: [[], []], esperado: 'sincronizado' },
      {
        argumentos: [
          ['a', 'c'],
          ['a', 'b', 'd'],
        ],
        esperado: 'divergente',
      },
    ],
    [
      'Se as listas são iguais, está sincronizado.',
      'Compare só a parte comum (as n primeiras posições).',
      'Se a parte comum difere, divergiu.',
    ],
    'É a verificação que o Git faz antes de aceitar um push: só aceita se o remoto for ancestral do que você envia.',
  ),
  rec: [
    associar(
      'Associe o comando ao efeito.',
      [
        ['clone', 'Baixa um repositório'],
        ['push', 'Envia commits locais'],
        ['pull', 'Traz e integra novidades'],
        ['fork', 'Cópia na sua conta'],
      ],
      'Comandos de remoto.',
    ),
    completar(
      'Complete: baixar um repositório.',
      'git ___ https://github.com/voce/projeto.git',
      [{ aceitas: ['clone'], feedback: 'clone baixa o repositório.' }],
      'Copiar.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre git fetch e git pull.',
    modelo:
      'O fetch só baixa os novos commits e atualiza as referências remotas, sem alterar sua branch. O pull faz o fetch e em seguida integra (merge ou rebase) as mudanças na sua branch atual.',
    rubrica: ['Disse que fetch só baixa', 'Disse que pull integra', 'Mencionou merge ou rebase'],
  },
  resumo: [
    'Git é local; GitHub hospeda o remoto.',
    'push envia, pull traz.',
    'Pull antes de push.',
    'Fork é cópia na sua conta.',
  ],
  cards: [
    ['O que é origin?', 'O remoto padrão.'],
    ['Fetch versus pull?', 'Fetch só baixa; pull integra.'],
    ['Por que push é recusado?', 'O remoto tem commits que você não tem.'],
    ['O que é upstream?', 'O repositório original de um fork.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: HTTPS e SSH.',
      'Cibersegurança: tokens e chaves.',
      'Engenharia de Software: colaboração.',
    ],
    profissional:
      'Quase toda vaga de desenvolvimento pressupõe clonar, enviar e sincronizar com remotos.',
  },
});
