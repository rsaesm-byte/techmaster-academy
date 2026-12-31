import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sio.m01.a04',
  resumo:
    'Business Intelligence: do dado bruto à decisão, ETL, data warehouse, indicadores (KPIs), painéis, boas práticas de visualização, qualidade de dados e o ciclo análise e ação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Decidir com dados, não com palpite',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As empresas acumulam dados em ERPs, CRMs, planilhas e sites, mas dados soltos não decidem nada. O **BI** (*Business Intelligence*) é o conjunto de processos e ferramentas que **coleta, organiza e apresenta** esses dados para que gestores respondam perguntas de negócio: o que está vendendo? onde estamos perdendo dinheiro? quais clientes estão em risco? O resultado típico é um **painel (dashboard)** com indicadores claros, atualizado automaticamente.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O painel do carro é um bom modelo: mostra poucos indicadores **relevantes** (velocidade, combustível, temperatura), em tempo real, e **acende uma luz** quando algo foge do normal. Um bom BI faz o mesmo com a empresa.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'ETL', texto: 'Extrair, Transformar e Carregar dados das fontes.' },
                {
                  termo: 'Data warehouse',
                  texto: 'Repositório central e organizado para análise.',
                },
                { termo: 'KPI', texto: 'Indicador-chave de desempenho.' },
                { termo: 'Dashboard', texto: 'Painel visual com os indicadores.' },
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
          titulo: 'O caminho do dado até o painel',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Fontes', texto: 'ERP, CRM, planilhas, sites, sensores, redes sociais.' },
                {
                  titulo: 'ETL',
                  texto:
                    '**Extrair** dos sistemas, **transformar** (limpar, padronizar, calcular) e **carregar** no destino.',
                },
                {
                  titulo: 'Armazenamento',
                  texto:
                    'Data warehouse (dados estruturados e históricos) ou data lake (dados brutos de vários formatos).',
                },
                {
                  titulo: 'Modelagem',
                  texto:
                    'Organizar em fatos (vendas) e dimensões (tempo, produto, cliente, região).',
                },
                {
                  titulo: 'Visualização',
                  texto:
                    'Painéis e relatórios em ferramentas como Power BI, Tableau, Looker Studio, Metabase.',
                },
                { titulo: 'Decisão e ação', texto: 'Alguém usa a informação para mudar algo.' },
              ],
            },
          ],
        },
        {
          titulo: 'Sistemas operacionais x analíticos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'OLTP (operacional)', 'OLAP (analítico)'],
              linhas: [
                ['Objetivo', 'registrar transações do dia a dia', 'analisar e responder perguntas'],
                ['Exemplo', 'sistema de vendas', 'data warehouse'],
                [
                  'Operações',
                  'muitas escritas pequenas e rápidas',
                  'leituras grandes e agregações',
                ],
                ['Dados', 'atuais, normalizados', 'históricos, consolidados'],
                ['Usuários', 'operadores, aplicações', 'analistas, gestores'],
              ],
              legenda:
                'Por isso as análises pesadas **não** rodam no sistema de vendas: elas o deixariam lento. Rodam em uma base separada, alimentada pelo ETL.',
            },
          ],
        },
        {
          titulo: 'Modelo estrela',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tabela fato', 'Dimensões'],
              linhas: [
                ['vendas: valor, quantidade, desconto', 'tempo (dia, mês, ano)'],
                ['(uma linha por item vendido)', 'produto (nome, categoria)'],
                ['', 'cliente (cidade, segmento)'],
                ['', 'loja ou canal'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'sql',
              fonte:
                'SELECT d.ano, d.mes, p.categoria, SUM(f.valor) AS faturamento\nFROM fato_vendas f\nJOIN dim_tempo   d ON d.id = f.tempo_id\nJOIN dim_produto p ON p.id = f.produto_id\nGROUP BY d.ano, d.mes, p.categoria;',
              legenda:
                'A mesma estrutura permite "fatiar" o faturamento por qualquer dimensão: é o que os painéis fazem por baixo.',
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
          titulo: 'Bons indicadores (KPIs)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Pergunta'],
              linhas: [
                ['Alinhado a um objetivo', 'ajuda a decidir algo concreto?'],
                ['Mensurável', 'dá para calcular sempre do mesmo jeito?'],
                ['Com meta e comparação', 'comparado com o quê (meta, mês anterior)?'],
                ['Acionável', 'se piorar, sabemos o que fazer?'],
                ['Com dono', 'quem responde por ele?'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Para o **suporte de TI**: tempo médio de atendimento, chamados resolvidos no primeiro contato, chamados em aberto há mais de 5 dias e satisfação do usuário. São indicadores simples, e cada um orienta uma ação (reforçar a equipe, melhorar a documentação, revisar prioridades).',
            },
          ],
        },
        {
          titulo: 'Desenhando um bom painel',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faça', 'Evite'],
              linhas: [
                [
                  'Poucos indicadores, os mais importantes no topo',
                  'dezenas de gráficos sem hierarquia',
                ],
                [
                  'Gráfico de barras ou linhas para comparar e acompanhar',
                  'gráficos de pizza com muitas fatias, 3D',
                ],
                ['Cores com significado (vermelho = atenção)', 'cores decorativas e sem critério'],
                [
                  'Título que diz a conclusão ("Vendas caíram 8% em março")',
                  'título genérico ("Vendas")',
                ],
                ['Filtros simples (período, região)', 'telas poluídas'],
                ['Fonte e data de atualização visíveis', 'números sem origem'],
              ],
            },
          ],
        },
        {
          titulo: 'Do relatório estático ao autoatendimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes, o gestor pedia um relatório à TI e esperava dias. Hoje, as ferramentas de **BI de autoatendimento** deixam as próprias áreas explorarem os dados por conta própria, dentro de regras definidas pela TI (quem vê o quê, quais bases são oficiais). O papel da TI muda: em vez de gerar cada relatório, **governa** os dados (qualidade, segurança, definições únicas) e dá autonomia com segurança.',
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
                '**Painel bonito com dado ruim.** Se a base tem duplicatas e lançamentos errados, o painel só **embeleza o erro**. Qualidade de dados vem primeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Definições diferentes para o mesmo indicador.** "Venda" é pedido feito, faturado ou pago? Sem uma definição única, cada área mostra um número diferente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vaidade em vez de ação.** Indicadores que não mudam nenhuma decisão só ocupam espaço.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Correlação como causa.** Duas curvas que sobem juntas não significam que uma causa a outra.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança e privacidade:** dados de clientes e de salários não podem aparecer para qualquer pessoa. Defina níveis de acesso por perfil (e, quando possível, anonimize). Exportações para planilhas escapam do controle e devem ser limitadas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: governança de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **governança de dados** define quem é dono de cada dado, qual é a **fonte oficial**, como se mede cada indicador (o "glossário de negócio"), quem pode acessar e como corrigir erros. Sem ela, o BI vira uma fábrica de discussões sobre qual planilha está certa. Equipes maduras mantêm um **catálogo de dados**, com a descrição de cada tabela e indicador, e monitoram a qualidade (completude, duplicidade, atualidade) com alertas automáticos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Comece por uma pergunta de negócio, não pela ferramenta.',
                'Defina e documente cada indicador (fórmula, fonte, dono).',
                'Acompanhe o uso: um painel que ninguém abre deve ser melhorado ou desligado.',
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
                ['BI', 'coletar, organizar e apresentar dados para decisão'],
                ['ETL', 'extrair, transformar, carregar'],
                ['Data warehouse', 'base histórica e organizada para análise'],
                ['OLTP x OLAP', 'operar x analisar'],
                ['KPI', 'indicador com meta, dono e ação'],
                ['Governança', 'fonte oficial, definições únicas, acesso controlado'],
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
                ['O que o ETL faz?', 'extrai, transforma e carrega os dados no destino'],
                [
                  'Por que não analisar direto no sistema de vendas?',
                  'deixaria o sistema lento; usa-se uma base analítica',
                ],
                [
                  'O que torna um KPI bom?',
                  'alinhado a objetivo, mensurável, com meta e acionável',
                ],
                [
                  'Qual o risco de definições diferentes de "venda"?',
                  'números divergentes entre áreas',
                ],
                [
                  'O que é correlação sem causa?',
                  'duas variáveis variam juntas sem uma causar a outra',
                ],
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
                'Próxima aula: **processos de negócio, fluxos e gargalos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
