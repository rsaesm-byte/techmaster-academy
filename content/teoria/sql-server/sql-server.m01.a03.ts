import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql-server.m01.a03',
  resumo:
    'Transações no SQL Server: BEGIN TRAN, COMMIT, ROLLBACK, @@TRANCOUNT, TRY...CATCH, THROW, XACT_ABORT, níveis de isolamento, bloqueios, deadlocks e snapshot.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Garantindo o tudo ou nada em T-SQL',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **transação** agrupa comandos para que ou todos sejam gravados ou nenhum. No SQL Server, você a controla com `BEGIN TRANSACTION`, `COMMIT` e `ROLLBACK`. Combinada com **`TRY...CATCH`**, permite tratar erros com elegância: se algo falha no meio, desfaz-se tudo e registra-se o motivo. O **nível de isolamento** define o quanto uma transação enxerga das outras que rodam ao mesmo tempo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como preencher um **formulário em papel carbono**: você só entrega (`COMMIT`) quando tudo estiver correto. Se errar no meio, rasga o formulário inteiro (`ROLLBACK`) e começa de novo, sem deixar pela metade.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: '`@@TRANCOUNT`', texto: 'Quantas transações estão abertas na sessão.' },
                {
                  termo: '`XACT_ABORT`',
                  texto: 'Faz o SQL Server desfazer a transação ao primeiro erro.',
                },
                {
                  termo: 'Bloqueio (lock)',
                  texto: 'Reserva temporária de uma linha, página ou tabela.',
                },
                { termo: 'Deadlock', texto: 'Duas sessões esperando uma pela outra.' },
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
          titulo: 'O modelo básico com TRY...CATCH',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SET XACT_ABORT ON;\n\nBEGIN TRY\n    BEGIN TRANSACTION;\n\n    UPDATE dbo.Conta SET Saldo = Saldo - 100 WHERE Id = 1;\n    UPDATE dbo.Conta SET Saldo = Saldo + 100 WHERE Id = 2;\n\n    COMMIT TRANSACTION;\nEND TRY\nBEGIN CATCH\n    IF @@TRANCOUNT > 0\n        ROLLBACK TRANSACTION;\n\n    -- registra e propaga o erro original\n    THROW;\nEND CATCH;',
              legenda:
                'Padrão recomendado: `XACT_ABORT ON`, `TRY/CATCH`, `ROLLBACK` condicional e `THROW` sem argumentos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Função de erro', 'Informa'],
              linhas: [
                ['`ERROR_NUMBER()`', 'código do erro'],
                ['`ERROR_MESSAGE()`', 'texto'],
                ['`ERROR_LINE()`', 'linha'],
                ['`ERROR_PROCEDURE()`', 'rotina onde ocorreu'],
              ],
            },
          ],
        },
        {
          titulo: 'Níveis de isolamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Evita', 'Observação'],
              linhas: [
                ['`READ UNCOMMITTED`', 'nada', 'o mesmo que `NOLOCK`; pode ler dado sujo'],
                ['`READ COMMITTED` (padrão)', 'leitura suja', 'leitores esperam escritores'],
                [
                  '`READ COMMITTED SNAPSHOT` (RCSI)',
                  'leitura suja, sem bloquear',
                  'usa versões em `tempdb`; muito usado',
                ],
                ['`REPEATABLE READ`', '+ leitura não repetível', 'mais bloqueios'],
                [
                  '`SNAPSHOT`',
                  'visão consistente da transação',
                  'versionamento, precisa ser habilitado',
                ],
                ['`SERIALIZABLE`', '+ fantasmas', 'o mais restritivo'],
              ],
              legenda: 'O padrão basta para a maioria dos sistemas; mude só com motivo claro.',
            },
          ],
        },
        {
          titulo: 'Transações aninhadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '`BEGIN TRAN` dentro de outra transação apenas **incrementa** o `@@TRANCOUNT`; só o `COMMIT` mais externo grava de fato, e **qualquer `ROLLBACK` desfaz tudo** até o início. Por isso, rotinas que podem ser chamadas dentro de outras costumam verificar `@@TRANCOUNT` ou usar `SAVE TRANSACTION` para desfazer só um trecho.',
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
          titulo: 'Descobrindo quem bloqueia quem',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Sessões com requisições bloqueadas\nSELECT r.session_id,\n       r.blocking_session_id,\n       r.wait_type,\n       r.wait_time,\n       DB_NAME(r.database_id) AS banco,\n       t.text                 AS comando\nFROM sys.dm_exec_requests AS r\nCROSS APPLY sys.dm_exec_sql_text(r.sql_handle) AS t\nWHERE r.blocking_session_id <> 0;\n\n-- Transações abertas\nDBCC OPENTRAN;',
              legenda:
                'Quem está na ponta da cadeia (a sessão que bloqueia e não está bloqueada) é o culpado a investigar.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o bloqueador',
                  texto: 'Procure o `blocking_session_id` que não aparece como bloqueado.',
                },
                {
                  titulo: 'Veja o que ele executa',
                  texto: 'Use o texto do comando e o usuário/aplicação.',
                },
                {
                  titulo: 'Fale com o responsável',
                  texto: 'Muitas vezes é uma tela esquecida aberta com transação pendente.',
                },
                {
                  titulo: 'Só então considere `KILL`',
                  texto:
                    'Encerrar uma sessão faz `ROLLBACK` do trabalho dela e pode demorar. Faça com autorização.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Evitando e tratando deadlocks',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como'],
              linhas: [
                ['transações curtas', 'faça o trabalho pesado fora da transação'],
                ['ordem consistente', 'sempre acessar tabelas na mesma ordem'],
                ['índices adequados', 'menos linhas bloqueadas'],
                ['RCSI', 'leitores deixam de bloquear'],
                ['repetir', 'o aplicativo tenta de novo se receber o erro 1205'],
              ],
              legenda: 'No deadlock, o SQL Server escolhe uma **vítima** e devolve o erro 1205.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Chamados como "o sistema ficou lento e travou" muitas vezes são **bloqueios**, e não falta de recurso. Saber consultar quem bloqueia quem transforma um chamado vago em um diagnóstico concreto: "a sessão 87, do usuário X, mantém uma transação aberta há 40 minutos". Sempre registre a evidência (consulta, horário, sessões) antes de qualquer intervenção, e encaminhe ao DBA.',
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
                '**`NOLOCK` espalhado por tudo** "para ficar rápido": pode ler dados não confirmados, duplicados ou faltando linhas. Prefira RCSI.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Transação aberta sem fechar** após erro: bloqueios ficam presos. Use `XACT_ABORT` e `ROLLBACK` no `CATCH`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`ROLLBACK` sem checar `@@TRANCOUNT`**: gera outro erro se não há transação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Engolir o erro** no `CATCH` sem `THROW` nem log: o problema some da vista, mas continua.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**`UPDATE`/`DELETE` sem `WHERE`:** use transação, confira `@@ROWCOUNT` e só faça `COMMIT` se o número de linhas for o esperado.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de corrigir 12 registros em produção, o procedimento seguro é: abrir uma transação, rodar o `UPDATE`, conferir `SELECT @@ROWCOUNT` (deve ser 12), revisar as linhas com um `SELECT` e só então `COMMIT`. Se o número divergir, `ROLLBACK` e investigar. Esse ritual de dois minutos já evitou inúmeros incidentes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o log de transações',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O SQL Server escreve cada mudança primeiro no **arquivo de log** (`.ldf`) antes de confirmar o `COMMIT` (*write-ahead logging*). Em uma queda, ao reiniciar ele **refaz** o que estava confirmado e **desfaz** o que não estava. O mesmo log permite **backups de log** e restauração até um instante específico. Um log que cresce sem parar costuma indicar transações longas abertas ou ausência de backups de log no modo de recuperação completo.',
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
                ['BEGIN/COMMIT/ROLLBACK', 'controle da transação'],
                ['TRY...CATCH', 'trata erros, com THROW'],
                ['XACT_ABORT ON', 'desfaz tudo ao erro'],
                ['RCSI', 'leitores sem bloquear'],
                ['Bloqueio', 'quem segura a cabeça da fila'],
                ['Deadlock', 'erro 1205; repetir'],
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
                ['Para que serve `@@TRANCOUNT`?', 'saber quantas transações estão abertas'],
                ['O que faz `THROW`?', 'propaga o erro original'],
                ['Por que evitar NOLOCK?', 'pode ler dados não confirmados'],
                ['Como achar o bloqueador?', '`sys.dm_exec_requests` e `blocking_session_id`'],
                ['O que é deadlock?', 'duas sessões esperando uma pela outra'],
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
                'Próxima aula: **Views, procedures e triggers**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
