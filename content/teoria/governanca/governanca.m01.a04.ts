import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'governanca.m01.a04',
  resumo:
    'Gestão de riscos: ameaça, vulnerabilidade, ativo, impacto, probabilidade, risco inerente e residual, matriz de riscos, apetite ao risco, tratamento (mitigar, transferir, evitar, aceitar), registro de riscos, indicadores e continuidade de negócios.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Risco é incerteza com consequência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Risco** é o **efeito da incerteza sobre os objetivos**: algo que **pode** acontecer e, se acontecer, afeta o que queremos alcançar. Não é "algo ruim que já ocorreu" (isso é incidente ou problema). Gerir riscos é **antecipar**, **avaliar** e **decidir** o que fazer **antes** de o evento ocorrer, gastando proporcionalmente ao que está em jogo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como **atravessar uma rua**: você avalia a chance de ser atropelado (probabilidade) e o dano (impacto). Em uma rua parada, olha e atravessa; em uma avenida movimentada, usa a passarela. Tratar riscos é escolher a **proteção proporcional**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado', 'Exemplo'],
              linhas: [
                ['Ativo', 'o que tem valor', 'banco de dados de clientes'],
                ['Ameaça', 'causa potencial de dano', 'ransomware, incêndio, erro humano'],
                ['Vulnerabilidade', 'fraqueza que a ameaça explora', 'sistema sem atualização'],
                ['Probabilidade', 'chance de ocorrer', 'provável, rara'],
                ['Impacto', 'consequência se ocorrer', 'parada de 2 dias, multa'],
                [
                  'Risco',
                  'combinação de probabilidade e impacto',
                  'chance de parar por ransomware',
                ],
              ],
              legenda:
                'Risco = **ameaça** explorando **vulnerabilidade** de um **ativo**, com **probabilidade** e **impacto**.',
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
          titulo: 'Avaliando: probabilidade × impacto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Probabilidade', 'Impacto'],
              linhas: [
                ['1 - Muito baixo', 'rara (menos de 1 vez em 5 anos)', 'sem efeito perceptível'],
                ['2 - Baixo', 'improvável (1 vez em 2 a 5 anos)', 'pequeno retrabalho'],
                ['3 - Médio', 'possível (1 vez por ano)', 'atraso de dias, custo moderado'],
                ['4 - Alto', 'provável (várias vezes por ano)', 'parada de serviço crítico'],
                [
                  '5 - Muito alto',
                  'quase certa (mensal ou mais)',
                  'dano grave: perdas financeiras, legais ou à vida',
                ],
              ],
              legenda:
                'Cada organização define suas **escalas**; o importante é serem claras e consistentes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Pontuação do risco = Probabilidade × Impacto   (1 a 25)\n\n            IMPACTO →     1     2     3     4     5\nPROBAB. 5 (quase certa)   5    10    15    20    25\n        4 (provável)      4     8    12    16    20\n        3 (possível)      3     6     9    12    15\n        2 (improvável)    2     4     6     8    10\n        1 (rara)          1     2     3     4     5\n\nFaixas (exemplo): 1-4 BAIXO | 5-9 MÉDIO | 10-16 ALTO | 20-25 CRÍTICO',
              legenda:
                'A **matriz de riscos** é a visão que ajuda a decidir **o que tratar primeiro**.',
            },
          ],
        },
        {
          titulo: 'Inerente e residual',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Definição'],
              linhas: [
                ['Risco inerente', 'sem nenhum controle'],
                ['Risco residual', 'o que **sobra** depois dos controles'],
                [
                  'Apetite ao risco',
                  'nível que a organização está disposta a aceitar para buscar objetivos',
                ],
                ['Tolerância', 'desvio aceitável em torno do apetite'],
              ],
              legenda: 'Se o residual ainda está **acima do apetite**, é preciso tratar mais.',
            },
          ],
        },
        {
          titulo: 'Opções de tratamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Opção', 'O que é', 'Exemplo'],
              linhas: [
                [
                  'Mitigar (reduzir)',
                  'diminuir probabilidade ou impacto',
                  'aplicar atualizações, MFA, backup testado',
                ],
                [
                  'Transferir (compartilhar)',
                  'dividir o risco com terceiros',
                  'seguro cibernético, contrato com provedor',
                ],
                [
                  'Evitar (eliminar)',
                  'deixar de fazer a atividade',
                  'desativar um sistema obsoleto exposto',
                ],
                [
                  'Aceitar',
                  'assumir conscientemente, com aprovação',
                  'risco baixo, custo do controle maior que a perda',
                ],
              ],
              legenda:
                'Aceitar **não é ignorar**: exige decisão explícita, responsável e revisão periódica.',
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
          titulo: 'Processo de gestão de riscos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Estabeleça contexto e critérios', texto: 'Escopo, escalas, apetite.' },
                {
                  titulo: 'Identifique riscos',
                  texto:
                    'Ativos, ameaças, vulnerabilidades; entrevistas, incidentes passados, auditorias.',
                },
                { titulo: 'Analise', texto: 'Atribua probabilidade e impacto.' },
                { titulo: 'Avalie', texto: 'Compare com o apetite e priorize.' },
                { titulo: 'Trate', texto: 'Escolha opção, responsável, prazo e custo.' },
                {
                  titulo: 'Monitore e revise',
                  texto: 'Indicadores; revisão periódica e após mudanças.',
                },
                { titulo: 'Comunique', texto: 'Informe a gestão e as partes afetadas.' },
              ],
            },
          ],
        },
        {
          titulo: 'Registro de riscos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'ID  | Risco                              | P | I | Pont. | Tratamento                         | Resp.   | Prazo | Residual\nR01 | Perda de dados por falha de backup | 3 | 5 | 15    | Mitigar: teste mensal de restauração| Infra   | 30/03 | 6 (médio)\nR02 | Acesso indevido a contas privilegiadas | 3 | 4 | 12 | Mitigar: MFA + revisão trimestral   | Segur.  | 15/04 | 4 (baixo)\nR03 | Fornecedor único de link de internet | 2 | 4 | 8  | Transferir: segundo link + SLA     | Redes   | 30/06 | 4 (baixo)\nR04 | Sistema legado sem suporte         | 4 | 3 | 12    | Evitar: migrar em 2 fases          | Sistemas| 31/12 | 3 (baixo)',
              legenda:
                'O registro (exemplo fictício) é um documento **vivo**: revise-o sempre que algo mudar.',
            },
          ],
        },
        {
          titulo: 'Continuidade de negócios e recuperação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Pergunta', 'Exemplo'],
              linhas: [
                [
                  'BIA (análise de impacto no negócio)',
                  'que processos são críticos e o que perdemos se pararem?',
                  'faturamento não pode parar mais de 4 h',
                ],
                ['RTO', 'em quanto tempo precisamos **restaurar**?', '4 horas'],
                ['RPO', 'quanto de **dados** podemos perder (janela entre backups)?', '15 minutos'],
                [
                  'Plano de continuidade (PCN)',
                  'como operar durante a crise?',
                  'contingência manual',
                ],
                [
                  'Plano de recuperação de desastres (DRP)',
                  'como voltar a TI ao normal?',
                  'restaurar no ambiente alternativo',
                ],
              ],
              legenda:
                'RTO e RPO guiam o desenho de backup e redundância e o **custo**: quanto menores, mais caro.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Riscos aparecem no dia a dia: um servidor sem backup, um acesso sem revisão, um fornecedor único, uma licença vencendo. Profissionais que **descrevem o risco com clareza** ("se X acontecer, perdemos Y, e a chance é Z"), propõem **opções com custo** e deixam a decisão com quem tem **autoridade** são vistos como parceiros do negócio, e não apenas como "quem pede dinheiro".',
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
                '**Escalas vagas** ("alto", "baixo") sem critério: cada pessoa pontua de um jeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Registro de riscos feito uma vez e esquecido.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Avaliar só ameaças técnicas** e ignorar pessoas, fornecedores, processos e legal.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Risco sem dono:** sem responsável, nada acontece.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Tratamento sem prazo e sem custo.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir risco com incidente:** risco é futuro e incerto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aceitar sem aprovação formal** quem tem autoridade para isso.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**A matriz tem limites:** multiplicar escalas ordinais (1 a 5) dá uma **ordem de prioridade**, não um valor financeiro. Riscos de impacto catastrófico e baixa chance podem merecer atenção especial, mesmo com pontuação média.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe descobriu que o **único funcionário que sabia restaurar o sistema de faturamento** estava de férias no mês de fechamento. A probabilidade era "possível" (3) e o impacto "alto" (4): pontuação 12, **risco alto**. O tratamento foi **mitigar**: documentar o procedimento passo a passo e treinar uma segunda pessoa. O custo foi de algumas horas, e o risco residual caiu para 4. Muitos riscos se resolvem com **conhecimento compartilhado**, sem comprar nada.',
            },
          ],
        },
        {
          titulo: 'Por dentro: normas e modelos quantitativos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **ISO 31000** define princípios e processo gerais de gestão de riscos; a **ISO 27005** aplica à segurança da informação; o **COSO ERM** é muito usado em riscos corporativos; o **NIST RMF** e o **NIST SP 800-30** detalham a avaliação. Há abordagens **qualitativas** (matriz), **semiquantitativas** e **quantitativas**: no modelo clássico, a **expectativa de perda anual (ALE)** é a **perda esperada por ocorrência (SLE)** multiplicada pela **taxa anual de ocorrência (ARO)**. Se um incidente custa R$ 100 mil e ocorre uma vez a cada 5 anos (ARO = 0,2), o ALE é R$ 20 mil por ano: um controle que custa R$ 5 mil por ano e elimina o risco compensa; um que custa R$ 50 mil, não. O modelo **FAIR** estrutura esse raciocínio de forma mais completa. Números vêm de estimativas, e por isso carregam incerteza.',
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
                ['Risco', 'probabilidade × impacto, sobre objetivos'],
                ['Matriz', 'prioriza o que tratar primeiro'],
                ['Inerente x residual', 'antes e depois dos controles'],
                ['Tratamento', 'mitigar, transferir, evitar, aceitar'],
                ['RTO e RPO', 'tempo e dados aceitáveis de perda'],
                ['Registro', 'vivo, com dono e prazo'],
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
                  'Como se calcula a pontuação na matriz?',
                  'probabilidade multiplicada pelo impacto',
                ],
                ['O que é risco residual?', 'o risco que permanece após os controles'],
                ['Quais as quatro opções de tratamento?', 'mitigar, transferir, evitar e aceitar'],
                ['O que é RPO?', 'a quantidade máxima de dados que se aceita perder, em tempo'],
                [
                  'Por que todo risco precisa de um responsável?',
                  'sem dono, o tratamento não é executado nem acompanhado',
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
                'Próxima aula: **SLA, indicadores e melhoria contínua**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
