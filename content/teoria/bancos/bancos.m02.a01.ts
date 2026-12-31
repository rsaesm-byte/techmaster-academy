import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m02.a01',
  resumo:
    'Modelo ER avançado: participação total e parcial, notação (mín, máx), entidades fracas, atributos de relacionamento, generalização e especialização, relacionamentos ternários e autorrelacionamento.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Além do básico: o que o ER ainda precisa dizer',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O diagrama básico mostra entidades e linhas entre elas, mas esconde regras importantes: **todo pedido precisa ter cliente?** **Um funcionário pode ter zero dependentes?** **Um tipo de entidade é especialização de outro?** O **ER avançado** acrescenta notações para responder a essas perguntas, e cada resposta vira restrição no banco (`NOT NULL`, chaves, tabelas separadas).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **convite de festa**: o convidado pode ir com acompanhante ou não (participação opcional), mas a festa não existe sem anfitrião (participação obrigatória). O modelo avançado registra esse tipo de regra.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Participação total',
                  texto: 'Toda ocorrência participa do relacionamento (mínimo 1).',
                },
                {
                  termo: 'Participação parcial',
                  texto: 'Pode haver ocorrências sem relacionamento (mínimo 0).',
                },
                {
                  termo: 'Entidade fraca',
                  texto: 'Só existe ligada a outra (Dependente de Funcionário).',
                },
                {
                  termo: 'Generalização',
                  texto: 'Entidades parecidas agrupadas em uma "super" (Pessoa).',
                },
                {
                  termo: 'Especialização',
                  texto: 'Subtipos com atributos próprios (Aluno, Professor).',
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
          titulo: 'Como ler (mín, máx)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Notação', 'Leitura', 'Exemplo'],
              linhas: [
                ['(0,1)', 'opcional, no máximo um', 'funcionário tem 0 ou 1 cônjuge cadastrado'],
                ['(1,1)', 'obrigatório, exatamente um', 'pedido tem exatamente 1 cliente'],
                ['(0,N)', 'opcional, vários', 'cliente tem 0 ou mais pedidos'],
                ['(1,N)', 'obrigatório, vários', 'pedido tem 1 ou mais itens'],
              ],
              legenda:
                'O mínimo vira `NOT NULL` ou obrigatoriedade; o máximo decide se há FK única ou tabela associativa.',
            },
          ],
        },
        {
          titulo: 'Entidade fraca',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **entidade fraca** não tem identificador próprio suficiente: depende de uma **entidade forte**. O Dependente (nome, data de nascimento) só é identificado junto do funcionário a que pertence. Na tabela, a PK é **composta**: `(funcionario_id, numero_dependente)`, e a FK para o funcionário faz parte da chave. Se o funcionário é excluído, os dependentes normalmente também (`ON DELETE CASCADE` faz sentido aqui).',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'CREATE TABLE dependente (\n  funcionario_id  INT NOT NULL REFERENCES funcionario(id) ON DELETE CASCADE,\n  numero          INT NOT NULL,\n  nome            VARCHAR(80) NOT NULL,\n  nascimento      DATE,\n  PRIMARY KEY (funcionario_id, numero)\n);',
              legenda: 'A chave composta mostra a dependência de existência.',
            },
          ],
        },
        {
          titulo: 'Especialização',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Restrição', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'Disjunta',
                  'cada ocorrência é de um só subtipo',
                  'Pessoa é Aluno **ou** Professor',
                ],
                [
                  'Sobreposta',
                  'pode ser de mais de um subtipo',
                  'Pessoa pode ser Aluno **e** Professor',
                ],
                [
                  'Total',
                  'todo membro pertence a algum subtipo',
                  'toda Conta é Corrente ou Poupança',
                ],
                ['Parcial', 'pode não pertencer a nenhum subtipo', 'Funcionário comum sem subtipo'],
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
          titulo: 'Escolhendo o tipo de entidade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Faça a pergunta da existência',
                  texto: 'Esse dado existe sozinho? Se não, é candidato a entidade fraca.',
                },
                {
                  titulo: 'Procure atributos em comum',
                  texto:
                    'Se várias entidades repetem nome, CPF e e-mail, pense em generalizar em Pessoa.',
                },
                {
                  titulo: 'Procure atributos exclusivos',
                  texto: 'Se só alguns têm matrícula e outros têm CRM, são subtipos.',
                },
                {
                  titulo: 'Decida a participação',
                  texto: 'Pergunte: pode existir sem o outro lado? A resposta define o mínimo.',
                },
                {
                  titulo: 'Valide com o negócio',
                  texto: 'Exemplos reais dos usuários revelam exceções.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Relacionamentos especiais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Descrição', 'Exemplo'],
              linhas: [
                [
                  'Autorrelacionamento',
                  'entidade ligada a si mesma',
                  'Funcionário **gerencia** Funcionário',
                ],
                [
                  'Ternário',
                  'envolve três entidades ao mesmo tempo',
                  'Fornecedor fornece Produto para Projeto',
                ],
                [
                  'Com atributo',
                  'a própria relação tem dados',
                  'Matrícula guarda a nota e o semestre',
                ],
              ],
              legenda:
                'No ternário, a tabela associativa leva as **três** FKs; a mistura de três binários pode perder informação.',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Autorrelacionamento: gerente é outro funcionário\nCREATE TABLE funcionario (\n  id          INT PRIMARY KEY,\n  nome        VARCHAR(80) NOT NULL,\n  gerente_id  INT NULL REFERENCES funcionario(id)   -- (0,1): o presidente não tem gerente\n);',
              legenda:
                'Consultas hierárquicas usam `JOIN` da tabela com ela mesma ou consultas recursivas (CTE).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema de chamados, o Usuário pode ser Solicitante ou Técnico, e alguém pode ser os dois (sobreposta). Atributos comuns como nome e e-mail ficam em Pessoa; o ramal pertence ao Solicitante, e a especialidade ao Técnico. Cada chamado tem exatamente um solicitante (1,1), pode ter zero ou vários técnicos ao longo do tempo (0,N), e comentários são entidade fraca do chamado, pois não existem sem ele. Perceba que o modelo já responde a perguntas como "o que acontece com os comentários se o chamado for apagado?" antes de qualquer linha de código.',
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
                '**Tratar tudo como opcional** (mínimo 0): o banco aceita lixo. Se é obrigatório no negócio, é `NOT NULL`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Entidade fraca sem chave composta**, permitindo registros órfãos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Super-especializar**: criar subtipos para diferenças pequenas multiplica tabelas sem ganho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ternário desmontado em binários** sem checar se perde a regra "este fornecedor, para este projeto, este produto".',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudança de regra:** participação "obrigatória" hoje pode virar opcional amanhã; documente as decisões e o motivo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na rotina de uma equipe de TI, o ER avançado aparece quando alguém pergunta "por que o sistema deixa criar um chamado sem solicitante?" ou "por que apagar um funcionário apagou os dependentes?". Em geral, a resposta está em uma decisão de participação ou de entidade fraca tomada (ou esquecida) no desenho. Quem sabe ler essas notações encontra a causa em minutos, olhando o diagrama, em vez de testar o sistema às cegas. Também ajuda muito ao conversar com analistas de negócio: perguntas como "pode existir sem?" e "quantos, no máximo?" costumam revelar regras que ninguém havia documentado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: três formas de guardar uma especialização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há três estratégias clássicas. **Tabela única**: uma tabela com todos os atributos e uma coluna de tipo; simples, mas cheia de nulos. **Tabela por subtipo** (sem a super): cada subtipo tem todos os atributos; fácil de ler, mas repete colunas. **Super mais subtipos**: tabela pai com o comum e tabelas filhas com o específico, ligadas pela mesma PK; é a mais normalizada, porém exige junções. A escolha depende de quantos nulos você tolera e de como as consultas costumam ser.',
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
                ['(mín, máx)', 'o mínimo vira obrigatoriedade'],
                ['Entidade fraca', 'PK composta com a forte'],
                ['Disjunta x sobreposta', 'um ou mais subtipos'],
                ['Autorrelacionamento', 'FK para a própria tabela'],
                ['Ternário', 'tabela com três FKs'],
                ['Especialização', 'tabela única, por subtipo ou super + subtipos'],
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
                ['O que é entidade fraca?', 'entidade que só existe ligada a outra'],
                ['(1,N) significa?', 'obrigatório e com vários'],
                ['Como modelar o gerente de funcionário?', 'FK para a própria tabela'],
                ['Quando usar generalização?', 'quando entidades compartilham atributos'],
                ['Como a participação total aparece na tabela?', 'como `NOT NULL` na FK'],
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
                'Próxima aula: **Modelo relacional e chaves**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
