import { completar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const an05 = montar({
  id: 'aspnet-legado.m01.a05',
  titulo: 'Migrando o legado: estratégia, camadas e .NET moderno',
  objetivo:
    'Planejar a modernização gradual de um sistema ASP.NET legado, separando camadas e escolhendo o que migrar primeiro.',
  pre: ['aspnet-legado.m01.a04'],
  min: 45,
  diag: mc(
    'Qual é o risco de reescrever um sistema legado inteiro de uma vez?',
    'Demorar muito e perder regras de negócio escondidas no código antigo',
    [
      ['Gastar menos que o esperado', 'Raramente acontece.'],
      ['Ficar rápido demais', 'Não é um risco.'],
    ],
    'Reescrita total é arriscada.',
    0,
  ),
  simples: {
    titulo: 'Trocar o motor com o carro andando',
    texto:
      'A forma mais segura de modernizar é **migrar aos poucos**, no padrão **strangler** (estrangulador): coloca-se uma camada na frente, e cada funcionalidade nova ou reescrita passa a ser atendida pelo sistema moderno, até o antigo ser desligado.\n\nOs passos usuais:\n1. **Mapear** o que existe (páginas, regras, integrações, uso).\n2. **Separar camadas:** tirar regras de negócio do code-behind para classes de serviço.\n3. **Cobrir com testes** o que for migrado.\n4. **Migrar por prioridade:** baixo risco e alto valor primeiro.\n5. **Mover** para .NET moderno (ASP.NET Core) e, no front-end, para Vue.js consumindo uma API.',
    essencial:
      'Migre aos poucos: mapear, separar camadas, testar, priorizar e mover. Padrão strangler.',
    guiado:
      'Para escolher o que migrar primeiro:\n1. Liste as telas e meça uso e risco.\n2. Comece pelas de baixo risco e alto uso.\n3. Deixe as mais acopladas por último.\n4. Entregue em partes pequenas.',
    tecnico:
      'O **.NET Framework** (Windows) e o **.NET** moderno (multiplataforma, antes .NET Core) são plataformas diferentes: bibliotecas antigas podem não existir ou precisar de ajustes. O **.NET Upgrade Assistant** ajuda, mas não substitui a análise. Web Forms não tem equivalente direto no ASP.NET Core: as telas viram MVC/Razor Pages ou uma API com front-end Vue. Um **proxy reverso** (como o YARP) permite rotear parte das URLs ao sistema novo. Mantenha o banco compartilhado no início, para reduzir o risco.',
  },
  analogia: {
    titulo: 'Reforma com a casa habitada',
    texto:
      'Você reforma um cômodo por vez enquanto a família continua morando. Primeiro o banheiro, depois a cozinha; a estrutura só mexe no final.',
    limites: 'Numa reforma real tudo é visível; no software as dependências ocultas surpreendem.',
  },
  demo: {
    titulo: 'Escolhendo a ordem',
    instrucoes: 'Execute: ordena por risco crescente e uso decrescente.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const telas = [{ n: "Login", risco: 3, uso: 90 }, { n: "Relatório", risco: 1, uso: 40 }, { n: "Cadastro", risco: 1, uso: 80 }];\nconsole.log(telas.sort((a, b) => a.risco - b.risco || b.uso - a.uso).map(t => t.n));',
    },
  },
  tecnica: {
    titulo: 'Testes antes de mexer',
    texto:
      'Escreva testes que descrevem o comportamento atual antes de migrar. Eles provam que a versão nova faz o mesmo que a antiga.',
  },
  diagrama: {
    titulo: 'Migração gradual',
    nos: [
      { forma: 'inicio', texto: 'Mapear telas, regras e integrações' },
      { forma: 'passo', texto: 'Separar regras de negócio em serviços' },
      { forma: 'passo', texto: 'Migrar tela a tela, com testes' },
      { forma: 'fim', texto: 'Desligar o sistema antigo' },
    ],
    descricao: 'Cada etapa entrega valor.',
  },
  exemplo: {
    titulo: 'Regra tirada do code-behind',
    codigo: {
      linguagem: 'csharp',
      fonte:
        '// Antes: regra dentro do botão (Web Forms)\nprotected void btnSalvar_Click(object s, EventArgs e) {\n    if (decimal.Parse(txtValor.Text) > 1000) lblAviso.Text = "Aprovação";\n}\n\n// Depois: regra em um serviço, reaproveitável por qualquer tela ou API\npublic class RegraDePedido {\n    public bool PrecisaAprovacao(decimal valor) => valor > 1000;\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Regra misturada com a tela: difícil de testar.' },
      { linha: 7, texto: 'Classe sem dependência de tela.' },
      { linha: 8, texto: 'Fácil de testar e de reaproveitar na API nova.' },
    ],
  },
  extra: {
    contexto:
      'Empresas com sistemas antigos precisam de profissionais que entendam o legado e o moderno. Essa é uma das trilhas de carreira mais valorizadas em .NET.',
    fundamentos:
      '**Strangler:** substituição gradual.\n\n**Camadas:** apresentação, regras, dados.\n\n**.NET Framework x .NET:** plataformas diferentes.\n\n**Proxy reverso:** divide o tráfego entre sistemas.',
    casos:
      '**Caso 1: tela de consulta.** Baixo risco, migra primeiro.\n\n**Caso 2: fechamento mensal.** Alto risco, por último e com testes.\n\n**Caso 3: nova funcionalidade.** Já nasce no sistema moderno.',
  },
  guiado: [
    mc(
      'O que o padrão strangler faz?',
      'Substitui o sistema antigo aos poucos, parte por parte',
      [
        ['Reescreve tudo em uma noite', 'É o contrário.'],
        ['Apaga o banco', 'Não apaga o banco.'],
      ],
      'Gradual.',
      0,
    ),
    mc(
      'Por que tirar regras do code-behind?',
      'Para testar e reaproveitar a regra fora da tela',
      [
        ['Para o site ficar mais bonito', 'Não é visual.'],
        ['Porque o C# proíbe', 'Não proíbe.'],
      ],
      'Regras em serviços.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const t = [{ n: "A", r: 2 }, { n: "B", r: 1 }];\nconsole.log(t.sort((a, b) => a.r - b.r).map(x => x.n).join(","));',
      ['B,A'],
      'Menor risco primeiro.',
      [{ resposta: 'A,B', feedback: 'Ordem original, sem ordenar.' }],
      [],
      'javascript',
    ),
    mc(
      'O ASP.NET Core roda Web Forms?',
      'Não, Web Forms não existe no .NET moderno',
      [
        ['Sim, sem mudanças', 'Não há suporte.'],
        ['Só no Linux', 'Não há suporte em nenhum sistema.'],
      ],
      'As telas precisam ser refeitas.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva ordenarMigracao(telas): telas é uma lista de { nome, risco, uso }. Devolva a lista dos NOMES na ordem de migração: menor risco primeiro; em empate, maior uso primeiro; em novo empate, ordem alfabética do nome. Não modifique a lista recebida.',
    'function ordenarMigracao(telas) {\n  // seu código aqui\n}\n',
    'function ordenarMigracao(telas) {\n  return [...telas]\n    .sort((a, b) => a.risco - b.risco || b.uso - a.uso || a.nome.localeCompare(b.nome))\n    .map((t) => t.nome);\n}\n',
    'ordenarMigracao',
    [
      {
        argumentos: [
          [
            { nome: 'Login', risco: 3, uso: 90 },
            { nome: 'Relatório', risco: 1, uso: 40 },
            { nome: 'Cadastro', risco: 1, uso: 80 },
          ],
        ],
        esperado: ['Cadastro', 'Relatório', 'Login'],
      },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'B', risco: 2, uso: 10 },
            { nome: 'A', risco: 2, uso: 10 },
          ],
        ],
        esperado: ['A', 'B'],
      },
      { argumentos: [[{ nome: 'X', risco: 1, uso: 5 }]], esperado: ['X'] },
    ],
    [
      'Copie a lista com [...telas] antes de ordenar.',
      'Compare risco crescente, uso decrescente e nome.',
      'Use localeCompare para o desempate alfabético e map para devolver só os nomes.',
    ],
    'É a priorização do plano de migração: ganho rápido com pouco risco.',
  ),
  rec: [
    ordenar(
      'Ordene os passos da modernização.',
      [
        'Mapear o sistema',
        'Separar regras em serviços',
        'Cobrir com testes',
        'Migrar por prioridade',
        'Desligar o sistema antigo',
      ],
      'Do mapeamento ao desligamento.',
    ),
    completar(
      'Complete: o padrão de substituição gradual.',
      'Padrão ___',
      [{ aceitas: ['strangler', 'estrangulador'] }],
      'Strangler: o novo cresce em volta do velho.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que migrar aos poucos costuma ser melhor que reescrever tudo.',
    modelo:
      'A reescrita total demora, para de entregar valor e perde regras de negócio escondidas no código antigo. Migrar por partes entrega resultados cedo, permite testar cada parte, reduz o risco e mantém o sistema funcionando durante a transição.',
    rubrica: [
      'Citou o risco ou demora da reescrita total',
      'Citou entregas e testes por partes',
      'Falou em manter o sistema funcionando',
    ],
  },
  resumo: [
    'Migre aos poucos (strangler).',
    'Separe regras de negócio das telas.',
    'Teste antes de mexer.',
    'Priorize baixo risco e alto uso.',
  ],
  cards: [
    ['O que é strangler?', 'Substituição gradual do sistema antigo.'],
    ['Web Forms no .NET moderno?', 'Não existe; as telas são refeitas.'],
    ['O que migrar primeiro?', 'Baixo risco e alto uso.'],
    ['Por que testar antes?', 'Prova que a versão nova faz o mesmo.'],
  ],
  conexoes: {
    disciplinas: [
      'Vue.js: o novo front-end.',
      'C# e ASP.NET Web API: o novo back-end.',
      'Engenharia de Software: refatoração e testes.',
    ],
    profissional: 'Modernizar legado é um dos trabalhos mais comuns de times .NET.',
  },
});
