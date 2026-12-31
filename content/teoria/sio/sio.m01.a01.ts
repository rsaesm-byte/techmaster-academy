import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sio.m01.a01',
  resumo:
    'Dado, informação e conhecimento; componentes de um sistema de informação; tipos (TPS, SIG, SAD, ESS) alinhados aos níveis operacional, tático e estratégico; e como a TI sustenta a vantagem competitiva.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Informação é o que move a empresa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda organização, de uma padaria a uma multinacional, precisa **registrar**, **processar** e **comunicar** informação para funcionar: quanto vendeu, quanto tem em estoque, quem deve pagar, o que o cliente reclamou. Um **sistema de informação (SI)** é o conjunto organizado de **pessoas, processos, dados e tecnologia** que faz isso. Repare: tecnologia é só **uma** das peças. Um sistema perfeito que ninguém usa, ou que contradiz o processo real, não resolve nada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                '**Dado** é o fato bruto (1.250). **Informação** é o dado com contexto e significado ("vendas de janeiro: R$ 1.250"). **Conhecimento** é usar a informação para decidir ("vendemos pouco em janeiro, vamos fazer promoção"). Sistemas de informação existem para transformar dados em decisões melhores.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Dado', texto: 'Fato bruto, sem contexto.' },
                { termo: 'Informação', texto: 'Dado processado e com significado.' },
                { termo: 'Conhecimento', texto: 'Informação aplicada a decisões e ações.' },
                {
                  termo: 'Sistema de informação',
                  texto: 'Pessoas, processos, dados e tecnologia trabalhando juntos.',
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
          titulo: 'Componentes de um SI',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Papel', 'Exemplo em uma loja'],
              linhas: [
                ['Pessoas', 'usam, operam e decidem', 'vendedores, gerente, suporte de TI'],
                [
                  'Processos',
                  'as regras e passos do trabalho',
                  'como se faz uma venda, uma troca, um fechamento',
                ],
                ['Dados', 'a matéria-prima', 'produtos, clientes, vendas'],
                [
                  'Hardware e software',
                  'a infraestrutura e os programas',
                  'caixa, servidor, sistema de vendas',
                ],
                ['Redes', 'conectam tudo', 'internet, Wi-Fi, VPN com a matriz'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Quando um projeto de tecnologia falha, quase sempre falhou **a parte de pessoas e processos** (treinamento, resistência, regras mal definidas), não o software.',
            },
          ],
        },
        {
          titulo: 'Os níveis da empresa e seus sistemas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Quem', 'Decisões', 'Sistema típico'],
              linhas: [
                [
                  'Operacional',
                  'atendentes, operadores, caixas',
                  'rotina, estruturadas, diárias',
                  'TPS: sistemas de processamento de transações (venda, folha, estoque)',
                ],
                [
                  'Tático (gerencial)',
                  'gerentes e coordenadores',
                  'controle e planejamento do período',
                  'SIG/MIS e relatórios gerenciais; BI',
                ],
                [
                  'Estratégico',
                  'diretoria',
                  'longo prazo, pouco estruturadas',
                  'ESS/EIS: painéis executivos, cenários',
                ],
                [
                  'Apoio à decisão',
                  'analistas e gestores',
                  '"e se...?", análises sob demanda',
                  'SAD/DSS: modelos e simulações',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em um supermercado: o **caixa** registra cada venda (TPS). O **gerente** acompanha as vendas por seção e a ruptura de estoque da semana (SIG). A **diretoria** avalia se abre uma nova loja usando projeções e indicadores consolidados (ESS).',
            },
          ],
        },
        {
          titulo: 'Outras categorias que você vai encontrar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sistema', 'Para que serve'],
              linhas: [
                ['ERP', 'integra finanças, estoque, compras, vendas e RH'],
                ['CRM', 'relacionamento com o cliente e funil de vendas'],
                ['SCM', 'cadeia de suprimentos: fornecedores, logística'],
                ['BI', 'análise e painéis para decisão'],
                ['Gestão do conhecimento', 'guardar e compartilhar o que a empresa sabe'],
                ['Colaboração', 'e-mail, chat, videoconferência, documentos compartilhados'],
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
          titulo: 'Classificando sistemas de uma empresa',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste', texto: 'Quais sistemas a área usa no dia a dia?' },
                {
                  titulo: 'Classifique',
                  texto: 'Operacional, gerencial ou estratégico? Qual é o tipo?',
                },
                { titulo: 'Mapeie os dados', texto: 'O que entra, o que sai e para onde vai?' },
                {
                  titulo: 'Procure pontos fracos',
                  texto: 'Retrabalho, planilhas paralelas, dados duplicados, falta de integração.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sistema (exemplo)', 'Nível', 'Tipo'],
              linhas: [
                ['Sistema de ponto eletrônico', 'operacional', 'TPS'],
                ['Relatório mensal de custos por departamento', 'tático', 'SIG'],
                ['Painel de metas da empresa para o conselho', 'estratégico', 'ESS'],
                ['Simulador de preço e margem', 'tático/estratégico', 'SAD'],
              ],
            },
          ],
        },
        {
          titulo: 'Vantagem competitiva com TI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As empresas usam sistemas de informação para três grandes objetivos: **excelência operacional** (fazer o mesmo com menos custo e erro), **novos produtos e modelos de negócio** (aplicativos, plataformas, vendas online) e **intimidade com clientes e fornecedores** (conhecer e atender melhor). Segundo o modelo clássico de Michael Porter, vantagem competitiva vem de **baixo custo**, **diferenciação** ou **foco em um nicho**, e a TI é uma das principais ferramentas para qualquer das três.',
            },
          ],
        },
        {
          titulo: 'Qualidade da informação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Atributo', 'Pergunta de teste'],
              linhas: [
                ['Precisão', 'está correta?'],
                ['Atualidade', 'é recente o bastante para decidir?'],
                ['Completude', 'tem tudo o que preciso?'],
                ['Relevância', 'serve para esta decisão?'],
                ['Acessibilidade', 'quem precisa consegue obter?'],
                ['Segurança', 'só quem deve tem acesso?'],
              ],
              legenda:
                'Informação ruim leva a decisão ruim, mesmo com o melhor sistema do mundo (*garbage in, garbage out*: entra lixo, sai lixo).',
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
                '**Confundir SI com "o software".** Sistema de informação inclui pessoas, processos e dados. Comprar um programa não "implanta" um SI.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Automatizar um processo ruim.** Digitalizar um fluxo confuso só o torna confuso mais rápido. Primeiro entenda e melhore o processo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Planilhas paralelas ("sistema de fachada").** Cada área mantém a própria planilha, os números não batem e ninguém confia nos relatórios.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dados sem dono.** Quando ninguém é responsável pela qualidade de um dado (cadastro de cliente, por exemplo), ele apodrece.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança e privacidade fazem parte do sistema.** Dados pessoais de clientes e colaboradores são protegidos pela **LGPD**: coletar o mínimo necessário, ter finalidade clara, controlar o acesso e registrar quem fez o quê.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a integração é o grande desafio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Empresas crescem comprando sistemas em momentos diferentes: um para o financeiro, outro para vendas, outro para o RH. Resultado: **ilhas de informação**, com cadastros duplicados (o mesmo cliente com três grafias) e relatórios que não fecham. Integrar esses sistemas (por **ERP**, **APIs** ou **integrações de dados**) é um dos trabalhos mais comuns e valiosos de quem atua com tecnologia. Entender o fluxo da informação na empresa, quem produz, quem consome e como se conecta, é a base dessa tarefa.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Comece sempre pelo processo e pela necessidade do negócio, depois escolha a tecnologia.',
                'Defina um responsável (dono) para cada dado importante.',
                'Meça o resultado: o sistema reduziu custo, tempo ou erro? Se não, por quê?',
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
                [
                  'Dado → informação → conhecimento',
                  'fato bruto, com contexto, aplicado em decisão',
                ],
                ['Componentes de um SI', 'pessoas, processos, dados, tecnologia, redes'],
                ['TPS', 'nível operacional: processa transações'],
                ['SIG', 'nível tático: relatórios de controle'],
                ['ESS', 'nível estratégico: painéis executivos'],
                ['Ilhas de informação', 'sistemas isolados que não se integram'],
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
                  'Qual a diferença entre dado e informação?',
                  'informação é o dado com contexto e significado',
                ],
                ['Que tipo de sistema registra uma venda no caixa?', 'TPS (operacional)'],
                [
                  'Por que "comprar um software" não é implantar um SI?',
                  'faltam pessoas, processos e dados',
                ],
                [
                  'Qual o risco de planilhas paralelas?',
                  'números divergentes e perda de confiança',
                ],
                [
                  'O que é garbage in, garbage out?',
                  'dado ruim na entrada gera resultado ruim na saída',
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
                'Próxima aula: **ERP, a empresa em um só sistema**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
