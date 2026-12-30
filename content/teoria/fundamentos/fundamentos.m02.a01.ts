import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m02.a01',
  resumo:
    'O sistema operacional é o "gerente" do computador: reparte a CPU e a memória entre os programas, protege um do outro e dá acesso ao hardware. Aqui você entende processos, threads, escalonamento e memória virtual.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que o sistema operacional faz',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sem um sistema operacional (SO), cada programa teria de saber falar com o disco, a placa de rede, o teclado e a tela, e ainda disputaria a CPU com os outros. O SO resolve isso com quatro grandes trabalhos: **gerenciar processos** (quem usa a CPU e quando), **gerenciar a memória** (quem usa quais endereços), **gerenciar arquivos** (organizar o armazenamento) e **gerenciar dispositivos** (drivers).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O SO é uma camada entre os programas e o hardware. Os programas pedem coisas ao SO ("abra este arquivo", "mande estes dados pela rede") e o SO decide se, quando e como atender.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Kernel',
                  texto: 'O núcleo do SO: roda com privilégio máximo e controla o hardware.',
                },
                {
                  termo: 'Processo',
                  texto: 'Um programa em execução, com sua própria memória e recursos.',
                },
                {
                  termo: 'Thread',
                  texto:
                    'Uma linha de execução dentro de um processo; várias threads dividem a mesma memória.',
                },
                {
                  termo: 'Driver',
                  texto: 'Software que ensina o SO a conversar com um dispositivo específico.',
                },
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
          titulo: 'Processos e threads',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **programa** é um arquivo parado no disco. Quando você o abre, o SO cria um **processo**: reserva memória, carrega o código, atribui um número de identificação (**PID**) e o coloca na fila para usar a CPU. Abrir o mesmo programa duas vezes cria dois processos independentes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['', 'Processo', 'Thread'],
              linhas: [
                [
                  'Memória',
                  'própria, isolada dos outros processos',
                  'compartilhada com as outras threads do mesmo processo',
                ],
                ['Custo de criar', 'maior', 'menor'],
                ['Se der erro grave', 'só ele cai (em geral)', 'pode derrubar o processo inteiro'],
                [
                  'Comunicação',
                  'precisa de mecanismos especiais (pipes, rede, memória compartilhada)',
                  'direta, pela memória comum (e por isso exige cuidado)',
                ],
              ],
              legenda: 'Processos isolam; threads cooperam e dividem recursos.',
            },
          ],
        },
        {
          titulo: 'Estados de um processo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significado'],
              linhas: [
                ['Novo', 'sendo criado'],
                ['Pronto', 'tem tudo para rodar e espera a vez da CPU'],
                ['Executando', 'está usando a CPU neste instante'],
                ['Bloqueado (esperando)', 'aguarda algo lento, como disco ou rede'],
                ['Terminado', 'acabou; o SO libera os recursos'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Um processo bloqueado não gasta CPU. É por isso que um programa "esperando a rede" não deixa o computador lento, mas um laço infinito (sempre pronto/executando) deixa.',
            },
          ],
        },
        {
          titulo: 'Escalonamento: dividindo o tempo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com mais processos do que núcleos, o SO usa o **escalonador**: ele dá a cada processo uma fatia de tempo (alguns milissegundos), pausa, guarda o estado e passa para o próximo. Essa troca se chama **troca de contexto**. Como acontece centenas de vezes por segundo, parece que tudo roda ao mesmo tempo.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolher',
                  texto:
                    'O escalonador escolhe um processo pronto, seguindo uma política (por prioridade, por rodízio...).',
                },
                {
                  titulo: 'Executar',
                  texto: 'O processo usa a CPU até acabar a fatia de tempo ou se bloquear.',
                },
                {
                  titulo: 'Salvar',
                  texto: 'O SO guarda os registradores e o ponto em que o processo parou.',
                },
                { titulo: 'Trocar', texto: 'Carrega o estado do próximo processo e repete.' },
              ],
            },
          ],
        },
        {
          titulo: 'Memória virtual',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada processo "enxerga" um espaço de endereços só dele, como se tivesse a memória inteira. O SO e o hardware traduzem esses endereços **virtuais** para posições reais da RAM. Isso traz **isolamento** (um programa não lê a memória do outro) e permite usar o disco como extensão da RAM (*swap* ou arquivo de paginação), mesmo que muito mais lento.',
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
          titulo: 'Observando processos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo SO tem uma ferramenta para listar processos. No Windows: Gerenciador de Tarefas ou `Get-Process`. No Linux e no macOS: `ps` e `top`.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ps aux              # lista todos os processos (PID, uso de CPU e memória)\ntop                  # visão ao vivo, ordenada por uso de CPU\nkill 4321            # pede ao processo de PID 4321 que termine\nkill -9 4321         # força o término (use só se o pedido educado falhar)',
              legenda: 'Os números (PIDs) são ilustrativos: cada máquina tem os seus.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se o computador está lento, abra o gerenciador de tarefas e ordene por CPU e por memória. Um processo usando 100% de um núcleo por muito tempo ou crescendo sem parar em memória é o suspeito.',
            },
          ],
        },
        {
          titulo: 'Um deadlock em linguagem simples',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Deadlock** (impasse) acontece quando dois processos esperam um pelo outro para sempre. Exemplo: o processo A segura o recurso 1 e espera o 2; o processo B segura o 2 e espera o 1. Nenhum avança. Bons sistemas evitam isso pedindo recursos sempre na mesma ordem ou usando limites de tempo.',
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
          titulo: 'Onde as pessoas erram',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Matar processos do sistema.** Encerrar processos que você não conhece pode travar o computador. Antes de finalizar, descubra o que o processo faz (nome, caminho, quem o iniciou).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que "mais abas e programas" não custam nada.** Cada processo ocupa memória; quando a RAM acaba, o SO passa a usar o disco (swap) e tudo fica lento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Processos rodando com privilégio de administrador têm acesso a quase tudo. Rode programas com o menor privilégio possível; isso limita os danos de erros e de programas maliciosos.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Reinicie serviços problemáticos em vez de reiniciar tudo, quando o SO permitir.',
                'Acompanhe o consumo de CPU, memória, disco e rede antes de decidir comprar mais hardware.',
                'Em servidores, configure **limites** (memória, CPU) e **monitoramento** com alertas.',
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
                ['Kernel', 'núcleo do SO, com privilégio máximo'],
                ['Processo', 'programa em execução, memória isolada, tem PID'],
                ['Thread', 'linha de execução; compartilha memória do processo'],
                ['Estados', 'novo, pronto, executando, bloqueado, terminado'],
                ['Escalonador', 'reparte a CPU em fatias de tempo'],
                ['Troca de contexto', 'salvar um processo e carregar outro'],
                ['Memória virtual', 'cada processo tem seu espaço; isolamento e swap'],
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
                  'Qual a diferença entre programa e processo?',
                  'programa é arquivo; processo é o programa executando',
                ],
                ['Processo bloqueado usa CPU?', 'não'],
                [
                  'O que é troca de contexto?',
                  'guardar o estado de um processo e carregar o de outro',
                ],
                [
                  'Por que a memória virtual protege?',
                  'cada processo só enxerga os próprios endereços',
                ],
                ['O que é deadlock?', 'processos esperando um pelo outro para sempre'],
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
                'Faça os exercícios e o laboratório de sistemas.',
                'Próxima aula: **permissões de arquivo**, a segurança do SO no dia a dia.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
