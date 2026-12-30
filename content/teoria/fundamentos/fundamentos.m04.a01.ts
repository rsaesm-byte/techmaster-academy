import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m04.a01',
  resumo:
    'Como um único computador físico "finge" ser vários: máquinas virtuais, hipervisor, isolamento e quando vale a pena virtualizar.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um computador dentro de outro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Virtualização** é criar versões "de mentira" de recursos de hardware (CPU, memória, disco, rede) por software. A forma mais conhecida é a **máquina virtual (VM)**: um computador completo, com seu próprio sistema operacional, rodando dentro de um programa no computador real.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um servidor físico potente costuma ficar quase parado se rodar uma única aplicação. Com virtualização, ele hospeda **dezenas de VMs isoladas**, aproveitando melhor o hardware e reduzindo custos.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Host (hospedeiro)',
                  texto: 'A máquina física e seu sistema, que fornecem os recursos.',
                },
                { termo: 'Guest (convidado)', texto: 'A máquina virtual que roda dentro do host.' },
                { termo: 'Hipervisor', texto: 'O software que cria, executa e isola as VMs.' },
                { termo: 'Imagem de disco', texto: 'Um arquivo que contém o disco inteiro da VM.' },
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
          titulo: 'Tipos de hipervisor',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Onde roda', 'Exemplos', 'Uso típico'],
              linhas: [
                [
                  'Tipo 1 (bare-metal)',
                  'direto sobre o hardware, sem sistema operacional comum por baixo',
                  'VMware ESXi, Microsoft Hyper-V, KVM',
                  'servidores e datacenters',
                ],
                [
                  'Tipo 2 (hospedado)',
                  'como um programa dentro de um sistema operacional',
                  'VirtualBox, VMware Workstation',
                  'estudo, testes e desenvolvimento no PC',
                ],
              ],
              legenda:
                'No tipo 1, o hipervisor é o "sistema operacional" do servidor, e as VMs rodam sobre ele.',
            },
          ],
        },
        {
          titulo: 'O que a VM isola',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Memória**: a VM não enxerga a memória das outras.',
                '**Disco**: cada VM tem o seu disco virtual (um arquivo).',
                '**Rede**: placas de rede virtuais, que podem ser conectadas como se fossem físicas.',
                '**Falhas**: se o sistema de uma VM trava, as demais continuam funcionando.',
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Hoje os processadores têm recursos próprios para virtualização (Intel VT-x, AMD-V). Se a VM não inicia, verifique se essa opção está ativada na BIOS/UEFI.',
            },
          ],
        },
        {
          titulo: 'Recursos poderosos das VMs',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'O que faz', 'Benefício'],
              linhas: [
                [
                  'Snapshot',
                  'foto do estado da VM em um instante',
                  'voltar atrás depois de um teste ou de uma atualização que deu errado',
                ],
                ['Clone', 'cópia completa de uma VM', 'criar vários ambientes iguais rapidamente'],
                [
                  'Migração a quente',
                  'move a VM para outro servidor sem desligá-la',
                  'manutenção sem parada',
                ],
                ['Alocação flexível', 'aumentar ou reduzir CPU e RAM', 'ajustar à demanda'],
              ],
            },
          ],
        },
        {
          titulo: 'Virtualização de outros recursos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A mesma ideia vale além do processador. **Redes virtuais** criam redes isoladas por software (VLANs, redes definidas por software). **Armazenamento virtual** reúne vários discos em um grande pool que é repartido conforme a necessidade. **Desktops virtuais** (VDI) entregam um computador completo, rodando no servidor, para ser acessado de qualquer aparelho. Em todos os casos, o princípio é o mesmo: **separar** o recurso lógico do hardware físico, ganhando flexibilidade.',
            },
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'Os primeiros sistemas de virtualização surgiram nos computadores de grande porte da década de 1960 e 1970, para dividir máquinas carríssimas entre vários usuários. A ideia voltou com força nos anos 2000, quando servidores comuns ficaram potentes o bastante para hospedar várias VMs.',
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
          titulo: 'Criando um laboratório seguro no seu PC',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confira os requisitos',
                  texto:
                    'Virtualização ativada na BIOS e RAM suficiente: reserve pelo menos 2 a 4 GB para a VM, mantendo memória para o computador real.',
                },
                {
                  titulo: 'Instale um hipervisor',
                  texto:
                    'Por exemplo, o VirtualBox (gratuito) ou o Hyper-V em edições do Windows que o incluem.',
                },
                {
                  titulo: 'Obtenha a imagem de um sistema',
                  texto: 'Uma ISO oficial de uma distribuição Linux, baixada do site do projeto.',
                },
                {
                  titulo: 'Crie a VM',
                  texto:
                    'Defina CPU, RAM, disco virtual e rede; aponte a ISO como "CD" de instalação.',
                },
                {
                  titulo: 'Tire um snapshot limpo',
                  texto:
                    'Logo após instalar, antes de qualquer experimento. Se algo quebrar, volte ao snapshot.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Quer testar um comando perigoso ou um programa de origem duvidosa? Faça isso **dentro de uma VM** com snapshot: se der errado, você descarta a máquina e o seu computador real fica intacto.',
            },
          ],
        },
        {
          titulo: 'Quando virtualizar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Virtualizar ajuda?'],
              linhas: [
                ['Testar sistemas operacionais diferentes', 'sim, é o caso clássico'],
                ['Isolar um ambiente de testes', 'sim'],
                ['Consolidar muitos servidores pequenos', 'sim, reduz hardware e energia'],
                [
                  'Jogos e programas gráficos pesados',
                  'geralmente não: há perda de desempenho gráfico',
                ],
                ['Aplicação que precisa de acesso total ao hardware', 'nem sempre; avalie'],
              ],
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
          titulo: 'O que dá errado',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dar recursos demais à VM.** Se a soma de RAM e CPU das VMs passa do que o host tem, tudo fica lento (superalocação sem controle).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que cada VM é um sistema completo.** Ela precisa de atualizações, antivírus e backup como qualquer computador.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Snapshots acumulados.** Muitos snapshots antigos ocupam disco e degradam o desempenho; use-os como pontos de segurança temporários, e não como backup.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Existem falhas raras que permitem escapar da VM para o host ("VM escape"). Para análise de código malicioso, use ambientes bem isolados, sem pastas compartilhadas e sem rede aberta.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Dê nomes claros às VMs (função, sistema, data).',
                'Mantenha o hipervisor e as ferramentas de integração atualizados.',
                'Monitore o consumo de CPU, memória, disco e rede do host.',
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
                ['VM', 'computador completo e isolado, por software'],
                ['Hipervisor', 'cria e gerencia as VMs'],
                ['Tipo 1 / Tipo 2', 'direto no hardware / dentro de um sistema'],
                ['Snapshot', 'ponto de restauração'],
                ['Isolamento', 'memória, disco e falhas separados'],
                ['Cuidado', 'VM também precisa de manutenção'],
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
                ['O que faz um hipervisor?', 'cria e executa máquinas virtuais'],
                ['VirtualBox é de qual tipo?', 'tipo 2'],
                ['Para que serve o snapshot?', 'voltar a um estado anterior'],
                ['Dá para rodar Linux dentro do Windows?', 'sim, em uma VM'],
                [
                  'Por que a VM não inicia sem VT-x/AMD-V?',
                  'o processador precisa do suporte de virtualização',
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
                'Faça os exercícios e o laboratório de máquinas virtuais.',
                'Próxima aula: **contêineres e Docker**, uma virtualização mais leve.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
