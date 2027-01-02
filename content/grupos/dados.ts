/**
 * Grupos de estudo: conjuntos de disciplinas, de escolas diferentes, reunidos em torno de um
 * objetivo. Uma disciplina pode estar em vários grupos; o grupo só aponta para ela.
 */
export interface ItemGrupo {
  disciplina: string;
  /** 'citada': apareceu na conversa que originou o grupo. 'base': pré-requisito ou apoio. */
  papel: 'citada' | 'base';
  porque: string;
  /** Disciplina ainda em construção: aparece no grupo, mas ainda não tem aulas. */
  planejada?: true;
}

export interface Grupo {
  id: string;
  titulo: string;
  resumo: string;
  origem: string;
  itens: ItemGrupo[];
}

export const GRUPOS: Grupo[] = [
  {
    id: 'stack-dev-empresa',
    titulo: 'Stack de desenvolvimento da empresa',
    resumo: 'As tecnologias de uma área de desenvolvimento corporativa, na ordem de estudo.',
    origem: 'Back-end .NET / C#, front-end Vue.js, SQL Server, um pouco de Node e Flutter.',
    itens: [
      {
        disciplina: 'javascript',
        papel: 'base',
        porque: 'Vue.js e Node.js são JavaScript: comece pela linguagem.',
      },
      {
        disciplina: 'web',
        papel: 'base',
        porque: 'Todo front-end, em Vue ou não, é HTML e CSS por baixo.',
      },
      {
        disciplina: 'sql',
        papel: 'base',
        porque: 'A linguagem de consulta que o SQL Server estende.',
      },
      {
        disciplina: 'bancos',
        papel: 'base',
        porque: 'Modelagem, chaves e transações valem para qualquer banco relacional.',
      },
      {
        disciplina: 'poo',
        papel: 'base',
        porque: 'C# e Dart são orientados a objetos: classes, herança e interfaces.',
      },
      {
        disciplina: 'csharp',
        papel: 'citada',
        porque:
          'Back-end e serviços da empresa são em .NET / C#. Inclui ASP.NET Web API e Entity Framework.',
      },
      {
        disciplina: 'sql-server',
        papel: 'citada',
        porque: 'O banco de dados da empresa é SQL Server (T-SQL).',
      },
      {
        disciplina: 'vue',
        papel: 'citada',
        porque: 'O front-end moderno da empresa é Vue.js.',
      },
      {
        disciplina: 'aspnet-legado',
        papel: 'citada',
        porque: 'Ainda existe ASP.NET legado (Web Forms e MVC clássico) para manter e migrar.',
      },
      {
        disciplina: 'nodejs',
        papel: 'citada',
        porque: 'Parte dos serviços usa Node.js.',
      },
      {
        disciplina: 'flutter',
        papel: 'citada',
        porque: 'O aplicativo móvel é feito em Flutter (Dart).',
      },
      {
        disciplina: 'fastapi-api',
        papel: 'base',
        porque: 'APIs REST: o contrato entre front-end, mobile e serviços, em qualquer linguagem.',
      },
      {
        disciplina: 'github',
        papel: 'base',
        porque: 'Versionamento, branches e pull requests, rotina de qualquer equipe.',
      },
      {
        disciplina: 'engsoft',
        papel: 'base',
        porque: 'Testes, arquitetura e metodologias ágeis: como o time trabalha.',
      },
    ],
  },
  {
    id: 'claude-completo',
    titulo: 'Claude: do primeiro uso ao visual único',
    resumo:
      'Tudo para trabalhar bem com o Claude: usar, pedir, construir e dar identidade visual aos seus sistemas.',
    origem: 'O curso de Claude, as atualizações e o módulo visual num só lugar.',
    itens: [
      {
        disciplina: 'ia',
        papel: 'base',
        porque: 'Como os modelos de linguagem funcionam por dentro.',
      },
      {
        disciplina: 'prompt',
        papel: 'base',
        porque: 'A base de engenharia de prompt que o curso de Claude aprofunda.',
      },
      {
        disciplina: 'claude',
        papel: 'citada',
        porque:
          'O curso completo: modelos, API, agentes, Claude Code, atualizações e módulo visual.',
      },
      {
        disciplina: 'web',
        papel: 'base',
        porque: 'HTML e CSS são a matéria-prima de qualquer efeito, animação e transição.',
      },
      {
        disciplina: 'javascript',
        papel: 'base',
        porque: 'Movimento por código, interações e a lógica dos desafios do módulo visual.',
      },
      {
        disciplina: 'ux',
        papel: 'base',
        porque: 'Hierarquia, usabilidade e acessibilidade: o que separa o bonito do bom.',
      },
      {
        disciplina: 'llm-rag',
        papel: 'base',
        porque: 'Dar contexto e fontes ao modelo: o passo seguinte depois do básico com o Claude.',
      },
      {
        disciplina: 'github',
        papel: 'base',
        porque: 'O Claude Code trabalha sobre repositórios: commits, branches e revisão.',
      },
    ],
  },
  {
    id: 'vaga-testes-ti',
    titulo: 'Vaga: Analista de Testes de TI Jr',
    resumo: 'Preparação para a vaga de testes: automação, casos de teste, web, mobile e ERP.',
    origem: 'Vaga presencial em São Paulo: TestComplete (C# ou JavaScript), CTFL e Azure DevOps.',
    itens: [
      {
        disciplina: 'testes',
        papel: 'citada',
        porque: 'O coração da vaga: casos, técnicas, automação, defeitos, CTFL e Azure DevOps.',
      },
      {
        disciplina: 'ctfl',
        papel: 'citada',
        porque:
          'Treinamento completo para o exame CTFL 4.0 citado na vaga: programa, técnicas K3 e estratégia de prova.',
      },
      {
        disciplina: 'engsoft',
        papel: 'citada',
        porque: 'Testes funcionais, integrados e de aceite, e o lugar dos testes no ciclo de vida.',
      },
      {
        disciplina: 'csharp',
        papel: 'citada',
        porque: 'O TestComplete aceita scripts em C#: a linguagem da automação.',
      },
      {
        disciplina: 'javascript',
        papel: 'citada',
        porque: 'Alternativa de linguagem para os scripts de teste automatizado.',
      },
      {
        disciplina: 'web',
        papel: 'base',
        porque: 'Testar sistemas web exige entender HTML, CSS e como a página se comporta.',
      },
      {
        disciplina: 'sql',
        papel: 'base',
        porque: 'Montar massa de dados e conferir o resultado direto no banco.',
      },
      {
        disciplina: 'flutter',
        papel: 'base',
        porque: 'Noção de como um aplicativo móvel é construído, para testá-lo melhor.',
      },
      {
        disciplina: 'github',
        papel: 'base',
        porque: 'Versionar os scripts de teste; a base para o Azure DevOps e o TFS.',
      },
      {
        disciplina: 'devops',
        papel: 'base',
        porque:
          'Integração e entrega contínuas: onde os testes automáticos rodam a cada alteração, como no Azure DevOps.',
      },
    ],
  },
];
