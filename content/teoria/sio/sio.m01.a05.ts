import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sio.m01.a05',
  resumo:
    'Processos de negócio: o que são, como mapear com fluxogramas (BPMN), identificar gargalos, medir tempos, melhorar e automatizar com responsabilidade, e o papel da TI na melhoria contínua.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Trabalho é uma sequência de passos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **processo de negócio** é uma sequência de atividades que, a partir de uma **entrada**, produz uma **saída de valor** para alguém: um cliente, outra área, a própria empresa. Admitir um funcionário, atender um chamado, emitir uma nota fiscal, liberar um acesso: tudo isso são processos. Sistemas de informação só funcionam bem quando o processo que eles apoiam é **claro, conhecido e bem desenhado**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Todo processo tem: **entrada**, **atividades**, **responsáveis**, **regras de decisão**, **saída** e **cliente** (quem recebe o resultado). Se você não consegue dizer quem é o cliente de um processo, provavelmente ele não deveria existir.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Processo',
                  texto: 'Sequência de atividades que gera um resultado de valor.',
                },
                { termo: 'Fluxograma / BPMN', texto: 'Diagrama que descreve o processo.' },
                { termo: 'Gargalo', texto: 'Etapa que limita a capacidade do conjunto.' },
                { termo: 'SLA', texto: 'Acordo de nível de serviço: prazo e qualidade esperados.' },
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
          titulo: 'Mapeando com símbolos padronizados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Símbolo (fluxograma)', 'Significa'],
              linhas: [
                ['Oval', 'início ou fim'],
                ['Retângulo', 'atividade ou tarefa'],
                ['Losango', 'decisão (sim/não)'],
                ['Seta', 'sequência do fluxo'],
                ['Raias (swimlanes)', 'quem executa cada atividade'],
              ],
              legenda:
                'O **BPMN** (*Business Process Model and Notation*) é o padrão internacional, com eventos, tarefas e portões. As raias deixam claro **quem faz o quê** e onde há passagem de bastão entre áreas.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**Liberação de acesso a um sistema:** colaborador pede → gestor aprova (decisão: aprovou?) → TI cria o acesso → TI avisa o colaborador → fim. Se o gestor não aprova, o fluxo termina e o pedido é fechado com justificativa.',
            },
          ],
        },
        {
          titulo: 'Do "como é" ao "como deveria ser"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Mapear o AS-IS',
                  texto:
                    'Desenhar o processo **como ele realmente acontece**, conversando com quem faz.',
                },
                {
                  titulo: 'Medir',
                  texto: 'Tempos de cada etapa, volume, retrabalho, erros, custo.',
                },
                {
                  titulo: 'Encontrar gargalos e desperdícios',
                  texto: 'Esperas, filas, aprovações desnecessárias, redigitação.',
                },
                {
                  titulo: 'Desenhar o TO-BE',
                  texto: 'Propor o processo melhorado, simples e mensurável.',
                },
                {
                  titulo: 'Implantar e treinar',
                  texto: 'Comunicar, ajustar o sistema e acompanhar.',
                },
                {
                  titulo: 'Melhorar continuamente',
                  texto: 'Medir de novo; o ciclo PDCA nunca para.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Os desperdícios clássicos (Lean)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Desperdício', 'Exemplo em escritório ou TI'],
              linhas: [
                ['Espera', 'chamado parado aguardando aprovação'],
                ['Retrabalho', 'formulário devolvido por falta de um campo'],
                ['Movimentação / transporte', 'documento passa por cinco pessoas sem necessidade'],
                ['Excesso de processamento', 'três aprovações para um item de baixo valor'],
                ['Excesso de informação', 'relatórios que ninguém lê'],
                ['Estoque de trabalho', 'fila de pedidos acumulados'],
                ['Defeitos', 'dados errados que geram correção depois'],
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
          titulo: 'Encontrando o gargalo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Tempo médio de trabalho', 'Tempo de espera antes dela'],
              linhas: [
                ['Abrir pedido', '5 min', '0'],
                ['Aprovação do gestor', '2 min', '2 dias'],
                ['Execução pela TI', '30 min', '1 dia'],
                ['Confirmação ao usuário', '3 min', '4 horas'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Repare: o trabalho efetivo soma **40 minutos**, mas o pedido leva **mais de 3 dias**. O gargalo não está em quem **faz**, está em **esperar a aprovação**. Melhorar a etapa errada (acelerar a execução da TI) não mudaria quase nada.',
            },
          ],
        },
        {
          titulo: 'Teoria das restrições, em uma frase',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A capacidade de um processo é a da sua **etapa mais lenta** (a restrição). Acelerar qualquer outra etapa não aumenta a saída total. O caminho é: **identificar** a restrição, **explorá-la** ao máximo (eliminar paradas), **subordinar** o resto a ela e, só então, **ampliá-la** (mais gente, mais máquinas). Depois, procure a **nova** restrição que surgiu.',
            },
          ],
        },
        {
          titulo: 'Automatizar com critério',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Boa candidata à automação', 'Má candidata'],
              linhas: [
                ['repetitiva e frequente', 'rara e variável'],
                ['regras claras e estáveis', 'regras confusas ou que mudam todo mês'],
                ['alto volume, risco de erro humano', 'exige julgamento e empatia'],
                ['dados digitais e estruturados', 'papel, caligrafia, informação incompleta'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Primeiro simplifique, depois automatize.** Automatizar um processo cheio de etapas inúteis só os torna rápidos e caros de manter. E toda automação precisa de **dono**, **monitoramento** e **plano para quando falhar**.',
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
                '**Desenhar o processo "ideal" sem ver o real.** O processo de verdade tem atalhos e exceções que ninguém documentou. Observe e converse com quem executa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Culpar pessoas em vez de olhar o processo.** Na maioria das falhas recorrentes, o problema é o desenho (sem checagem, sem prazo, sem responsável).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Processo sem dono.** Se ninguém responde pelo resultado, ninguém o melhora.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medir só o tempo de execução** e ignorar o tempo de espera e o de ponta a ponta (o que o cliente sente).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Controles x burocracia.** Aprovações existem para reduzir risco (financeiro, segurança, conformidade). Antes de eliminar uma, entenda **qual risco ela cobre** e se há outra forma de controlá-lo (por exemplo, aprovação só acima de um valor, ou revisão por amostragem).',
            },
          ],
        },
        {
          titulo: 'Por dentro: SLA, OLA e métricas de serviço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na gestão de serviços de TI (por exemplo, a biblioteca **ITIL**), cada tipo de chamado tem um **SLA** com prazos de resposta e de resolução conforme a **prioridade** (impacto e urgência). Entre equipes internas, os acordos chamam-se **OLA**; com fornecedores, **UC**. As métricas típicas são o tempo de primeira resposta, o tempo de resolução, a taxa de resolução no primeiro contato e o percentual de chamados dentro do SLA. Medir bem exige que o fluxo de atendimento esteja **registrado no sistema**, de ponta a ponta, sem canais paralelos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Meça antes e depois: toda melhoria precisa de um número que a comprove.',
                'Envolva quem executa o processo no desenho da melhoria.',
                'Documente de forma simples e mantenha atualizado: um fluxo desatualizado engana.',
              ],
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
                ['Processo', 'entrada, atividades, saída de valor, cliente, dono'],
                ['BPMN / fluxograma', 'oval, retângulo, losango, raias'],
                ['AS-IS / TO-BE', 'como é / como deve ser'],
                ['Gargalo', 'etapa que limita todo o processo'],
                ['Desperdícios Lean', 'espera, retrabalho, excesso, defeitos...'],
                ['Automatizar', 'primeiro simplificar; processo estável e repetitivo'],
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
                ['O que o losango representa?', 'uma decisão'],
                [
                  'Por que acelerar uma etapa que não é o gargalo não adianta?',
                  'a capacidade é a da etapa mais lenta',
                ],
                ['O que é AS-IS?', 'o processo como ele realmente acontece hoje'],
                ['Quando não automatizar?', 'processo instável, confuso ou que exige julgamento'],
                ['O que é um SLA?', 'acordo de prazo e qualidade do serviço'],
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
                'Você concluiu a teoria de **Sistemas de Informação nas Organizações**. Use o vocabulário nas aulas de **Engenharia de Software**, **Suporte** e **Governança**.',
                'Caminhos naturais: **Web (HTML e CSS)**, **Bancos de dados** e **Gestão de projetos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
