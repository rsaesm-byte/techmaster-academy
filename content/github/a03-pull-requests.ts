import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh03 = montar({
  id: 'github.m01.a03',
  titulo: 'Pull requests e revisão de código',
  objetivo:
    'Abrir e revisar pull requests, entender as proteções de branch e decidir quando um PR pode ser mesclado.',
  pre: ['github.m01.a02'],
  min: 40,
  diag: mc(
    'Para que serve um pull request?',
    'Propor mudanças de uma branch para revisão antes de mesclar',
    [
      ['Apagar um repositório', 'Não é função do PR.'],
      ['Baixar o projeto', 'Isso é clone.'],
    ],
    'Pedido de integração com conversa.',
  ),
  simples: {
    titulo: 'Pedir para integrar, com revisão',
    texto:
      'Um **pull request (PR)** pede para mesclar uma branch na outra (normalmente a `main`). Ele reúne as mudanças, uma **descrição**, a conversa e as **verificações automáticas**. Colegas fazem **revisão de código**: comentam, pedem mudanças ou aprovam.\n\nA **proteção de branch** impõe regras: número mínimo de aprovações, testes passando e nenhuma mudança solicitada em aberto.',
    essencial:
      'PR = proposta + revisão + verificações. Regras de proteção decidem se pode mesclar.',
    guiado:
      'Antes de mesclar:\n1. O PR não está em rascunho.\n2. Há aprovações suficientes.\n3. Todos os checks passaram.\n4. Ninguém pediu mudanças.',
    tecnico:
      'Estratégias de merge: *merge commit* (preserva todos os commits), *squash* (um commit só) e *rebase and merge* (histórico linear). CODEOWNERS exige revisão de donos de arquivos. Boas descrições explicam o quê, por quê e como testar; PRs pequenos (menos de ~400 linhas) são revisados melhor. Revisão cuida de lógica, legibilidade, testes e segurança, não de gosto pessoal.',
  },
  analogia: {
    titulo: 'Entrega com conferência',
    texto:
      'Antes de uma encomenda sair, outra pessoa confere o conteúdo, o rótulo e o lacre. O PR é essa conferência antes de a mudança entrar na versão principal.',
    limites: 'Conferência demais atrasa; de menos deixa passar erros.',
  },
  demo: {
    titulo: 'Pode mesclar?',
    instrucoes: 'Execute e mude as aprovações.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const pr = { rascunho: false, aprovacoes: 1, minimo: 2, checks: ["ok", "ok"], pedidos: 0 };\nconst motivos = [];\nif (pr.rascunho) motivos.push("rascunho");\nif (pr.aprovacoes < pr.minimo) motivos.push("poucas aprovações");\nif (pr.checks.includes("falhou")) motivos.push("checks falhando");\nif (pr.pedidos > 0) motivos.push("mudanças solicitadas");\nconsole.log(motivos.length === 0, motivos);',
    },
  },
  tecnica: {
    titulo: 'PRs pequenos e descrições claras',
    texto:
      'Um PR por assunto, com contexto e passos de teste. Fica mais rápido de revisar e mais fácil de desfazer.',
  },
  diagrama: {
    titulo: 'Ciclo do pull request',
    nos: [
      { forma: 'inicio', texto: 'Abrir PR da branch de trabalho' },
      { forma: 'passo', texto: 'Checks automáticos rodam' },
      { forma: 'passo', texto: 'Revisão: comentários e correções' },
      { forma: 'fim', texto: 'Aprovado: mesclar na main' },
    ],
    descricao: 'Conversa e automação juntas.',
  },
  exemplo: {
    titulo: 'Descrição de PR',
    codigo: {
      linguagem: 'python',
      fonte:
        '## O quê\nValida o CPF no cadastro.\n\n## Por quê\nCadastros inválidos chegavam ao banco.\n\n## Como testar\n1. Rode os testes.\n2. Cadastre um CPF inválido.',
    },
    comentarios: [
      { linha: 1, texto: 'O quê: resumo da mudança.' },
      { linha: 4, texto: 'Por quê: o motivo, que o código não mostra.' },
      { linha: 7, texto: 'Como testar: passos para o revisor.' },
    ],
  },
  extra: {
    contexto:
      'Revisão de código é a prática que mais reduz defeitos e espalha conhecimento na equipe.',
    fundamentos:
      '**PR:** pedido de mesclagem.\n\n**Revisão:** leitura crítica de outra pessoa.\n\n**Check:** verificação automática.\n\n**Proteção de branch:** regras obrigatórias.\n\n**Squash:** juntar commits em um.',
    casos:
      '**Caso 1: PR gigante.** Ninguém revisa de verdade.\n\n**Caso 2: aprovar sem ler.** Defeitos passam.\n\n**Caso 3: força o merge com checks vermelhos.** Quebra a main.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'aprovacoes, minimo = 1, 2\nprint(aprovacoes >= minimo)',
      ['False'],
      '1 aprovação é menos que 2.',
      [{ resposta: 'True', feedback: 'Faltam aprovações.' }],
      [],
      'python',
    ),
    mc(
      'O que a proteção de branch faz?',
      'Impõe regras antes de aceitar mudanças na branch',
      [
        ['Apaga commits antigos', 'Não apaga.'],
        ['Compila o código', 'Compilar é função da CI.'],
      ],
      'Regras obrigatórias.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'checks = ["ok", "falhou", "ok"]\nprint("falhou" in checks)',
      ['True'],
      'Há um check falhando.',
      [{ resposta: 'False', feedback: 'O segundo check falhou.' }],
      [],
      'python',
    ),
    mc(
      'Qual característica torna um PR mais fácil de revisar?',
      'Ser pequeno e ter descrição clara',
      [
        ['Ter muitos assuntos', 'Mistura dificulta.'],
        ['Não ter testes', 'Sem testes, a revisão é mais difícil.'],
      ],
      'Foco e contexto.',
    ),
  ],
  desafio: programaPy(
    'Escreva pode_mesclar(pr): pr é um dicionário com "rascunho" (bool), "aprovacoes" (int), "minimo" (int), "checks" (lista de "ok" ou "falhou") e "pedidos" (mudanças solicitadas em aberto). Devolva [True, []] se puder mesclar, ou [False, motivos], com os motivos (textos) nesta ordem: "rascunho", "poucas aprovações", "checks falhando", "mudanças solicitadas" — incluindo só os que se aplicam.',
    'def pode_mesclar(pr):\n    motivos = []\n    # seu código aqui\n    return [len(motivos) == 0, motivos]\n',
    'def pode_mesclar(pr):\n    motivos = []\n    if pr["rascunho"]:\n        motivos.append("rascunho")\n    if pr["aprovacoes"] < pr["minimo"]:\n        motivos.append("poucas aprovações")\n    if "falhou" in pr["checks"]:\n        motivos.append("checks falhando")\n    if pr["pedidos"] > 0:\n        motivos.append("mudanças solicitadas")\n    return [len(motivos) == 0, motivos]\n',
    'pode_mesclar',
    [
      {
        argumentos: [
          { rascunho: false, aprovacoes: 2, minimo: 2, checks: ['ok', 'ok'], pedidos: 0 },
        ],
        esperado: [true, []],
      },
      {
        argumentos: [{ rascunho: true, aprovacoes: 0, minimo: 1, checks: ['ok'], pedidos: 0 }],
        esperado: [false, ['rascunho', 'poucas aprovações']],
      },
      {
        argumentos: [
          { rascunho: false, aprovacoes: 1, minimo: 2, checks: ['ok', 'falhou'], pedidos: 1 },
        ],
        esperado: [false, ['poucas aprovações', 'checks falhando', 'mudanças solicitadas']],
      },
      {
        argumentos: [{ rascunho: false, aprovacoes: 3, minimo: 1, checks: [], pedidos: 0 }],
        esperado: [true, []],
      },
      {
        argumentos: [{ rascunho: false, aprovacoes: 1, minimo: 1, checks: ['falhou'], pedidos: 2 }],
        esperado: [false, ['checks falhando', 'mudanças solicitadas']],
      },
    ],
    [
      'Comece com a lista de motivos vazia.',
      'Teste cada regra em ordem e acrescente o motivo.',
      'O primeiro valor é True quando não há motivos.',
    ],
    'É a lógica das regras de proteção de branch: cada regra que falha vira um motivo exibido no PR.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Pull request', 'Proposta de mesclagem com revisão'],
        ['Check', 'Verificação automática'],
        ['Squash', 'Juntar commits em um'],
        ['CODEOWNERS', 'Donos que precisam revisar'],
      ],
      'Pull requests.',
    ),
    completar(
      'Complete: o PR serve para pedir a ___ de uma branch.',
      'pedir a ___ da branch',
      [{ aceitas: ['mesclagem', 'integração', 'mescla'], feedback: 'O PR pede a mesclagem.' }],
      'Integrar.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um PR pequeno com boa descrição é melhor que um PR grande.',
    modelo:
      'PR pequeno é revisado com atenção, tem menos risco e é fácil de desfazer. A descrição dá o contexto (o quê, por quê e como testar), o que acelera a revisão e reduz erros e retrabalho.',
    rubrica: [
      'Citou revisão mais atenta e menos risco',
      'Citou facilidade de reverter',
      'Citou o papel da descrição',
    ],
  },
  resumo: [
    'PR = proposta com revisão.',
    'Checks e aprovações protegem a main.',
    'PRs pequenos e bem descritos.',
    'Squash, merge ou rebase: estratégias.',
  ],
  cards: [
    ['O que é PR?', 'Pedido de mesclagem com revisão.'],
    ['O que é proteção de branch?', 'Regras obrigatórias.'],
    ['O que é squash?', 'Juntar commits em um.'],
    ['O que descrever?', 'O quê, por quê e como testar.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: qualidade e revisão.',
      'Governança: controle de mudanças.',
      'Cibersegurança: revisão de segurança.',
    ],
    profissional: 'Revisão de PR é rotina diária em equipes de desenvolvimento.',
  },
});
