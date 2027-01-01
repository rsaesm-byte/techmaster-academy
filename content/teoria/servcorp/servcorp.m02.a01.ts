import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m02.a01',
  resumo:
    'Virtualização: hipervisor tipo 1 e 2, VMware ESXi e vCenter, Hyper-V, KVM, VM, host, overcommit, CPU ready, ballooning, swap, datastore, thin e thick, snapshot, vMotion, Live Migration, HA, DRS, templates, diagnóstico de lentidão.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Vários computadores dentro de um',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **virtualização** permite executar várias **máquinas virtuais (VMs)** sobre um único **host** físico. Cada VM se comporta como um computador completo, com seu sistema, disco e rede, mas **compartilha** CPU, memória, armazenamento e rede do host. O software que faz essa divisão é o **hipervisor**. Em data centers, usa-se o **tipo 1** (roda direto no hardware: **VMware ESXi**, **Hyper-V**, **KVM**); o **tipo 2** (roda sobre um sistema operacional, como em laboratórios de estudo) é mais comum em estações.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um **prédio de apartamentos**: o terreno e a estrutura (hardware) são únicos, mas cada apartamento (VM) tem a sua porta, sua chave e sua vida privada. O **síndico** (hipervisor) reparte água, luz e elevador. Se o prédio inteiro tiver um problema (falha do host), todos os apartamentos sentem; por isso existem **vários prédios** e a capacidade de **mudar moradores de prédio** (migração).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Função', 'Observação'],
              linhas: [
                ['Hipervisor tipo 1', 'roda sobre o hardware', 'ESXi, Hyper-V, KVM'],
                ['vCenter / SCVMM', 'gerenciamento centralizado', 'cluster, migração, alertas'],
                ['Snapshot', 'ponto no tempo da VM', '**não é backup**'],
                [
                  'vMotion / Live Migration',
                  'move VM ligada entre hosts',
                  'exige armazenamento/rede compatíveis',
                ],
                ['HA', 'reinicia VMs se um host cair', 'depende de capacidade reserva'],
                ['DRS (balanceamento)', 'distribui carga entre hosts', 'automatiza migrações'],
                ['Template / clone', 'criação padronizada de VMs', 'imagem base atualizada'],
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
          titulo: 'Recursos e overcommit',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**CPU** e **memória** podem ser **sobrealocadas** (*overcommit*): somar mais vCPUs e RAM nas VMs do que o host tem, apostando que nem todas usam tudo ao mesmo tempo. Funciona bem com **monitoramento**; e piora quando a carga real cresce. **Armazenamento** usa **datastores** e discos **thin** (alocam sob demanda) ou **thick** (reservam tudo). **Rede** usa **switches virtuais** e **VLANs** para isolar tráfegos (produção, gerência, migração, armazenamento).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Indicador provável', 'Ação típica'],
              linhas: [
                [
                  'VM lenta, CPU da VM baixa',
                  '**CPU ready** alto (fila por CPU física)',
                  'reduzir vCPUs, balancear hosts',
                ],
                [
                  'VM lenta e uso de disco alto',
                  '**latência de datastore** alta',
                  'verificar storage, mover VM, limitar IOPS',
                ],
                [
                  'VM com memória "travada"',
                  '**ballooning/swap** no host',
                  'liberar memória, adicionar RAM, mover VMs',
                ],
                [
                  'Disco da VM cheio em datastore',
                  '**snapshots** antigos crescendo',
                  'consolidar/remover snapshots',
                ],
                [
                  'Rede lenta só em algumas VMs',
                  'vSwitch/VLAN/NIC',
                  'verificar uplinks e configuração',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Mais vCPUs **nem sempre** significam mais velocidade: uma VM com muitas vCPUs espera **mais tempo** para que todas tenham núcleos livres ao mesmo tempo. Comece pequeno e aumente com base em medições.',
            },
          ],
        },
        {
          titulo: 'Snapshots: úteis, mas perigosos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **snapshot** registra o estado da VM em um momento (disco, memória, configuração) e permite **voltar** depois de uma mudança arriscada. Mas o disco passa a gravar em **arquivos delta** que **crescem**, o desempenho **cai** e, se esquecido, ele pode **encher o datastore**. Não é backup: **se o armazenamento falha, o snapshot vai junto**. Regra prática: usar por **horas ou poucos dias**, apagar após validar e nunca em cadeias longas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Antes de alterar uma VM crítica (com janela aprovada):\n  1. Confirmar que existe BACKUP recente e testado.\n  2. Criar snapshot com nome e data (ex.: "pre-patch-2027-01-10").\n  3. Aplicar a mudança.\n  4. Validar o serviço (login, transação, logs).\n  5. Se deu certo em até 24-72h: remover (consolidar) o snapshot.\n  6. Se deu errado: reverter ao snapshot e registrar o incidente.',
              legenda:
                'Passo a passo **conceitual**. Os comandos variam por plataforma (vSphere, Hyper-V); siga o runbook da sua organização.',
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
          titulo: 'Roteiro: "a VM está lenta"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o escopo', texto: 'Uma VM, várias do mesmo host, todas?' },
                {
                  titulo: 'Veja o uso dentro da VM',
                  texto: 'CPU, memória, disco, processos; o problema é a aplicação ou o ambiente?',
                },
                {
                  titulo: 'Veja as métricas do hipervisor',
                  texto: 'CPU ready, memória (balloon/swap), latência de disco e rede.',
                },
                {
                  titulo: 'Compare com o normal',
                  texto: 'Linha de base: como era na semana passada?',
                },
                {
                  titulo: 'Procure snapshots e backups em andamento',
                  texto: 'Janelas de backup competem por disco.',
                },
                {
                  titulo: 'Veja eventos recentes',
                  texto: 'Migrações, patches, mudanças de configuração.',
                },
                {
                  titulo: 'Aja no menor escopo possível',
                  texto: 'Ex.: mover a VM para outro host (com aprovação).',
                },
                { titulo: 'Registre e acompanhe', texto: 'Causa provável, ação, resultado.' },
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade: conta simples de sobrealocação (simulada)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dados fictícios de um host: verificar a razão de sobrealocação de vCPU\nnucleos_fisicos = 32\nvms = {"erp-app": 16, "erp-db": 16, "arquivos": 8, "web-01": 8, "web-02": 8, "bi": 12}\n\nvcpus = sum(vms.values())\nrazao = vcpus / nucleos_fisicos\nprint(f"vCPUs alocadas: {vcpus} | nucleos: {nucleos_fisicos} | razao {razao:.1f}:1")\n\n# Regra prática (varia com o tipo de carga): cargas críticas pedem razão baixa; dev/teste tolera mais.\nif razao > 3:\n    print("Atenção: razão alta; verifique CPU ready antes de adicionar VMs.")',
              legenda:
                'Exemplo **ilustrativo**: a razão aceitável depende da carga e da política da organização, e deve ser confirmada com **medições reais** (CPU ready).',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Padronizar templates e nomes', 'previsibilidade e rapidez'],
                ['Separar redes por finalidade', 'isolamento e desempenho'],
                ['Reservar capacidade para HA', 'tolerar a queda de um host'],
                ['Monitorar CPU ready, memória e latência', 'prever problemas'],
                ['Limitar snapshots (tempo e quantidade)', 'evitar degradação e disco cheio'],
                ['Atualizar hipervisor e ferramentas das VMs', 'segurança e compatibilidade'],
                ['Backup de VMs, não só de arquivos', 'recuperação completa'],
                ['Documentar a relação VM → host → aplicação', 'impacto claro em manutenções'],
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
                'Boa parte dos servidores hoje é virtual. Quando uma aplicação fica lenta, **a causa pode estar fora da VM**: em um host sobrecarregado, num datastore lento ou em um backup rodando. Saber olhar as **métricas do hipervisor** e falar a língua do time de infraestrutura acelera o diagnóstico e melhora seus **escalonamentos**.',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Tratar snapshot como backup.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Deixar snapshots por semanas:** desempenho cai e o datastore enche.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Dar muitas vCPUs "para garantir".**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sobrealocar sem medir:** problemas aparecem nos picos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colocar todas as VMs críticas no mesmo host** (ou todas as réplicas juntas): uma falha derruba tudo (use regras de afinidade).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem capacidade reserva para HA:** o cluster não consegue reiniciar as VMs.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mexer no hipervisor em horário comercial sem mudança aprovada.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Operações no hipervisor afetam muitas VMs.** Sempre passe pelo processo de mudanças, com plano de reversão, e comunique os donos das aplicações.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Usuários reclamavam que o ERP "ficava lento às 9h". Dentro da VM, a CPU estava baixa. No hipervisor, o **CPU ready** do host subia de manhã, quando **três VMs de relatórios** começavam ao mesmo tempo. A solução foi **mover uma delas** para outro host e **reescalonar os relatórios**. Sem a visão do hipervisor, o time trocaria a aplicação e o banco em vão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o hipervisor reparte recursos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O hipervisor **agenda** as vCPUs nos núcleos físicos em pequenas fatias de tempo; quando há mais vCPUs prontas do que núcleos livres, surge a **espera** (CPU ready). A **memória** é gerenciada com técnicas como **compartilhamento de páginas**, **compressão**, **ballooning** (o hipervisor pede à VM para liberar memória) e, em último caso, **swap** do host (muito lento). O armazenamento usa **formatos de disco virtual** (VMDK, VHDX) e recursos como **thin provisioning**; **snapshots** usam **discos diferenciais**. A **migração ao vivo** copia a memória da VM de um host para outro iterativamente e transfere a execução em frações de segundo. **HA** detecta falhas de host por *heartbeats* e reinicia as VMs em outros hosts. A **segurança** exige proteger a **gerência** (vCenter, console), pois quem controla o hipervisor controla **todas as VMs**. Versões e recursos diferem entre fabricantes; consulte a documentação oficial.',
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
                ['Hipervisor', 'divide o host em VMs; tipo 1 roda no hardware'],
                ['CPU ready', 'espera por núcleo físico; sinal de sobrecarga'],
                ['Snapshot', 'temporário; não é backup'],
                ['vMotion / Live Migration', 'move VM ligada'],
                ['HA / DRS', 'reinício automático / balanceamento'],
                ['Overcommit', 'só com medição e margem'],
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
                ['O que é CPU ready?', 'o tempo que uma vCPU espera por um núcleo físico livre'],
                [
                  'Por que snapshot não é backup?',
                  'porque depende do mesmo armazenamento e cresce, degradando o desempenho',
                ],
                ['Para que serve o HA?', 'reiniciar VMs em outros hosts quando um host falha'],
                [
                  'Por que mais vCPUs podem deixar a VM mais lenta?',
                  'porque todas precisam de núcleos livres ao mesmo tempo, aumentando a espera',
                ],
                [
                  'Por que proteger a gerência do hipervisor?',
                  'porque quem a controla controla todas as VMs',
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
                'Próxima aula: **VDI e perfis no servidor: Citrix e FSLogix**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
