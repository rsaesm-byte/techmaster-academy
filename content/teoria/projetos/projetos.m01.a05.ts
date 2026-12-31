import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'projetos.m01.a05',
  resumo:
    'Métodos ágeis: manifesto ágil, Scrum (papéis, eventos, artefatos), backlog, sprint, definição de pronto, Kanban (quadro, WIP, fluxo), métricas de fluxo, retrospectivas, agilidade em TI e Ops, e híbridos com gestão tradicional.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Entregar em pedaços, aprender e ajustar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os **métodos ágeis** nasceram porque, em muitos projetos (principalmente de software), os requisitos **mudam** e só se tornam claros **depois** que as pessoas veem algo funcionando. Em vez de planejar tudo e entregar só no fim, entrega-se **em ciclos curtos**, recolhe-se feedback e ajusta-se o rumo. O **Manifesto Ágil** (2001) resume os valores: indivíduos e interações, software funcionando, colaboração com o cliente e resposta a mudanças, **mais** que processos, documentação, contratos e planos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre **construir uma casa seguindo a planta até o fim** (tradicional) e **fazer uma casa em módulos habitáveis**, em que a família já mora no primeiro e ajusta os próximos conforme a vida real. O risco de errar o conjunto inteiro diminui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Tradicional (preditivo)', 'Ágil (adaptativo)'],
              linhas: [
                ['Planejamento', 'detalhado, no início', 'contínuo, em ciclos curtos'],
                ['Entregas', 'no final (ou grandes marcos)', 'frequentes e incrementais'],
                ['Mudanças', 'controladas e custosas', 'esperadas e bem-vindas'],
                ['Requisitos', 'definidos no início', 'evoluem com o aprendizado'],
                [
                  'Melhor para',
                  'escopo estável (obras, migrações padronizadas)',
                  'incerteza (produtos, software, inovação)',
                ],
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
          titulo: 'Scrum: papéis, eventos e artefatos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'O que é'],
              linhas: [
                [
                  'Product Owner (PO)',
                  'define **o quê** e a prioridade; dono do backlog do produto',
                ],
                ['Scrum Master (SM)', 'facilita o processo, remove impedimentos, protege a equipe'],
                ['Desenvolvedores', 'equipe multifuncional que entrega o incremento'],
                ['Sprint', 'ciclo fixo de 1 a 4 semanas que produz um incremento utilizável'],
                ['Planejamento da Sprint', 'escolhe o que será entregue e como'],
                ['Reunião diária (Daily)', '15 min: sincronizar, achar bloqueios'],
                [
                  'Revisão da Sprint',
                  'mostrar o incremento às partes interessadas e colher feedback',
                ],
                ['Retrospectiva', 'a equipe melhora o próprio jeito de trabalhar'],
                ['Backlog do Produto', 'lista ordenada de tudo que pode ser feito'],
                ['Backlog da Sprint', 'itens escolhidos + plano de entrega'],
                ['Incremento', 'resultado utilizável ao fim da sprint'],
                [
                  'Definição de Pronto (DoD)',
                  'critérios que dizem quando algo está realmente pronto',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Backlog do Produto → Planejamento → [ SPRINT (1-4 semanas) ] → Incremento\n                                   ↑ Daily (todo dia) ↓\n                              Revisão (feedback) → Retrospectiva (melhoria)→ próxima Sprint',
              legenda:
                'O ritmo regular cria previsibilidade; a revisão e a retrospectiva criam aprendizado.',
            },
          ],
        },
        {
          titulo: 'Histórias e critérios de aceite',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'História:  Como colaborador, quero redefinir minha senha pelo portal,\n           para não depender do atendimento e voltar a trabalhar rápido.\nCritérios de aceite:\n  - Dado que estou com a conta ativa, quando valido o MFA, então consigo definir uma nova senha.\n  - Dado que errei o código 3 vezes, então a ação é bloqueada por 15 minutos.\n  - O evento é registrado para auditoria.\nEstimativa: 5 pontos      Prioridade: Alta',
              legenda:
                'Formato: **Como** (quem), **quero** (o quê), **para** (por quê); **critérios** verificáveis.',
            },
          ],
        },
        {
          titulo: 'Kanban',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Kanban** visualiza o trabalho em um **quadro** com colunas de estado (A fazer, Em andamento, Em revisão, Pronto), **limita o trabalho em andamento** (WIP) e busca um **fluxo contínuo**. Não há sprints obrigatórios nem papéis específicos: é adotado facilmente por equipes de suporte e operações.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Efeito'],
              linhas: [
                ['Visualizar o trabalho', 'todos veem o estado e os gargalos'],
                ['Limitar o WIP', 'menos multitarefa, mais conclusão'],
                ['Gerenciar o fluxo', 'medir e melhorar o tempo de ciclo'],
                ['Tornar as políticas explícitas', 'regras claras para mover cartões'],
                ['Melhorar continuamente', 'ajustes graduais'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Significado'],
              linhas: [
                ['Tempo de ciclo (*cycle time*)', 'do início ao fim de um item'],
                ['Lead time', 'do pedido à entrega'],
                ['Vazão (*throughput*)', 'itens concluídos por período'],
                ['WIP', 'itens em andamento'],
                ['Diagrama de fluxo cumulativo', 'mostra onde o trabalho se acumula'],
              ],
              legenda:
                'Lei de Little: **Tempo de ciclo médio = WIP médio ÷ Vazão**. Reduzir o WIP encurta o tempo de ciclo.',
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
          titulo: 'Começando com Scrum em uma equipe pequena',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o produto e o PO', texto: 'Quem decide prioridade?' },
                {
                  titulo: 'Monte o backlog',
                  texto: 'Histórias com critérios de aceite, ordenadas por valor.',
                },
                { titulo: 'Defina a duração da sprint', texto: 'Duas semanas é um bom início.' },
                {
                  titulo: 'Planeje a primeira sprint',
                  texto: 'Escolha o que a equipe consegue entregar com qualidade.',
                },
                {
                  titulo: 'Faça as dailies e a revisão',
                  texto: 'Mostre algo funcionando; recolha feedback.',
                },
                {
                  titulo: 'Faça a retrospectiva',
                  texto: 'Escolha **uma** melhoria para a próxima sprint.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Kanban para um service desk ou equipe de TI',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '| Backlog | Triagem | Em andamento (WIP 4) | Aguardando terceiros (WIP 5) | Pronto |\n|---------|---------|----------------------|------------------------------|--------|\n| ...     | ...     | [Chamado 124]        | [Fornecedor: garantia]       | ...    |\nRegras: ninguém puxa novo item com a coluna "Em andamento" cheia;\n        item "Aguardando" por mais de 3 dias é revisto na daily;\n        classes de serviço: Urgente / Padrão / Data-fixa (cores diferentes).',
              legenda:
                'O limite de WIP força a equipe a **terminar antes de começar**, e a expor os gargalos.',
            },
          ],
        },
        {
          titulo: 'Métricas ágeis úteis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Para quê'],
              linhas: [
                [
                  'Velocidade (pontos por sprint)',
                  'planejar capacidade; não é meta de produtividade',
                ],
                ['Burndown', 'trabalho restante na sprint'],
                ['Burnup', 'trabalho concluído x escopo total'],
                ['Tempo de ciclo e vazão', 'previsibilidade do fluxo'],
                ['Defeitos escapados', 'qualidade'],
                ['Satisfação do cliente', 'valor percebido'],
              ],
              legenda:
                'Cuidado ao comparar a velocidade entre equipes: os "pontos" são relativos a cada uma.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mesmo fora de desenvolvimento de software, a agilidade ajuda: equipes de infraestrutura, suporte e dados usam **Kanban** e **sprints** para priorizar demandas e entregar melhorias em pequenas partes. O **DevOps** estende essa lógica à operação (integração e entrega contínuas). Entender os dois mundos, o **planejamento preditivo** (escopo, cronograma, custo) e o **adaptativo** (iterações, feedback), é uma vantagem competitiva em qualquer área de TI.',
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
                '**"Ágil" como desculpa para não planejar nem documentar:** o ágil planeja continuamente, e documenta o que é útil.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dailies viram relatório para o chefe:** são para a equipe se coordenar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**PO ausente ou sem poder de decisão:** o backlog fica sem prioridade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sprints "estendidas"** quando algo não termina: perde-se o ritmo e o aprendizado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar a velocidade como meta de desempenho individual:** as equipes passam a inflar pontos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Quadro Kanban sem limite de WIP:** vira apenas uma lista de tarefas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pular a retrospectiva:** o processo não melhora.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**"Cargo cult"**: copiar cerimônias (reuniões, termos) sem os princípios (feedback, entrega contínua, autonomia). A forma sem a função gera burocracia.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de infraestrutura recebia pedidos de várias áreas e atrasava tudo, pois todos estavam "em andamento" ao mesmo tempo. Ao adotar um quadro Kanban com **WIP limitado a 5** e uma reunião semanal de priorização com os solicitantes, o **tempo de ciclo caiu pela metade**: as pessoas pararam de iniciar novas tarefas antes de concluir as atuais, e as prioridades passaram a ser negociadas explicitamente. A mudança foi de **hábito**, não de ferramenta.',
            },
          ],
        },
        {
          titulo: 'Por dentro: escala, DevOps e híbrido',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em organizações grandes, equipes ágeis precisam se coordenar: frameworks como **SAFe**, **LeSS** e **Nexus** propõem estruturas para isso, com críticas legítimas sobre excesso de processo. O **DevOps** conecta desenvolvimento e operação com **integração e entrega contínuas** (CI/CD), **infraestrutura como código** e **observabilidade**, reduzindo o tempo entre uma ideia e a produção. Na prática, o **modelo híbrido** é comum: um plano de alto nível (objetivos, orçamento, marcos, riscos, governança) com **execução ágil** dentro das fases, e relatórios que traduzem entre os dois mundos (por exemplo, usar burnup e previsões de fluxo para alimentar o status executivo). A habilidade valiosa é saber **qual abordagem encaixa** em cada trabalho.',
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
                ['Manifesto ágil', 'entregas frequentes, feedback e adaptação'],
                ['Scrum', 'PO, SM, equipe; sprint, daily, revisão, retrospectiva'],
                ['Backlog e DoD', 'lista priorizada e critérios de pronto'],
                ['Kanban', 'quadro, limite de WIP, fluxo contínuo'],
                ['Lei de Little', 'tempo de ciclo = WIP ÷ vazão'],
                ['Híbrido', 'plano de alto nível + execução ágil'],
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
                  'O que é uma sprint?',
                  'um ciclo fixo e curto que produz um incremento utilizável',
                ],
                ['Quais os papéis do Scrum?', 'Product Owner, Scrum Master e Desenvolvedores'],
                [
                  'Para que serve o limite de WIP?',
                  'reduzir multitarefa e expor gargalos, melhorando o fluxo',
                ],
                [
                  'O que é a Definição de Pronto?',
                  'os critérios para considerar um item realmente concluído',
                ],
                [
                  'Quando métodos ágeis fazem mais sentido?',
                  'quando há incerteza e os requisitos evoluem',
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
                'Você concluiu a teoria de **Gestão de Projetos de TI**.',
                'Pratique escrevendo o termo de abertura e a EAP de uma melhoria real do seu trabalho, e acompanhe-a em um quadro Kanban.',
                'Próximo passo natural: **Governança de TI**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
