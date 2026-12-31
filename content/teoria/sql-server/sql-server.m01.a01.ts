import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql-server.m01.a01',
  resumo:
    'SQL Server e T-SQL: edições e ferramentas (SSMS), arquitetura básica, bancos de sistema, tipos de dados (INT, VARCHAR/NVARCHAR, DATETIME2, DECIMAL, BIT), schemas, collation e convenções.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O banco da Microsoft',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **SQL Server** é o sistema gerenciador de banco de dados relacional da Microsoft, muito usado em empresas, em sistemas legados em .NET e em ambientes Windows. Seu dialeto de SQL se chama **T-SQL** (*Transact-SQL*): é o SQL padrão com extensões como variáveis, controle de fluxo (`IF`, `WHILE`), tratamento de erros e procedimentos armazenados. Quem sabe SQL padrão aprende T-SQL rapidamente; o que muda são os detalhes, como `TOP` no lugar de `LIMIT`.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense no SQL Server como uma **central de dados corporativa**: guarda as tabelas, controla quem pode acessar, garante transações e oferece ferramentas de backup, monitoramento e agendamento de tarefas.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Instância',
                  texto: 'Uma instalação do SQL Server em execução; pode ter vários bancos.',
                },
                {
                  termo: 'Banco de dados',
                  texto: 'Conjunto de tabelas, views e rotinas (ex.: `Vendas`).',
                },
                { termo: 'Schema', texto: 'Agrupador lógico dentro do banco (`dbo`, `rh`).' },
                {
                  termo: 'SSMS',
                  texto: 'SQL Server Management Studio: ferramenta gráfica oficial.',
                },
                { termo: 'T-SQL', texto: 'Dialeto de SQL do SQL Server.' },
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
          titulo: 'Estrutura de nomes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O nome completo de um objeto segue o padrão **servidor.banco.schema.objeto**, por exemplo `SRV01.Vendas.dbo.Cliente`. No dia a dia, usa-se `schema.objeto` (`dbo.Cliente`) dentro do banco ativo, que se escolhe com `USE Vendas;`. O schema padrão é `dbo`. Boas equipes criam schemas por área (`rh`, `fin`) para organizar e controlar permissões.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Banco de sistema', 'Função'],
              linhas: [
                ['`master`', 'configurações da instância, logins, lista de bancos'],
                ['`model`', 'modelo usado para criar novos bancos'],
                ['`msdb`', 'agendador (SQL Agent), jobs, histórico de backups'],
                ['`tempdb`', 'área temporária, recriada a cada reinício'],
              ],
              legenda:
                'Não altere objetos dos bancos de sistema sem saber o que está fazendo; `master` e `msdb` são críticos.',
            },
          ],
        },
        {
          titulo: 'Tipos de dados mais usados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Tipo', 'Uso e observação'],
              linhas: [
                [
                  'Inteiros',
                  '`TINYINT`, `SMALLINT`, `INT`, `BIGINT`',
                  '`INT` cobre ±2 bilhões; `BIGINT` para volumes enormes',
                ],
                [
                  'Decimais',
                  '`DECIMAL(p,s)` / `NUMERIC`',
                  'exato; use para **dinheiro** (ex.: `DECIMAL(10,2)`)',
                ],
                ['Aproximados', '`FLOAT`, `REAL`', 'aproximados; **não** use para dinheiro'],
                [
                  'Texto',
                  '`VARCHAR(n)`, `NVARCHAR(n)`',
                  '`NVARCHAR` guarda Unicode (acentos, outros alfabetos), 2 bytes por caractere',
                ],
                ['Texto fixo', '`CHAR(n)`', 'tamanho fixo (ex.: UF, CPF sem máscara)'],
                [
                  'Data e hora',
                  '`DATE`, `TIME`, `DATETIME2`',
                  'prefira `DATETIME2` ao antigo `DATETIME`',
                ],
                ['Lógico', '`BIT`', '0, 1 ou NULL'],
                ['Identificador', '`UNIQUEIDENTIFIER`', 'GUID de 16 bytes'],
                ['Texto longo', '`VARCHAR(MAX)`', 'até 2 GB; evite sem necessidade'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escolha o **menor tipo que comporta** o dado: tabelas menores cabem mais na memória e as consultas ficam mais rápidas.',
            },
          ],
        },
        {
          titulo: 'Collation e acentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **collation** define como o texto é comparado e ordenado: se `A` e `a` são iguais (CI, *case insensitive*) e se `é` e `e` são iguais (AI, *accent insensitive*). O padrão brasileiro costuma ser `Latin1_General_CI_AS` (ignora maiúsculas, considera acentos). Diferenças de collation entre bancos podem causar o erro "Cannot resolve the collation conflict" ao juntar tabelas.',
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
          titulo: 'Criando um banco e uma tabela',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "CREATE DATABASE Chamados;\nGO\nUSE Chamados;\nGO\n\nCREATE SCHEMA ti;\nGO\n\nCREATE TABLE ti.Chamado (\n    Id          INT IDENTITY(1,1) PRIMARY KEY,   -- autoincremento\n    Titulo      NVARCHAR(120)  NOT NULL,\n    Solicitante NVARCHAR(80)   NOT NULL,\n    Prioridade  TINYINT        NOT NULL DEFAULT 3,\n    Aberto      BIT            NOT NULL DEFAULT 1,\n    CriadoEm    DATETIME2(0)   NOT NULL DEFAULT SYSDATETIME(),\n    Custo       DECIMAL(10,2)  NULL\n);\nGO\n\nINSERT INTO ti.Chamado (Titulo, Solicitante) VALUES (N'Instalar certificado', N'Ana');\nSELECT * FROM ti.Chamado;",
              legenda:
                "`GO` separa lotes e é comando do SSMS (não do T-SQL). `IDENTITY(1,1)` gera o número sozinho. O prefixo `N''` marca texto Unicode.",
            },
          ],
        },
        {
          titulo: 'Variáveis e fluxo em T-SQL',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "DECLARE @limite INT = 5;\nDECLARE @abertos INT;\n\nSELECT @abertos = COUNT(*) FROM ti.Chamado WHERE Aberto = 1;\n\nIF @abertos > @limite\n    PRINT 'Fila grande';\nELSE\n    PRINT 'Fila sob controle';",
              legenda: 'Variáveis começam com `@`. `PRINT` escreve na aba de mensagens.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um service desk com sistemas em SQL Server, você vai usar o SSMS para **consultar** dados, nunca para alterar sem autorização. Antes de rodar qualquer comando, confira o **banco ativo** (barra superior do SSMS ou `SELECT DB_NAME();`) e o **servidor** conectado: um `UPDATE` no ambiente errado é um dos erros mais caros que existem. Prefira usuários com permissão **somente leitura** para consultas de investigação.',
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
                '**Usar `FLOAT` para dinheiro:** 0,1 + 0,2 não dá exatamente 0,3. Use `DECIMAL`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                "**`VARCHAR` onde há acentos ou emojis**: dependendo da collation, caracteres viram `?`. Use `NVARCHAR` e o prefixo `N'...'`.",
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SELECT *` em produção:** traz colunas desnecessárias e quebra se a tabela mudar. Liste as colunas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o banco ativo** e consultar o `master` por engano.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ambiente:** confirme se está em desenvolvimento, homologação ou produção antes de qualquer alteração.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um analista precisa descobrir quantos chamados foram abertos por setor no último mês. Ele abre o SSMS, conecta no servidor de relatórios (somente leitura), seleciona o banco correto e escreve uma consulta com `GROUP BY`. Se a consulta demora, ele não a roda de novo dezenas de vezes: pede ajuda ao DBA com o texto da consulta e o horário, pois consultas pesadas em horário de pico podem afetar o sistema usado por todos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: edições e onde ele roda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O SQL Server tem edições **Express** (gratuita, com limites de tamanho e memória, boa para aprender e para sistemas pequenos), **Standard**, **Enterprise** e **Developer** (gratuita para desenvolvimento e testes). Roda em Windows e também em **Linux** e contêineres Docker. Na nuvem existe o **Azure SQL Database**, versão gerenciada em que a Microsoft cuida de atualizações e backups. O T-SQL é praticamente o mesmo em todos, e por isso o conhecimento se aproveita bem.',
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
                ['T-SQL', 'dialeto do SQL Server'],
                ['SSMS', 'ferramenta gráfica oficial'],
                ['Nome completo', 'servidor.banco.schema.objeto'],
                ['Dinheiro', '`DECIMAL(p,s)`'],
                ['Texto com acento', "`NVARCHAR` e `N''`"],
                ['Data e hora', '`DATETIME2`'],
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
                [
                  'O que é T-SQL?',
                  'o SQL estendido do SQL Server, com variáveis e controle de fluxo',
                ],
                ['Qual tipo usar para dinheiro?', 'DECIMAL, nunca FLOAT'],
                ['Para que serve o schema `dbo`?', 'é o schema padrão que agrupa objetos'],
                ['Por que NVARCHAR?', 'guarda Unicode, evitando perda de acentos e símbolos'],
                ['O que é `tempdb`?', 'banco temporário recriado a cada reinício'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Consultas em T-SQL**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
