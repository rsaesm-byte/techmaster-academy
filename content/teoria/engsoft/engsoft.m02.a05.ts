import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engsoft.m02.a05',
  resumo:
    'Estimativas e riscos: por que estimar é difícil, pontos de história, planning poker, estimativa por analogia e por três pontos, cone da incerteza, buffers, registro de riscos (probabilidade e impacto), mitigação, contingência e comunicação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Prever o que ainda não existe',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Estimar** é dizer, antes de fazer, quanto esforço ou tempo um trabalho deve levar. Em software, é especialmente difícil porque cada projeto é **único**, os requisitos mudam e há muita **incerteza** no começo. Uma estimativa não é uma promessa: é uma **previsão com faixa de erro**. O objetivo é apoiar decisões (vale a pena? cabe no prazo?), e não criar uma data a ser cobrada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Estimar um projeto é como **prever o tempo de uma viagem a um lugar nunca visitado**: pelo mapa, 3 horas; mas há trânsito, obras e uma parada para o café. Quanto mais perto do destino, mais precisa fica a previsão.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                ['Esforço', 'quanto trabalho (horas-pessoa)'],
                ['Duração', 'quanto tempo no calendário (depende de pessoas e interrupções)'],
                ['Incerteza', 'o quanto a estimativa pode errar'],
                ['Risco', 'evento incerto que, se ocorrer, afeta o projeto'],
                ['Capacidade', 'quanto o time consegue entregar por ciclo'],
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
          titulo: 'Técnicas de estimativa',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Como funciona', 'Quando usar'],
              linhas: [
                [
                  'Por analogia',
                  'compara com trabalhos parecidos já feitos',
                  'quando há histórico',
                ],
                [
                  'Pontos de história',
                  'estima o tamanho **relativo** (Fibonacci: 1, 2, 3, 5, 8, 13...)',
                  'times ágeis',
                ],
                [
                  'Planning Poker',
                  'cada um vota sem ver os outros; discutem as divergências',
                  'alinhar o entendimento do time',
                ],
                [
                  'Três pontos (PERT)',
                  'otimista (O), mais provável (M), pessimista (P): E = (O + 4M + P) / 6',
                  'tarefas com incerteza',
                ],
                ['Tamanhos de camiseta', 'P, M, G, GG', 'estimativa rápida de muitos itens'],
                ['Decomposição (WBS)', 'quebra em partes menores e soma', 'projetos grandes'],
              ],
              legenda:
                'Estimar o **tamanho relativo** (esse item é duas vezes maior que aquele) é mais confiável do que prever horas absolutas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def estimativa_pert(otimista, provavel, pessimista):\n    esperado = (otimista + 4 * provavel + pessimista) / 6\n    desvio = (pessimista - otimista) / 6\n    return round(esperado, 1), round(desvio, 1)\n\nprint(estimativa_pert(3, 5, 12))    # (5.8, 1.5): 5,8 dias, com margem de cerca de ±1,5',
              legenda:
                'A fórmula pondera o caso mais provável e puxa a média para o lado do pessimista, refletindo que atrasos costumam ser maiores que adiantamentos.',
            },
          ],
        },
        {
          titulo: 'O cone da incerteza',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fase do projeto', 'Variação típica da estimativa'],
              linhas: [
                ['só a ideia inicial', 'de 4 vezes menos a 4 vezes mais'],
                ['requisitos definidos', 'cerca de 2 vezes menos a 1,5 vezes mais'],
                ['projeto e protótipo', '±25%'],
                ['no meio da construção', '±10%'],
              ],
              legenda:
                'A incerteza só diminui **à medida que se aprende**. Estimativas precisas no início são ilusão.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Ao dar um número, informe uma **faixa** e as **premissas**: "entre 6 e 9 semanas, supondo acesso ao ambiente de testes desde o início".',
            },
          ],
        },
        {
          titulo: 'Gestão de riscos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que fazer'],
              linhas: [
                ['Identificar', 'listar o que pode dar errado ou surpreender'],
                ['Analisar', 'probabilidade x impacto (1 a 5), gerando um nível'],
                ['Responder', 'evitar, mitigar, transferir ou aceitar'],
                ['Monitorar', 'acompanhar, atualizar e registrar novos riscos'],
                ['Comunicar', 'manter as partes interessadas informadas'],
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
          titulo: 'Registro de riscos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Risco', 'Prob.', 'Impacto', 'Nível', 'Resposta', 'Responsável'],
              linhas: [
                [
                  'pessoa-chave sair do projeto',
                  '3',
                  '5',
                  '15',
                  'mitigar: documentar e dividir o conhecimento',
                  'gerente',
                ],
                [
                  'integração com o sistema legado mais complexa que o previsto',
                  '4',
                  '4',
                  '16',
                  'mitigar: protótipo na primeira sprint',
                  'líder técnico',
                ],
                [
                  'mudança de requisitos pelo cliente',
                  '4',
                  '3',
                  '12',
                  'aceitar com controle: backlog priorizado e reserva de 15%',
                  'PO',
                ],
                [
                  'servidor de homologação indisponível',
                  '2',
                  '3',
                  '6',
                  'transferir: contratar ambiente em nuvem',
                  'TI',
                ],
                [
                  'vazamento de dados pessoais',
                  '2',
                  '5',
                  '10',
                  'evitar: criptografia, acessos mínimos e revisão de segurança',
                  'segurança',
                ],
              ],
              legenda: 'Nível = probabilidade x impacto. Atenção primeiro ao que tem nível alto.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Resposta', 'Significado', 'Exemplo'],
              linhas: [
                [
                  'Evitar',
                  'mudar o plano para o risco não existir',
                  'trocar a tecnologia nova por uma conhecida',
                ],
                ['Mitigar', 'reduzir a probabilidade ou o impacto', 'fazer um protótipo cedo'],
                ['Transferir', 'passar o risco a outro', 'seguro, contrato com multa, fornecedor'],
                [
                  'Aceitar',
                  'assumir e ter um plano de contingência',
                  'reserva de tempo e dinheiro',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Como dar uma estimativa responsável',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Entenda o que se pede', texto: 'Qual o escopo? O que está fora?' },
                {
                  titulo: 'Quebre em partes',
                  texto: 'Estimar itens menores é mais preciso do que um bloco enorme.',
                },
                {
                  titulo: 'Use dados históricos',
                  texto: 'Quanto trabalhos parecidos levaram de fato?',
                },
                {
                  titulo: 'Informe faixa e premissas',
                  texto: 'Evite um número "seco" sem condições.',
                },
                {
                  titulo: 'Reestime com frequência',
                  texto: 'A cada ciclo, com o que foi aprendido.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em vez de "vai ficar pronto em 30 de março", diga: "com 80% de confiança, entre 15 e 30 de março, desde que a integração com o sistema X seja aprovada até o dia 5".',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Pedidos de estimativa chegam cedo na carreira, às vezes em uma conversa de corredor: "quanto tempo para automatizar isso?". Responder com uma faixa, as premissas e o que **ainda não se sabe** protege você e ajuda quem decide. E, ao liderar ou participar de uma atividade, manter uma lista simples de riscos (mesmo em uma planilha) com probabilidade, impacto e ação transforma "surpresas desagradáveis" em itens que já tinham um plano.',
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
                '**Tratar a estimativa como promessa** e punir o erro: as pessoas passam a esconder problemas e inflar números.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Otimismo sistemático** (viés do planejamento): esquecer interrupções, revisões, testes, reuniões e imprevistos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estimar sozinho** o que o time executa: as visões diferentes enriquecem a estimativa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Âncora:** o primeiro número dito domina a conversa. Use votação simultânea (Planning Poker).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Lista de riscos que ninguém revisita:** vira um documento morto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Somar estimativas sem considerar dependências** e a capacidade real das pessoas (nem todo dia é de programação).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Lei de Hofstadter:** "vai levar mais tempo do que você espera, mesmo levando em conta a Lei de Hofstadter". Inclua reservas de contingência e comunique-as.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um analista estimou "uma semana" para migrar um script de relatórios. Ao quebrar em itens, apareceram atividades esquecidas: levantar as regras que só estavam na cabeça do autor original, preparar dados de teste, validar com o usuário e documentar. A estimativa passou para três semanas. A conversa foi desconfortável, mas evitou três semanas de cobrança por um prazo que nunca seria cumprido. Estimar bem é, em boa parte, **enxergar o trabalho invisível**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que somos otimistas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A psicologia aponta o **viés do planejamento**: tendemos a imaginar o melhor cenário, ignorando o que costuma dar errado, mesmo quando já passamos por isso antes. Um antídoto é a **visão externa** (*reference class forecasting*): em vez de perguntar "quanto vai levar o **nosso** projeto?", perguntar "quanto levaram projetos **parecidos**?". Outro é a **pré-mortem**: antes de começar, o time imagina que o projeto fracassou e lista as razões. Isso revela riscos que, no entusiasmo do início, ninguém queria mencionar.',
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
                ['Estimativa', 'previsão com faixa, não promessa'],
                ['Relativa', 'tamanho entre itens (pontos)'],
                ['PERT', '(O + 4M + P) / 6'],
                ['Cone da incerteza', 'diminui com o aprendizado'],
                ['Risco', 'probabilidade x impacto'],
                ['Respostas', 'evitar, mitigar, transferir, aceitar'],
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
                ['Por que dar faixa em vez de um número?', 'porque a estimativa tem incerteza'],
                [
                  'O que é planning poker?',
                  'votação simultânea para alinhar o entendimento do time',
                ],
                ['Como se calcula o nível de um risco?', 'probabilidade multiplicada pelo impacto'],
                ['O que significa mitigar um risco?', 'reduzir a probabilidade ou o impacto'],
                [
                  'Qual o antídoto do otimismo?',
                  'usar dados de projetos parecidos e fazer um pré-mortem',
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
                'Você concluiu a teoria de **Engenharia de Software**.',
                'Pratique escrevendo histórias com critérios de aceitação, um diagrama de classes e um registro de riscos para um projeto seu.',
                'Próximos passos naturais: **GitHub**, **Java** e **C#**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
