import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m01.a01',
  resumo:
    'Ciclo de vida de software e métodos ágeis: etapas, cascata, iterativo, Manifesto Ágil, Scrum, Kanban, XP, MVP, entregas incrementais, quando usar cada abordagem e armadilhas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como o software nasce e evolui',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo software passa por etapas: entender o problema, projetar, construir, testar, entregar e **manter**. A **engenharia de software** é o conjunto de práticas para fazer isso de forma previsível, com qualidade e dentro de prazo e orçamento realistas. O jeito de organizar essas etapas é o **ciclo de vida** (ou processo), e há duas grandes famílias: as **tradicionais**, que planejam tudo antes, e as **ágeis**, que entregam em pequenas partes e se ajustam continuamente.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Construir software pelo método tradicional é como **construir uma ponte**: o projeto é fechado antes da obra, porque mudar depois é caríssimo. O ágil é como **cultivar uma horta**: planta-se, observa-se, colhe-se e replanta-se conforme o que cresce.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Pergunta que responde', 'Produto'],
              linhas: [
                ['Levantamento de requisitos', 'o que o usuário precisa?', 'requisitos, histórias'],
                ['Projeto (design)', 'como será construído?', 'arquitetura, modelos'],
                ['Implementação', 'como se escreve?', 'código'],
                ['Testes', 'funciona e está certo?', 'relatório, correções'],
                ['Implantação', 'como chega ao usuário?', 'sistema em produção'],
                ['Manutenção', 'como evolui e se corrige?', 'novas versões'],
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
          titulo: 'Cascata x ágil',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Cascata (waterfall)', 'Ágil'],
              linhas: [
                [
                  'fluxo',
                  'etapas em sequência, uma após a outra',
                  'ciclos curtos que repetem todas as etapas',
                ],
                [
                  'requisitos',
                  'definidos e congelados no início',
                  'esperados a mudar; revistos a cada ciclo',
                ],
                ['entrega', 'no final do projeto', 'a cada 1 a 4 semanas'],
                ['feedback do cliente', 'tardio', 'constante'],
                ['risco', 'descobrir o erro só no fim', 'erros descobertos cedo e baratos'],
                [
                  'indicado quando',
                  'requisitos estáveis e bem conhecidos, contratos fechados, regulação rígida',
                  'requisitos incertos, produto em evolução, mercado mutável',
                ],
              ],
              legenda:
                'Na prática, muitas empresas usam **híbridos**: planejamento geral e execução ágil.',
            },
          ],
        },
        {
          titulo: 'O Manifesto Ágil (2001)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Valorizamos mais', 'Do que'],
              linhas: [
                ['indivíduos e interações', 'processos e ferramentas'],
                ['software funcionando', 'documentação abrangente'],
                ['colaboração com o cliente', 'negociação de contratos'],
                ['responder a mudanças', 'seguir um plano'],
              ],
              legenda:
                'Os itens da direita têm valor; os da esquerda valem **mais**. Ágil não significa "sem documentação" nem "sem planejamento".',
            },
          ],
        },
        {
          titulo: 'As principais abordagens ágeis',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Abordagem', 'Ideia central', 'Marcas'],
              linhas: [
                [
                  'Scrum',
                  'ciclos fixos (sprints) com papéis e reuniões definidos',
                  'Product Owner, Scrum Master, time, sprint, backlog',
                ],
                [
                  'Kanban',
                  'fluxo contínuo com limite de trabalho em andamento',
                  'quadro de colunas, WIP limitado',
                ],
                [
                  'XP (Extreme Programming)',
                  'excelência técnica',
                  'TDD, programação em par, integração contínua, refatoração',
                ],
                ['Lean', 'eliminar desperdício', 'entregar valor rápido, MVP'],
                ['Scrumban', 'combina Scrum e Kanban', 'sprints com fluxo visual'],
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
          titulo: 'Um ciclo ágil em ação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Backlog', texto: 'Lista priorizada de tudo que se pretende construir.' },
                {
                  titulo: 'Planejamento do ciclo',
                  texto: 'O time escolhe o que cabe nas próximas semanas e define a meta.',
                },
                {
                  titulo: 'Execução',
                  texto:
                    'Desenvolver, testar e integrar continuamente; reunião curta diária de alinhamento.',
                },
                {
                  titulo: 'Entrega e demonstração',
                  texto: 'Mostrar o que ficou pronto a quem usa, e colher feedback.',
                },
                {
                  titulo: 'Retrospectiva',
                  texto:
                    'O time discute o que melhorar no jeito de trabalhar; o próximo ciclo começa.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Dividindo o valor: MVP',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **MVP** (*Minimum Viable Product*) é a menor versão do produto que já entrega valor e permite **aprender** com usuários reais. Em vez de construir "o sistema completo" em um ano, constrói-se o essencial em semanas, observa-se o uso e decide-se o que vem depois. Evita desperdício com recursos que ninguém usa.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Em vez de...', 'Faça...'],
              linhas: [
                [
                  'sistema completo de chamados em 6 meses',
                  'abertura e acompanhamento de chamados em 3 semanas; depois SLA, relatórios e integrações',
                ],
                ['app com 30 telas', 'as 3 telas do fluxo principal, testadas com 10 pessoas'],
                ['planilha perfeita', 'a que já resolve a dor de hoje, aprimorada toda semana'],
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
                'Em TI, você vai conviver com os dois mundos: projetos de infraestrutura e contratos públicos, muitas vezes em cascata, e desenvolvimento de produtos e automações, em metodologias ágeis. Saber a linguagem de cada um (requisitos fechados e marcos, de um lado; backlog, sprint e entrega incremental, de outro) permite se encaixar em qualquer equipe e propor o método que combina com o problema. Até o suporte usa ideias ágeis: quadro Kanban de chamados e retrospectivas depois de incidentes.',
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
                '**"Ágil" como desculpa para não planejar nem documentar:** sem objetivos e acordos, vira bagunça.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cerimônias sem propósito:** reuniões longas que ninguém usa para decidir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sprint como mini-cascata:** projetar na primeira semana, programar na segunda e testar na terceira, sem entregar nada utilizável.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escopo mudando todo dia no meio da sprint**, sem negociação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a manutenção:** a maior parte do custo do software vem depois da primeira entrega.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dívida técnica:** atalhos que aceleram hoje e cobram juros amanhã. Registre e pague com regularidade, ou o ritmo despenca.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe recebeu o pedido de "automatizar o relatório mensal". Em vez de entregar tudo em dois meses, entregou em uma semana um script que apenas juntava as planilhas, mostrou ao solicitante e ouviu: "o que realmente toma tempo é conferir as divergências". A segunda entrega mirou nisso. Ao final, o relatório nem precisou ser automatizado por completo, pois a conferência resolveu 80% do problema. O ciclo curto evitou semanas de trabalho no alvo errado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o custo da mudança sobe com o tempo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Estudos clássicos mostram que corrigir um erro de requisito custa **muito mais** quanto mais tarde é descoberto: no papel custa um e-mail; depois de programado, exige reescrever; em produção, envolve usuários, dados e suporte. A engenharia ágil ataca essa curva com ciclos curtos, testes automatizados e integração contínua, que **baixam o custo de mudar**. Por isso as técnicas técnicas (testes, refatoração, CI) são o alicerce que permite ao processo ágil de fato **aceitar** mudanças.',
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
                ['Ciclo de vida', 'requisitos, projeto, código, teste, entrega, manutenção'],
                ['Cascata', 'sequencial, requisitos estáveis'],
                ['Ágil', 'ciclos curtos, feedback e mudança'],
                ['Scrum / Kanban / XP', 'três abordagens ágeis'],
                ['MVP', 'menor versão que entrega valor'],
                ['Dívida técnica', 'atalhos que cobram juros'],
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
                  'Qual a diferença entre cascata e ágil?',
                  'sequência única com requisitos fixos contra ciclos curtos com mudança',
                ],
                [
                  'O que diz o Manifesto Ágil sobre documentação?',
                  'valoriza mais o software funcionando, sem eliminar documentação',
                ],
                ['O que é um MVP?', 'a menor versão que já entrega valor e permite aprender'],
                [
                  'Quando a cascata ainda faz sentido?',
                  'requisitos estáveis e contratos ou regulação rígidos',
                ],
                ['O que é dívida técnica?', 'atalhos no código que aumentam o custo futuro'],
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
                'Próxima aula: **Versionamento com Git**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
