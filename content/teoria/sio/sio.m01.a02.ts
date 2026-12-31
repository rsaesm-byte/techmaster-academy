import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sio.m01.a02',
  resumo:
    'ERP: o que é, módulos integrados (finanças, compras, estoque, vendas, produção, RH), fluxo "pedido ao recebimento", benefícios, riscos de implantação, personalização e a relação do ERP com outros sistemas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma base de dados para a empresa toda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes do ERP, cada departamento tinha seu próprio sistema e sua própria cópia dos dados. Quando uma venda era feita, o financeiro, o estoque e a expedição **digitavam** a mesma informação de novo, e os números nunca batiam. O **ERP** (*Enterprise Resource Planning*, planejamento de recursos empresariais) resolve isso com **módulos integrados sobre uma única base de dados**: lançou uma vez, todas as áreas enxergam.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **cozinha de restaurante** com um único quadro de pedidos: o garçom anota, a cozinha vê, o estoque desconta os ingredientes e o caixa já sabe o valor. Sem o quadro, cada setor anotaria por conta própria, e o erro estaria garantido.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Módulo', texto: 'Parte do ERP para uma área (financeiro, estoque...).' },
                {
                  termo: 'Base única',
                  texto: 'Um só cadastro de clientes, produtos e fornecedores.',
                },
                { termo: 'Tempo real', texto: 'Uma alteração aparece para todos imediatamente.' },
                { termo: 'Customização', texto: 'Adaptar o sistema à empresa.' },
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
          titulo: 'Módulos típicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Módulo', 'O que controla'],
              linhas: [
                ['Financeiro e contábil', 'contas a pagar e receber, fluxo de caixa, balanço'],
                ['Compras', 'cotações, pedidos a fornecedores, recebimento'],
                ['Estoque e logística', 'entradas, saídas, inventário, armazéns'],
                ['Vendas e faturamento', 'pedidos, preços, notas fiscais'],
                ['Produção (PCP)', 'ordens de produção, lista de materiais, planejamento'],
                ['Recursos humanos', 'folha, ponto, admissão, benefícios'],
                ['Fiscal', 'impostos, SPED, nota fiscal eletrônica'],
                ['Manutenção, qualidade, projetos', 'conforme o setor da empresa'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Em empresas brasileiras, o módulo **fiscal** pesa muito: notas fiscais eletrônicas (NF-e), SPED e obrigações acessórias mudam com frequência, e o fornecedor do ERP precisa manter o sistema em dia.',
            },
          ],
        },
        {
          titulo: 'O fluxo pedido ao recebimento (Order-to-Cash)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Pedido do cliente',
                  texto: 'Vendas registra o pedido e consulta preço e estoque.',
                },
                {
                  titulo: 'Separação e expedição',
                  texto: 'Estoque reserva e baixa os itens; logística despacha.',
                },
                {
                  titulo: 'Faturamento',
                  texto: 'Emite-se a nota fiscal e o valor vira conta a receber.',
                },
                {
                  titulo: 'Cobrança',
                  texto: 'O financeiro acompanha o vencimento e a baixa do pagamento.',
                },
                {
                  titulo: 'Contabilidade',
                  texto: 'Tudo é lançado automaticamente nas contas contábeis.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Um único lançamento de venda atualiza **estoque**, **contas a receber**, **impostos** e **contabilidade**, sem redigitação. Essa integração é a grande promessa do ERP.',
            },
          ],
        },
        {
          titulo: 'Fornecedores e modelos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Característica'],
              linhas: [
                [
                  'On-premise',
                  'instalado nos servidores da empresa; mais controle e mais custo de infraestrutura',
                ],
                ['Nuvem (SaaS)', 'assinatura; atualizações automáticas; menos TI local'],
                ['Híbrido', 'parte local e parte na nuvem'],
                [
                  'ERPs conhecidos',
                  'SAP, TOTVS (Protheus), Oracle, Microsoft Dynamics, Sankhya, Odoo (código aberto)',
                ],
              ],
              legenda:
                'Os nomes citados são exemplos do mercado; a escolha depende de porte, setor e orçamento.',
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
          titulo: 'Como um projeto de ERP acontece',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Levantamento',
                  texto: 'Mapear os processos atuais e as necessidades (requisitos).',
                },
                {
                  titulo: 'Seleção',
                  texto: 'Comparar fornecedores, custos totais e aderência ao negócio.',
                },
                {
                  titulo: 'Parametrização',
                  texto: 'Configurar o sistema para as regras da empresa.',
                },
                {
                  titulo: 'Migração de dados',
                  texto: 'Limpar e carregar cadastros e saldos (etapa crítica).',
                },
                {
                  titulo: 'Treinamento',
                  texto: 'Preparar as pessoas, de verdade e antes da virada.',
                },
                {
                  titulo: 'Go-live e suporte',
                  texto: 'Virada para produção, com acompanhamento próximo.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Customizar ou adaptar o processo?',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'Vantagem', 'Risco'],
              linhas: [
                [
                  'Adaptar a empresa ao padrão do ERP',
                  'mais barato, atualiza fácil, usa boas práticas do mercado',
                  'resistência das pessoas; perda de particularidades',
                ],
                [
                  'Customizar o ERP',
                  'encaixa no processo atual',
                  'custo alto, bugs, atualizações difíceis e "congela" o sistema',
                ],
                [
                  'Integrar sistemas especializados por API',
                  'mantém o que já funciona bem',
                  'mais pontos de falha para manter',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Regra de ouro dos consultores: **customize o mínimo possível**. Cada personalização é uma dívida que será paga a cada atualização do sistema.',
            },
          ],
        },
        {
          titulo: 'O papel da TI e do suporte',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas com ERP, a equipe de TI e o suporte atuam em frentes como: **acessos e perfis** (quem pode lançar, aprovar, ver), **chamados** de erros e dúvidas, **integrações** com outros sistemas, **backup e continuidade**, **atualizações** em janelas planejadas e **relatórios**. Entender o fluxo de negócio por trás do chamado ("não consigo faturar este pedido") é o que diferencia quem resolve a causa de quem só reinicia o sistema.',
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
                '**Subestimar a migração de dados.** Cadastros duplicados e sujos entram sujos no sistema novo. Limpe **antes** de migrar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Treinamento insuficiente.** Pessoas voltam às planilhas "porque é mais fácil", e a base única deixa de ser a verdade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escopo sem fim.** Projetos de ERP estouram prazo e orçamento por mudanças contínuas. Defina o escopo da primeira fase e entregue por etapas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perfis de acesso frouxos.** Quem lança também aprova e paga? Falta de **segregação de funções** é risco de fraude.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dependência de um único fornecedor** (*vendor lock-in*) e de poucas pessoas que "sabem" o sistema. Documente e treine mais de uma pessoa.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que ERPs são tão grandes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um ERP precisa atender setores, países e leis diferentes, por isso é gigantesco e cheio de opções de configuração. A mesma tela de "pedido de venda" serve a uma indústria, a um atacadista e a uma prestadora de serviços, mudando só os parâmetros. A consequência prática é que **configurar bem** vale tanto quanto o software: dois clientes com o mesmo ERP podem ter resultados completamente diferentes, conforme a qualidade da implantação, dos dados e do uso.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Mantenha uma única fonte da verdade para cada cadastro.',
                'Defina perfis de acesso por função e revise-os periodicamente.',
                'Planeje o suporte pós-implantação: o trabalho não termina na virada.',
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
                ['ERP', 'módulos integrados sobre base única'],
                ['Order-to-Cash', 'pedido, expedição, faturamento, cobrança, contabilidade'],
                ['Cuidado principal', 'migração de dados e treinamento'],
                ['Customização', 'o mínimo possível'],
                ['Modelos', 'on-premise, nuvem, híbrido'],
                ['Segregação de funções', 'quem lança não aprova nem paga'],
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
                  'Qual a grande vantagem do ERP?',
                  'dado lançado uma vez e visto por todas as áreas',
                ],
                ['Por que customizar demais é ruim?', 'custo, bugs e dificuldade para atualizar'],
                ['O que é segregação de funções?', 'separar quem executa, aprova e paga'],
                [
                  'Por que limpar os dados antes de migrar?',
                  'dados sujos entram sujos no novo sistema',
                ],
                [
                  'O que um único lançamento de venda atualiza?',
                  'estoque, contas a receber, impostos e contabilidade',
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
                'Próxima aula: **CRM: relacionamento e funil de vendas**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
