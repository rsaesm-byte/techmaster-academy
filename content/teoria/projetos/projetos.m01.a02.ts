import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'projetos.m01.a02',
  resumo:
    'Cronograma de projetos: atividades, dependências, durações, rede, método do caminho crítico (CPM), folga, antecipação e atraso, marcos, diagrama de Gantt, nivelamento de recursos, compressão (crashing e fast tracking) e controle de prazo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do que fazer ao quando fazer',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A EAP diz **o que** entregar; o **cronograma** diz **quando e em que ordem**. Para montá-lo, listam-se as **atividades** de cada pacote de trabalho, definem-se as **dependências** (o que precisa terminar antes do quê), estima-se a **duração** de cada uma e calcula-se o **caminho crítico**: a sequência mais longa de atividades dependentes, que determina a **duração mínima** do projeto. Um atraso em qualquer atividade crítica atrasa o projeto inteiro.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **trajeto de uma viagem com várias paradas obrigatórias**: algumas etapas podem ser feitas em paralelo (alguém compra os ingressos enquanto outro arruma as malas), mas o caminho **mais longo** entre o início e o fim define quando você chega.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Atividade', 'trabalho a executar, com duração'],
                ['Dependência (predecessora)', 'relação de ordem entre atividades'],
                ['Marco (*milestone*)', 'evento de duração zero (entrega, aprovação)'],
                ['Caminho crítico', 'sequência mais longa; sem folga'],
                ['Folga (*float*)', 'quanto uma atividade pode atrasar sem atrasar o projeto'],
                ['Antecipação / atraso (*lead/lag*)', 'sobreposição ou espera entre atividades'],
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
          titulo: 'Tipos de dependência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'Término-Início (TI)',
                  'B só começa quando A termina (o mais comum)',
                  'testar só depois de configurar',
                ],
                [
                  'Início-Início (II)',
                  'B começa junto/depois do início de A',
                  'treinamento começa quando o piloto inicia',
                ],
                [
                  'Término-Término (TT)',
                  'B só termina quando A termina',
                  'documentação termina com a implantação',
                ],
                [
                  'Início-Término (IT)',
                  'raro: A deve começar para B terminar',
                  'turno antigo termina quando o novo começa',
                ],
              ],
              legenda:
                'Dependências podem ser **obrigatórias** (naturais), **discricionárias** (escolha da equipe) ou **externas** (dependem de terceiros).',
            },
          ],
        },
        {
          titulo: 'Cálculo do caminho crítico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Atividade  Duração  Predecessora\nA  Levantar requisitos      3 dias   -\nB  Configurar sistema       5 dias   A\nC  Preparar treinamento     4 dias   A\nD  Migrar dados             6 dias   B\nE  Treinar equipes          3 dias   C, B\nF  Entrar em produção       1 dia    D, E\n\nCaminhos:  A-B-D-F = 3+5+6+1 = 15 dias   ← mais longo = CAMINHO CRÍTICO\n           A-B-E-F = 3+5+3+1 = 12 dias\n           A-C-E-F = 3+4+3+1 = 11 dias\n\nDuração do projeto: 15 dias.  Folga de E: 3 dias (pode atrasar até 3 sem afetar o fim).',
              legenda:
                'Passagem **para frente** calcula o início e o fim mais cedo; passagem **para trás** calcula o mais tarde e as folgas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Como calcular'],
              linhas: [
                ['Início mais cedo (IC)', 'maior fim mais cedo entre as predecessoras'],
                ['Fim mais cedo (FC)', 'IC + duração'],
                ['Fim mais tarde (FT)', 'menor início mais tarde entre as sucessoras'],
                ['Início mais tarde (IT)', 'FT − duração'],
                ['Folga total', 'IT − IC (ou FT − FC)'],
                ['Atividade crítica', 'folga total = 0'],
              ],
            },
          ],
        },
        {
          titulo: 'Gantt e marcos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **diagrama de Gantt** representa atividades como barras ao longo do tempo, com as dependências ligadas por setas e os marcos em losangos. É a visão mais comum para comunicar o cronograma, e muitas ferramentas (Project, Planner, Jira, planilhas) o desenham automaticamente a partir das durações e das dependências.',
            },
          ],
        },
        {
          titulo: 'Comprimindo o cronograma',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'O que faz', 'Risco'],
              linhas: [
                [
                  '**Crashing** (aceleração)',
                  'adiciona recursos às atividades críticas',
                  'aumenta o custo; nem sempre acelera (Lei de Brooks)',
                ],
                [
                  '**Fast tracking** (paralelismo)',
                  'executa em paralelo o que era sequencial',
                  'aumenta o risco de retrabalho',
                ],
                ['Reduzir o escopo', 'corta entregas menos importantes', 'precisa de aprovação'],
                [
                  'Replanejar com folga zero',
                  'nunca recomendado como solução única',
                  'esconde o risco',
                ],
              ],
              legenda:
                'Só se comprimem atividades do **caminho crítico**; acelerar as não críticas não adianta.',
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
          titulo: 'Montando um cronograma',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as atividades a partir da EAP',
                  texto: 'Do pacote de trabalho às tarefas de 1 a 5 dias.',
                },
                {
                  titulo: 'Defina as dependências',
                  texto: 'Pergunte: "o que precisa estar pronto para eu começar esta?"',
                },
                {
                  titulo: 'Estime as durações',
                  texto: 'Com quem executa (próxima aula: estimativas).',
                },
                { titulo: 'Calcule o caminho crítico', texto: 'Manualmente ou na ferramenta.' },
                {
                  titulo: 'Atribua responsáveis e recursos',
                  texto: 'Respeitando a disponibilidade real.',
                },
                {
                  titulo: 'Adicione folgas de contingência',
                  texto: 'Reserva para riscos, com justificativa.',
                },
                {
                  titulo: 'Estabeleça a linha de base',
                  texto: 'O plano aprovado, para comparar com o realizado.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Nivelamento de recursos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um cronograma pode estar correto no papel e inviável na prática se a **mesma pessoa** estiver alocada a **três atividades ao mesmo tempo**. O **nivelamento** ajusta datas para respeitar a disponibilidade de cada recurso, o que pode **aumentar a duração** do projeto. Em equipes de TI, em que as mesmas pessoas atendem chamados, o cuidado é ainda maior.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Solução'],
              linhas: [
                ['Pessoa com 150% de alocação', 'redistribuir ou adiar atividades não críticas'],
                ['Atividade crítica sem responsável', 'alocar prioritariamente'],
                [
                  'Janela de implantação só em fins de semana',
                  'planejar o calendário do projeto com essa restrição',
                ],
                ['Férias e feriados', 'considerar o calendário real'],
              ],
            },
          ],
        },
        {
          titulo: 'Monitorando o prazo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'O que mostra'],
              linhas: [
                ['% concluído x planejado', 'ritmo do trabalho'],
                ['Folga restante do caminho crítico', 'margem de segurança'],
                ['Marcos atingidos', 'progresso em entregas, não em horas gastas'],
                ['Tendência', 'atrasos pequenos e repetidos que se acumulam'],
              ],
              legenda:
                'Reuniões curtas e frequentes de acompanhamento detectam desvios cedo, quando ainda são baratos de corrigir.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em operações de TI, o prazo é quase sempre apertado e com **dependências externas** (fornecedores, outras áreas, janelas de manutenção). Identificar o caminho crítico mostra **onde focar a atenção** e o que **negociar** quando o prazo aperta. Saber dizer "esta atividade está no caminho crítico; se atrasar, a entrega atrasa" traz objetividade às conversas com gestores.',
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
                '**Dependências esquecidas:** o cronograma "fecha" no papel e quebra na prática.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Atividades longas demais** (30 dias): impossível medir o andamento. Prefira tarefas curtas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar a disponibilidade real** das pessoas e as demandas de operação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Concentrar a folga no fim** ("Síndrome do Estudante" e a Lei de Parkinson: o trabalho expande para ocupar o tempo disponível).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comprimir atividades não críticas** achando que acelera o projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cronograma sem linha de base:** não dá para medir desvios.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Atualizar só as datas e não as dependências** quando algo muda.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mais gente nem sempre acelera:** adicionar pessoas a uma atividade atrasada aumenta a comunicação e pode atrasar mais ainda (Lei de Brooks).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma troca de impressoras em 10 unidades foi planejada em sequência: uma por semana. Ao desenhar as dependências, a equipe percebeu que **comprar o equipamento** e **preparar as filas no servidor** eram independentes e podiam ocorrer ao mesmo tempo; o caminho crítico era a **entrega pelo fornecedor** (4 semanas). O projeto foi replanejado para instalar em duas unidades por semana, e o fornecedor foi acionado para antecipar a entrega. A visão de rede mostrou **onde** a negociação valia a pena.',
            },
          ],
        },
        {
          titulo: 'Por dentro: CPM, PERT e a corrente crítica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **CPM** (*Critical Path Method*) usa **durações determinísticas** e foi criado nos anos 1950 para projetos industriais. O **PERT** acrescenta **incerteza** às durações (próxima aula). A **Corrente Crítica** (CCPM) vai além: considera também a **disponibilidade de recursos** e remove as folgas individuais de cada tarefa, juntando-as em **pulmões** (*buffers*) no fim das cadeias, protegendo o prazo total. Nos métodos **ágeis**, o cronograma é por **iterações** (*sprints*) e por **previsão de fluxo** (vazão, Kanban), o que dispensa o cálculo detalhado de caminho crítico, mas não elimina a necessidade de entender **dependências**.',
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
                ['Dependências', 'TI, II, TT, IT'],
                ['Caminho crítico', 'sequência mais longa; define a duração'],
                ['Folga', 'quanto atrasa sem afetar o projeto'],
                ['Compressão', 'crashing e fast tracking, só no caminho crítico'],
                ['Nivelamento', 'ajusta ao recurso real'],
                ['Linha de base', 'base para medir desvios'],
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
                  'O que é o caminho crítico?',
                  'a sequência mais longa de atividades, que define a duração mínima do projeto',
                ],
                ['O que é folga?', 'quanto uma atividade pode atrasar sem atrasar o projeto'],
                [
                  'Qual a diferença entre crashing e fast tracking?',
                  'crashing adiciona recursos; fast tracking paraleliza atividades',
                ],
                [
                  'Por que comprimir apenas atividades críticas?',
                  'porque só elas encurtam a duração total',
                ],
                ['Para que serve a linha de base?', 'para comparar o planejado com o realizado'],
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
                'Próxima aula: **Estimativas e a técnica PERT**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
