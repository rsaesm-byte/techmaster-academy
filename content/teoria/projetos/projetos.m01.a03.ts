import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'projetos.m01.a03',
  resumo:
    'Estimativas de projetos: estimativa analógica, paramétrica, ascendente, por três pontos e PERT, fórmula da média ponderada, desvio-padrão, intervalo de confiança, reservas de contingência, Planning Poker e armadilhas de otimismo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Estimar é prever com honestidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Estimar** é calcular, antes de fazer, **quanto tempo, esforço ou dinheiro** uma atividade exige. Toda estimativa tem **incerteza**: quanto mais cedo e menos conhecida a tarefa, maior a faixa de erro. Estimar bem não é "acertar o número exato", mas **apresentar uma faixa realista**, explicar as premissas e atualizar à medida que se aprende. Estimativas viram **prazos e orçamentos**, e erros nelas estão entre as maiores causas de projetos atrasados.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **previsão do tempo**: ninguém garante "amanhã haverá 23,4 °C", mas se diz "entre 21 e 26 °C, com 30% de chuva". Uma boa estimativa dá o **intervalo** e a **confiança**, não uma falsa precisão.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como funciona', 'Melhor uso'],
              linhas: [
                [
                  'Analógica',
                  'compara com projetos semelhantes já concluídos',
                  'início do projeto, pouca informação',
                ],
                [
                  'Paramétrica',
                  'usa uma relação estatística (custo por unidade)',
                  'tarefas repetitivas: instalar 200 computadores × tempo por unidade',
                ],
                [
                  'Ascendente (*bottom-up*)',
                  'soma estimativas dos pacotes de trabalho',
                  'planejamento detalhado, mais precisa',
                ],
                [
                  'Três pontos / PERT',
                  'combina cenário otimista, mais provável e pessimista',
                  'tarefas incertas',
                ],
                [
                  'Pontos de história / Planning Poker',
                  'esforço relativo, estimado pela equipe',
                  'métodos ágeis',
                ],
                [
                  'Opinião especializada',
                  'consulta a quem executa',
                  'sempre, em combinação com as outras',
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
          titulo: 'A técnica PERT (três pontos)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para cada atividade, estimam-se três valores: **O** (otimista: tudo dá certo), **M** (mais provável) e **P** (pessimista: problemas razoáveis, não catástrofes). A **média ponderada** dá peso maior ao mais provável, e o **desvio-padrão** mostra o grau de incerteza.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Média esperada (E)   = (O + 4·M + P) / 6\nDesvio-padrão (DP)   = (P − O) / 6\nVariância            = DP²\n\nExemplo: migrar dados     O = 4 dias   M = 6 dias   P = 14 dias\n  E  = (4 + 4·6 + 14) / 6 = 42 / 6 = 7 dias\n  DP = (14 − 4) / 6 = 1,67 dias\n\nFaixas (distribuição aproximadamente normal):\n  ≈ 68%  de chance de ficar entre  E ± 1·DP  →  5,3 a 8,7 dias\n  ≈ 95%  de chance de ficar entre  E ± 2·DP  →  3,7 a 10,3 dias',
              legenda:
                'Note que E (7) é maior que M (6): a **cauda de risco** (P = 14) puxa a média para cima.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Símbolo', 'Nome', 'Significado'],
              linhas: [
                ['O', 'otimista', 'menor duração realista'],
                ['M', 'mais provável', 'o valor mais frequente'],
                ['P', 'pessimista', 'maior duração realista'],
                ['E', 'esperado', 'média ponderada'],
                ['DP', 'desvio-padrão', 'incerteza da estimativa'],
              ],
            },
          ],
        },
        {
          titulo: 'Somando atividades e o caminho crítico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Caminho crítico com 3 atividades em sequência:\n  A: E=5, DP=1       B: E=7, DP=1,67       C: E=3, DP=0,5\n\nE total   = 5 + 7 + 3 = 15 dias\nVariância = 1² + 1,67² + 0,5² = 1 + 2,79 + 0,25 = 4,04\nDP total  = √4,04 ≈ 2,0 dias\n\nPrazo com ~95% de confiança ≈ 15 + 2×2,0 = 19 dias',
              legenda:
                'Os **desvios-padrão não se somam**: somam-se as **variâncias**, e tira-se a raiz.',
            },
          ],
        },
        {
          titulo: 'Reservas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Para quê', 'Quem controla'],
              linhas: [
                [
                  'Reserva de contingência',
                  'riscos **identificados** (conhecidos)',
                  'gerente do projeto',
                ],
                ['Reserva gerencial', 'riscos **desconhecidos**', 'patrocinador / gestão'],
                ['Folga/pulmão de cronograma', 'proteger prazo', 'gerente do projeto'],
              ],
              legenda:
                'Reservas **explícitas e justificadas** são mais honestas do que "inflar" cada tarefa em silêncio.',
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
          titulo: 'Estimando com a equipe',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina a unidade', texto: 'Horas, dias úteis ou pontos relativos.' },
                {
                  titulo: 'Estime com quem fará',
                  texto: 'Pessoas diferentes têm velocidades diferentes; ouça o executor.',
                },
                { titulo: 'Peça três valores', texto: 'O, M e P: o P sempre revela as dúvidas.' },
                {
                  titulo: 'Discuta as discrepâncias',
                  texto: 'Quem deu o P maior explica o que enxergou.',
                },
                {
                  titulo: 'Registre as premissas',
                  texto: '"considera VPN já liberada", "sem atualização de BIOS".',
                },
                { titulo: 'Reestime ao ganhar informação', texto: 'A cada marco ou iteração.' },
              ],
            },
          ],
        },
        {
          titulo: 'Planning Poker (método ágil)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes ágeis, cada pessoa escolhe **em segredo** uma carta com um valor de **pontos de história** (sequência de Fibonacci: 1, 2, 3, 5, 8, 13...). As cartas são reveladas ao mesmo tempo. Se houver grande diferença, quem escolheu o menor e o maior valor **explica** e repete-se a rodada. O objetivo não é a média, e sim a **conversa** que revela diferenças de entendimento.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Valores', 'Interpretação'],
              linhas: [
                ['1, 2', 'pequeno, bem conhecido'],
                ['3, 5', 'médio'],
                ['8, 13', 'grande, incerto: quebrar em partes'],
                ['21 ou "?"', 'grande demais ou não compreendido'],
              ],
            },
          ],
        },
        {
          titulo: 'Do esforço ao prazo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Esforço estimado: 120 horas de trabalho\nPessoas alocadas:  2   Disponibilidade para o projeto: 60% (o resto é operação)\nCapacidade diária da dupla = 2 pessoas × 8 h × 0,6 = 9,6 h/dia\nDuração ≈ 120 ÷ 9,6 = 12,5 dias úteis  (+ reserva de risco)',
              legenda:
                '**Esforço** (horas de trabalho) é diferente de **duração** (tempo no calendário). A disponibilidade real é o que converte um no outro.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um gestor pergunta "quanto tempo leva?", a resposta mais útil é uma **faixa com premissas**: "entre 8 e 14 dias, assumindo que o acesso ao ambiente esteja liberado até a quinta-feira". Profissionais que estimam assim ganham credibilidade, pois suas entregas se aproximam do que prometeram, e descobrem os riscos **antes** de eles virarem atrasos.',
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
                '**Estimativa única e sem faixa:** vira compromisso rígido, apesar da incerteza.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Otimismo sistemático** (viés do planejamento): em geral subestimamos, pois pensamos no melhor cenário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Âncora:** o primeiro número dito contamina os demais. No Planning Poker, a revelação simultânea evita isso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir esforço e duração:** 10 dias de trabalho não são "10 dias de calendário".',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Estimar sem quem vai executar.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pressão para "encurtar a estimativa":** o trabalho não diminui; apenas o risco aumenta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer testes, documentação, treinamento e correções** nas estimativas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Estimativas não são promessas.** Uma estimativa vira um compromisso apenas quando é acompanhada de escopo, recursos e premissas acordados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe estimou em **2 dias** a migração de uma planilha crítica para o novo sistema. O **P** (pessimista), que ninguém pediu, seria de 10 dias, pois dependia de um fornecedor para exportar os dados. Sem esse valor, o prazo foi prometido com base em 2 dias e estourou. Ao pedir os três pontos, o risco do fornecedor apareceu **antes**, e o cronograma incluiu uma data de entrega do fornecedor como marco de controle.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a distribuição das estimativas e a lei de Hofstadter',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Durações de tarefas costumam seguir uma distribuição **assimétrica** (mais longa à direita): existe um limite inferior (não se faz em menos de X), mas não há um superior (tudo pode dar errado). O PERT usa a **distribuição beta** para aproximar isso. A **Lei de Hofstadter** brinca: "tudo demora mais do que o esperado, mesmo quando se leva em conta a Lei de Hofstadter". Por isso, métodos modernos recomendam usar **dados históricos** (velocidade da equipe, tempo de ciclo, histórico de projetos) em vez de intuição, e **previsões probabilísticas** (simulação de Monte Carlo) que respondem "qual a chance de entregar até a data X?".',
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
                ['Técnicas', 'analógica, paramétrica, ascendente, três pontos, Planning Poker'],
                ['PERT', 'E = (O + 4M + P) / 6; DP = (P − O) / 6'],
                ['Soma de incertezas', 'somam-se as variâncias'],
                ['Faixa de confiança', 'E ± 2·DP ≈ 95%'],
                ['Reservas', 'de contingência e gerencial'],
                ['Esforço x duração', 'depende da disponibilidade'],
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
                ['Qual a fórmula da estimativa PERT?', '(O + 4·M + P) / 6'],
                ['Por que pedir três valores?', 'para expor a incerteza e os riscos'],
                ['Como se calcula o desvio-padrão do PERT?', '(P − O) / 6'],
                [
                  'Qual a diferença entre esforço e duração?',
                  'esforço é o trabalho em horas; duração é o tempo no calendário',
                ],
                [
                  'Por que usar cartas reveladas ao mesmo tempo no Planning Poker?',
                  'para evitar a influência da âncora',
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
                'Próxima aula: **Controle por valor agregado (EVM)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
