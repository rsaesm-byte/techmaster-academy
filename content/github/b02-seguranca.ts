import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh06 = montar({
  id: 'github.m02.a02',
  titulo: 'Segurança no GitHub: segredos, tokens e permissões',
  objetivo:
    'Evitar vazamento de credenciais, usar segredos e tokens com o menor privilégio e proteger a conta e o repositório.',
  pre: ['github.m02.a01'],
  min: 40,
  diag: mc(
    'O que fazer se uma senha ou token foi enviado a um repositório?',
    'Revogar a credencial e gerar outra',
    [
      ['Apagar o commit e continuar usando', 'O histórico e os clones ainda guardam o valor.'],
      ['Nada, repositórios são seguros', 'Credenciais expostas devem ser trocadas.'],
    ],
    'Considere a credencial comprometida.',
  ),
  simples: {
    titulo: 'Segredo no repositório é segredo perdido',
    texto:
      'Nunca grave **senhas, tokens ou chaves** no código. Mesmo apagando o commit, o valor continua no histórico e em clones. Use **segredos do repositório** (`secrets`) para a CI, variáveis de ambiente para o código e um `.gitignore` para arquivos locais como `.env`.\n\nProteja a conta com **autenticação em dois fatores** e dê a cada token só as **permissões mínimas** (princípio do menor privilégio).',
    essencial: 'Segredos ficam fora do código; troque o que vazou; dê o mínimo de permissão.',
    guiado:
      'Se vazou:\n1. Revogue a credencial agora.\n2. Gere uma nova e guarde em secrets.\n3. Remova do código (e, se necessário, do histórico).\n4. Ative secret scanning.',
    tecnico:
      'O GitHub oferece *secret scanning* e *push protection* (bloqueia pushes com padrões de tokens conhecidos), *Dependabot* (alertas e atualizações de dependências vulneráveis), *code scanning* (CodeQL) e *security advisories*. Prefira tokens de granularidade fina com expiração, ou OIDC para a CI falar com a nuvem sem segredo fixo. Limpar histórico (`git filter-repo`) não substitui a revogação. Branches protegidas e revisão obrigatória reduzem o risco de código malicioso.',
  },
  analogia: {
    titulo: 'Chave embaixo do tapete',
    texto:
      'Deixar a chave embaixo do tapete é conveniente até alguém olhar lá. Mesmo trocando o tapete, quem viu a chave ainda a tem: é preciso trocar a fechadura.',
    limites: 'Revogar é trocar a fechadura; apagar o commit só tira o tapete.',
  },
  demo: {
    titulo: 'Procurar segredos',
    instrucoes: 'Execute e adicione uma linha com token.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const linhas = ["nome = \\"app\\"", "token = \\"ghp_exemplo123\\"", "porta = 8080"];\nconst suspeitas = linhas.map((l, i) => [i + 1, l]).filter(([, l]) => l.includes("ghp_") || l.includes("senha")).map(([i]) => i);\nconsole.log(suspeitas);',
    },
  },
  tecnica: {
    titulo: 'Menor privilégio',
    texto:
      'Crie tokens só com as permissões necessárias, com prazo curto. Se vazar, o estrago é limitado.',
  },
  diagrama: {
    titulo: 'Resposta a um vazamento',
    nos: [
      { forma: 'inicio', texto: 'Credencial exposta' },
      { forma: 'passo', texto: 'Revogar imediatamente' },
      { forma: 'passo', texto: 'Gerar nova e guardar em secrets' },
      { forma: 'fim', texto: 'Remover do código e ativar scanning' },
    ],
    descricao: 'Revogar vem antes de limpar.',
  },
  exemplo: {
    titulo: 'Usar segredo na CI',
    codigo: {
      linguagem: 'python',
      fonte: 'steps:\n  - run: ./deploy.sh\n    env:\n      TOKEN: ${{ secrets.DEPLOY_TOKEN }}',
    },
    comentarios: [
      { linha: 3, texto: 'O valor vem do cofre de segredos e não aparece no código ou nos logs.' },
    ],
  },
  extra: {
    contexto:
      'Credenciais vazadas em repositórios públicos são exploradas em minutos por robôs; segurança aqui é rotina, não exceção.',
    fundamentos:
      '**Secret:** valor guardado fora do código.\n\n**.gitignore:** arquivos que o Git ignora.\n\n**2FA:** segundo fator de login.\n\n**Menor privilégio:** só as permissões necessárias.\n\n**Dependabot:** atualiza dependências vulneráveis.',
    casos:
      '**Caso 1: .env commitado.** Chaves públicas.\n\n**Caso 2: token com permissão total.** Dano grande se vazar.\n\n**Caso 3: dependência vulnerável.** Falha herdada.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'linha = "senha = abc"\nprint("senha" in linha)',
      ['True'],
      'A palavra aparece na linha.',
      [{ resposta: 'False', feedback: 'O texto contém senha.' }],
      [],
      'python',
    ),
    mc(
      'Por que apagar o commit não resolve um vazamento?',
      'O valor continua no histórico e em clones',
      [
        ['Porque o Git não apaga nada nunca', 'Pode-se reescrever, mas clones já têm o valor.'],
        ['Porque apagar é proibido', 'Não é proibido, mas é insuficiente.'],
      ],
      'Revogue a credencial.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'lista = [1, 2, 3]\nprint(len([x for x in lista if x > 1]))',
      ['2'],
      'Dois itens maiores que 1.',
      [{ resposta: '3', feedback: 'O 1 não passa.' }],
      [],
      'python',
    ),
    mc(
      'O que é o princípio do menor privilégio?',
      'Dar só as permissões necessárias',
      [
        ['Dar acesso total para facilitar', 'É o contrário.'],
        ['Não dar acesso a ninguém', 'Quem precisa deve ter o mínimo.'],
      ],
      'Reduz o dano de um vazamento.',
    ),
  ],
  desafio: programaPy(
    'Escreva achar_segredos(linhas): recebe uma lista de linhas de um arquivo e devolve a lista dos números das linhas (começando em 1) que parecem conter segredo: linhas que contenham "ghp_" ou "AKIA" ou que (em minúsculas) contenham "senha=" ou "password=" sem espaços.',
    'def achar_segredos(linhas):\n    # seu código aqui\n    pass\n',
    'def achar_segredos(linhas):\n    saida = []\n    for i in range(len(linhas)):\n        l = linhas[i]\n        m = l.lower()\n        if "ghp_" in l or "AKIA" in l or "senha=" in m or "password=" in m:\n            saida.append(i + 1)\n    return saida\n',
    'achar_segredos',
    [
      { argumentos: [['nome=app', 'token=ghp_exemplo', 'porta=80']], esperado: [2] },
      { argumentos: [[]], esperado: [] },
      { argumentos: [['PASSWORD=x', 'senha=1', 'senha = 1']], esperado: [1, 2] },
      { argumentos: [['chave AKIAEXEMPLO']], esperado: [1] },
      { argumentos: [['ok', 'ok']], esperado: [] },
    ],
    [
      'Percorra as linhas pelo índice; o número da linha é i + 1.',
      'Compare em minúsculas para senha= e password=.',
      'ghp_ e AKIA são sensíveis a maiúsculas.',
    ],
    'É a ideia do secret scanning: reconhecer padrões conhecidos em cada linha e apontar onde olhar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Secret', 'Valor guardado fora do código'],
        ['2FA', 'Segundo fator de login'],
        ['Dependabot', 'Alertas e atualizações de dependências'],
        ['Push protection', 'Bloqueia push com segredos'],
      ],
      'Segurança no GitHub.',
    ),
    completar(
      'Complete: ignorar o arquivo de variáveis locais.',
      'echo ".___" >> .gitignore',
      [{ aceitas: ['env'], feedback: '.env guarda variáveis locais.' }],
      'Environment.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique o que fazer ao descobrir que um token foi enviado a um repositório.',
    modelo:
      'Considerar o token comprometido, revogá-lo imediatamente e gerar outro, guardando em secrets. Depois remover do código, ativar o secret scanning e, se preciso, limpar o histórico. Apagar o commit sozinho não basta, pois o valor continua em clones e no histórico.',
    rubrica: [
      'Citou revogar a credencial',
      'Citou guardar em secrets ou gerar novo',
      'Disse que apagar o commit não basta',
    ],
  },
  resumo: [
    'Segredo fora do código.',
    'Vazou, revogue.',
    '2FA e menor privilégio.',
    'Ative scanning e Dependabot.',
  ],
  cards: [
    ['Onde guardar segredos na CI?', 'Em secrets.'],
    ['Vazou o que fazer?', 'Revogar e gerar outro.'],
    ['O que é menor privilégio?', 'Só o necessário.'],
    ['Para que serve o Dependabot?', 'Atualizar dependências vulneráveis.'],
  ],
  conexoes: {
    disciplinas: [
      'Cibersegurança: gestão de credenciais.',
      'Governança: LGPD e incidentes.',
      'Infraestrutura: gestão de segredos.',
    ],
    profissional: 'Vazar uma chave é um dos incidentes mais comuns e evitáveis do desenvolvimento.',
  },
});
