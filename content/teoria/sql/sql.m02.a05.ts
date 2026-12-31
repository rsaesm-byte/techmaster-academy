import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m02.a05',
  resumo:
    'Remover dados com DELETE e TRUNCATE, o perigo do WHERE, exclusão lógica (soft delete), chaves estrangeiras e ON DELETE, backups, auditoria e um protocolo seguro para qualquer alteração em produção.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Apagar é a operação mais perigosa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `DELETE` remove linhas. Diferente de apagar um arquivo, **não há lixeira**: depois do `COMMIT`, só um **backup** traz os dados de volta. Por isso, profissionais de dados desenvolvem hábitos rígidos antes de apagar qualquer coisa. Este é o fecho do módulo de manipulação de dados e do primeiro contato com SQL, e é o lugar para aprender o **protocolo seguro** de alteração.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um `DELETE FROM clientes;` (sem `WHERE`) apaga **todas** as linhas da tabela. Já houve empresas que perderam dias de dados por um comando assim, em produção. A maioria dos clientes de banco avisa ou pede confirmação, mas não confie nisso: crie o hábito.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DELETE', texto: 'Remove linhas que atendem ao WHERE.' },
                {
                  termo: 'TRUNCATE',
                  texto: 'Esvazia a tabela inteira, rápido, geralmente sem volta.',
                },
                { termo: 'Soft delete', texto: 'Marcar como apagado em vez de remover.' },
                {
                  termo: 'ON DELETE',
                  texto: 'Regra de chave estrangeira: o que fazer com filhos.',
                },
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
          titulo: 'DELETE',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "DELETE FROM sessoes\nWHERE ultimo_acesso < '2026-01-01';\n\n-- apagando com base em outra tabela\nDELETE FROM itens_carrinho\nWHERE carrinho_id IN (SELECT id FROM carrinhos WHERE abandonado = TRUE);",
              legenda:
                'Mesma regra do UPDATE: o `WHERE` decide quais linhas saem. Sem ele, todas saem.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'Remove', 'Desfazível?', 'Velocidade'],
              linhas: [
                [
                  'DELETE ... WHERE',
                  'linhas escolhidas',
                  'sim, antes do COMMIT',
                  'proporcional às linhas',
                ],
                [
                  'DELETE (sem WHERE)',
                  'todas as linhas',
                  'sim, antes do COMMIT',
                  'lenta em tabelas grandes',
                ],
                [
                  'TRUNCATE TABLE',
                  'todas as linhas',
                  'depende do banco (PostgreSQL permite em transação; Oracle não)',
                  'muito rápida',
                ],
                ['DROP TABLE', 'a tabela inteira (estrutura e dados)', 'não', 'instantânea'],
              ],
            },
          ],
        },
        {
          titulo: 'Chaves estrangeiras e ON DELETE',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'CREATE TABLE pedidos (\n  id         INTEGER PRIMARY KEY,\n  cliente_id INTEGER NOT NULL\n             REFERENCES clientes(id) ON DELETE RESTRICT\n);',
              legenda: 'O que acontece ao apagar um cliente que tem pedidos?',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Efeito'],
              linhas: [
                [
                  'RESTRICT / NO ACTION',
                  'impede apagar o pai enquanto houver filhos (mais seguro)',
                ],
                ['CASCADE', 'apaga os filhos junto (útil, mas perigoso)'],
                ['SET NULL', 'filhos ficam sem pai (a coluna precisa aceitar NULL)'],
                ['SET DEFAULT', 'filhos recebem valor padrão'],
              ],
            },
          ],
        },
        {
          titulo: 'Exclusão lógica (soft delete)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'ALTER TABLE clientes ADD COLUMN apagado_em TIMESTAMP;\n\n-- "apagar"\nUPDATE clientes SET apagado_em = CURRENT_TIMESTAMP WHERE id = 7;\n\n-- consultas do dia a dia ignoram os apagados\nSELECT * FROM clientes WHERE apagado_em IS NULL;',
              legenda:
                'Os dados continuam lá e podem ser restaurados. Muito usado quando há **histórico, auditoria ou obrigações legais**. Exige lembrar o filtro em toda consulta (uma `VIEW` ajuda).',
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
          titulo: 'Protocolo seguro para alterar ou apagar',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entenda o impacto',
                  texto:
                    'Quais tabelas, quantas linhas, quem depende disso (chaves estrangeiras, relatórios).',
                },
                {
                  titulo: 'Backup',
                  texto:
                    'Garanta um backup recente, ou copie as linhas a apagar para uma tabela de histórico.',
                },
                {
                  titulo: 'SELECT com o mesmo WHERE',
                  texto: 'Veja e conte exatamente o que será afetado.',
                },
                { titulo: 'Transação', texto: '`BEGIN;` e execute o `DELETE`.' },
                {
                  titulo: 'Confira a contagem',
                  texto: 'O número de linhas afetadas bate com o SELECT?',
                },
                {
                  titulo: 'COMMIT ou ROLLBACK',
                  texto: 'Só confirme se estiver tudo como esperado.',
                },
                {
                  titulo: 'Registre',
                  texto: 'Anote o que foi feito, quando e por quê (chamado, aprovação).',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em um chamado de suporte, escreva no registro **o comando exato**, a **quantidade de linhas afetadas** e o **responsável pela aprovação**. Isso protege você e a equipe.',
            },
          ],
        },
        {
          titulo: 'Arquivar antes de apagar',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "BEGIN;\nINSERT INTO pedidos_arquivo SELECT * FROM pedidos WHERE data < '2024-01-01';\nDELETE FROM pedidos WHERE data < '2024-01-01';\n-- conferir contagens iguais nas duas tabelas\nCOMMIT;",
              legenda:
                'Mover para uma tabela de arquivo mantém o histórico e deixa a tabela principal enxuta e rápida.',
            },
          ],
        },
        {
          titulo: 'Apagando em lotes grandes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- evita travar a tabela por muito tempo (PostgreSQL)\nDELETE FROM logs\nWHERE id IN (SELECT id FROM logs WHERE criado_em < '2026-01-01' LIMIT 10000);\n-- repetir até afetar 0 linhas",
              legenda:
                'Apagar milhões de linhas de uma vez gera um log enorme e bloqueios. Em lotes, o sistema segue utilizável. Para descartes periódicos, **particionar** a tabela por data permite apagar uma partição inteira de uma vez.',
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
                '**`DELETE` sem `WHERE`** (ou com `WHERE` que pega mais do que o previsto, como `OR` sem parênteses).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`CASCADE` sem pensar.** Apagar um cliente apaga pedidos, itens e pagamentos em cadeia. Confirme o desenho antes de usar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Rodar no banco errado.** Confira o nome do servidor e do banco na conexão **antes** de executar. Cores diferentes para produção ajudam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar no "desfazer".** Fora de transação, o comando é confirmado na hora (*autocommit*). Verifique o modo do seu cliente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais e a LGPD:** pedidos de exclusão de titulares exigem **apagar de verdade** (ou anonimizar), inclusive de backups, dentro de prazos. O soft delete **não** atende por si só. Dados com obrigação de guarda (fiscais) têm regras próprias. Em dúvida, consulte o responsável por privacidade e o jurídico.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que "apagar" significa de fato',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao apagar, o banco geralmente **marca** o espaço como livre, mas os bytes podem permanecer nos arquivos até serem sobrescritos, e continuam existindo nos **backups** e nos **logs de transação**. Isso é bom para recuperação (é possível voltar ao estado de um instante, o *point-in-time recovery*), mas importante para privacidade: apagar de uma tabela não é o mesmo que eliminar de todos os lugares. Equipes maduras definem **políticas de retenção**: por quanto tempo guardar cada tipo de dado, e como descartar com segurança.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira soft delete ou arquivamento quando houver histórico a preservar.',
                'Use RESTRICT por padrão em chaves estrangeiras.',
                'Automatize e versione scripts de alteração; nada de comandos soltos em produção.',
              ],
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
                ['DELETE', 'sempre com WHERE e dentro de transação'],
                ['TRUNCATE / DROP', 'esvaziar / destruir; quase sem volta'],
                ['ON DELETE', 'RESTRICT (seguro), CASCADE (cuidado)'],
                ['Soft delete', 'coluna apagado_em; filtre nas consultas'],
                ['Protocolo', 'backup, SELECT, transação, conferir, COMMIT, registrar'],
                ['LGPD', 'pedido de exclusão exige apagar de verdade'],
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
                ['O que faz DELETE FROM t;?', 'apaga todas as linhas'],
                [
                  'Qual a diferença entre DELETE e DROP TABLE?',
                  'DELETE remove linhas; DROP remove a tabela inteira',
                ],
                ['Por que usar RESTRICT?', 'impede apagar pai com filhos por engano'],
                [
                  'Quando usar soft delete?',
                  'quando há histórico, auditoria ou necessidade de restaurar',
                ],
                ['Qual o primeiro passo antes de apagar?', 'entender o impacto e garantir backup'],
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
                'Você concluiu a teoria de **SQL**. Pratique com um banco SQLite local e com os laboratórios.',
                'Caminhos naturais: **Bancos de dados** (modelagem e normalização), **SQL Server** e **Python para Dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
