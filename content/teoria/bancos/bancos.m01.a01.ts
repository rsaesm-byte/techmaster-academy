import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m01.a01',
  resumo:
    'Modelagem de dados: entidades, atributos, identificadores, relacionamentos 1:1, 1:N e N:N, cardinalidade, passo a passo da modelagem conceitual e como ela vira tabelas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Desenhar antes de construir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ninguém constrói uma casa sem planta. **Modelar dados** é desenhar, antes de criar qualquer tabela, **o que o sistema precisa guardar** e **como as coisas se relacionam**. O resultado costuma ser um **diagrama entidade-relacionamento (DER)**, que serve de conversa entre quem entende do negócio e quem vai programar. Erros corrigidos no desenho custam minutos; corrigidos depois que o sistema está em produção custam semanas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense na **planta de uma casa**: ela mostra cômodos (entidades), o que há em cada um (atributos) e as portas entre eles (relacionamentos). Depois a obra transforma o desenho em paredes reais, assim como o banco transforma o modelo em tabelas.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Entidade',
                  texto: 'Algo sobre o qual guardamos dados: Cliente, Pedido, Produto.',
                },
                {
                  termo: 'Atributo',
                  texto: 'Uma característica da entidade: nome, e-mail, preço.',
                },
                {
                  termo: 'Identificador',
                  texto: 'Atributo (ou conjunto) que distingue cada ocorrência: CPF, código.',
                },
                {
                  termo: 'Relacionamento',
                  texto: 'Ligação entre entidades: o Cliente **faz** Pedidos.',
                },
                {
                  termo: 'Cardinalidade',
                  texto: 'Quantos de cada lado: um para um, um para muitos, muitos para muitos.',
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
          titulo: 'Os três tipos de relacionamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Leitura', 'Exemplo', 'Como vira tabela'],
              linhas: [
                [
                  '1:1',
                  'um para um',
                  'Pessoa e Passaporte',
                  'FK única em uma das tabelas (ou junção em uma só)',
                ],
                [
                  '1:N',
                  'um para muitos',
                  'Cliente e Pedidos',
                  'FK no lado "muitos" (Pedido guarda `cliente_id`)',
                ],
                [
                  'N:N',
                  'muitos para muitos',
                  'Aluno e Disciplina',
                  'tabela **associativa** com as duas FKs',
                ],
              ],
              legenda: 'O mais comum é 1:N. O N:N sempre precisa de uma tabela intermediária.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um aluno cursa várias disciplinas e cada disciplina tem vários alunos (N:N). A tabela `matricula (aluno_id, disciplina_id, semestre, nota)` resolve a relação e ainda guarda dados **da própria relação**, como a nota.',
            },
          ],
        },
        {
          titulo: 'Tipos de atributo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Descrição', 'Exemplo'],
              linhas: [
                ['Simples', 'um valor indivisível', 'data de nascimento'],
                ['Composto', 'pode ser dividido', 'endereço = rua, número, cidade'],
                ['Multivalorado', 'vários valores', 'telefones de uma pessoa'],
                ['Derivado', 'calculado de outro', 'idade (vem da data de nascimento)'],
                ['Identificador', 'distingue cada ocorrência', 'CPF, código do produto'],
              ],
              legenda:
                'Atributos multivalorados viram **outra tabela**; derivados normalmente **não** se guardam.',
            },
          ],
        },
        {
          titulo: 'Modelo conceitual, lógico e físico',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Pergunta', 'Produto'],
              linhas: [
                ['Conceitual', 'o que existe no negócio?', 'DER sem detalhes técnicos'],
                [
                  'Lógico',
                  'como organizar em tabelas?',
                  'tabelas, colunas e chaves, independente do SGBD',
                ],
                [
                  'Físico',
                  'como será no banco escolhido?',
                  'tipos, índices, partições do SQL Server, PostgreSQL etc.',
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
          titulo: 'Passos da modelagem',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Levantar o negócio',
                  texto:
                    'Converse com quem usa o sistema e liste os substantivos importantes: cliente, pedido, produto.',
                },
                {
                  titulo: 'Definir entidades e identificadores',
                  texto: 'Escolha o que merece ser tabela e como cada ocorrência é identificada.',
                },
                {
                  titulo: 'Listar atributos',
                  texto:
                    'Para cada entidade, o que precisa ser guardado? Descarte o que pode ser calculado.',
                },
                {
                  titulo: 'Ligar com relacionamentos',
                  texto:
                    'Para cada par, pergunte nos dois sentidos: "um cliente tem quantos pedidos? um pedido tem quantos clientes?".',
                },
                {
                  titulo: 'Revisar com o usuário',
                  texto: 'Mostre o diagrama e confirme as regras. Só então converta em tabelas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo: mini loja',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'CREATE TABLE cliente (\n  id      INT PRIMARY KEY,\n  nome    VARCHAR(100) NOT NULL,\n  email   VARCHAR(120) UNIQUE\n);\n\nCREATE TABLE produto (\n  id      INT PRIMARY KEY,\n  nome    VARCHAR(100) NOT NULL,\n  preco   DECIMAL(10,2) NOT NULL\n);\n\nCREATE TABLE pedido (\n  id          INT PRIMARY KEY,\n  cliente_id  INT NOT NULL REFERENCES cliente(id),   -- 1:N\n  data_pedido DATE NOT NULL\n);\n\nCREATE TABLE item_pedido (                             -- N:N pedido x produto\n  pedido_id   INT REFERENCES pedido(id),\n  produto_id  INT REFERENCES produto(id),\n  quantidade  INT NOT NULL,\n  preco_unit  DECIMAL(10,2) NOT NULL,\n  PRIMARY KEY (pedido_id, produto_id)\n);',
              legenda:
                'Repare que `preco_unit` é copiado para o item: o preço de hoje pode mudar, mas o histórico do pedido não.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No dia a dia de TI, você vai **ler** modelos mais do que criar: abrir o diagrama de um sistema legado para entender onde está o dado do chamado, do usuário ou do equipamento. Saber identificar entidades, chaves e cardinalidades ajuda a escrever consultas corretas e a conversar com desenvolvedores e analistas de dados. Ferramentas como dbdiagram, MySQL Workbench, SSMS (diagramas) e draw.io facilitam desenhar e documentar.',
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
                '**Guardar tudo em uma tabela só.** Misturar cliente e pedido repete dados e gera inconsistências.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a tabela associativa no N:N**, tentando guardar uma lista numa coluna.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Identificador instável.** Nome e e-mail mudam; prefira uma chave estável (código ou id) para identificar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Guardar o que se calcula**, como idade ou total do pedido, que fica errado quando os dados mudam.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados pessoais:** na modelagem, pense já na LGPD. Guarde só o necessário e decida quem pode ver o quê.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imagine uma clínica que hoje controla consultas em planilhas. Ao modelar, você descobre que "paciente", "médico", "consulta" e "convênio" são entidades; que um médico atende muitos pacientes e um paciente consulta com vários médicos (N:N resolvido pela tabela consulta, que guarda data e valor); e que o convênio se relaciona 1:N com pacientes. Só depois dessa conversa vale abrir o SSMS. Repare como o desenho já revelou regras que ninguém havia dito: um paciente pode ficar sem convênio (participação opcional) e uma consulta sempre precisa de médico e paciente (participação obrigatória). Essas regras viram colunas `NOT NULL` e chaves estrangeiras no modelo físico.',
            },
          ],
        },
        {
          titulo: 'Por dentro: nomes e convenções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes costumam combinar convenções: tabelas no singular ou plural, colunas em `snake_case`, chaves estrangeiras como `tabela_id`. Não importa qual, importa **ser consistente**. Evite acentos e espaços em nomes, e prefixos como `tbl_` que não acrescentam nada. Um dicionário de dados (um documento que explica cada tabela e coluna) poupa muitas dúvidas para quem chega depois.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Valide o modelo com quem conhece o negócio antes de criar tabelas.',
                'Use nomes claros, no idioma da equipe, e documente.',
                'Pense em como os dados serão consultados e mudarão no futuro.',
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
                ['Entidade', 'coisa sobre a qual guardamos dados'],
                ['Atributo', 'característica da entidade'],
                ['1:N', 'FK do lado "muitos"'],
                ['N:N', 'tabela associativa'],
                ['Derivado', 'calculado, normalmente não se guarda'],
                ['Níveis', 'conceitual, lógico e físico'],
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
                ['O que é uma entidade?', 'algo sobre o qual o sistema guarda dados'],
                ['Como se resolve um N:N?', 'com uma tabela associativa com as duas FKs'],
                ['Onde fica a FK em um 1:N?', 'na tabela do lado "muitos"'],
                [
                  'Por que não guardar a idade?',
                  'ela se calcula da data de nascimento e envelhece',
                ],
                ['Quem deve validar o modelo?', 'quem conhece o negócio'],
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
                'Próxima aula: **Normalização**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
