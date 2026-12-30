import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl07 = montar({
  id: 'claude.m02.a03',
  titulo: 'Agentes e Claude Code: laço, permissões, Skills e subagentes',
  objetivo:
    'Entender o que é um agente, como o Claude Code funciona (CLAUDE.md, permissões, hooks, Skills, subagentes, MCP) e como trabalhar com ele com segurança.',
  pre: ['claude.m02.a02'],
  min: 50,
  diag: mc(
    'O que diferencia um agente de um chat comum?',
    'Ele age em um laço: planeja, usa ferramentas, observa e continua',
    [
      ['Ele responde só uma vez', 'Isso é um chat simples.'],
      ['Ele não usa modelo', 'Agentes usam modelos.'],
    ],
    'Laço de ação e observação.',
    0,
  ),
  simples: {
    titulo: 'Um colega que trabalha em ciclos',
    texto:
      'Um **agente** é um modelo trabalhando em um **laço**: ele entende o objetivo, escolhe uma ferramenta, observa o resultado e decide o próximo passo, até terminar ou pedir ajuda.\n\nO **Claude Code** é o agente de programação da Anthropic. Ele lê o seu código, edita arquivos, roda comandos e integra com ferramentas de desenvolvimento. Funciona no terminal, em extensões de IDE (VS Code, JetBrains), no aplicativo desktop e na web.\n\nPeças principais:\n- **CLAUDE.md:** arquivo na raiz do projeto com regras e contexto que ele lê a cada sessão.\n- **Permissões:** o que ele pode fazer sozinho, o que precisa perguntar e o que é proibido.\n- **Skills:** pacotes de instruções (`SKILL.md`) para tarefas repetíveis.\n- **Subagentes:** outros agentes que cuidam de partes da tarefa em paralelo.\n- **Hooks:** comandos que rodam antes ou depois de ações (por exemplo, formatar após editar).\n- **MCP:** conecta a Drive, Jira, Slack e outros.',
    essencial:
      'Agente = laço de planejar, agir e observar. Claude Code: CLAUDE.md, permissões, Skills, subagentes, hooks e MCP.',
    guiado:
      'Para trabalhar bem com um agente:\n1. Descreva o objetivo e como verificar o resultado.\n2. Peça um plano antes de tarefas grandes.\n3. Revise as mudanças (diff).\n4. Rode os testes antes de aceitar.',
    tecnico:
      'Uma **Skill** tem um `SKILL.md` com cabeçalho `name` e `description` (a descrição diz o que faz **e** quando usar); só o cabeçalho fica sempre carregado e o resto entra quando necessário (*divulgação progressiva*). As **permissões** seguem o princípio do menor privilégio: regras de negar vencem as de perguntar, que vencem as de permitir. Peça sempre uma forma de **verificar** (testes, lint, uma checagem visual): agentes funcionam muito melhor quando conseguem conferir o próprio trabalho. Peça confirmação antes de ações irreversíveis (apagar, forçar push, publicar). Mais agentes não é sempre melhor: subagentes custam tokens e coordenação; use quando as partes são independentes. Instalação e comandos mudam: siga a documentação oficial e a Claude Academy.',
  },
  analogia: {
    titulo: 'Estagiário com crachá',
    texto:
      'Um estagiário competente recebe um objetivo, um crachá com acessos limitados e um jeito de conferir o trabalho. Ele avança sozinho nas partes seguras e pergunta antes do que for arriscado. O CLAUDE.md é o manual da casa.',
    limites:
      'O estagiário tem bom senso próprio; um agente precisa que as regras estejam escritas e que as permissões sejam configuradas.',
  },
  demo: {
    titulo: 'Quem vence: negar, perguntar ou permitir',
    instrucoes: 'Execute e troque a ação.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const regras = { negar: ["rm -rf"], perguntar: ["git push"], permitir: ["npm test"] };\nconst acao = "git push origin main";\nconst casa = (lista) => lista.some((p) => acao.startsWith(p));\nconst decisao = casa(regras.negar) ? "negar" : casa(regras.perguntar) ? "perguntar" : casa(regras.permitir) ? "permitir" : "perguntar";\nconsole.log(decisao);',
    },
  },
  tecnica: {
    titulo: 'Dê ao agente como se conferir',
    texto:
      'Inclua no pedido o comando de teste ou a checagem que prova o sucesso. Um agente que consegue rodar os testes corrige os próprios erros.',
  },
  diagrama: {
    titulo: 'O laço do agente',
    nos: [
      { forma: 'inicio', texto: 'Objetivo recebido' },
      { forma: 'passo', texto: 'Escolhe ferramenta e age' },
      { forma: 'passo', texto: 'Observa o resultado' },
      { forma: 'decisao', texto: 'Terminou ou precisa de ajuda?' },
    ],
    descricao: 'Repete até concluir.',
  },
  exemplo: {
    titulo: 'Um CLAUDE.md simples',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '# Projeto TechMaster\n\n- Respostas em português do Brasil.\n- Rode `npm run check` antes de concluir qualquer tarefa.\n- Não mude arquivos em /content sem pedir.\n- Commits pequenos, com mensagem descritiva.',
    },
    comentarios: [
      { linha: 3, texto: 'Idioma e tom.' },
      { linha: 4, texto: 'Como o agente confere o próprio trabalho.' },
      { linha: 5, texto: 'Limite explícito de escopo.' },
      { linha: 6, texto: 'Hábito de equipe.' },
    ],
  },
  extra: {
    contexto:
      'Agentes de código já aceleram tarefas como testes, correções e revisões. O ganho vem de objetivos claros, boa verificação e permissões sob controle.',
    fundamentos:
      '**Agente:** laço de agir e observar.\n\n**CLAUDE.md:** regras do projeto.\n\n**Permissões:** menor privilégio.\n\n**Subagentes e Skills:** divisão e reuso.',
    casos:
      '**Caso 1: corrigir um bug.** Teste que falha vira critério.\n\n**Caso 2: revisar um PR.** Subagente de revisão.\n\n**Caso 3: rotina semanal.** Tarefa agendada.',
  },
  guiado: [
    mc(
      'Qual regra vence em caso de conflito?',
      'Negar',
      [
        ['Permitir', 'Permitir é o mais fraco.'],
        ['A que foi escrita primeiro', 'Não é pela ordem: negar prevalece.'],
      ],
      'Negar > perguntar > permitir.',
      0,
    ),
    mc(
      'O que o campo description de uma Skill precisa dizer?',
      'O que ela faz e quando usá-la',
      [
        ['Só o nome do autor', 'Isso não ajuda a escolher a Skill.'],
        ['Apenas a versão', 'A versão não orienta o uso.'],
      ],
      'Descrição serve para a escolha.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a decisão?',
      'const neg = ["rm"], per = ["git push"], per2 = ["npm test"];\nconst a = "git push";\nconst d = neg.some((p) => a.startsWith(p)) ? "negar" : per.some((p) => a.startsWith(p)) ? "perguntar" : "permitir";\nconsole.log(d);',
      ['perguntar'],
      'Não casa com negar, mas casa com perguntar.',
      [{ resposta: 'permitir', feedback: 'O comando está na lista de perguntar.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que pedir um jeito de verificar (testes)?',
      'Porque o agente consegue conferir e corrigir o próprio trabalho',
      [
        ['Porque deixa o modelo mais barato', 'Não altera o preço.'],
        ['Porque evita ler código', 'Ele continua lendo código.'],
      ],
      'Verificação melhora o resultado.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva decidirPermissao(acao, regras): regras é { negar: [prefixos], perguntar: [prefixos], permitir: [prefixos] }. Uma regra casa quando a ação começa com o prefixo. Precedência: se alguma regra de negar casa, devolva "negar"; senão, se alguma de perguntar casa, "perguntar"; senão, se alguma de permitir casa, "permitir"; se nenhuma casar, devolva "perguntar".',
    'function decidirPermissao(acao, regras) {\n  // seu código aqui\n}\n',
    'function decidirPermissao(acao, regras) {\n  const casa = (lista) => (lista ?? []).some((p) => acao.startsWith(p));\n  if (casa(regras.negar)) return "negar";\n  if (casa(regras.perguntar)) return "perguntar";\n  if (casa(regras.permitir)) return "permitir";\n  return "perguntar";\n}\n',
    'decidirPermissao',
    [
      {
        argumentos: ['npm test', { negar: ['rm'], perguntar: ['git push'], permitir: ['npm'] }],
        esperado: 'permitir',
      },
      {
        argumentos: [
          'git push origin main',
          { negar: ['rm'], perguntar: ['git push'], permitir: ['git'] },
        ],
        esperado: 'perguntar',
      },
      {
        argumentos: ['rm -rf build', { negar: ['rm'], perguntar: [], permitir: ['rm'] }],
        esperado: 'negar',
      },
      {
        argumentos: ['curl site', { negar: ['rm'], perguntar: ['git push'], permitir: ['npm'] }],
        esperado: 'perguntar',
      },
      {
        argumentos: ['git status', { negar: [], perguntar: [], permitir: ['git'] }],
        esperado: 'permitir',
      },
    ],
    [
      'Crie uma função auxiliar que testa startsWith em uma lista.',
      'Teste na ordem: negar, perguntar, permitir.',
      'Sem nenhuma regra casando, devolva "perguntar".',
    ],
    'É o princípio do menor privilégio aplicado às permissões do agente.',
  ),
  rec: [
    associar(
      'Associe a peça do Claude Code à função.',
      [
        ['CLAUDE.md', 'Regras e contexto do projeto'],
        ['Skill', 'Instruções empacotadas para uma tarefa'],
        ['Subagente', 'Agente que cuida de parte da tarefa'],
        ['Hook', 'Comando que roda antes ou depois de ações'],
      ],
      'Peças do Claude Code.',
    ),
    completar(
      'Complete: o arquivo de uma Skill.',
      '___.md',
      [{ aceitas: ['SKILL'] }],
      'Toda Skill tem um SKILL.md.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique como trabalhar com segurança com um agente de código.',
    modelo:
      'Dou um objetivo claro e um jeito de verificar (testes), peço um plano em tarefas grandes, limito as permissões (negar o perigoso, perguntar o que for sensível) e revisito as mudanças antes de aceitar. Ações irreversíveis exigem confirmação, e regras fixas ficam no CLAUDE.md.',
    rubrica: [
      'Citou verificação ou testes',
      'Citou permissões ou menor privilégio',
      'Citou revisar as mudanças ou confirmar ações irreversíveis',
    ],
  },
  resumo: [
    'Agente: laço de agir e observar.',
    'Claude Code: CLAUDE.md, permissões, Skills, subagentes, hooks e MCP.',
    'Negar vence perguntar, que vence permitir.',
    'Sempre dê um jeito de verificar.',
  ],
  cards: [
    ['O que é um agente?', 'Um modelo em laço de ação e observação.'],
    ['O que é CLAUDE.md?', 'Regras do projeto lidas a cada sessão.'],
    ['O que é uma Skill?', 'Pasta com SKILL.md para uma tarefa.'],
    ['Por que dar testes?', 'O agente confere o próprio trabalho.'],
  ],
  conexoes: {
    disciplinas: [
      'GitHub: PRs e revisão por agentes.',
      'Engenharia de Software: testes e CI.',
      'Cibersegurança: menor privilégio.',
    ],
    profissional: 'Agentes aumentam a produtividade de quem sabe orientá-los e verificá-los.',
  },
});
