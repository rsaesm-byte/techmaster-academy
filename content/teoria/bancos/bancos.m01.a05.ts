import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m01.a05',
  resumo:
    'Transações e ACID: atomicidade, consistência, isolamento e durabilidade, COMMIT e ROLLBACK, problemas de concorrência, níveis de isolamento, bloqueios e deadlocks.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tudo ou nada',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Transferir R$ 100 da conta A para a B são **duas operações**: debitar A e creditar B. Se o sistema cair no meio, o dinheiro some. Uma **transação** agrupa operações em uma unidade: **ou todas acontecem, ou nenhuma**. O banco garante isso com as propriedades **ACID**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **caixa eletrônico**: se a máquina conta o dinheiro mas falha antes de debitar sua conta, o banco desfaz tudo. Você não fica com o dinheiro "de graça" nem perde o saldo sem receber.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Propriedade', 'Significado'],
              linhas: [
                ['A', 'Atomicidade', 'tudo ou nada'],
                ['C', 'Consistência', 'as regras (restrições) valem antes e depois'],
                ['I', 'Isolamento', 'transações simultâneas não se atrapalham'],
                ['D', 'Durabilidade', 'o que foi confirmado sobrevive a quedas'],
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
          titulo: 'Ciclo de uma transação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'BEGIN TRANSACTION;\n\nUPDATE conta SET saldo = saldo - 100 WHERE id = 1;\nUPDATE conta SET saldo = saldo + 100 WHERE id = 2;\n\n-- Tudo certo?  Confirma:\nCOMMIT;\n-- Algo deu errado?  Desfaz:\n-- ROLLBACK;',
              legenda: '`COMMIT` torna as mudanças permanentes; `ROLLBACK` as descarta.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em uma compra, a transação inclui criar o pedido, baixar o estoque e registrar o pagamento. Se o pagamento falha, o `ROLLBACK` devolve o estoque.',
            },
          ],
        },
        {
          titulo: 'Problemas de concorrência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'O que acontece'],
              linhas: [
                [
                  'Leitura suja',
                  'lê dado que outra transação ainda não confirmou (e pode desfazer)',
                ],
                ['Leitura não repetível', 'lê duas vezes a mesma linha e ela mudou no meio'],
                ['Leitura fantasma', 'repete a consulta e aparecem linhas novas'],
                ['Atualização perdida', 'duas transações sobrescrevem o trabalho uma da outra'],
              ],
            },
          ],
        },
        {
          titulo: 'Níveis de isolamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Evita', 'Custo'],
              linhas: [
                ['READ UNCOMMITTED', 'nada', 'mais rápido, mais arriscado'],
                ['READ COMMITTED', 'leitura suja', 'padrão em muitos bancos'],
                ['REPEATABLE READ', '+ não repetível', 'mais bloqueios ou versões'],
                ['SERIALIZABLE', 'tudo (+ fantasmas)', 'mais lento, mais conflitos'],
              ],
              legenda:
                'Quanto maior o isolamento, mais seguro e mais lento. O padrão costuma bastar.',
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
          titulo: 'Compra com estoque',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'BEGIN TRANSACTION;\n\nINSERT INTO pedido (id, cliente_id, total) VALUES (10, 1, 59.90);\nUPDATE produto SET estoque = estoque - 1\n WHERE id = 7 AND estoque > 0;          -- só baixa se houver estoque\n\n-- No SQL Server: @@ROWCOUNT = 0 significa que não havia estoque\nIF @@ROWCOUNT = 0\nBEGIN\n  ROLLBACK;\n  RETURN;\nEND\n\nCOMMIT;',
              legenda:
                'Condição no `WHERE` e checagem das linhas afetadas evitam estoque negativo em compras simultâneas.',
            },
          ],
        },
        {
          titulo: 'Bloqueios e deadlocks',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'A transação 1 bloqueia a linha X',
                  texto: 'E precisa da linha Y em seguida.',
                },
                { titulo: 'A transação 2 bloqueia a linha Y', texto: 'E precisa da linha X.' },
                { titulo: 'Ficam esperando uma pela outra', texto: 'É um **deadlock**.' },
                {
                  titulo: 'O banco escolhe uma "vítima"',
                  texto: 'Desfaz a vítima e libera a outra; o aplicativo deve tentar de novo.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para reduzir deadlocks: transações **curtas**, acesso às tabelas **sempre na mesma ordem** e confirmação rápida.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Chamados do tipo "o sistema trava ao salvar" ou "erro de deadlock" têm relação com transações abertas por muito tempo, como um usuário que deixou uma tela de edição aberta com bloqueio. Administradores consultam sessões bloqueadoras (por exemplo `sp_who2` ou `sys.dm_exec_requests` no SQL Server) para identificar quem segura o quê. Entender o conceito ajuda a conversar com o DBA e a evitar derrubar sessões sem saber o impacto.',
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
                '**Esquecer o COMMIT**: a transação fica aberta, segurando bloqueios e travando outros usuários.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Transações longas**, com interação do usuário no meio: bloqueiam recursos por minutos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Autocommit sem perceber**: cada comando é confirmado na hora e não há como desfazer o conjunto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar `UPDATE` sem `WHERE`** fora de transação: altera a tabela inteira.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Em produção**, rode `UPDATE` e `DELETE` primeiro como `SELECT` com o mesmo `WHERE`, abra transação e confira as linhas afetadas antes do `COMMIT`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema de reservas de salas, duas pessoas tentam reservar a mesma sala no mesmo horário ao mesmo tempo. Sem cuidado, ambas leem "livre" e ambas gravam, gerando reserva dupla. Há várias soluções: uma restrição `UNIQUE (sala_id, horario)` faz o banco recusar a segunda; uma transação com nível de isolamento mais alto ou bloqueio na linha da sala serializa as tentativas; ou o aplicativo trata o erro e avisa a segunda pessoa. A lição é que concorrência não se resolve só no código do aplicativo: o banco tem as ferramentas mais confiáveis, e a restrição declarativa costuma ser a mais simples e robusta.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o banco garante a durabilidade e o isolamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para a **durabilidade**, o banco escreve cada mudança primeiro em um **log de transações** (*write-ahead log*), em disco, antes de confirmar o `COMMIT`. Se o servidor cair, ao reiniciar ele **refaz** o que foi confirmado e **desfaz** o que não foi. Para o **isolamento**, existem duas estratégias: **bloqueios** (quem lê espera quem escreve) e **versionamento** (MVCC, usado por PostgreSQL e opcional no SQL Server), em que cada transação enxerga uma "fotografia" consistente dos dados, reduzindo esperas.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Mantenha as transações curtas e objetivas.',
                'Trate erros com `ROLLBACK` e tente de novo em caso de deadlock.',
                'Não misture espera do usuário com transação aberta.',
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
                ['ACID', 'atomicidade, consistência, isolamento, durabilidade'],
                ['COMMIT', 'confirma'],
                ['ROLLBACK', 'desfaz'],
                ['Isolamento', 'mais alto, mais seguro e mais lento'],
                ['Deadlock', 'espera circular; o banco derruba uma'],
                ['Log', 'garante durabilidade'],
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
                ['O que é atomicidade?', 'tudo ou nada'],
                ['Qual a função do ROLLBACK?', 'descartar as mudanças da transação'],
                ['O que é leitura suja?', 'ler dado ainda não confirmado'],
                ['Como reduzir deadlocks?', 'transações curtas e ordem consistente de acesso'],
                ['Como o banco garante durabilidade?', 'gravando em log antes de confirmar'],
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
                'Você concluiu o **módulo 1 de Bancos de Dados**. Vá ao módulo 2 para aprofundar o modelo ER e o relacional.',
                'Pratique desenhando o modelo de um sistema simples e criando as tabelas com restrições.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
