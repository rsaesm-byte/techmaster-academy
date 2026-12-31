import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'so.m01.a02',
  resumo:
    'Escalonamento de CPU: objetivos, FCFS, SJF, prioridades, Round Robin, filas multinível, métricas (tempo de espera, retorno, resposta), inanição, envelhecimento e como Windows e Linux decidem.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quem usa a CPU agora?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há sempre mais processos prontos do que núcleos de CPU. O **escalonador** (*scheduler*) é a parte do SO que decide **qual processo executa agora e por quanto tempo**. Uma boa decisão deixa o sistema **rápido, justo e responsivo**; uma ruim deixa a máquina lenta ou faz um processo esperar para sempre.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **caixa de supermercado** decidindo a ordem de atendimento: quem chegou primeiro, quem leva só um item, quem é idoso com prioridade? Cada regra favorece um tipo de cliente e prejudica outro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Significa', 'Queremos'],
              linhas: [
                ['Uso da CPU', '% do tempo em trabalho útil', 'alto'],
                ['Vazão (throughput)', 'processos concluídos por segundo', 'alta'],
                ['Tempo de retorno', 'da chegada ao fim', 'baixo'],
                ['Tempo de espera', 'soma do tempo na fila de prontos', 'baixo'],
                [
                  'Tempo de resposta',
                  'da chegada à primeira reação',
                  'baixo (importante para interatividade)',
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
          titulo: 'Algoritmos clássicos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Algoritmo', 'Regra', 'Vantagem', 'Problema'],
              linhas: [
                [
                  'FCFS (ordem de chegada)',
                  'o primeiro a chegar executa até o fim',
                  'simples e justo na ordem',
                  'efeito comboio: um processo longo atrasa todos',
                ],
                [
                  'SJF (menor tarefa primeiro)',
                  'executa o mais curto',
                  'menor espera média',
                  'precisa prever a duração; os longos podem esperar para sempre',
                ],
                [
                  'Prioridade',
                  'executa o de maior prioridade',
                  'atende o que importa',
                  'inanição dos de baixa prioridade',
                ],
                [
                  'Round Robin',
                  'cada um recebe uma fatia (quantum) e volta ao fim da fila',
                  'justo e bom para uso interativo',
                  'quantum mal escolhido: curto demais gasta com trocas, longo demais vira FCFS',
                ],
                [
                  'Filas multinível',
                  'várias filas com regras diferentes',
                  'combina objetivos',
                  'mais complexo',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Preemptivo** significa que o SO pode tirar a CPU de um processo no meio; **não preemptivo** só troca quando o processo termina ou se bloqueia. Os sistemas modernos são preemptivos.',
            },
          ],
        },
        {
          titulo: 'Inanição e envelhecimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Inanição** (*starvation*) acontece quando um processo pronto nunca recebe CPU porque outros mais prioritários sempre passam à frente. O remédio é o **envelhecimento** (*aging*): quanto mais tempo um processo espera, mais sua prioridade sobe, até ele ser atendido.',
            },
          ],
        },
        {
          titulo: 'Exemplo numérico: FCFS x SJF',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Processo', 'Duração (ms)'],
              linhas: [
                ['A', '8'],
                ['B', '2'],
                ['C', '4'],
              ],
              legenda: 'Chegam juntos na ordem A, B, C.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Algoritmo', 'Ordem', 'Esperas', 'Espera média'],
              linhas: [
                ['FCFS', 'A, B, C', 'A=0, B=8, C=10', '6 ms'],
                ['SJF', 'B, C, A', 'B=0, C=2, A=6', '2,67 ms'],
              ],
              legenda: 'Executar o mais curto primeiro reduz bastante a espera média.',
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
          titulo: 'Simulando Round Robin',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from collections import deque\n\ndef round_robin(processos, quantum):\n    """processos: lista de (nome, duracao). Devolve a ordem de execução."""\n    fila = deque(processos)\n    tempo, linha = 0, []\n    while fila:\n        nome, resta = fila.popleft()\n        fatia = min(quantum, resta)\n        linha.append((tempo, nome, fatia))\n        tempo += fatia\n        if resta > fatia:\n            fila.append((nome, resta - fatia))     # volta ao fim da fila\n    return linha\n\nfor t, nome, fatia in round_robin([("A", 8), ("B", 2), ("C", 4)], quantum=3):\n    print(f"t={t:2d}  {nome} roda {fatia} ms")',
              legenda:
                'Com quantum 3: A(3), B(2), C(3), A(3), C(1), A(2). Experimente outros valores.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo',
                  texto: 'Interatividade, vazão, ou prazos fixos? Cada um pede uma política.',
                },
                {
                  titulo: 'Escolha o algoritmo',
                  texto: 'Round Robin para uso geral; prioridade para tarefas críticas.',
                },
                {
                  titulo: 'Ajuste o quantum',
                  texto: 'Em geral, alguns milissegundos a dezenas de milissegundos.',
                },
                { titulo: 'Evite a inanição', texto: 'Use envelhecimento.' },
                {
                  titulo: 'Meça',
                  texto: 'Observe espera, resposta e uso de CPU com ferramentas do sistema.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Como Windows e Linux fazem',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sistema', 'Abordagem'],
              linhas: [
                [
                  'Windows',
                  'escalonador preemptivo por **prioridades** (0 a 31), com fatias de tempo e aumento temporário da prioridade para processos interativos',
                ],
                [
                  'Linux',
                  '**CFS** (*Completely Fair Scheduler*) e sucessores: busca dar a cada processo uma fatia justa do tempo, com valores de *nice* (-20 a 19) para ajustar',
                ],
                [
                  'Tempo real',
                  'prioridades fixas e prazos rígidos, usadas em equipamentos industriais e médicos',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'nice -n 10 ./relatorio_pesado.sh     # roda com prioridade menor (mais "educado")\nrenice -n 5 -p 1234                  # muda a prioridade de um processo em execução',
              legenda:
                'No Windows, o Gerenciador de Tarefas permite ajustar a "prioridade" do processo (use com cautela).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando um servidor fica "lento" apesar de a CPU parecer folgada, vale olhar a **fila de execução** (*load average* no Linux, "Processor Queue Length" no Windows): vários processos prontos e poucos núcleos significam espera. Em tarefas agendadas pesadas (backups, relatórios), o ajuste de prioridade e de horário evita que atrapalhem os usuários.',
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
                '**Elevar a prioridade de um processo para "tempo real"** no Windows: pode travar o sistema, pois ele passa à frente até do mouse e do teclado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que lentidão é sempre falta de CPU**: pode ser memória (troca para o disco), disco ou rede.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Quantum mal ajustado** em simulações e provas: lembre que trocas de contexto custam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir tempo de espera com tempo de retorno**: o retorno inclui o tempo de execução; a espera, não.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Inversão de prioridade:** uma tarefa de baixa prioridade segura um recurso de que uma de alta precisa, e uma de prioridade média passa à frente das duas. Famoso caso ocorreu em uma sonda espacial; a solução é a **herança de prioridade**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A TI percebeu que, toda manhã às 8h, as máquinas ficavam lentas: uma tarefa agendada de inventário era disparada no login de todos. Reagendada para o horário de almoço e com prioridade baixa, o problema desapareceu. Foi uma decisão de escalonamento tomada no nível da operação, aplicando o mesmo princípio dos algoritmos: dar a vez ao que é urgente e deixar o pesado para quando houver folga.',
            },
          ],
        },
        {
          titulo: 'Por dentro: quantos núcleos, quantos escalonamentos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em processadores com vários núcleos, o SO mantém, em geral, **uma fila de prontos por núcleo** e redistribui a carga quando uma fica ociosa (*work stealing*). Também tenta manter um processo no mesmo núcleo para aproveitar o cache (*afinidade*). E, em chips com núcleos de desempenho e de eficiência (notebooks modernos), o escalonador decide qual tarefa merece qual tipo de núcleo, equilibrando velocidade e bateria.',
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
                ['Escalonador', 'escolhe quem usa a CPU'],
                ['FCFS', 'simples, efeito comboio'],
                ['SJF', 'menor espera média, exige previsão'],
                ['Round Robin', 'fatias de tempo, bom para interativo'],
                ['Inanição', 'resolve-se com envelhecimento'],
                ['Preemptivo', 'o SO pode tirar a CPU'],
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
                ['O que faz o escalonador?', 'decide qual processo executa e por quanto tempo'],
                [
                  'O que é efeito comboio?',
                  'um processo longo atrasa todos os que vêm depois (FCFS)',
                ],
                ['Para que serve o quantum?', 'tamanho da fatia de tempo no Round Robin'],
                ['O que é inanição?', 'um processo pronto nunca recebe CPU'],
                ['Como combater a inanição?', 'envelhecimento: prioridade sobe com a espera'],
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
                'Próxima aula: **Memória virtual e paginação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
