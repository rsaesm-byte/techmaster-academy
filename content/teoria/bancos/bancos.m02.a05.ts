import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'bancos.m02.a05',
  resumo:
    'Bancos NoSQL: tipos (documento, chave-valor, colunar, grafo), teorema CAP, consistência eventual, quando escolher NoSQL ou SQL e armadilhas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Não só tabelas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**NoSQL** significa "Not Only SQL": bancos que não seguem o modelo relacional clássico. Surgiram para atender necessidades como **volumes enormes**, **dados sem estrutura fixa**, **latência muito baixa** e **escala horizontal** (distribuir em muitos servidores baratos). Eles trocam parte das garantias do modelo relacional por flexibilidade e escala.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Se o banco relacional é um **arquivo organizado em pastas padronizadas**, os NoSQL são ferramentas especializadas: um **cofre de gavetas numeradas** (chave-valor), um **fichário de fichas livres** (documentos), um **mapa de conexões** (grafos).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Ideia', 'Exemplos', 'Bom para'],
              linhas: [
                ['Chave-valor', 'pares chave → valor', 'Redis, DynamoDB', 'cache, sessões, filas'],
                ['Documento', 'JSON flexível', 'MongoDB, Firestore', 'catálogos, perfis, conteúdo'],
                [
                  'Colunar (família de colunas)',
                  'colunas agrupadas, escala imensa',
                  'Cassandra, HBase',
                  'séries temporais, logs em massa',
                ],
                ['Grafo', 'nós e arestas', 'Neo4j', 'redes sociais, recomendações, rotas'],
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
          titulo: 'O teorema CAP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema distribuído, diante de uma **partição de rede** (partes do sistema sem conseguir conversar), é preciso escolher entre **Consistência** (todos veem o mesmo dado) e **Disponibilidade** (todos continuam sendo atendidos). Não se tem os dois ao mesmo tempo nessas condições.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Escolha', 'Comportamento na falha', 'Exemplo de uso'],
              linhas: [
                ['CP', 'recusa operações para manter dados corretos', 'saldo bancário'],
                [
                  'AP',
                  'continua atendendo, com dados possivelmente defasados',
                  'curtidas, carrinho de compras',
                ],
              ],
              legenda:
                'Muitos NoSQL adotam **consistência eventual**: as cópias podem divergir por instantes, mas convergem.',
            },
          ],
        },
        {
          titulo: 'ACID x BASE',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'ACID (relacional)', 'BASE (muitos NoSQL)'],
              linhas: [
                ['foco', 'correção e consistência forte', 'disponibilidade e escala'],
                ['modelo', 'transações rigorosas', 'eventualmente consistente'],
                ['estrutura', 'esquema fixo', 'esquema flexível'],
                [
                  'escala',
                  'vertical (servidor maior), com limites',
                  'horizontal (mais servidores)',
                ],
              ],
              legenda:
                'Hoje as fronteiras se misturam: há NoSQL com transações e SQL com JSON e escala horizontal.',
            },
          ],
        },
        {
          titulo: 'Exemplo de documento',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Um pedido guardado como documento (MongoDB): dados juntos, sem JOIN\n{\n  _id: "ped-1001",\n  cliente: { id: 7, nome: "Ana", cidade: "Sorocaba" },\n  itens: [\n    { produto: "caneta",  qtd: 3, preco: 2.5 },\n    { produto: "caderno", qtd: 1, preco: 18.9 }\n  ],\n  status: "aberto"\n}\n// db.pedidos.find({ "cliente.cidade": "Sorocaba", status: "aberto" })',
              legenda:
                'Os dados que são lidos juntos ficam juntos, o que acelera leituras, mas repete informações do cliente em cada pedido.',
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
          titulo: 'Escolhendo entre SQL e NoSQL',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Escolha provável'],
              linhas: [
                ['sistema financeiro, estoque, cadastros com regras fortes', 'relacional (SQL)'],
                ['cache de sessões e contadores em tempo real', 'chave-valor (Redis)'],
                ['catálogo com atributos muito variáveis por produto', 'documento'],
                ['bilhões de eventos de log ou sensores', 'colunar'],
                ['"amigos de amigos", rotas, detecção de fraude em redes', 'grafo'],
                ['relatórios e análises complexas com junções', 'relacional ou data warehouse'],
              ],
              legenda:
                'Na dúvida, comece com o relacional: é versátil, maduro e resolve a maioria dos casos.',
            },
          ],
        },
        {
          titulo: 'Persistência poliglota',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas grandes combinam vários bancos, cada um no que faz melhor: **PostgreSQL ou SQL Server** para os dados de negócio, **Redis** para cache e sessão, **Elasticsearch** para busca de texto, um banco de **grafo** para recomendações. Isso se chama **persistência poliglota**. O custo é a complexidade: mais coisas para operar, monitorar, fazer backup e manter sincronizadas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um sistema de chamados, os chamados, usuários e SLA ficam no banco relacional, pois exigem integridade. As **sessões de login** e a **fila de notificações** podem ir para o Redis, que responde em microssegundos e expira dados sozinho. A busca por texto nos comentários, quando fica lenta no SQL, pode ir para um mecanismo de busca. Cada peça resolve um problema específico, e o dado "oficial" continua protegido no relacional.',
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
                '**Escolher NoSQL por moda**, sem necessidade real de escala ou flexibilidade, e perder integridade e consultas fáceis.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Modelar documentos como tabelas**, ou o contrário; cada modelo pede seu estilo de pensamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a consistência eventual**: ler logo após gravar pode devolver dado antigo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Duplicar dados sem estratégia** para atualizá-los: o mesmo cliente em mil documentos fica desatualizado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança:** muitos bancos NoSQL já foram expostos na internet sem senha por configuração padrão frouxa. Exija autenticação, rede restrita e criptografia.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A pergunta certa antes de adotar qualquer tecnologia nova de dados é: qual problema concreto o banco relacional que já temos não resolve? Se a resposta for "nenhum", a mudança provavelmente só trará custo de aprendizado, de operação e de segurança. Se for "precisamos de milhões de leituras por segundo" ou "os atributos variam demais entre produtos", então vale avaliar com um protótipo e medir. Para quem atua em suporte, o importante é reconhecer o tipo de banco por trás de um sistema, saber que o comportamento de consistência e de backup muda, e perguntar ao responsável como cada um é protegido e restaurado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o NoSQL escala',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para crescer horizontalmente, o banco divide os dados em **partições** (*sharding*) espalhadas em vários servidores, escolhidas por uma **chave de partição**; e mantém **réplicas** para tolerar falhas. Uma boa chave distribui a carga por igual; uma ruim cria "pontos quentes", em que um servidor recebe tudo. Em compensação, consultas que atravessam várias partições, como junções, ficam caras ou nem existem, e por isso o modelo de dados é projetado **a partir das consultas** que a aplicação fará.',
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
                ['Chave-valor', 'cache, sessão'],
                ['Documento', 'JSON flexível'],
                ['Colunar', 'escala massiva'],
                ['Grafo', 'relações entre itens'],
                ['CAP', 'escolher C ou A na partição'],
                ['Regra prática', 'relacional primeiro; NoSQL com motivo'],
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
                  'O que significa NoSQL?',
                  'Not Only SQL: bancos fora do modelo relacional clássico',
                ],
                ['Para que serve o chave-valor?', 'cache, sessões e acessos muito rápidos'],
                [
                  'O que é consistência eventual?',
                  'cópias podem divergir por instantes e depois convergem',
                ],
                [
                  'Quando preferir o relacional?',
                  'dados de negócio com integridade e consultas complexas',
                ],
                [
                  'O que é persistência poliglota?',
                  'usar vários tipos de banco, cada um no que faz melhor',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Bancos de Dados**.',
                'Próximos passos naturais: **SQL Server** (prática no banco da empresa) e **POO**.',
                'Pratique desenhando o modelo de um sistema do seu trabalho e criando as tabelas com restrições.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
