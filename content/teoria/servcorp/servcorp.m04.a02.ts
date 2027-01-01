import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m04.a02',
  resumo:
    'Incidentes, problemas e RCA: incidente versus problema, registro, classificação, prioridade, impacto e urgência, incidente maior, comandante, canal de crise, comunicação, contorno, diagnóstico, encerramento, pós-incidente, 5 porquês, linha do tempo, Ishikawa, post-mortem sem culpa, erros conhecidos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Restaurar primeiro, entender depois',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Incidente** é uma **interrupção ou degradação** de um serviço; o objetivo é **restaurar o serviço o mais rápido possível** (aceita-se um **contorno**). **Problema** é a **causa raiz** de um ou mais incidentes; o objetivo é **encontrá-la e eliminá-la** para que não se repita. Confundir os dois é comum: **apagar o incêndio** (incidente) não é o mesmo que **corrigir a fiação** (problema).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **vazamento** na cozinha: **fechar o registro** é o incidente resolvido (contorno rápido); **descobrir por que o cano estourou** e trocá-lo é o problema. Se você só fecha o registro e nunca investiga, o vazamento volta, e da próxima vez pode ser durante a madrugada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Objetivo', 'Exemplo'],
              linhas: [
                [
                  'Incidente',
                  'restaurar o serviço',
                  'reiniciar o serviço, trocar para o servidor reserva',
                ],
                [
                  'Problema',
                  'eliminar a causa raiz',
                  'corrigir o bug, ampliar capacidade, ajustar processo',
                ],
                [
                  'Erro conhecido',
                  'causa conhecida com contorno documentado',
                  '"se ocorrer X, aplicar o passo Y"',
                ],
                ['Mudança', 'implementar a correção', 'aprovação, janela e reversão'],
                ['Requisição', 'pedido de serviço, não é falha', 'novo acesso, novo equipamento'],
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
          titulo: 'O ciclo do incidente',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Detectar e registrar',
                  texto:
                    'Por monitoramento ou chamado; registrar com dados úteis (quem, o quê, quando).',
                },
                {
                  titulo: 'Classificar e priorizar',
                  texto:
                    'Pelo **impacto** (quantos e quão críticos) e **urgência** (quão rápido precisa).',
                },
                {
                  titulo: 'Se for grave, declarar incidente maior',
                  texto: 'Comandante, canal de crise, papéis e comunicação regular.',
                },
                {
                  titulo: 'Diagnosticar e restaurar',
                  texto: 'Hipóteses, verificação de mudanças recentes, contorno.',
                },
                {
                  titulo: 'Comunicar',
                  texto: 'O que ocorre, quem é afetado, previsão, próxima atualização.',
                },
                {
                  titulo: 'Encerrar',
                  texto: 'Serviço normal, confirmado com o usuário ou monitor.',
                },
                {
                  titulo: 'Pós-incidente',
                  texto: 'Revisão, lições aprendidas e abertura de problema, se necessário.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prioridade', 'Quando', 'Resposta típica'],
              linhas: [
                [
                  'P1 (crítica)',
                  'serviço essencial fora, muitos afetados',
                  'imediata, 24x7, incidente maior',
                ],
                [
                  'P2 (alta)',
                  'degradação importante ou grupo crítico afetado',
                  'rápida, horário prioritário',
                ],
                ['P3 (média)', 'impacto limitado, contorno existe', 'dentro do SLA padrão'],
                ['P4 (baixa)', 'inconveniência', 'planejada'],
              ],
            },
          ],
        },
        {
          titulo: 'Comunicação em incidentes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em crises, **a comunicação é parte da solução**. Uma boa mensagem diz: **o que está acontecendo**, **quem é afetado**, **o que estamos fazendo**, **previsão** (se houver; senão, "sem previsão ainda") e **quando haverá a próxima atualização**. Combine uma **frequência** (por exemplo, a cada 30 minutos) e cumpra, **mesmo sem novidades**. Evite **suposições** e **culpados** nas mensagens.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '[ATUALIZAÇÃO 2 - 10:45]  (exemplo FICTÍCIO)\nSituação: o sistema de pedidos está lento para usuários de todas as unidades desde 09:50.\nImpacto: emissão de pedidos com atraso de 1 a 3 minutos; sem perda de dados identificada.\nAção em andamento: equipe de banco de dados investigando consultas em excesso; reserva em preparação.\nContorno: usar o formulário offline para pedidos urgentes (instruções no portal).\nPróxima atualização: 11:15 ou antes, se houver novidades.',
              legenda:
                'Modelo de **mensagem objetiva**, com horário de próxima atualização. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'RCA: análise de causa raiz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **RCA** busca **por que** o incidente ocorreu e o que **permitiu** que ocorresse, para tratar a **causa sistêmica** e não apenas a imediata. Técnicas: **5 Porquês** (perguntar "por quê?" até a causa sistêmica), **linha do tempo** dos eventos, **diagrama de causa e efeito (Ishikawa)** por categorias (pessoas, processos, tecnologia, ambiente, fornecedores) e **análise de mudanças** recentes. A cultura **"sem culpa"** (*blameless*) foca em **falhas de sistema e processo**, não em **culpar pessoas**: só assim elas relatam com honestidade.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Porquê', 'Resposta (exemplo fictício)'],
              linhas: [
                ['1. Por que o serviço parou?', 'o disco do banco encheu'],
                ['2. Por que o disco encheu?', 'os logs cresceram sem rotação'],
                [
                  '3. Por que não havia rotação?',
                  'a configuração não fazia parte do padrão de instalação',
                ],
                ['4. Por que o alerta não avisou a tempo?', 'o limite era 98% e sem tendência'],
                ['5. Por que ninguém revisou isso?', 'não há revisão periódica de monitoramento'],
                ['Ação sistêmica', 'padrão de instalação, alerta preditivo e revisão trimestral'],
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
          titulo: 'Roteiro: conduzir um incidente maior',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Declare e nomeie o comandante',
                  texto: 'Uma pessoa coordena; outras investigam.',
                },
                {
                  titulo: 'Abra o canal único de crise',
                  texto: 'Ponte/sala de chat com registro.',
                },
                {
                  titulo: 'Distribua papéis',
                  texto: 'Investigação, comunicação, escriba (linha do tempo).',
                },
                {
                  titulo: 'Restaure primeiro',
                  texto: 'Contorno ou reversão de mudança antes de "caçar a causa".',
                },
                {
                  titulo: 'Comunique no ritmo combinado',
                  texto: 'Mesmo quando não houver novidades.',
                },
                {
                  titulo: 'Confirme a recuperação',
                  texto: 'Monitoramento e usuários-chave validam.',
                },
                {
                  titulo: 'Encerre e agende a revisão',
                  texto: 'Em poucos dias, com os envolvidos.',
                },
                {
                  titulo: 'Abra o problema e acompanhe as ações',
                  texto: 'Com responsáveis e prazos.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Linha do tempo (simulada)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Linha do tempo FICTÍCIA do incidente "pedidos lentos":\n  09:48  Mudança: nova versão do módulo de relatórios implantada.\n  09:50  Lentidão percebida em todas as unidades.\n  09:56  Chamados começam a chegar; monitoramento alerta aviso.\n  10:05  Incidente maior declarado (P1). Comandante: Ana. Canal aberto.\n  10:18  Hipótese: consulta do novo módulo consome o banco.\n  10:27  Reversão da mudança aprovada pelo comandante.\n  10:41  Desempenho normalizado; usuários-chave confirmam.\n  11:10  Incidente encerrado. Problema aberto: testar carga antes de implantar.\n\nObservações: o intervalo entre mudança e sintoma (2 min) apontou a causa provável.',
              legenda:
                'A **linha do tempo** ajuda a ver correlações (mudança → sintoma) e a medir **tempo de detecção e de restauração**.',
            },
          ],
        },
        {
          titulo: 'Revisão pós-incidente: o que registrar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Conteúdo'],
              linhas: [
                ['Resumo e impacto', 'o que ocorreu, quanto durou, quem foi afetado'],
                ['Linha do tempo', 'fatos com horários'],
                ['Causa(s) raiz e fatores contribuintes', 'técnicos e de processo'],
                ['O que funcionou bem', 'mantém-se'],
                ['O que não funcionou', 'melhora-se'],
                ['Ações corretivas e preventivas', 'dono e prazo'],
                ['Lições e atualização de documentação', 'runbooks e alertas'],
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
                'Quem sabe **separar incidente de problema**, **comunicar com clareza** e **conduzir uma RCA sem buscar culpados** é visto como **liderança operacional**, mesmo sem cargo de gestão. Essas habilidades são valorizadas em **service desk, infraestrutura, SRE e segurança**.',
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
              texto: '**Investigar demais antes de restaurar** (ou nunca investigar depois).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Vários canais de comunicação desencontrados.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem comandante:** todos mexem em tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudanças "de emergência" sem registro** durante a crise.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**RCA superficial** ("erro humano") sem tratar o sistema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cultura de culpa:** as pessoas escondem erros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ações corretivas sem dono e prazo** (nunca acontecem).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Durante a crise, registre o que alterar.** Mudanças rápidas sem registro criam o próximo incidente. Reversões e correções emergenciais devem ser **anotadas na linha do tempo** e **revisadas depois**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um incidente foi atribuído a "erro do operador que reiniciou o servidor". Na RCA "sem culpa", viu-se que **o runbook estava desatualizado**, **o alerta era ambíguo** e **não havia ambiente de teste**. Corrigiram **documentação, alerta e treinamento**, e criaram um **ambiente de ensaio**. **Trocar o operador** não teria evitado a repetição; **mudar o sistema**, sim.',
            },
          ],
        },
        {
          titulo: 'Por dentro: severidade, SLAs e erros conhecidos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **prioridade** combina **impacto** e **urgência** (matriz), e a **severidade** é frequentemente definida por **impacto no negócio** (financeiro, regulatório, reputacional). Os **SLAs** têm metas de **resposta** e de **resolução**, com **relógios** que pausam em situações acordadas (aguardando o usuário). O **banco de erros conhecidos** liga sintomas a contornos e acelera o atendimento. **Gestão de problemas** pode ser **reativa** (após incidentes) ou **proativa** (análise de tendências: "50 chamados de lentidão nas segundas"). **Métricas** úteis: **MTTD**, **MTTR**, **reincidência**, **% de incidentes com problema associado**. Em ITIL 4, estes temas aparecem como práticas de **gerenciamento de incidentes**, **de problemas** e **de mudanças**. Ferramentas de **ITSM** ligam incidentes, problemas, mudanças e itens de configuração (CMDB). Adapte o vocabulário à sua organização.',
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
                ['Incidente x problema', 'restaurar x eliminar a causa'],
                ['Prioridade', 'impacto × urgência'],
                ['Incidente maior', 'comandante, canal, comunicação regular'],
                ['RCA', '5 porquês, linha do tempo, Ishikawa'],
                ['Sem culpa', 'falha de sistema, não de pessoa'],
                ['Pós-incidente', 'ações com dono e prazo'],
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
                  'Qual a diferença entre incidente e problema?',
                  'incidente é a interrupção a restaurar; problema é a causa raiz a eliminar',
                ],
                ['De que se compõe a prioridade?', 'do impacto e da urgência'],
                [
                  'Para que serve um comandante de incidente?',
                  'coordenar a resposta e evitar que todos mexam em tudo',
                ],
                [
                  'O que são os 5 porquês?',
                  'uma técnica de perguntar "por quê" repetidamente até chegar à causa sistêmica',
                ],
                [
                  'Por que adotar a cultura sem culpa?',
                  'para que as pessoas relatem com honestidade e o sistema melhore',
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
                'Próxima aula: **Gestão de mudanças e CMDB**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
