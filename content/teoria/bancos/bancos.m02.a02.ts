import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m02.a02',
  resumo:
    'Modelo relacional: relações, tuplas, atributos e domínios, superchave, chave candidata, primária, alternativa e estrangeira, regras de integridade e esquema.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A tabela como conjunto de tuplas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **modelo relacional**, proposto por Edgar Codd em 1970, é a base teórica dos bancos SQL. Nele, os dados vivem em **relações** (o que chamamos de tabelas), formadas por **tuplas** (linhas) e **atributos** (colunas). A grande ideia é tratar dados como **conjuntos** e manipulá-los com operações matemáticas precisas, em vez de seguir ponteiros entre registros.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **fichário de biblioteca**: cada ficha (tupla) tem os mesmos campos (atributos). Não importa a ordem das fichas, mas não pode haver duas idênticas e cada ficha precisa ser identificável.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo formal', 'Termo comum', 'Exemplo'],
              linhas: [
                ['Relação', 'tabela', '`aluno`'],
                ['Tupla', 'linha / registro', '(1, Ana, 2005)'],
                ['Atributo', 'coluna / campo', '`nome`'],
                ['Domínio', 'tipo e valores permitidos', 'nome: texto até 80 caracteres'],
                ['Grau', 'número de colunas', '3'],
                ['Cardinalidade', 'número de linhas', '500'],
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
          titulo: 'Quais colunas identificam?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Definição', 'Exemplo em `aluno(ra, cpf, nome, email)`'],
              linhas: [
                [
                  'Superchave',
                  'qualquer conjunto que identifica a linha',
                  '`{ra}`, `{ra, nome}`, `{cpf}`',
                ],
                ['Chave candidata', 'superchave **mínima**', '`{ra}` e `{cpf}`'],
                ['Chave primária', 'a candidata escolhida', '`ra`'],
                ['Chave alternativa', 'candidatas não escolhidas', '`cpf` (com `UNIQUE`)'],
                [
                  'Chave estrangeira',
                  'referência à primária de outra relação',
                  '`curso_id` em `aluno`',
                ],
              ],
              legenda:
                'De todas as chaves candidatas escolhemos uma como primária, e as demais ficam como alternativas.',
            },
          ],
        },
        {
          titulo: 'Regras de integridade do modelo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Significado'],
              linhas: [
                ['Integridade de entidade', 'a chave primária nunca é nula'],
                ['Integridade referencial', 'FK é nula ou aponta para PK existente'],
                ['Integridade de domínio', 'valor deve pertencer ao domínio da coluna'],
                ['Regras do negócio', 'restrições adicionais (`CHECK`, gatilhos)'],
              ],
            },
          ],
        },
        {
          titulo: 'Propriedades de uma relação',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Não há tuplas duplicadas: cada linha é distinta.',
                'A ordem das linhas e das colunas não importa.',
                'Cada célula guarda um único valor atômico (1FN).',
                'Cada coluna tem um nome único dentro da tabela.',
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
          titulo: 'Boa chave primária',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Critério', 'Por que importa'],
              linhas: [
                ['única', 'identifica uma linha sem ambiguidade'],
                ['estável', 'não muda com o tempo (nome muda, id não)'],
                ['simples', 'curta e fácil de referenciar'],
                ['nunca nula', 'exigência do modelo'],
                ['sem significado externo', 'não depende de regra do negócio que pode mudar'],
              ],
            },
          ],
        },
        {
          titulo: 'Esquema e chaves',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Esquema:  aluno(ra PK, cpf UNIQUE, nome, curso_id FK)\n--           curso(id PK, nome)\nCREATE TABLE curso (\n  id    INT PRIMARY KEY,\n  nome  VARCHAR(80) NOT NULL\n);\n\nCREATE TABLE aluno (\n  ra        INT PRIMARY KEY,\n  cpf       CHAR(11) NOT NULL UNIQUE,      -- chave alternativa\n  nome      VARCHAR(80) NOT NULL,\n  curso_id  INT REFERENCES curso(id)       -- chave estrangeira\n);',
              legenda:
                'Esquema é a descrição da estrutura; instância é o conteúdo em um momento específico.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Esquema** muda raramente (é a estrutura). **Instância** muda o tempo todo (são os dados). Consultas dependem do esquema; o resultado depende da instância.',
            },
          ],
        },
        {
          titulo: 'Exemplo de raciocínio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dada a relação `matricula(ra, disciplina, semestre, nota)`, quais atributos formam a chave? Um aluno cursa a mesma disciplina em semestres diferentes (reprovou e refez), então `{ra, disciplina}` não basta; a chave mínima é `{ra, disciplina, semestre}`. Essa análise, feita antes de criar a tabela, evita a surpresa de um erro de chave duplicada na segunda matrícula. O raciocínio é sempre o mesmo: pergunte "o que, de fato, identifica uma linha sem ambiguidade?" e teste com exemplos reais, inclusive os casos incômodos.',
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
                '**Confundir superchave com chave candidata:** a candidata é a superchave **mínima**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher chave que muda**, como e-mail ou nome.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chave composta grande** referenciada por muitas FKs: pesa tudo; considere um id substituto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esperar ordem fixa de linhas** sem `ORDER BY`: o modelo não garante ordem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**NULL não é valor:** comparações com NULL não são verdadeiras nem falsas (lógica de três valores). Use `IS NULL`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No cadastro de colaboradores de uma empresa, a matrícula costuma ser a chave primária, o CPF é chave alternativa (`UNIQUE`) e o e-mail corporativo também, desde que ninguém o compartilhe. Quando alguém é recontratado, surge a pergunta: a matrícula antiga é reaproveitada ou nasce uma nova? A decisão afeta o histórico de chamados, férias e equipamentos ligados por FK. Por isso a chave deve ser pensada junto com as regras do RH, não só com a tecnologia.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na prática profissional, o vocabulário do modelo relacional aparece em documentação, provas de certificação e conversas com DBAs. Dizer "esse campo deveria ser chave alternativa" ou "falta integridade referencial entre essas tabelas" comunica de forma precisa o que um chamado vago como "os dados estão errados" não consegue. Além disso, entender o que é uma relação ajuda a aceitar uma ideia importante: tabelas são conjuntos, e o banco é livre para devolver as linhas em qualquer ordem, a não ser que você peça. Muitos erros de relatório vêm de supor uma ordem que nunca foi prometida.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o valor NULL',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O NULL representa "desconhecido" ou "não se aplica", e por isso `NULL = NULL` não é verdadeiro. Em SQL isso gera uma lógica de **três valores** (verdadeiro, falso, desconhecido). Um `WHERE coluna <> \'x\'` **não** devolve linhas em que a coluna é NULL. Funções como `COALESCE` e `ISNULL` ajudam a tratar. O modelo relacional puro, de fato, evitaria nulos; o SQL os incorporou, e saber conviver com eles é parte da habilidade.',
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
                ['Relação', 'tabela: conjunto de tuplas'],
                ['Superchave', 'identifica a linha'],
                ['Candidata', 'superchave mínima'],
                ['Primária', 'candidata escolhida, nunca nula'],
                ['Estrangeira', 'referencia PK de outra relação'],
                ['Esquema x instância', 'estrutura x dados do momento'],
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
                  'Qual a diferença entre superchave e chave candidata?',
                  'a candidata é a superchave mínima',
                ],
                ['A PK pode ser nula?', 'não'],
                ['O que é chave alternativa?', 'candidata que não foi escolhida como primária'],
                ['A ordem das linhas importa no modelo?', 'não'],
                ['O que `NULL = NULL` retorna?', 'desconhecido, não verdadeiro'],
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
                'Próxima aula: **Do ER às tabelas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
