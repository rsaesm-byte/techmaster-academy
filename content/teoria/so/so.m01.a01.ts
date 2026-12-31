import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'so.m01.a01',
  resumo:
    'Processos e threads: o que é um processo, estados, PCB, troca de contexto, criação de processos, threads, comparação entre processos e threads, comunicação entre processos e ferramentas de observação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Programa parado x programa em execução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **programa** é um arquivo no disco: instruções guardadas. Um **processo** é esse programa **em execução**, com sua memória, seus arquivos abertos e seu estado atual. Você pode abrir o mesmo programa três vezes e ter **três processos** distintos. O **sistema operacional** (SO) cria, organiza e encerra processos, dando a cada um a sensação de ter o computador só para si.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **receita** (programa) e em **cozinheiros preparando-a** (processos). Cada cozinheiro tem sua bancada, seus ingredientes e seu ponto na receita. A cozinha (SO) decide quem usa o fogão e por quanto tempo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Processo',
                  texto: 'Programa em execução com seu próprio espaço de memória.',
                },
                {
                  termo: 'Thread',
                  texto: 'Linha de execução dentro de um processo; compartilha a memória dele.',
                },
                { termo: 'PID', texto: 'Número que identifica o processo.' },
                {
                  termo: 'PCB',
                  texto: 'Bloco de controle: ficha que o SO mantém de cada processo.',
                },
                {
                  termo: 'Troca de contexto',
                  texto: 'Salvar o estado de um processo e carregar o de outro.',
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
          titulo: 'Estados de um processo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significado', 'Sai para'],
              linhas: [
                ['Novo', 'sendo criado', 'Pronto'],
                ['Pronto', 'tem tudo, só espera a CPU', 'Executando'],
                [
                  'Executando',
                  'usando a CPU',
                  'Pronto (acabou o tempo), Bloqueado (espera E/S) ou Terminado',
                ],
                [
                  'Bloqueado (esperando)',
                  'espera algo: disco, rede, teclado',
                  'Pronto, quando o evento ocorre',
                ],
                ['Terminado', 'acabou; o SO libera os recursos', '-'],
              ],
              legenda:
                'Um processo bloqueado não gasta CPU: é por isso que um programa esperando a rede não "pesa" o computador.',
            },
          ],
        },
        {
          titulo: 'O que o SO guarda de cada processo (PCB)',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'PID, usuário dono e processo pai.',
                'Estado atual e valores dos registradores (onde parou).',
                'Informações de memória (mapa dos endereços).',
                'Arquivos e conexões abertos.',
                'Prioridade e dados de escalonamento.',
              ],
            },
          ],
        },
        {
          titulo: 'Processos x threads',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['', 'Processo', 'Thread'],
              linhas: [
                ['memória', 'própria e isolada', 'compartilhada com o processo'],
                ['criação', 'mais custosa', 'mais leve'],
                [
                  'comunicação',
                  'precisa de mecanismos (pipes, sockets, memória compartilhada)',
                  'direta, pelas variáveis comuns',
                ],
                [
                  'isolamento',
                  'se um cai, os outros seguem',
                  'se uma trava o processo, todas caem',
                ],
                [
                  'uso típico',
                  'navegador (um processo por aba), serviços',
                  'servidor atendendo várias conexões, interface + tarefa em segundo plano',
                ],
              ],
              legenda: 'Processos protegem; threads cooperam. Cada uma tem seu lugar.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O **navegador moderno** usa processos separados por aba: se uma página trava, só ela cai. Dentro de cada aba, várias threads trabalham juntas.',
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
              tipo: 'tabela',
              cabecalho: ['Sistema', 'Ferramenta', 'O que mostra'],
              linhas: [
                [
                  'Windows',
                  'Gerenciador de Tarefas (`Ctrl+Shift+Esc`), `tasklist`, `Get-Process`',
                  'CPU, memória, disco, rede por processo',
                ],
                ['Linux', '`top`, `htop`, `ps aux`, `pstree`', 'processos, pais e filhos'],
                [
                  'Windows',
                  'Monitor de Recursos, Process Explorer (Sysinternals)',
                  'detalhes de threads, arquivos, conexões',
                ],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                "# Os 5 processos que mais usam memória\nGet-Process | Sort-Object WorkingSet -Descending | Select-Object -First 5 Name, Id, @{n='MB';e={[int]($_.WorkingSet/1MB)}}\n\n# Encerrar um processo travado (use o Id, com cuidado)\nStop-Process -Id 1234",
              legenda: 'Sempre confira o nome e o dono do processo antes de encerrá-lo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ps aux --sort=-%mem | head -5      # maiores consumidores de memória\nkill 1234                         # pede para encerrar (SIGTERM)\nkill -9 1234                      # força (SIGKILL), só se não responder',
              legenda:
                'Primeiro `kill` (educado), só depois `-9` (brutal): o primeiro permite ao programa salvar e fechar.',
            },
          ],
        },
        {
          titulo: 'Criando processos e threads em Python',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import threading, multiprocessing, time\n\ndef tarefa(nome):\n    time.sleep(1)\n    print("terminou", nome)\n\n# Threads: ótimas para ESPERAR (rede, disco)\nts = [threading.Thread(target=tarefa, args=(f"t{i}",)) for i in range(3)]\nfor t in ts: t.start()\nfor t in ts: t.join()\n\n# Processos: para CALCULAR em vários núcleos\nif __name__ == "__main__":\n    ps = [multiprocessing.Process(target=tarefa, args=(f"p{i}",)) for i in range(3)]\n    for p in ps: p.start()\n    for p in ps: p.join()',
              legenda:
                'Em Python, o GIL limita threads em cálculo pesado; para isso use processos. Para esperar E/S, threads funcionam bem.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No suporte, o Gerenciador de Tarefas é uma ferramenta de diagnóstico diária: identificar o processo que consome 100% da CPU, o que vaza memória, ou o que mantém um arquivo aberto e impede a exclusão. Saber a diferença entre "o programa não responde" (processo preso) e "o computador está lento" (recursos esgotados) muda o encaminhamento do chamado. Em servidores, também é preciso saber o que é um **serviço**: um processo que roda em segundo plano, sem janela, iniciado com o sistema.',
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
                '**Encerrar processos do sistema** (`svchost`, `lsass`, `csrss`) sem saber o que são: pode derrubar o Windows. Pesquise o nome antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir "processo" com "janela"**: um programa pode ter vários processos e um processo pode não ter janela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que mais threads é sempre mais rápido**: acima do número de núcleos, a troca de contexto custa mais do que ganha.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o `join`**: o programa principal termina sem esperar as threads.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Processos desconhecidos com alto uso de CPU** podem ser malware (mineradores). Verifique o caminho do arquivo e o assinante digital, e acione a segurança se suspeitar.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário diz que o notebook "está travado". No Gerenciador de Tarefas, você vê um processo do antivírus ocupando 90% do disco durante a varredura agendada. A solução não é encerrar o antivírus, e sim reagendar a varredura para fora do expediente. Outro caso: o navegador com 40 abas usando 6 GB de memória; olhar os processos por aba mostra qual página consome mais, e fechar só essa resolve.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a troca de contexto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com poucos núcleos e muitos processos, o SO alterna entre eles tão rápido (a cada poucos milissegundos) que parece que todos rodam juntos. A cada troca, ele **salva** os registradores do processo atual no PCB e **carrega** os do próximo. Esse trabalho não produz resultado útil, é puro custo, e também esvazia os caches do processador. Por isso trocas excessivas deixam o sistema lento, e threads, que dividem o mesmo espaço de memória, são mais baratas de trocar do que processos.',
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
                ['Processo', 'programa em execução'],
                ['Estados', 'pronto, executando, bloqueado'],
                ['PCB', 'ficha do processo no SO'],
                ['Thread', 'execução dentro do processo, memória compartilhada'],
                ['Troca de contexto', 'custa tempo, não faz trabalho útil'],
                ['Ferramentas', 'Gerenciador de Tarefas, `top`, `Get-Process`'],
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
                  'programa é o arquivo; processo é ele em execução',
                ],
                ['O que acontece com um processo bloqueado?', 'espera um evento e não usa CPU'],
                ['Threads compartilham memória?', 'sim, as do mesmo processo'],
                [
                  'Por que primeiro `kill` e depois `kill -9`?',
                  'o primeiro permite encerrar com segurança',
                ],
                [
                  'O que é troca de contexto?',
                  'salvar o estado de um processo e carregar o de outro',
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
                'Próxima aula: **Escalonamento de CPU**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
