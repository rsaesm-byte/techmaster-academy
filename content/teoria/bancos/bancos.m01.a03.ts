import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m01.a03',
  resumo:
    'Chaves e integridade dos dados: chave primária, estrangeira, candidata, única, restrições NOT NULL, CHECK e UNIQUE, ações em cascata, chaves naturais e substitutas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O banco como guardião',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Deixar a validação apenas no aplicativo é arriscado: outro sistema, um script ou um acesso direto podem gravar dados errados. As **restrições de integridade** colocam as regras **dentro do banco**, que passa a recusar dados inválidos, venham de onde vierem. As **chaves** são o principal instrumento: identificam cada linha e ligam as tabelas de forma segura.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O banco é uma **portaria** que confere o documento de quem entra. A chave primária diz "ninguém entra com o mesmo documento duas vezes" e a chave estrangeira diz "só entra quem está na lista de convidados".',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Chave primária (PK)',
                  texto: 'Identifica cada linha; única e nunca nula.',
                },
                { termo: 'Chave estrangeira (FK)', texto: 'Referência à PK de outra tabela.' },
                { termo: 'Chave candidata', texto: 'Qualquer coluna que poderia ser PK.' },
                {
                  termo: 'Chave substituta',
                  texto: 'Identificador artificial (id) sem significado de negócio.',
                },
                {
                  termo: 'Integridade referencial',
                  texto: 'Nenhuma FK aponta para algo que não existe.',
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
          titulo: 'Restrições mais usadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Restrição', 'Garante', 'Exemplo'],
              linhas: [
                ['`PRIMARY KEY`', 'identificação única, sem nulos', '`id INT PRIMARY KEY`'],
                ['`FOREIGN KEY`', 'referência válida', '`cliente_id REFERENCES cliente(id)`'],
                ['`UNIQUE`', 'sem repetição (pode ser nula)', '`email VARCHAR(120) UNIQUE`'],
                ['`NOT NULL`', 'valor obrigatório', '`nome VARCHAR(80) NOT NULL`'],
                ['`CHECK`', 'regra sobre o valor', '`CHECK (preco >= 0)`'],
                ['`DEFAULT`', 'valor padrão', "`status DEFAULT 'aberto'`"],
              ],
            },
          ],
        },
        {
          titulo: 'Chave natural ou substituta?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Natural (CPF, ISBN)', 'Substituta (id automático)'],
              linhas: [
                ['significado', 'tem significado no negócio', 'sem significado'],
                ['estabilidade', 'pode mudar ou ter erros', 'nunca muda'],
                ['tamanho', 'pode ser grande ou composta', 'pequena (inteiro)'],
                ['uso comum', 'como `UNIQUE` para evitar duplicatas', 'como PK nas FKs'],
              ],
              legenda: 'Prática comum: PK substituta e a chave natural protegida por `UNIQUE`.',
            },
          ],
        },
        {
          titulo: 'Em SQL de verdade',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "CREATE TABLE pedido (\n  id          INT PRIMARY KEY,\n  cliente_id  INT NOT NULL,\n  total       DECIMAL(10,2) NOT NULL CHECK (total >= 0),\n  status      VARCHAR(20) NOT NULL DEFAULT 'aberto',\n  CONSTRAINT fk_pedido_cliente\n    FOREIGN KEY (cliente_id) REFERENCES cliente(id)\n    ON DELETE RESTRICT\n);",
              legenda:
                'Dar nome às restrições (`fk_pedido_cliente`) facilita ler mensagens de erro e alterar depois.',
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
          titulo: 'O que acontece ao apagar o pai',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ação', 'Efeito ao apagar o cliente'],
              linhas: [
                ['`RESTRICT` / `NO ACTION`', 'recusa se houver pedidos (mais seguro)'],
                ['`CASCADE`', 'apaga também os pedidos (perigoso)'],
                ['`SET NULL`', 'pedidos ficam sem cliente (a coluna precisa aceitar nulo)'],
                ['`SET DEFAULT`', 'pedidos passam a um cliente padrão'],
              ],
              legenda:
                'Prefira `RESTRICT` e, em vez de apagar, marque como inativo (exclusão lógica).',
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                '-- Inserir pedido de cliente que não existe: o banco recusa\nINSERT INTO pedido (id, cliente_id, total) VALUES (1, 999, 50);\n-- ERRO: violação da chave estrangeira fk_pedido_cliente',
              legenda: 'A mensagem de erro é uma proteção funcionando, não um defeito.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico de erros comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem', 'Causa provável'],
              linhas: [
                ['violação de PRIMARY KEY / duplicate key', 'tentou inserir um id que já existe'],
                ['violação de FOREIGN KEY', 'o pai não existe, ou há filhos impedindo a exclusão'],
                ['NULL não permitido', 'faltou um campo obrigatório'],
                ['conflito com CHECK', 'valor fora da regra'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Boa parte dos chamados sobre "não consigo salvar" em sistemas internos termina em uma **restrição de banco**: um cadastro duplicado, um campo obrigatório ou um registro pai apagado. Saber ler a mensagem de erro e identificar qual restrição foi violada acelera o atendimento e evita a tentação de "desligar a restrição" para o erro sumir, o que só esconde o problema e corrompe dados.',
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
                '**Tabelas sem chave primária**: linhas duplicadas, impossível atualizar uma única linha com segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem chaves estrangeiras "por desempenho"**: o ganho é mínimo e o custo é dado órfão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`ON DELETE CASCADE` em tudo**: um clique apaga a empresa inteira.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar CPF ou e-mail como PK** que depois mudam ou foram digitados errados.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Desativar restrições** em produção para "agilizar" carga de dados exige validar tudo depois; dados inválidos entram em silêncio.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema de inventário, o equipamento tem número de patrimônio, serial e responsável. Qual é a chave? O patrimônio costuma ser único, mas pode ser reaproveitado ou digitado errado; o serial pode se repetir entre fabricantes. Por isso muitos projetos criam um `id` substituto como PK e protegem patrimônio e serial com `UNIQUE`. A tabela de movimentações, por sua vez, referencia o `id` do equipamento por FK, de modo que ninguém consegue registrar uma troca de responsável para um equipamento que não existe. Quando o equipamento é descartado, o ideal é marcar como baixado em vez de apagar, preservando o histórico das movimentações.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o banco impõe a unicidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao criar uma PK ou `UNIQUE`, o banco cria um **índice único** por baixo. A cada inserção, ele consulta o índice para saber se o valor já existe; por isso restrições têm um pequeno custo de escrita. Em compensação, o índice acelera buscas por essa coluna. Já a verificação da FK consulta o índice da PK da tabela pai e, na exclusão, procura filhos, motivo pelo qual é recomendado **indexar também as colunas de FK** nas tabelas filhas.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Toda tabela tem PK.',
                'Declare FKs e dê nomes às restrições.',
                'Use `UNIQUE` para chaves naturais e `CHECK` para regras simples.',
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
                ['PK', 'única e nunca nula'],
                ['FK', 'referencia a PK de outra tabela'],
                ['UNIQUE', 'sem repetição'],
                ['CHECK', 'regra sobre o valor'],
                ['RESTRICT', 'recusa exclusão com filhos'],
                ['Substituta', 'id artificial como PK'],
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
                  'Qual a diferença entre PK e UNIQUE?',
                  'PK não aceita nulo e só há uma por tabela',
                ],
                ['O que a FK garante?', 'que a referência aponta para uma linha existente'],
                ['Por que cuidado com CASCADE?', 'apaga filhos automaticamente, em cadeia'],
                ['Chave natural ou substituta?', 'substituta na PK e natural com UNIQUE'],
                ['Por que indexar colunas de FK?', 'acelera junções e verificações de exclusão'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios da aula.', 'Próxima aula: **Índices**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
