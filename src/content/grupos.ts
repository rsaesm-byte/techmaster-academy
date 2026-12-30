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
    resumo:
      'As tecnologias que uma área de desenvolvimento corporativa usa no dia a dia, na ordem em que vale a pena estudá-las.',
    origem:
      'Nasceu de uma conversa com o gestor de uma área de desenvolvimento: back-end e serviços em .NET / C#, front-end em Vue.js com um pouco de ASP.NET legado, SQL Server como banco, e um pouco de Node e Flutter (o aplicativo móvel).',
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
      'Tudo para trabalhar bem com o Claude: usar, pedir, construir com ele e dar identidade visual própria aos seus sistemas, na ordem em que vale a pena estudar.',
    origem:
      'Nasceu do pedido de reunir em um só lugar o curso de Claude (modelos, prompts, API, agentes e Claude Code), a aba de atualizações e o módulo de visual, efeitos, animações e como pedir cada coisa.',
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
          'O curso completo: modelos, API, ferramentas, agentes, Claude Code, atualizações e o módulo visual (aulas de tendências, efeitos e pedidos prontos).',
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
];
