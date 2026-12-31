import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m02.a04',
  resumo:
    'Scrum a fundo: papéis (Product Owner, Scrum Master, Desenvolvedores), eventos (Sprint, Planejamento, Daily, Review, Retrospectiva), artefatos (backlogs, incremento), Definição de Pronto, métricas e erros comuns.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um jogo com regras simples',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Scrum** é um framework ágil para desenvolver produtos complexos em **ciclos curtos e fixos** chamados **Sprints** (geralmente de 1 a 4 semanas). Ele define **três papéis**, **cinco eventos** e **três artefatos**, e deixa o "como" técnico a cargo do time. Seus pilares são **transparência**, **inspeção** e **adaptação**: tudo fica visível, é examinado com frequência e ajustado quando necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **equipe esportiva** em temporadas curtas: define-se a meta do jogo, todos se alinham todos os dias, no final há a partida (demonstração) e depois a análise do que melhorar para o próximo jogo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Responsabilidade'],
              linhas: [
                [
                  'Product Owner (PO)',
                  'maximiza o valor do produto; dono do Backlog do Produto e das prioridades',
                ],
                [
                  'Scrum Master',
                  'garante que o Scrum seja entendido e praticado; remove impedimentos; **não é gerente do time**',
                ],
                [
                  'Desenvolvedores',
                  'quem constrói o incremento (programadores, testadores, designers, analistas); time autogerenciado',
                ],
              ],
              legenda: 'O time Scrum completo costuma ter até 10 pessoas.',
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
          titulo: 'Os cinco eventos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Evento', 'Quando', 'Duração máxima (Sprint de 1 mês)', 'Para quê'],
              linhas: [
                [
                  'Sprint',
                  'o ciclo todo',
                  '1 mês ou menos',
                  'contêiner de todos os demais eventos',
                ],
                [
                  'Planejamento da Sprint',
                  'início',
                  '8 h',
                  'definir a **meta** e o que será feito e como',
                ],
                [
                  'Daily Scrum',
                  'todo dia',
                  '15 min',
                  'alinhar o progresso rumo à meta e replanejar o dia',
                ],
                [
                  'Revisão da Sprint (Review)',
                  'fim',
                  '4 h',
                  'mostrar o incremento às partes interessadas e colher feedback',
                ],
                [
                  'Retrospectiva',
                  'depois da Review',
                  '3 h',
                  'melhorar o processo, as pessoas e as ferramentas',
                ],
              ],
              legenda: 'Para sprints mais curtas, os tempos máximos diminuem proporcionalmente.',
            },
          ],
        },
        {
          titulo: 'Os três artefatos e seus compromissos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Artefato', 'O que é', 'Compromisso'],
              linhas: [
                [
                  'Backlog do Produto',
                  'lista ordenada de tudo que se pode precisar no produto',
                  'Meta do Produto',
                ],
                [
                  'Backlog da Sprint',
                  'itens escolhidos + plano para entregá-los',
                  'Meta da Sprint',
                ],
                ['Incremento', 'soma dos itens concluídos, utilizável', 'Definição de Pronto'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'A **Definição de Pronto (DoD)** é uma lista de verificação que todo item precisa cumprir para ser considerado concluído, por exemplo: código revisado, testes passando, documentação atualizada, implantado em homologação.',
            },
          ],
        },
        {
          titulo: 'A Daily não é reunião de status',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O objetivo da Daily é **o time se organizar** para atingir a meta da Sprint nas próximas 24 horas, e não relatar ao gerente o que cada um fez. Perguntas úteis: "o que nos aproxima da meta hoje?", "há algo bloqueando?". Se vira uma fila de relatórios individuais, perde-se a colaboração; se passa de 15 minutos, as discussões longas devem ser movidas para depois, com os envolvidos.',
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
          titulo: 'Uma Sprint de duas semanas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Dia', 'Evento / atividade'],
              linhas: [
                [
                  'segunda, semana 1',
                  'Planejamento: meta "chamados podem ser acompanhados pelo solicitante"; seleciona-se 6 itens',
                ],
                [
                  'todos os dias',
                  'Daily de 15 min; quadro atualizado (A fazer, Fazendo, Revisão, Feito)',
                ],
                ['meio da Sprint', 'refinamento do backlog: detalhar e estimar itens futuros'],
                [
                  'sexta, semana 2',
                  'Review: demonstra o incremento ao gestor e aos usuários; ajustes no backlog',
                ],
                [
                  'sexta, semana 2',
                  'Retrospectiva: o que foi bem, o que melhorar, uma ação concreta para a próxima Sprint',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Meta da Sprint não é uma lista de tarefas; é **o objetivo coerente** que dá sentido aos itens, como "permitir que o solicitante acompanhe o chamado sem ligar para a TI". Se houver imprevistos, o time negocia o escopo com o PO **mantendo a meta**.',
            },
          ],
        },
        {
          titulo: 'Retrospectiva que funciona',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Prepare o clima',
                  texto: 'Ambiente seguro: o foco é o processo, não culpados.',
                },
                {
                  titulo: 'Colete os fatos',
                  texto: 'O que foi bem? O que não foi? O que nos surpreendeu?',
                },
                { titulo: 'Agrupe e priorize', texto: 'Escolha 1 ou 2 problemas, não dez.' },
                {
                  titulo: 'Defina ações concretas',
                  texto:
                    'Com responsável e prazo (ex.: "Ana cria um checklist de revisão até quarta").',
                },
                {
                  titulo: 'Acompanhe',
                  texto: 'Na próxima retrospectiva, comece verificando as ações anteriores.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Métricas úteis (e cuidados)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Mostra', 'Cuidado'],
              linhas: [
                [
                  'Velocidade (velocity)',
                  'quanto o time costuma entregar por sprint',
                  'serve para **planejar**, não para comparar times ou cobrar',
                ],
                [
                  'Burndown',
                  'trabalho restante ao longo da Sprint',
                  'um gráfico, não a verdade completa',
                ],
                [
                  'Tempo de ciclo (cycle time)',
                  'tempo do início ao fim de um item',
                  'mostra gargalos',
                ],
                [
                  'Satisfação do cliente',
                  'valor percebido',
                  'mais importante que quantidade entregue',
                ],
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
                'Ao chegar a uma empresa que usa Scrum, você será apresentado a termos como backlog, refinamento, sprint e DoD. Entender o propósito de cada evento permite participar bem e, principalmente, **fazer a pergunta certa** quando algo parecer ritual vazio. Mesmo em equipes de suporte e infraestrutura, adaptações do Scrum e do Kanban (planejamento semanal, daily curta, retrospectiva depois de incidentes) trazem foco, transparência e melhoria contínua.',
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
                '**Scrum Master como gerente de projeto**: ele serve ao time e ao processo; não distribui tarefas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**PO ausente ou sem poder de decisão**: o time espera respostas, e as prioridades mudam sem critério.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o escopo no meio da Sprint** sem negociar com o PO e sem preservar a meta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sprint sem entrega utilizável** ("quase pronto"): se não está pronto segundo a DoD, não conta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Retrospectivas sem ações**, que viram desabafo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar a velocidade para pressionar** ou comparar equipes: o time passa a inflar estimativas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**"Scrum-but"**: adotar só os rituais ("fazemos Daily") sem os princípios (transparência, feedback, autonomia) dá custos sem benefícios.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time de automação estava sempre "quase pronto" no fim da Sprint. Na retrospectiva, descobriram que cada item só era testado no último dia. Passaram a incluir testes e revisão na DoD e a limitar o trabalho em andamento a três itens por vez. Em duas Sprints, a entrega passou a ser constante, e a demonstração deixou de ser uma corrida na quinta-feira. A mudança nasceu do próprio evento de inspeção e adaptação.',
            },
          ],
        },
        {
          titulo: 'Por dentro: Scrum e Kanban lado a lado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Scrum organiza o trabalho em **ciclos de tempo fixo** e papéis definidos, adequado para desenvolver produtos. O **Kanban** organiza em **fluxo contínuo**, com limites de trabalho em andamento e sem papéis ou eventos prescritos, adequado a trabalho de demanda variável, como suporte e operações. Muitas equipes combinam os dois (Scrumban): planejam por ciclos, mas gerenciam o fluxo com o quadro e limites de WIP. A escolha não é religiosa: depende de **qual formato dá mais previsibilidade e foco ao trabalho real** do time.',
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
                ['Papéis', 'PO, Scrum Master, Desenvolvedores'],
                ['Eventos', 'Sprint, Planejamento, Daily, Review, Retrospectiva'],
                ['Artefatos', 'Backlog do Produto, Backlog da Sprint, Incremento'],
                ['Meta da Sprint', 'objetivo coerente, não lista'],
                ['DoD', 'critério único de "pronto"'],
                ['Velocidade', 'ferramenta de planejamento, não de cobrança'],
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
                ['Quem prioriza o Backlog do Produto?', 'o Product Owner'],
                ['O Scrum Master é gerente do time?', 'não, ele serve ao time e ao processo'],
                ['Para que serve a Daily?', 'o time se alinhar rumo à meta da Sprint'],
                [
                  'O que é a Definição de Pronto?',
                  'a lista de critérios que um item precisa cumprir para estar concluído',
                ],
                [
                  'Para que serve a Retrospectiva?',
                  'melhorar o jeito de trabalhar, com ações concretas',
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
                'Próxima aula: **Estimativas e riscos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
