import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m01.a04',
  resumo:
    'Índices: como aceleram consultas, árvore B, índices compostos, cobertura, seletividade, custo nas escritas, plano de execução e quando um índice não é usado.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Achar sem ler tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem índice, para achar o cliente "Ana" o banco **lê a tabela inteira** (varredura completa). Com 10 milhões de linhas, isso é lento. Um **índice** é uma estrutura auxiliar, ordenada, que aponta para onde cada valor está, como o **índice remissivo de um livro**. A busca vira uma navegação rápida, de complexidade logarítmica, em vez de uma leitura linear.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Compare com uma **lista telefônica**: achar um sobrenome é rápido porque está em ordem. Já achar "quem mora na rua X" exigiria ler tudo, a não ser que existisse um índice por rua.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Varredura (scan)', texto: 'Ler todas as linhas.' },
                {
                  termo: 'Busca por índice (seek)',
                  texto: 'Ir direto ao valor pela estrutura ordenada.',
                },
                { termo: 'Árvore B', texto: 'Estrutura usada pela maioria dos índices.' },
                {
                  termo: 'Plano de execução',
                  texto: 'Roteiro que o banco escolhe para a consulta.',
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
          titulo: 'Tipos de índice',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica', 'Observação'],
              linhas: [
                [
                  'Agrupado (clustered)',
                  'define a **ordem física** da tabela',
                  'só um por tabela; geralmente a PK',
                ],
                [
                  'Não agrupado',
                  'estrutura separada que aponta para as linhas',
                  'vários por tabela',
                ],
                ['Composto', 'mais de uma coluna', 'a ordem das colunas importa'],
                ['Único', 'também impõe unicidade', 'criado por PK e UNIQUE'],
                [
                  'De cobertura (INCLUDE)',
                  'contém todas as colunas da consulta',
                  'evita ir à tabela',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em um índice composto `(cidade, nome)`, ele ajuda filtros por `cidade` e por `cidade + nome`, mas **não** ajuda um filtro só por `nome`.',
            },
          ],
        },
        {
          titulo: 'Varredura contra busca binária',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Linhas', 'Varredura (leituras)', 'Árvore B (níveis)'],
              linhas: [
                ['1.000', '1.000', '~2'],
                ['1.000.000', '1.000.000', '~3'],
                ['1.000.000.000', '1.000.000.000', '~4'],
              ],
              legenda:
                'A árvore B é larga e baixa: poucos níveis significam poucas leituras de disco.',
            },
          ],
        },
        {
          titulo: 'Custos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Efeito de um índice'],
              linhas: [
                ['SELECT com filtro', '**acelera**'],
                ['INSERT', 'mais lento (atualiza o índice)'],
                ['UPDATE na coluna indexada', 'mais lento'],
                ['DELETE', 'mais lento'],
                ['espaço em disco', 'aumenta'],
              ],
              legenda:
                'Índice é troca: **leitura mais rápida em troca de escrita mais lenta e mais espaço**.',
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
          titulo: 'Criando e conferindo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                "-- Consulta frequente\nSELECT id, nome FROM cliente WHERE cidade = 'Sorocaba' AND status = 'ativo';\n\n-- Índice composto adequado\nCREATE INDEX ix_cliente_cidade_status ON cliente (cidade, status);\n\n-- Conferir o plano de execução (PostgreSQL / MySQL)\nEXPLAIN SELECT id, nome FROM cliente WHERE cidade = 'Sorocaba';\n-- No SQL Server: ativar \"Incluir Plano de Execução Real\" no SSMS",
              legenda:
                'Procure no plano por "Index Seek" (bom) ou "Scan" em tabelas grandes (suspeito).',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ache a consulta lenta',
                  texto: 'Use logs, o monitor do banco ou reclamações de usuários.',
                },
                { titulo: 'Veja o plano de execução', texto: 'Descubra se há varredura completa.' },
                {
                  titulo: 'Crie o índice nas colunas do WHERE, JOIN e ORDER BY',
                  texto: 'Comece pelas mais seletivas.',
                },
                { titulo: 'Meça de novo', texto: 'Compare tempo e leituras antes e depois.' },
                { titulo: 'Revise periodicamente', texto: 'Remova índices que ninguém usa.' },
              ],
            },
          ],
        },
        {
          titulo: 'Quando o índice não é usado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Causa', 'Exemplo', 'Correção'],
              linhas: [
                [
                  'função na coluna',
                  '`WHERE YEAR(data) = 2026`',
                  "`WHERE data >= '2026-01-01' AND data < '2027-01-01'`",
                ],
                [
                  'LIKE começando com coringa',
                  "`LIKE '%silva'`",
                  'busca de texto (full-text) ou outra estratégia',
                ],
                ['conversão de tipo', 'comparar texto com número', 'use o mesmo tipo'],
                [
                  'pouca seletividade',
                  'coluna com só "sim/não"',
                  'geralmente não compensa indexar',
                ],
                ['tabela pequena', '100 linhas', 'o scan já é rápido'],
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
              texto: '**Indexar tudo** "por garantia": as escritas ficam lentas e o disco enche.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ordem errada das colunas** no índice composto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Funções na coluna do WHERE**, que impedem o uso do índice.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Criar índice sem medir**: sem plano de execução, é palpite.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Em produção**, criar índice em tabela grande pode bloquear ou pesar o servidor. Faça em horário de baixa e, quando o SGBD oferecer, com opção online.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A reclamação "o sistema está lento" muitas vezes é uma consulta sem índice. Um analista de suporte que sabe pedir ao DBA "a consulta X faz varredura completa na tabela Y" entrega um chamado muito mais útil do que "lento". Mesmo sem criar o índice, saber ler o plano de execução e reconhecer padrões como função no WHERE ajuda a orientar desenvolvedores.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Suponha uma tabela de chamados com 5 milhões de linhas e a consulta mais executada do sistema: listar os chamados abertos de um setor, ordenados por data. Sem índice, cada abertura de tela lê os 5 milhões. Um índice composto em (setor_id, status, data_abertura) permite ir direto ao setor, filtrar o status e já devolver em ordem, sem ordenar depois. O tempo cai de segundos para milissegundos. No entanto, se a tela de relatório ocasionalmente filtra só por data, esse mesmo índice não ajuda, e criar outro para uso raro talvez não compense. Decidir é pesar frequência da consulta, tamanho da tabela e custo nas escritas, sempre com medição.',
            },
          ],
        },
        {
          titulo: 'Por dentro: seletividade e estatísticas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O otimizador do banco escolhe o plano com base em **estatísticas** sobre os dados (quantos valores distintos, distribuição). Uma coluna com milhões de valores diferentes (CPF) tem alta **seletividade**: um filtro devolve poucas linhas, e o índice compensa. Uma coluna com dois valores tem baixa seletividade: o banco pode preferir ler a tabela toda. Estatísticas desatualizadas levam a planos ruins, por isso rotinas de manutenção as atualizam periodicamente.',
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
                ['Índice', 'estrutura ordenada que acelera busca'],
                ['Árvore B', 'poucos níveis, poucas leituras'],
                ['Composto', 'a ordem das colunas importa'],
                ['Custo', 'escrita mais lenta, mais espaço'],
                ['Plano', 'EXPLAIN / plano de execução'],
                ['Evite', 'função na coluna do WHERE'],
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
                ['Para que serve um índice?', 'achar linhas sem ler a tabela toda'],
                ['Qual o custo de um índice?', 'INSERT, UPDATE e DELETE mais lentos, mais espaço'],
                ['Por que `YEAR(data) = 2026` é ruim?', 'impede o uso do índice na coluna'],
                ['Como saber se uma consulta usa índice?', 'olhando o plano de execução'],
                ['Quantos índices agrupados por tabela?', 'apenas um'],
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
                'Próxima aula: **Transações e ACID**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
