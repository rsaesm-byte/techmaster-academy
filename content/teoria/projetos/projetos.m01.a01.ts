import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'projetos.m01.a01',
  resumo:
    'Gestão de projetos: definição de projeto, tríplice restrição, ciclo de vida, partes interessadas, termo de abertura, escopo do produto e do projeto, requisitos, EAP, pacotes de trabalho, dicionário da EAP e controle de mudanças de escopo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é (e o que não é) um projeto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **projeto** é um esforço **temporário** para criar um **produto, serviço ou resultado único**. Tem **começo e fim definidos**, objetivos claros e recursos limitados. Já uma **operação** (como o atendimento de chamados) é **contínua e repetitiva**. Implantar um novo sistema de chamados é projeto; atender chamados todos os dias é operação. Saber a diferença ajuda a escolher as ferramentas certas e a medir o sucesso com critérios adequados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **construir uma ponte** (projeto: acaba quando a ponte fica pronta) e **fazer a manutenção diária da ponte** (operação). Cada uma pede planejamento e cobranças diferentes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Projeto', 'Operação'],
              linhas: [
                ['Duração', 'temporária', 'contínua'],
                ['Resultado', 'único', 'repetitivo'],
                ['Objetivo', 'entregar e encerrar', 'sustentar o negócio'],
                [
                  'Exemplo em TI',
                  'migrar o e-mail para a nuvem',
                  'atender chamados do service desk',
                ],
                [
                  'Sucesso',
                  'entregar escopo, prazo, custo e qualidade',
                  'nível de serviço e eficiência',
                ],
              ],
              legenda:
                'Atenção: muitos trabalhos de TI misturam os dois. Uma melhoria do service desk é um projeto dentro de uma operação.',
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
          titulo: 'A tríplice restrição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '            ESCOPO\n             /\\\n            /  \\\n           /    \\       Mudar um lado afeta os outros.\n          /  Q   \\      QUALIDADE fica no centro: é o que se protege.\n         /________\\\n     PRAZO        CUSTO',
              legenda:
                'Se o escopo aumenta, ou o prazo, ou o custo (ou ambos) precisam aumentar, ou a qualidade cai.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pressão', 'Efeito comum'],
              linhas: [
                ['Reduzir o prazo', 'mais custo (mais gente) ou menos escopo'],
                ['Aumentar o escopo', 'mais prazo e custo'],
                ['Reduzir o custo', 'menos escopo, mais prazo ou menor qualidade'],
                ['Manter tudo igual e mudar um fator', 'a qualidade ou o risco paga a conta'],
              ],
            },
          ],
        },
        {
          titulo: 'Ciclo de vida e partes interessadas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fase', 'Pergunta central', 'Entrega típica'],
              linhas: [
                [
                  'Iniciação',
                  'Vale a pena? Quem patrocina?',
                  'termo de abertura (*project charter*)',
                ],
                [
                  'Planejamento',
                  'Como faremos?',
                  'escopo, EAP, cronograma, orçamento, riscos, comunicação',
                ],
                ['Execução', 'Fazer o trabalho', 'entregas, relatórios de andamento'],
                [
                  'Monitoramento e controle',
                  'Estamos no rumo?',
                  'indicadores, mudanças, correções',
                ],
                [
                  'Encerramento',
                  'Entregamos? O que aprendemos?',
                  'aceite formal, lições aprendidas',
                ],
              ],
            },
            {
              tipo: 'texto',
              texto:
                '**Partes interessadas** (*stakeholders*) são todos que afetam ou são afetados pelo projeto: patrocinador, gerente, equipe, usuários, clientes, fornecedores, áreas de segurança e jurídico. Mapeá-las cedo, entendendo **interesse** e **influência**, evita surpresas e conflitos tardios.',
            },
          ],
        },
        {
          titulo: 'Escopo, requisitos e EAP',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Definição'],
              linhas: [
                ['Escopo do produto', 'características e funções do que será entregue'],
                ['Escopo do projeto', 'o trabalho necessário para entregar o produto'],
                [
                  'Requisito',
                  'necessidade ou condição que a entrega deve atender (funcional ou não funcional)',
                ],
                ['Fora do escopo', 'o que **não** será feito (declarado explicitamente)'],
                ['EAP (WBS)', 'decomposição hierárquica **das entregas** em partes gerenciáveis'],
                [
                  'Pacote de trabalho',
                  'o nível mais baixo da EAP: estimável, atribuível e mensurável',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '1. Novo sistema de chamados (projeto)\n   1.1 Planejamento\n       1.1.1 Levantamento de requisitos\n       1.1.2 Plano do projeto\n   1.2 Configuração\n       1.2.1 Categorias e SLAs\n       1.2.2 Fluxos de aprovação\n       1.2.3 Integração com o diretório\n   1.3 Migração de dados\n   1.4 Treinamento\n       1.4.1 Material de treinamento\n       1.4.2 Sessões com as equipes\n   1.5 Entrada em produção e suporte inicial',
              legenda:
                'A EAP organiza **entregas** (substantivos), não atividades soltas. A regra dos 100%: a soma dos filhos **é** o pai, sem sobras nem faltas.',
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
          titulo: 'Do problema ao escopo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Entenda a necessidade',
                  texto: 'Qual dor ou oportunidade? Quem sente? Qual o impacto de não fazer?',
                },
                {
                  titulo: 'Defina objetivos mensuráveis',
                  texto: '"Reduzir o tempo de resolução de 8 h para 4 h em 6 meses."',
                },
                {
                  titulo: 'Liste os requisitos principais',
                  texto: 'Funcionais e não funcionais, priorizados (ex.: MoSCoW).',
                },
                {
                  titulo: 'Declare o que está fora do escopo',
                  texto: 'Evita o "já que está fazendo, faz também".',
                },
                {
                  titulo: 'Construa a EAP',
                  texto: 'Decomponha até pacotes de trabalho de 8 a 80 horas.',
                },
                { titulo: 'Valide com o patrocinador', texto: 'Aceite formal do escopo.' },
              ],
            },
          ],
        },
        {
          titulo: 'Termo de abertura (resumo)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'PROJETO: Autoatendimento de senhas (fictício)\nJUSTIFICATIVA: 28% dos chamados são de senha; reduz custo e tempo de espera.\nOBJETIVO: Reduzir chamados de senha em 50% até 30/06.\nENTREGAS PRINCIPAIS: portal de redefinição, MFA integrado, guia ao usuário, treinamento.\nFORA DO ESCOPO: troca de sistema de e-mail; redesenho do AD.\nPREMISSAS: licenças já disponíveis; apoio da equipe de identidade.\nRESTRIÇÕES: orçamento de R$ 40.000; janela de implantação em fim de semana.\nRISCOS INICIAIS: baixa adesão; falhas de MFA.\nPATROCINADOR: gerente de TI. GERENTE DO PROJETO: (nome).',
              legenda:
                'O termo de abertura **autoriza** o projeto e dá autoridade ao gerente. Valores e nomes aqui são fictícios.',
            },
          ],
        },
        {
          titulo: 'Requisitos: priorização MoSCoW',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Significado', 'Exemplo'],
              linhas: [
                ['**M**ust (deve)', 'sem isso não adianta entregar', 'redefinir senha com MFA'],
                [
                  '**S**hould (deveria)',
                  'importante, mas há alternativa temporária',
                  'relatório de uso',
                ],
                [
                  '**C**ould (poderia)',
                  'desejável se houver tempo',
                  'tema com a identidade visual',
                ],
                ["**W**on't (não agora)", 'fora desta entrega', 'integração com outro sistema'],
              ],
            },
          ],
        },
        {
          titulo: 'Controle de mudanças de escopo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Registre o pedido', texto: 'Quem pede, o que, por quê.' },
                {
                  titulo: 'Analise o impacto',
                  texto: 'Em escopo, prazo, custo, riscos e qualidade.',
                },
                {
                  titulo: 'Decida pelo órgão competente',
                  texto: 'Patrocinador ou comitê de mudanças.',
                },
                { titulo: 'Atualize os planos', texto: 'EAP, cronograma, orçamento, comunicação.' },
                { titulo: 'Comunique', texto: 'Todos os afetados.' },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mudanças **fazem** parte da vida de um projeto. O problema é a **mudança sem controle**, o "scope creep" (crescimento silencioso do escopo).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Profissionais de TI frequentemente conduzem projetos sem o título de gerente: uma migração de e-mail, a troca de equipamentos, a implantação de uma ferramenta. Saber definir **escopo, objetivos e fora do escopo** logo no início, e registrar as mudanças, é o que evita retrabalho e conflitos. Uma EAP simples numa folha já torna o trabalho visível para todos.',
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
              texto: '**Escopo vago** ("melhorar o suporte"): cada pessoa entende uma coisa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o "fora do escopo":** as expectativas crescem sozinhas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**EAP por atividades** ("reuniões", "testar") e não por entregas: perde-se a visão do que será entregue.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pacotes de trabalho gigantes** ("desenvolver o sistema"): impossíveis de estimar e acompanhar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar as partes interessadas** (segurança, jurídico, usuários): descobertas tardias custam caro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar mudanças "de corredor"** sem análise de impacto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Objetivos não mensuráveis:** impossível saber se o projeto teve sucesso.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Gold plating:** a equipe adicionar recursos que ninguém pediu, por entusiasmo. Parece generosidade, mas aumenta custo, prazo e risco.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um projeto de "renovação dos notebooks de uma unidade" começou sem escopo escrito. No meio do caminho, pediram também a troca de monitores, a migração de dados dos usuários e a reorganização do armário de cabos. Tudo foi aceito "porque era rápido", e o prazo dobrou. Um **termo de abertura com fora do escopo** e um controle simples de mudanças teriam permitido dizer: "isso é um segundo projeto; vamos priorizar".',
            },
          ],
        },
        {
          titulo: 'Por dentro: PMBOK, PRINCE2 e abordagens',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Existem referências consagradas para gerir projetos: o **PMBOK** (PMI) organiza o conhecimento em áreas (escopo, cronograma, custos, qualidade, recursos, comunicações, riscos, aquisições, partes interessadas) e princípios; o **PRINCE2** é um método estruturado por estágios e papéis; e as abordagens **ágeis** (Scrum, Kanban) priorizam entregas incrementais e adaptação. Não são rivais: projetos de TI costumam usar uma abordagem **híbrida**, com planejamento de alto nível (escopo, orçamento, riscos) e execução ágil. A escolha depende da **incerteza**: requisitos estáveis favorecem o planejamento detalhado; requisitos que mudam muito favorecem iterações curtas.',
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
                ['Projeto x operação', 'temporário e único x contínuo'],
                ['Tríplice restrição', 'escopo, prazo, custo (e a qualidade)'],
                ['Termo de abertura', 'autoriza e delimita'],
                ['EAP', 'entregas decompostas até pacotes de trabalho'],
                ['Fora do escopo', 'declarado e por escrito'],
                ['Mudanças', 'registro, análise de impacto e decisão'],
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
                  'O que diferencia projeto de operação?',
                  'projeto é temporário e entrega algo único; operação é contínua',
                ],
                [
                  'O que é a tríplice restrição?',
                  'a relação entre escopo, prazo e custo, com impacto na qualidade',
                ],
                [
                  'Para que serve a EAP?',
                  'decompor o escopo em entregas e pacotes de trabalho gerenciáveis',
                ],
                ['O que é scope creep?', 'crescimento descontrolado do escopo'],
                [
                  'Qual o benefício do "fora do escopo"?',
                  'alinhar expectativas e evitar pedidos não previstos',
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Cronograma e caminho crítico**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
