import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'governanca.m01.a05',
  resumo:
    'SLA, indicadores e melhoria contínua: SLA, OLA, contrato de apoio, tempo de resposta e de resolução, KPIs, média, mediana e percentil, tempo de primeira resposta, satisfação, taxa de reabertura, backlog, ciclo PDCA e melhoria contínua.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Combinar, medir e melhorar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **SLA** (*Service Level Agreement*, acordo de nível de serviço) é o **compromisso documentado** entre provedor e cliente sobre **o que será entregue e com que qualidade**: horários de atendimento, tempos de resposta e de resolução por prioridade, disponibilidade, canais. Sem SLA, "rápido" significa coisas diferentes para cada um. Com **indicadores** (KPIs) mede-se se o combinado está sendo cumprido, e a **melhoria contínua** usa esses dados para evoluir.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **entrega de uma pizzaria**: "em até 45 minutos ou o refrigerante é por conta da casa". O prazo é claro, mede-se cada pedido e, se o atraso se repete, investiga-se o porquê (forno? motoboy? receita?).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sigla', 'Nome', 'Entre quem'],
              linhas: [
                ['SLA', 'Acordo de nível de serviço', 'provedor e **cliente**'],
                [
                  'OLA',
                  'Acordo de nível operacional',
                  '**áreas internas** (ex.: service desk e infraestrutura)',
                ],
                [
                  'UC',
                  'Contrato de apoio (*underpinning contract*)',
                  'provedor e **fornecedor externo**',
                ],
                [
                  'SLO',
                  'Objetivo de nível de serviço',
                  'meta específica (ex.: 99,9% de disponibilidade)',
                ],
                ['KPI', 'Indicador-chave de desempenho', 'medida para acompanhar'],
                ['CSAT', 'Satisfação do cliente', 'pesquisa de satisfação'],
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
          titulo: 'Um SLA bem definido',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prioridade', '1ª resposta', 'Resolução', 'Horário'],
              linhas: [
                ['P1 Crítica', '15 min', '4 h', '24x7'],
                ['P2 Alta', '30 min', '8 h', 'comercial'],
                ['P3 Média', '2 h', '3 dias úteis', 'comercial'],
                ['P4 Baixa', '4 h', '5 dias úteis', 'comercial'],
              ],
              legenda:
                'Exemplo fictício. O relógio do SLA conta apenas o **horário contratado** e **pausa** quando se aguarda o usuário ou terceiros (regra definida em contrato).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento de um SLA', 'Detalhe'],
              linhas: [
                ['Escopo', 'quais serviços e quem atende'],
                ['Metas', 'tempos e disponibilidade'],
                ['Horários e canais', 'quando e como solicitar'],
                ['Responsabilidades', 'do provedor e do cliente'],
                ['Medição e relatórios', 'fórmulas e frequência'],
                ['Exceções', 'manutenções planejadas, força maior'],
                ['Penalidades e revisão', 'o que ocorre se falhar; revisão periódica'],
              ],
            },
          ],
        },
        {
          titulo: 'Indicadores de um service desk',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'Como calcular', 'Para quê'],
              linhas: [
                [
                  'Cumprimento de SLA (%)',
                  'chamados dentro do prazo ÷ total × 100',
                  'visão geral do combinado',
                ],
                ['Tempo médio de resolução', 'soma dos tempos ÷ número de chamados', 'tendência'],
                [
                  'Tempo de primeira resposta',
                  'abertura → primeira interação',
                  'sensação de atenção',
                ],
                [
                  'Resolução no primeiro contato (FCR)',
                  'resolvidos sem escalar ÷ total',
                  'eficiência do N1',
                ],
                ['Taxa de reabertura', 'reabertos ÷ fechados', 'qualidade da solução'],
                ['Backlog (estoque)', 'chamados abertos pendentes', 'carga acumulada'],
                ['Chamados por categoria', 'contagem por tipo', 'onde focar melhorias'],
                ['CSAT', 'notas ÷ respostas', 'percepção do usuário'],
              ],
            },
          ],
        },
        {
          titulo: 'Por que a média esconde atrasos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tempos de resolução (horas) de 10 chamados:\n  1, 1, 1, 2, 2, 2, 2, 3, 3, 60\n\nMédia    = (1+1+1+2+2+2+2+3+3+60) / 10 = 77 / 10 = 7,7 h\nMediana  = valor central = (2 + 2) / 2 = 2 h\nP90      = 90% dos chamados foram resolvidos em até 3 h\nMáximo   = 60 h  (um chamado ficou parado 2,5 dias)\n\nSe o SLA é "resolver em 8 h":\n  média 7,7 h → "estamos dentro!"    Realidade: 1 chamado em 10 estourou muito.',
              legenda:
                'A **média** é puxada por valores extremos. A **mediana** mostra o caso típico. **Percentis** (P90, P95) mostram a "cauda" que incomoda. Use **mais de uma** medida e olhe os **extremos**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Um indicador de **cumprimento de SLA em %** (quantos chamados ficaram dentro do prazo) é mais honesto que o tempo médio: nele, cada chamado conta uma vez.',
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
          titulo: 'Calculando cumprimento de SLA',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'chamados = [\n    # (prioridade, horas_para_resolver, prazo_horas)\n    ("P3", 5, 24),\n    ("P3", 30, 24),\n    ("P2", 6, 8),\n    ("P1", 3, 4),\n    ("P4", 40, 40),\n    ("P2", 10, 8),\n]\n\ndentro = [c for c in chamados if c[1] <= c[2]]\ncumprimento = len(dentro) / len(chamados) * 100\nprint(f"Dentro do SLA: {len(dentro)} de {len(chamados)} ({cumprimento:.1f}%)")\n\ntempos = sorted(c[1] for c in chamados)\nmeio = len(tempos) // 2\nmediana = (tempos[meio - 1] + tempos[meio]) / 2 if len(tempos) % 2 == 0 else tempos[meio]\nprint("Média:", round(sum(tempos) / len(tempos), 1), "h | Mediana:", mediana, "h")',
              legenda:
                'Dados fictícios. Com 4 dentro do prazo em 6 chamados, o cumprimento é de 66,7%.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Calcule o prazo **por prioridade**. Um único tempo para todos mistura urgências diferentes e distorce a conclusão.',
            },
          ],
        },
        {
          titulo: 'Do número à ação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a pergunta',
                  texto: '"Estamos resolvendo rápido o que é urgente?"',
                },
                {
                  titulo: 'Escolha poucos indicadores',
                  texto: 'Cinco bem usados valem mais que vinte ignorados.',
                },
                { titulo: 'Meça de forma consistente', texto: 'Mesma fórmula, mesmo período.' },
                {
                  titulo: 'Analise causas',
                  texto: 'Quebre por categoria, equipe, horário, origem.',
                },
                { titulo: 'Aja', texto: 'Treinar, criar artigo, automatizar, renegociar.' },
                { titulo: 'Meça de novo', texto: 'O ciclo PDCA de melhoria.' },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório mensal enxuto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'SERVICE DESK - Janeiro\nVolume: 1.240 chamados (↑ 8% vs dez)     Backlog final: 58\nSLA cumprido: 93,5% (meta 95%)  → AMARELO\n  Maior queda: P2 (88%) por falta de analistas em 2 turnos\nTempo de 1ª resposta (mediana): 12 min     Resolução (mediana): 2 h 10 min | P90: 7 h\nReabertura: 4,1%    CSAT: 4,5/5\nTop 3 categorias: senha (21%), impressora (13%), VPN (9%)\nAções: autoatendimento de senha (-15% do volume); ajustar escala dos turnos; artigo de VPN',
              legenda:
                'Indicadores + causa + ação + decisão pedida = relatório útil. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem entende de indicadores **conversa com a gestão em números**: mostra a carga, explica desvios e propõe ações com impacto estimado ("autoatendimento de senha tira 15% dos chamados"). Dados também **protegem a equipe**: mostram o que é possível entregar com a capacidade atual e justificam contratar, automatizar ou renegociar prazos.',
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
              texto: '**Só olhar a média:** esconde chamados muito atrasados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Fechar para cumprir SLA":** encerrar ou pausar chamados sem resolver. O indicador melhora e o usuário piora (Lei de Goodhart: quando uma medida vira meta, deixa de ser boa medida).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Prazos iguais para tudo.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Indicadores demais** e nenhuma decisão tomada com eles.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não definir quando o relógio pausa:** gera discussões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comparar equipes ou períodos sem contexto** (um mês com migração, um sistema novo).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a opinião do usuário:** dentro do prazo, mas insatisfeito, é fracasso.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Metas devem ser realistas e revistas.** SLA impossível desmotiva e leva a manipular dados; SLA frouxo não protege o negócio.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um painel mostrava **tempo médio de resolução de 5 h**, dentro da meta de 8 h. Mesmo assim, havia reclamações. Ao calcular o **P90** (22 h) e olhar os chamados de **VPN**, viu-se que dependiam de um fornecedor com resposta lenta. A equipe passou a registrar o fornecedor como categoria, abriu uma tratativa de contrato (**UC**) e criou um contorno para o usuário. A média continuou boa, mas o percentil e a categoria mostraram **onde estava a dor**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: SLIs, SLOs e orçamento de erro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Equipes de engenharia de confiabilidade (**SRE**) distinguem **SLI** (o indicador medido, como "proporção de requisições bem-sucedidas"), **SLO** (a meta, como "99,9% em 30 dias") e **SLA** (o acordo com consequências contratuais). A diferença entre 100% e o SLO é o **orçamento de erro**: 99,9% em 30 dias permitem cerca de **43 minutos** de indisponibilidade. Enquanto há orçamento, a equipe pode lançar mudanças; se acabou, prioriza estabilidade. Tabela de disponibilidade por mês (aprox.): 99% = 7 h 18 min; 99,9% = 43 min; 99,99% = 4 min 23 s. Cada "nove" a mais custa muito mais caro, então a meta deve refletir a **necessidade real do negócio**. Essa visão se encaixa à melhoria contínua do ITIL: medir, aprender, ajustar.',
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
                ['SLA, OLA, UC', 'cliente, áreas internas, fornecedores'],
                ['Prazos', 'por prioridade'],
                ['Média x mediana x P90', 'use mais de uma medida'],
                ['Cumprimento de SLA', 'dentro do prazo ÷ total'],
                ['Outros KPIs', 'FCR, reabertura, backlog, CSAT'],
                ['Melhoria contínua', 'medir → analisar → agir → medir'],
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
                  'O que é um SLA?',
                  'acordo documentado dos níveis de serviço entre provedor e cliente',
                ],
                [
                  'Por que a média pode enganar?',
                  'valores extremos a distorcem e escondem atrasos',
                ],
                [
                  'O que mostra o percentil 90?',
                  'o tempo dentro do qual 90% dos casos foram resolvidos',
                ],
                ['O que é um OLA?', 'acordo de nível operacional entre áreas internas'],
                ['O que é o orçamento de erro?', 'a indisponibilidade tolerada entre 100% e o SLO'],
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
                'Você concluiu a teoria de **Governança de TI**.',
                'Pratique escolhendo um processo do seu trabalho e definindo prioridades, riscos, SLAs e três indicadores para ele.',
                'Próximo passo natural: **Análise de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
