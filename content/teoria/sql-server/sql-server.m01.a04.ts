import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql-server.m01.a04',
  resumo:
    'Views, stored procedures, funções escalares e de tabela, triggers e seus riscos, parâmetros, SQL dinâmico e injeção de SQL, permissões e boas práticas de reuso.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Guardando lógica dentro do banco',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O banco pode guardar **código** além de dados. As **views** são consultas salvas que se comportam como tabelas; as **stored procedures** são rotinas com parâmetros; as **funções** devolvem valores ou tabelas para usar dentro de consultas; os **triggers** disparam automaticamente quando há `INSERT`, `UPDATE` ou `DELETE`. Usados com critério, centralizam regras, simplificam consultas e controlam acessos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **cozinha**: a view é um **prato pronto no cardápio** (você não vê a receita), a procedure é a **receita com ingredientes variáveis**, a função é um **tempero** usado dentro de várias receitas e o trigger é um **sensor** que dispara um alarme quando algo acontece.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Objeto', 'Faz', 'Recebe parâmetros?', 'Altera dados?'],
              linhas: [
                ['View', 'consulta salva', 'não', 'em geral só leitura'],
                ['Stored procedure', 'rotina completa', 'sim', 'sim'],
                ['Função escalar / de tabela', 'calcula valor ou tabela', 'sim', 'não'],
                ['Trigger', 'reage a eventos', 'não (usa `inserted`/`deleted`)', 'sim'],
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
          titulo: 'Views',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "CREATE VIEW ti.vw_ChamadosAbertos AS\nSELECT c.Id, c.Titulo, s.Nome AS Setor, c.CriadoEm\nFROM ti.Chamado AS c\nJOIN ti.Setor   AS s ON s.Id = c.SetorId\nWHERE c.Aberto = 1;\nGO\n\nSELECT * FROM ti.vw_ChamadosAbertos WHERE Setor = N'Financeiro';",
              legenda:
                'A view **não guarda dados**: a consulta é executada a cada uso (exceto *views indexadas*).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use views para **simplificar junções repetidas** e para **expor só algumas colunas** a quem precisa, por exemplo, ocultando campos sensíveis.',
            },
          ],
        },
        {
          titulo: 'Stored procedures',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "CREATE OR ALTER PROCEDURE ti.usp_FecharChamado\n    @Id INT,\n    @Solucao NVARCHAR(500)\nAS\nBEGIN\n    SET NOCOUNT ON;\n    SET XACT_ABORT ON;\n\n    BEGIN TRANSACTION;\n        UPDATE ti.Chamado\n           SET Aberto = 0, Solucao = @Solucao, FechadoEm = SYSDATETIME()\n         WHERE Id = @Id AND Aberto = 1;\n\n        IF @@ROWCOUNT = 0\n            THROW 50001, 'Chamado inexistente ou já fechado.', 1;\n    COMMIT TRANSACTION;\nEND;\nGO\n\nEXEC ti.usp_FecharChamado @Id = 42, @Solucao = N'Certificado instalado';",
              legenda:
                'Parâmetros tipados, transação, validação e mensagem de erro própria (número ≥ 50000).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Vantagem', 'Explicação'],
              linhas: [
                ['segurança', 'conceda `EXECUTE` na procedure sem dar acesso às tabelas'],
                ['reuso', 'a regra fica em um lugar só'],
                ['desempenho', 'plano de execução reaproveitado'],
                ['menos tráfego', 'uma chamada executa muitos comandos'],
              ],
            },
          ],
        },
        {
          titulo: 'Funções e triggers',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplo', 'Cuidado'],
              linhas: [
                ['função escalar', '`dbo.fn_Iniciais(nome)`', 'chamada por linha pode ficar lenta'],
                [
                  'função de tabela em linha (inline)',
                  '`dbo.fn_ChamadosDoSetor(@id)`',
                  'geralmente rápida; trate como uma view parametrizada',
                ],
                [
                  'trigger `AFTER`',
                  'registrar auditoria após `UPDATE`',
                  'roda a cada comando, não a cada linha',
                ],
                [
                  'trigger `INSTEAD OF`',
                  'tornar uma view atualizável',
                  'comportamento menos óbvio',
                ],
              ],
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
          titulo: 'Trigger de auditoria',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'CREATE TRIGGER ti.trg_Chamado_Auditoria\nON ti.Chamado\nAFTER UPDATE\nAS\nBEGIN\n    SET NOCOUNT ON;\n\n    INSERT INTO ti.ChamadoLog (ChamadoId, AntesAberto, DepoisAberto, Quem, Quando)\n    SELECT d.Id, d.Aberto, i.Aberto, SUSER_SNAME(), SYSDATETIME()\n    FROM deleted  AS d\n    JOIN inserted AS i ON i.Id = d.Id\n    WHERE d.Aberto <> i.Aberto;       -- só quando o status mudou\nEND;',
              legenda:
                '`inserted` e `deleted` são tabelas virtuais com as linhas novas e antigas. Um comando pode afetar várias linhas, por isso o trigger trabalha com conjuntos.',
            },
          ],
        },
        {
          titulo: 'Chamando procedures com segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- ERRADO: concatena texto digitado pelo usuário (injeção de SQL)\nDECLARE @sql NVARCHAR(MAX) = N'SELECT * FROM ti.Chamado WHERE Titulo = ''' + @entrada + N'''';\nEXEC (@sql);\n\n-- CERTO: parâmetros com sp_executesql\nEXEC sp_executesql\n     N'SELECT * FROM ti.Chamado WHERE Titulo = @t',\n     N'@t NVARCHAR(120)',\n     @t = @entrada;",
              legenda: 'Nunca monte comandos concatenando entradas externas. Use parâmetros.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas legados em SQL Server costumam ter **muita lógica em procedures e triggers**. Ao investigar um comportamento estranho, como "por que esse campo mudou sozinho?", procure por triggers na tabela (`sp_helptrigger` ou o nó Triggers no SSMS) e leia o código das procedures envolvidas (`sp_helptext`). Mudanças nesses objetos exigem versionamento, teste em homologação e aprovação, pois afetam muitas telas ao mesmo tempo.',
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
                '**SQL dinâmico concatenado:** porta de entrada para injeção de SQL. Use `sp_executesql` com parâmetros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Triggers que assumem uma única linha** e falham ou gravam errado quando o comando afeta várias.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Triggers demais:** comportamento escondido, difícil de depurar e lento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Funções escalares em colunas** de tabelas grandes: executam linha a linha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SELECT *` dentro de views:** colunas novas na tabela não aparecem sem recriar a view.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Alterar objetos em produção** sem versionar o script original impede o retorno. Guarde o código antes (`sp_helptext`) e teste antes.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O sistema de estoque tem uma procedure `usp_BaixarEstoque`. Em vez de dar a cada aplicativo permissão de `UPDATE` na tabela, concede-se apenas `EXECUTE` na procedure; ela valida a quantidade, registra o movimento e impede estoque negativo. Se a regra mudar, altera-se em um único ponto, e todos os aplicativos passam a segui-la, sem precisar ser reimplantados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é compilado e reaproveitado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na primeira execução, a procedure tem seu plano compilado e guardado em cache; as próximas execuções o reutilizam, economizando tempo. Um efeito colateral é o *parameter sniffing*: o plano é otimizado para os valores da primeira chamada, e pode ser ruim para valores muito diferentes. Soluções incluem `OPTION (RECOMPILE)` em consultas específicas ou reescrever a lógica. É um assunto avançado, mas explica por que "a procedure ficou lenta do nada" em certos casos.',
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
                ['View', 'consulta salva, sem dados próprios'],
                ['Procedure', 'rotina com parâmetros e transação'],
                ['Função', 'valor ou tabela dentro de consultas'],
                ['Trigger', 'reage a INSERT/UPDATE/DELETE'],
                ['`inserted` / `deleted`', 'linhas novas e antigas'],
                ['Injeção de SQL', 'use `sp_executesql` com parâmetros'],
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
                ['A view guarda dados?', 'não, executa a consulta a cada uso'],
                [
                  'Vantagem de dar EXECUTE na procedure?',
                  'o usuário não precisa de acesso às tabelas',
                ],
                [
                  'Para que servem `inserted` e `deleted`?',
                  'ler as linhas novas e antigas dentro do trigger',
                ],
                ['Como evitar injeção de SQL?', 'parâmetros, nunca concatenação'],
                ['Por que cuidado com triggers?', 'são invisíveis e rodam a cada comando'],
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
                'Próxima aula: **Índices e desempenho**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
