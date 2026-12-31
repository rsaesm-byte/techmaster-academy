import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql-server.m01.a05',
  resumo:
    'Índices e desempenho no SQL Server: clustered e nonclustered, INCLUDE, plano de execução, SARGability, estatísticas, fragmentação, SET STATISTICS, DMVs de índices ausentes e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fazendo a consulta voar (sem adivinhar)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No SQL Server, o desempenho depende de três coisas: **índices adequados**, **consultas escritas de forma que o índice possa ser usado** (*SARGable*) e **estatísticas atualizadas** para o otimizador escolher bem. A regra de ouro é **medir antes de mexer**: o plano de execução e as estatísticas de leitura mostram onde o tempo é gasto.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O índice é o **sumário de um livro técnico**. Para achar o capítulo você não folheia tudo; mas se o sumário estiver desatualizado, ou se você procurar por "palavras no meio do texto", ele não ajuda.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de índice', 'Característica'],
              linhas: [
                ['Clustered', 'define a ordem física da tabela; um por tabela, geralmente a PK'],
                ['Nonclustered', 'estrutura separada com ponteiro para a linha; vários por tabela'],
                [
                  'Com `INCLUDE`',
                  'guarda colunas extras no nível folha para **cobrir** a consulta',
                ],
                ['Filtrado', 'só parte das linhas (ex.: `WHERE Aberto = 1`)'],
                ['Columnstore', 'armazenamento por coluna, para análises em tabelas enormes'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Lendo o plano de execução',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operador no plano', 'Significado', 'Bom ou ruim?'],
              linhas: [
                ['Index Seek', 'busca direta pelo índice', 'bom'],
                ['Index Scan', 'varre o índice inteiro', 'depende do tamanho'],
                [
                  'Table Scan / Clustered Index Scan',
                  'lê a tabela toda',
                  'suspeito em tabelas grandes',
                ],
                [
                  'Key Lookup',
                  'vai à tabela buscar colunas que faltam no índice',
                  'custoso se muitas linhas',
                ],
                [
                  'Sort / Hash Match',
                  'ordenações e junções em memória',
                  'atenção a volumes grandes',
                ],
                [
                  'Aviso amarelo (warning)',
                  'estimativa, conversão implícita, memória',
                  'investigue',
                ],
              ],
              legenda: 'No SSMS, use "Incluir Plano de Execução Real" (Ctrl+M).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um **Key Lookup** frequente pode ser eliminado colocando as colunas pedidas em `INCLUDE` no índice (índice de cobertura).',
            },
          ],
        },
        {
          titulo: 'SARGable: o índice precisa poder ser usado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Não SARGable (ruim)', 'SARGable (bom)'],
              linhas: [
                [
                  '`WHERE YEAR(CriadoEm) = 2026`',
                  "`WHERE CriadoEm >= '20260101' AND CriadoEm < '20270101'`",
                ],
                ["`WHERE Nome LIKE '%silva'`", "`WHERE Nome LIKE 'silva%'` (ou busca full-text)"],
                ['`WHERE ISNULL(Status, 0) = 1`', '`WHERE Status = 1`'],
                ["`WHERE CAST(Id AS VARCHAR) = '10'`", '`WHERE Id = 10`'],
                [
                  '`WHERE Codigo = 123` (coluna texto)',
                  "`WHERE Codigo = '123'` (evita conversão implícita)",
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Estatísticas e fragmentação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **estatísticas** descrevem a distribuição dos valores e orientam o otimizador. Quando ficam velhas, o plano estimado se afasta da realidade. A **fragmentação** é a desordem das páginas do índice depois de muitas alterações; índices muito fragmentados leem mais páginas. A manutenção costuma ser: **reorganizar** (fragmentação média) ou **reconstruir** (alta) os índices e **atualizar estatísticas**, em rotina agendada no horário de baixo uso.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Medindo a consulta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SET STATISTICS IO ON;\nSET STATISTICS TIME ON;\n\nSELECT Id, Titulo\nFROM ti.Chamado\nWHERE SetorId = 12 AND Aberto = 1\nORDER BY CriadoEm DESC;\n\n-- Índice de cobertura para essa consulta\nCREATE NONCLUSTERED INDEX IX_Chamado_Setor_Aberto\nON ti.Chamado (SetorId, Aberto, CriadoEm DESC)\nINCLUDE (Titulo);',
              legenda:
                'Compare "logical reads" e o tempo antes e depois. Menos leituras lógicas significam menos trabalho.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique a consulta lenta',
                  texto: 'Use o Query Store, a lista de consultas caras ou o relato do usuário.',
                },
                { titulo: 'Veja o plano e as leituras', texto: 'Procure scans, lookups e avisos.' },
                {
                  titulo: 'Reescreva para ser SARGable',
                  texto: 'Remova funções da coluna e conversões implícitas.',
                },
                {
                  titulo: 'Crie ou ajuste o índice',
                  texto: 'Chaves de igualdade primeiro, depois ordenação; `INCLUDE` para cobrir.',
                },
                {
                  titulo: 'Meça de novo e documente',
                  texto: 'Registre antes e depois e acompanhe se o ganho se mantém.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Procurando índices ausentes e sem uso',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Sugestões do otimizador (use como pista, não como ordem)\nSELECT TOP (10)\n       migs.avg_user_impact, migs.user_seeks,\n       mid.statement, mid.equality_columns, mid.inequality_columns, mid.included_columns\nFROM sys.dm_db_missing_index_group_stats AS migs\nJOIN sys.dm_db_missing_index_groups     AS mig ON mig.index_group_handle = migs.group_handle\nJOIN sys.dm_db_missing_index_details    AS mid ON mid.index_handle = mig.index_handle\nORDER BY migs.avg_user_impact * migs.user_seeks DESC;',
              legenda: 'As sugestões podem ser redundantes entre si. Consolide antes de criar.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mesmo sem ser DBA, você pode colaborar bastante: reunir a consulta, o plano de execução e as leituras lógicas, e descrever **quando** fica lento (horário, tamanho do período, filtros). Isso permite que o DBA reproduza o problema rápido. E, ao escrever suas próprias consultas, os hábitos SARGable evitam a maioria dos problemas de desempenho antes que apareçam.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Criar índice para cada consulta:** a tabela vira um peso nas escritas e consome espaço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar conversão implícita** (comparar `VARCHAR` com `NVARCHAR` ou número com texto): o índice pode ser ignorado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SELECT *` e `ORDER BY` sem necessidade:** forçam lookups e ordenações pesadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só nas sugestões de índice ausente** sem revisão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reconstruir índices o tempo todo** "por rotina": pode ser desperdício; faça conforme a fragmentação.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Produção:** criar ou reconstruir índice em tabela grande pode bloquear ou pesar o servidor. Faça em janela de manutenção, com `ONLINE = ON` quando a edição permitir.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tela de consulta de chamados levava 14 segundos. O plano mostrou *Clustered Index Scan* e milhões de leituras, causados por `WHERE YEAR(CriadoEm) = 2026 AND MONTH(CriadoEm) = 12`. Trocando por um intervalo de datas e criando um índice em `CriadoEm` com `INCLUDE (Titulo)`, o tempo caiu para menos de 200 ms. O ganho veio mais da **reescrita da consulta** do que do novo índice, o que mostra a importância de olhar o plano primeiro.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o Query Store',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Query Store** é um recurso do SQL Server que guarda, por banco, o histórico de consultas, planos e métricas. Permite ver quais consultas pioraram depois de uma mudança, comparar planos e até **forçar** um plano bom conhecido. É uma ferramenta poderosa para investigar "ontem estava rápido, hoje não", e por isso o DBA costuma habilitá-lo em bancos importantes.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['Clustered', 'ordem física, um por tabela'],
                ['Nonclustered + INCLUDE', 'índice de cobertura'],
                ['Seek x Scan', 'busca direta x varredura'],
                ['SARGable', 'sem função na coluna'],
                ['Estatísticas', 'mantê-las atualizadas'],
                ['Medir', 'plano, STATISTICS IO/TIME, Query Store'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['O que é Key Lookup?', 'voltar à tabela para pegar colunas que faltam no índice'],
                ['Como cobrir uma consulta?', 'com colunas em INCLUDE'],
                ['O que é SARGable?', 'condição que permite usar índice'],
                ['Por que a conversão implícita é um risco?', 'pode impedir o uso do índice'],
                [
                  'Para que serve o Query Store?',
                  'histórico de consultas e planos para comparar e investigar',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **SQL Server**.',
                'Pratique no SSMS com um banco de teste (edição Developer ou Express): crie tabelas, procedures e índices e compare os planos.',
                'Próximos passos naturais: **POO** e **Sistemas Operacionais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
