import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sql.m02.a04',
  resumo:
    'Alterar dados: INSERT (uma ou várias linhas, a partir de SELECT), UPDATE com WHERE, valores padrão, chaves autoincrementais, transações (BEGIN, COMMIT, ROLLBACK) e as precauções para não corromper os dados.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do SELECT que só lê para os comandos que escrevem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Até agora, tudo era leitura. A partir daqui, você **altera** dados, e isso muda o nível de responsabilidade: um `SELECT` errado só mostra o resultado errado; um `UPDATE` errado **corrompe os dados**, às vezes de forma irreversível. A linguagem de manipulação (DML) tem três comandos de escrita: `INSERT` (criar), `UPDATE` (corrigir) e `DELETE` (remover).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Regra de ouro: **antes de alterar, consulte**. Escreva o `SELECT` com o mesmo `WHERE`, confira quais linhas ele pega e só então troque o `SELECT` por `UPDATE`.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'INSERT', texto: 'Cria novas linhas.' },
                { termo: 'UPDATE', texto: 'Altera valores de linhas existentes.' },
                { termo: 'Transação', texto: 'Grupo de comandos que valem juntos ou não valem.' },
                { termo: 'Constraint', texto: 'Regra do banco: NOT NULL, UNIQUE, CHECK, FK.' },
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
          titulo: 'INSERT',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- uma linha (sempre liste as colunas)\nINSERT INTO clientes (nome, cidade, email)\nVALUES ('Ana', 'Sorocaba', 'ana@exemplo.com');\n\n-- várias linhas de uma vez\nINSERT INTO produtos (nome, preco) VALUES\n  ('Caneta', 2.50),\n  ('Caderno', 18.00),\n  ('Mochila', 120.00);\n\n-- a partir de uma consulta\nINSERT INTO clientes_vip (cliente_id, desde)\nSELECT cliente_id, MIN(data) FROM pedidos GROUP BY cliente_id HAVING SUM(total) > 5000;",
              legenda:
                'Colunas omitidas recebem o valor `DEFAULT` (ou NULL). Chaves autoincrementais (`SERIAL`, `AUTOINCREMENT`, `IDENTITY`) são geradas pelo banco.',
            },
          ],
        },
        {
          titulo: 'UPDATE',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "UPDATE produtos\nSET preco = preco * 1.10,\n    atualizado_em = CURRENT_TIMESTAMP\nWHERE categoria = 'papelaria';\n\nUPDATE clientes\nSET email = LOWER(TRIM(email));          -- sem WHERE: TODAS as linhas!",
              legenda:
                'O `SET` pode alterar várias colunas e usar o valor antigo. **Sem `WHERE`, todas as linhas são alteradas.**',
            },
          ],
        },
        {
          titulo: 'Constraints: o banco como guardião',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Constraint', 'Garante'],
              linhas: [
                ['PRIMARY KEY', 'identificador único e não nulo'],
                ['NOT NULL', 'campo obrigatório'],
                ['UNIQUE', 'sem repetição (ex.: e-mail)'],
                ['CHECK (preco >= 0)', 'regra de validade'],
                ['FOREIGN KEY', 'só aponta para linha que existe'],
                ['DEFAULT', 'valor quando não informado'],
              ],
              legenda:
                'Regras **no banco** valem para qualquer aplicação, planilha ou script que escreva nele. Não dependa só da validação da tela.',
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
          titulo: 'O roteiro seguro de um UPDATE',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'SELECT primeiro',
                  texto:
                    "`SELECT * FROM produtos WHERE categoria = 'papelaria';` e conte as linhas.",
                },
                {
                  titulo: 'Abra uma transação',
                  texto: '`BEGIN;` (em alguns bancos, `START TRANSACTION`).',
                },
                {
                  titulo: 'Execute o UPDATE',
                  texto: 'Com o mesmo WHERE. Veja quantas linhas foram afetadas.',
                },
                { titulo: 'Confira', texto: 'Um `SELECT` mostrando o novo estado e a contagem.' },
                {
                  titulo: 'Confirme ou desfaça',
                  texto: '`COMMIT;` se estiver certo; `ROLLBACK;` se não.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Transações',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'BEGIN;\n  UPDATE contas SET saldo = saldo - 100 WHERE id = 1;\n  UPDATE contas SET saldo = saldo + 100 WHERE id = 2;\nCOMMIT;       -- as duas valem juntas\n-- se algo falhar no meio: ROLLBACK; e nenhuma vale',
              legenda:
                'Uma transferência precisa ser **tudo ou nada**: debitar sem creditar perderia dinheiro. É a propriedade de **atomicidade** (o "A" do ACID).',
            },
          ],
        },
        {
          titulo: 'Evitando duplicatas na carga',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- PostgreSQL / SQLite: ignora ou atualiza se a chave já existe\nINSERT INTO produtos (codigo, nome, preco)\nVALUES ('C-01', 'Caneta', 2.50)\nON CONFLICT (codigo) DO UPDATE SET preco = EXCLUDED.preco;",
              legenda:
                'Cargas repetidas não devem duplicar dados (**idempotência**). A sintaxe de "upsert" varia: `MERGE` no SQL Server e Oracle, `ON DUPLICATE KEY UPDATE` no MySQL.',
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
                '**`UPDATE` sem `WHERE`.** Altera a tabela inteira: todos os preços iguais, todos os e-mails trocados. É o erro mais temido dos bancos de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`INSERT` sem lista de colunas.** `INSERT INTO t VALUES (...)` depende da ordem atual das colunas e quebra quando alguém adiciona uma.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Montar SQL concatenando texto** com dados de usuário: **SQL injection**. Use parâmetros (`VALUES (?, ?)`, `:nome`).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o `COMMIT`** (ou deixar a transação aberta): bloqueia linhas e atrapalha outras pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ambiente de produção:** nunca teste alterações direto nele. Faça em uma cópia, tenha **backup recente**, aplique por script revisado, e registre quem alterou o quê (auditoria). Em muitas empresas, alterações em produção exigem aprovação.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em sistemas reais, quase nunca se altera dados diretamente com comandos soltos. As aplicações usam **parâmetros** e **transações** por trás de cada botão, e ajustes manuais passam por **scripts versionados**, revisados por outra pessoa e executados em uma janela combinada. Se você trabalha com suporte ou dados, esse cuidado vira rotina: o comando é escrito no chamado, aprovado, testado em homologação e só depois executado em produção, com a contagem de linhas registrada. Esse processo parece burocrático até o dia em que evita um incidente, e então se torna o orgulho da equipe.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ACID e isolamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Transações relacionais prometem **ACID**: **A**tomicidade (tudo ou nada), **C**onsistência (as regras continuam valendo), **I**solamento (transações simultâneas não enxergam o meio uma da outra, conforme o nível escolhido) e **D**urabilidade (o que foi confirmado sobrevive a falhas). O banco registra as mudanças primeiro em um **log de transações** e só então nas tabelas; é esse log que permite desfazer e recuperar. Tudo isso é o que justifica usar um banco relacional em vez de um arquivo de planilha para dados importantes.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'SELECT antes de UPDATE; transação para mudanças em lote.',
                'Liste as colunas no INSERT; use parâmetros.',
                'Coloque as regras de validade no banco (constraints).',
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
                ['INSERT', 'liste as colunas; pode inserir várias linhas'],
                ['UPDATE', 'SET + WHERE; sem WHERE altera tudo'],
                ['Transação', 'BEGIN, COMMIT, ROLLBACK'],
                ['Constraints', 'PK, NOT NULL, UNIQUE, CHECK, FK'],
                ['Parâmetros', 'contra SQL injection'],
                ['Roteiro', 'SELECT, BEGIN, UPDATE, conferir, COMMIT'],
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
                ['O que faz UPDATE sem WHERE?', 'altera todas as linhas'],
                ['Para que serve ROLLBACK?', 'desfazer a transação'],
                ['Por que listar colunas no INSERT?', 'não depender da ordem das colunas'],
                ['O que é atomicidade?', 'tudo ou nada'],
                ['Como evitar SQL injection?', 'consultas parametrizadas'],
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **DELETE e cuidados com o WHERE**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
