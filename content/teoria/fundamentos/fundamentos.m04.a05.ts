import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m04.a05',
  resumo:
    'Como guardar e consultar dados com organização: tabelas, chaves, relacionamentos, SQL básico e as garantias das transações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que um banco de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Guardar dados em planilhas e arquivos soltos funciona até ficar grande, ser usado por muita gente ao mesmo tempo ou exigir regras. Um **banco de dados** guarda informações de forma organizada, permite **consultas rápidas**, evita duplicidade e garante a consistência mesmo com acessos simultâneos e falhas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O modelo mais usado é o **relacional**: dados em **tabelas** (linhas e colunas) ligadas por **chaves**. A linguagem para conversar com ele é o **SQL**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Tabela',
                  texto: 'Conjunto de registros do mesmo tipo (por exemplo, alunos).',
                },
                { termo: 'Linha (registro)', texto: 'Um item da tabela (um aluno).' },
                { termo: 'Coluna (campo)', texto: 'Uma característica (nome, e-mail).' },
                { termo: 'Chave primária', texto: 'Identificador único de cada linha.' },
                {
                  termo: 'Chave estrangeira',
                  texto: 'Coluna que aponta para a chave primária de outra tabela.',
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
          titulo: 'Tabelas e relacionamentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de repetir o nome do curso em cada matrícula, guarda-se o curso **uma vez** e as matrículas apontam para ele pela chave.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['id (PK)', 'nome', 'email'],
              linhas: [
                ['1', 'Ana', 'ana@exemplo.com'],
                ['2', 'Bruno', 'bruno@exemplo.com'],
              ],
              legenda: 'Tabela alunos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['id (PK)', 'aluno_id (FK)', 'curso', 'nota'],
              linhas: [
                ['10', '1', 'SQL', '9,0'],
                ['11', '1', 'Python', '8,5'],
                ['12', '2', 'SQL', '7,0'],
              ],
              legenda: 'Tabela matriculas: aluno_id aponta para alunos.id.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Isso se chama **normalização**: cada fato fica em um só lugar. Corrigir o e-mail da Ana exige alterar **uma** linha, e não dezenas.',
            },
          ],
        },
        {
          titulo: 'SQL: as quatro operações',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Comando', 'Exemplo'],
              linhas: [
                [
                  'Criar',
                  'INSERT',
                  "INSERT INTO alunos (nome, email) VALUES ('Carla', 'carla@exemplo.com');",
                ],
                ['Ler', 'SELECT', 'SELECT nome FROM alunos WHERE id = 1;'],
                ['Alterar', 'UPDATE', "UPDATE alunos SET email = 'novo@exemplo.com' WHERE id = 1;"],
                ['Apagar', 'DELETE', 'DELETE FROM alunos WHERE id = 3;'],
              ],
              legenda: 'Este conjunto é conhecido como CRUD (Create, Read, Update, Delete).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**UPDATE e DELETE sem WHERE atingem a tabela inteira.** Escreva o WHERE antes, teste com SELECT e, quando possível, use uma transação.',
            },
          ],
        },
        {
          titulo: 'Juntando tabelas: JOIN',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT a.nome, m.curso, m.nota\nFROM alunos a\nJOIN matriculas m ON m.aluno_id = a.id\nWHERE m.nota >= 8\nORDER BY m.nota DESC;',
              legenda: 'O JOIN combina linhas das duas tabelas onde a chave bate.',
            },
          ],
        },
        {
          titulo: 'Agregando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT curso, COUNT(*) AS alunos, AVG(nota) AS media\nFROM matriculas\nGROUP BY curso;',
              legenda: 'GROUP BY agrupa; COUNT, AVG, SUM, MIN e MAX resumem cada grupo.',
            },
          ],
        },
        {
          titulo: 'Transações e ACID',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Letra', 'Garantia', 'Significa'],
              linhas: [
                ['A', 'Atomicidade', 'tudo acontece ou nada acontece'],
                ['C', 'Consistência', 'as regras (chaves, restrições) nunca são violadas'],
                ['I', 'Isolamento', 'operações simultâneas não se atrapalham'],
                ['D', 'Durabilidade', 'o que foi confirmado sobrevive a quedas de energia'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Uma transferência bancária: debitar de A e creditar em B. Se o sistema cair entre os dois passos, a **atomicidade** desfaz o primeiro. Sem isso, o dinheiro sumiria.',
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
          titulo: 'Criando e consultando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "CREATE TABLE alunos (\n  id    INTEGER PRIMARY KEY,\n  nome  TEXT NOT NULL,\n  email TEXT UNIQUE\n);\n\nINSERT INTO alunos (nome, email) VALUES ('Ana', 'ana@exemplo.com');\nSELECT * FROM alunos;",
              legenda:
                'PRIMARY KEY, NOT NULL e UNIQUE são restrições que o banco faz valer por você.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para praticar sem instalar nada, use o **SQLite**: o banco inteiro é um arquivo, ideal para estudo e protótipos.',
            },
          ],
        },
        {
          titulo: 'Índices: achar sem varrer tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem índice, o banco lê a tabela inteira para achar uma linha. Um **índice** é como o índice remissivo de um livro: mantém uma estrutura ordenada para localizar rápido. Crie índices em colunas muito usadas em `WHERE` e `JOIN`, sabendo que eles ocupam espaço e deixam as escritas um pouco mais lentas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte: 'CREATE INDEX idx_matriculas_aluno ON matriculas (aluno_id);',
              legenda:
                'Depois de criado, o banco usa o índice automaticamente quando for vantajoso.',
            },
          ],
        },
        {
          titulo: 'Quando não é relacional',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Para que serve', 'Exemplo de uso'],
              linhas: [
                [
                  'Documentos',
                  'dados flexíveis, em formato parecido com JSON',
                  'catálogos e perfis',
                ],
                ['Chave-valor', 'leituras e gravações muito rápidas por chave', 'sessões e caches'],
                ['Grafos', 'relacionamentos entre entidades', 'redes sociais e recomendações'],
                ['Séries temporais', 'medições ao longo do tempo', 'monitoramento e sensores'],
              ],
              legenda:
                'Para a maioria dos sistemas de negócio, o relacional continua sendo a escolha mais segura.',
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
                '**SQL injection.** Montar comandos juntando texto digitado pelo usuário permite que ele altere a consulta. Use **consultas parametrizadas** (placeholders) sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o WHERE** em UPDATE e DELETE.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar senhas em texto puro.** Use hash lento com salt.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem backup nem teste de restauração.** Veja a aula de armazenamento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Evite `SELECT *` em produção: traz colunas desnecessárias, sobrecarrega a rede e quebra se a tabela mudar. Liste as colunas.',
            },
          ],
        },
        {
          titulo: 'Exemplo de consulta segura',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Ruim: concatena entrada do usuário\n// const sql = "SELECT * FROM alunos WHERE email = \'" + email + "\'";\n\n// Bom: placeholder; o driver separa comando e dados\nconst sql = "SELECT id, nome FROM alunos WHERE email = ?";\nconst linhas = await banco.executar(sql, [email]);',
              legenda: 'O valor do usuário nunca é interpretado como parte do comando SQL.',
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
                ['Relacional', 'tabelas ligadas por chaves'],
                ['PK e FK', 'identificador único e referência a outra tabela'],
                ['CRUD', 'INSERT, SELECT, UPDATE, DELETE'],
                ['JOIN', 'junta tabelas por chave'],
                ['GROUP BY', 'resume por grupo'],
                ['ACID', 'atomicidade, consistência, isolamento, durabilidade'],
                ['Segurança', 'consultas parametrizadas contra SQL injection'],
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
                  'O que é chave estrangeira?',
                  'coluna que aponta para a chave primária de outra tabela',
                ],
                ['O que acontece com UPDATE sem WHERE?', 'altera todas as linhas'],
                ['Para que serve um índice?', 'localizar linhas mais rápido'],
                ['O que garante a atomicidade?', 'tudo ou nada em uma transação'],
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
                'Faça os exercícios e o laboratório de SQL e bancos de dados.',
                'Você concluiu a teoria de **Fundamentos**. Siga para a próxima disciplina da trilha.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
