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
        planejada: true,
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
        planejada: true,
      },
      {
        disciplina: 'nodejs',
        papel: 'citada',
        porque: 'Parte dos serviços usa Node.js.',
        planejada: true,
      },
      {
        disciplina: 'flutter',
        papel: 'citada',
        porque: 'O aplicativo móvel é feito em Flutter (Dart).',
        planejada: true,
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
];
