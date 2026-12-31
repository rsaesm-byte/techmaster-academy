import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m02.a03',
  resumo:
    'Mapeamento do modelo ER para o relacional: regras para entidades, atributos multivalorados, relacionamentos 1:1, 1:N e N:N, entidades fracas, especialização e exemplo completo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Regras de conversão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O diagrama ER é o projeto; as tabelas são a obra. **Mapear** é aplicar regras mecânicas que transformam o modelo conceitual em um **esquema relacional**. Quem domina essas regras consegue converter qualquer diagrama em tabelas corretas, com as chaves nos lugares certos, e também fazer o caminho inverso: olhar um banco e reconstruir o diagrama.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Funciona como uma **lista de presença**: cada pessoa (entidade) ganha uma linha na lista (tabela); quando duas listas precisam se cruzar (quem foi a qual evento), cria-se uma terceira tabela com as duas referências.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['No diagrama', 'Vira'],
              linhas: [
                ['entidade forte', 'uma tabela, com PK'],
                ['atributo simples', 'coluna'],
                ['atributo composto', 'colunas separadas'],
                ['atributo multivalorado', 'tabela própria com FK'],
                ['relacionamento 1:N', 'FK no lado N'],
                ['relacionamento N:N', 'tabela associativa'],
                ['entidade fraca', 'tabela com PK composta'],
                ['especialização', 'uma das três estratégias'],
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
          titulo: 'Cada tipo de relacionamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Caso', 'Regra', 'Observação'],
              linhas: [
                ['1:N', 'FK no lado "muitos"', 'a obrigatoriedade define `NOT NULL`'],
                [
                  '1:1 com participação total de um lado',
                  'FK no lado total (com `UNIQUE`)',
                  'ou fundir as tabelas',
                ],
                [
                  '1:1 com participação total dos dois',
                  'fundir em uma só tabela',
                  'são, na prática, a mesma coisa',
                ],
                [
                  'N:N',
                  'tabela associativa com PK composta das duas FKs',
                  'atributos do relacionamento vão nela',
                ],
                ['ternário', 'tabela com as três FKs', 'a PK depende das regras'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em 1:1, coloque a FK do lado que **sempre existe**, para evitar nulos. E acrescente `UNIQUE` para garantir que seja realmente um para um.',
            },
          ],
        },
        {
          titulo: 'Atributo multivalorado',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Funcionário tem vários telefones (atributo multivalorado)\nCREATE TABLE telefone (\n  funcionario_id  INT NOT NULL REFERENCES funcionario(id),\n  numero          VARCHAR(20) NOT NULL,\n  tipo            VARCHAR(10),\n  PRIMARY KEY (funcionario_id, numero)\n);',
              legenda: 'Nunca guarde "1111, 2222" em uma coluna: crie a tabela filha.',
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
          titulo: 'Exemplo completo: biblioteca',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Entidades: **Livro**, **Autor**, **Leitor**. Relacionamentos: Livro-Autor é N:N; Leitor **empresta** Livro (N:N com atributos data de empréstimo e devolução). Aplicando as regras:',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'CREATE TABLE livro  (id INT PRIMARY KEY, titulo VARCHAR(120) NOT NULL, isbn CHAR(13) UNIQUE);\nCREATE TABLE autor  (id INT PRIMARY KEY, nome VARCHAR(80) NOT NULL);\nCREATE TABLE leitor (id INT PRIMARY KEY, nome VARCHAR(80) NOT NULL, email VARCHAR(120) UNIQUE);\n\nCREATE TABLE livro_autor (                      -- N:N\n  livro_id INT REFERENCES livro(id),\n  autor_id INT REFERENCES autor(id),\n  PRIMARY KEY (livro_id, autor_id)\n);\n\nCREATE TABLE emprestimo (                       -- N:N com atributos\n  id          INT PRIMARY KEY,\n  livro_id    INT NOT NULL REFERENCES livro(id),\n  leitor_id   INT NOT NULL REFERENCES leitor(id),\n  retirada    DATE NOT NULL,\n  devolucao   DATE NULL\n);',
              legenda:
                'No empréstimo, usamos um id próprio porque o mesmo leitor pode pegar o mesmo livro várias vezes.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se a PK fosse `(livro_id, leitor_id)`, o leitor não poderia emprestar o mesmo livro duas vezes. Um id substituto (ou incluir a data de retirada na chave) resolve.',
            },
          ],
        },
        {
          titulo: 'Passo a passo do mapeamento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entidades fortes',
                  texto: 'Crie uma tabela para cada uma, com PK e atributos simples.',
                },
                {
                  titulo: 'Entidades fracas',
                  texto: 'Inclua a PK da forte como parte da PK da fraca.',
                },
                {
                  titulo: 'Relacionamentos 1:1 e 1:N',
                  texto: 'Coloque as FKs conforme as regras.',
                },
                { titulo: 'Relacionamentos N:N', texto: 'Crie as tabelas associativas.' },
                {
                  titulo: 'Multivalorados e especializações',
                  texto: 'Crie as tabelas filhas ou escolha a estratégia.',
                },
                {
                  titulo: 'Revise',
                  texto: 'Confira nulos, chaves, `UNIQUE` e regras de exclusão.',
                },
              ],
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
              texto: '**FK no lado errado** em 1:N: a FK sempre fica na tabela do lado "muitos".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**PK composta que impede repetições legítimas**, como no empréstimo repetido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `UNIQUE`** na FK de um 1:1, deixando virar 1:N sem querer.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perder atributos do relacionamento**: nota, data e quantidade pertencem à tabela associativa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Revisar nulos:** FK nula significa "sem relação". Se a regra diz obrigatório, use `NOT NULL`.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao assumir um sistema legado, uma tarefa útil é **fazer engenharia reversa**: listar as tabelas, identificar as FKs e redesenhar o diagrama. Ferramentas como SSMS (diagramas de banco), DBeaver e dbdiagram.io geram o desenho a partir do esquema. Com o diagrama em mãos, perguntas como "onde fica o ramal do solicitante?" ou "por que apagar esse usuário falhou?" deixam de ser mistério: o caminho das FKs mostra o que depende do quê.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você precisa criar uma tabela nova em um sistema existente, o mapeamento é o seu roteiro de verificação. Antes de escrever o `CREATE TABLE`, pergunte: qual é o lado "muitos" aqui? Há atributo que se repete e precisa de tabela filha? Esta relação tem dados próprios, como data ou quantidade? Responder a essas perguntas por escrito, em poucas linhas, evita retrabalho e facilita a revisão por outra pessoa da equipe. Quem revisa consegue conferir o desenho em minutos, em vez de decifrar um script de criação longo para descobrir a intenção de quem o escreveu.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que as regras funcionam',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada regra de mapeamento preserva a **cardinalidade** do modelo. Em 1:N, colocar a FK no lado N permite que cada linha do lado N aponte para exatamente um pai, e que cada pai seja apontado por muitos filhos, exatamente o que 1:N significa. No N:N, uma única FK não bastaria, porque cada linha teria que apontar para vários; a tabela associativa quebra o N:N em dois 1:N. É por isso que as regras são mecânicas: elas apenas traduzem a cardinalidade em chaves.',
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
                ['Entidade', 'tabela com PK'],
                ['1:N', 'FK no lado N'],
                ['N:N', 'tabela associativa'],
                ['1:1', 'FK com `UNIQUE` no lado total'],
                ['Multivalorado', 'tabela filha'],
                ['Fraca', 'PK composta com a forte'],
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
                ['Onde fica a FK no 1:N?', 'na tabela do lado N'],
                ['Como mapear N:N?', 'com uma tabela associativa'],
                ['O que fazer com atributo multivalorado?', 'criar uma tabela filha'],
                ['Por que `UNIQUE` na FK de um 1:1?', 'para garantir que seja um para um'],
                ['Onde ficam os atributos do relacionamento N:N?', 'na tabela associativa'],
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
                'Próxima aula: **Álgebra relacional**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
