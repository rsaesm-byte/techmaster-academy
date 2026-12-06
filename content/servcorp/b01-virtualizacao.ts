import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv06 = montar({
  id: 'servcorp.m02.a01',
  titulo: 'Virtualização: VMware, Hyper-V e recursos',
  objetivo:
    'Entender hipervisores, máquinas virtuais, snapshots, recursos e problemas de desempenho.',
  pre: ['servcorp.m01.a05'],
  min: 30,
  diag: mc(
    'O que é um hipervisor?',
    'Software que cria e gerencia máquinas virtuais em um host físico',
    [
      ['Um tipo de cabo de rede', 'Não é isso.'],
      ['Um antivírus para servidores', 'Não é isso.'],
    ],
    'Hipervisor aloca recursos às VMs.',
    0,
  ),
  simples: {
    titulo: 'Vários servidores em um',
    texto:
      'A **virtualização** executa várias **VMs** sobre um **host** físico.\n\n**Hipervisores:** **VMware ESXi** (gerenciado pelo vCenter), **Microsoft Hyper-V**, KVM, Citrix Hypervisor.\n\n**Conceitos:**\n- **CPU/memória:** alocação e **overcommit**.\n- **Armazenamento:** datastores, discos virtuais (thin/thick).\n- **Rede:** switches virtuais e VLANs.\n- **Snapshot:** ponto no tempo; **não é backup**, e crescer demais degrada.\n- **vMotion/Live Migration:** move VM sem desligar.\n- **HA e DRS:** reinicia e balanceia.\n- **Templates** e clones.\n\n**Problemas comuns:**\n- **Lentidão:** CPU ready alto, memória em ballooning/swap, disco com latência alta, rede.\n- **VM sem rede:** vNIC desconectada, VLAN do port group.\n- **VM não liga:** falta de recursos, disco travado, snapshot.\n- **Snapshots antigos** consumindo espaço.\n\n**Boas práticas:** dimensionar com dados, **VMware Tools/Integration Services** atualizados, snapshots curtos, backup em nível de VM, monitoramento do host e do datastore.',
    essencial:
      'Hipervisor divide o host; snapshot não é backup; lentidão costuma vir de CPU, memória, disco ou rede.',
    guiado: 'VM lenta:\n1. CPU ready.\n2. Memória.\n3. Latência de disco.\n4. Rede.',
    tecnico:
      '**Overcommit** funciona até a carga pico. **NUMA** afeta VMs grandes. **Licenciamento** (SO, banco) pode depender do host. **Afinidade** mantém VMs juntas ou separadas. **Vazamento de snapshots** é causa comum de datastore cheio. **Patches** de host exigem manutenção e vMotion.',
  },
  analogia: {
    titulo: 'Prédio com apartamentos',
    texto:
      'O host é o prédio; as VMs são apartamentos. Água e luz (recursos) são compartilhadas; se um apartamento consome demais, os outros sentem.',
    limites:
      'No prédio cada apartamento tem medidor; na VM, é preciso monitorar para saber quem consome.',
  },
  demo: {
    titulo: 'Carga do host',
    instrucoes: 'Verifica se o host está sobrecarregado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function host(vms, cpuHost) {\n  const total = vms.reduce((a, b) => a + b, 0);\n  return total > cpuHost ? "Sobrecarregado" : "OK";\n}\nconsole.log(host([8, 8, 8], 16), host([4, 4], 16));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto:
      '- Hipervisor e host.\n- Snapshot não é backup.\n- vMotion e HA.\n- Monitorar CPU ready e latência.',
  },
  diagrama: {
    titulo: 'VM lenta',
    nos: [
      { forma: 'inicio', texto: 'VM lenta' },
      { forma: 'passo', texto: 'Medir CPU, memória, disco e rede' },
      { forma: 'decisao', texto: 'Algum recurso saturado?' },
      { forma: 'fim', texto: 'Ajustar recursos ou mover a VM' },
    ],
    descricao: 'Meça no host e na VM.',
  },
  exemplo: {
    titulo: 'Métricas',
    codigo: {
      linguagem: 'powershell',
      fonte: 'CPU ready: 14%\nMemória ballooning: 2 GB\nLatência de disco: 45 ms',
    },
    comentarios: [
      { linha: 1, texto: 'Acima de 5% a 10% indica disputa por CPU.' },
      { linha: 2, texto: 'Pressão de memória.' },
      { linha: 3, texto: 'Latência alta de disco.' },
    ],
  },
  guiado: [
    prever(
      'Snapshot substitui backup?',
      'Snapshot',
      ['não', 'nao'],
      'Não: depende do mesmo storage e cresce.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que indica CPU ready alto?',
      'Que a VM espera pelo processador físico por disputa entre VMs',
      [
        ['Que a VM está desligada', 'Não é isso.'],
        ['Que o disco está cheio', 'Não é isso.'],
      ],
      'Disputa de CPU.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual recurso move uma VM sem desligar?',
      'vMotion',
      ['vmotion', 'live migration'],
      'Migração a quente.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que snapshots antigos são um problema?',
      'Consomem espaço e degradam o desempenho',
      [
        ['Aumentam a segurança do host', 'Não é isso.'],
        ['Aceleram a restauração', 'Não é isso.'],
      ],
      'Mantenha-os curtos.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva host(vms, cpuHost): devolva "Sobrecarregado" se a soma de vCPUs das VMs for maior que cpuHost; senão "OK".',
    'function host(vms, cpuHost) {\n  // seu código aqui\n}',
    'function host(vms, cpuHost) {\n  const total = vms.reduce((a, b) => a + b, 0);\n  return total > cpuHost ? "Sobrecarregado" : "OK";\n}',
    'host',
    [
      { argumentos: [[8, 8, 8], 16], esperado: 'Sobrecarregado' },
      { argumentos: [[4, 4], 16], esperado: 'OK' },
      { argumentos: [[], 16], esperado: 'OK' },
    ],
    ['Some os valores.', 'Compare com o host.'],
    'Dimensionar evita disputa de recursos.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['ESXi', 'Hipervisor VMware'],
        ['Hyper-V', 'Hipervisor Microsoft'],
        ['Snapshot', 'Ponto no tempo da VM'],
        ['HA', 'Reinício automático em outro host'],
      ],
      'Virtualização.',
    ),
    completar(
      'Complete o nome da migração a quente da VMware.',
      '___ move VMs sem desligar',
      [{ aceitas: ['vMotion'], feedback: 'vMotion.' }],
      'Seis letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que snapshot não é backup.',
    modelo:
      'Porque depende do mesmo disco e do mesmo storage, cresce com o tempo e se o storage falhar, perde-se tudo; backup é uma cópia independente.',
    rubrica: ['Citou dependência do storage', 'Citou crescimento', 'Citou cópia independente'],
  },
  resumo: [
    'Hipervisor divide o host.',
    'Snapshot não é backup.',
    'CPU ready e latência.',
    'HA e vMotion.',
  ],
  cards: [
    ['Host?', 'Servidor físico.'],
    ['Snapshot?', 'Não é backup.'],
    ['Lento?', 'Recursos.'],
    ['Mover?', 'vMotion.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: virtualização.', 'Cloud: conceitos.', 'Operações: capacidade.'],
    profissional: 'Quase todo servidor corporativo é uma VM hoje.',
  },
  extra: {
    contexto:
      'Quase todos os servidores hoje são **máquinas virtuais (VMs)**: vários "computadores" dentro de uma máquina física. Isso economiza espaço, energia e facilita backup e recuperação. Quando um chamado é "o servidor está lento" ou "caiu", muitas vezes a causa está nos **recursos compartilhados** da virtualização.',
    fundamentos:
      '**Conceitos**\n\n- **Hypervisor:** software que divide o hardware entre VMs. **VMware ESXi** e **Microsoft Hyper-V** são os mais comuns.\n- **Host:** o servidor físico. **Guest:** a VM.\n- **Gerenciamento:** vCenter (VMware) e Hyper-V Manager/SCVMM.\n- **Cluster:** vários hosts juntos; se um falha, as VMs reiniciam em outro (**HA**), e podem ser movidas sem parar (**vMotion/Live Migration**).\n- **Snapshot:** "foto" do estado da VM para voltar atrás. **Não é backup**; mantê-lo por muito tempo degrada o desempenho e enche o disco.\n- **VMware Tools / Integration Services:** drivers e integrações do guest.\n\n**Recursos e superalocação**\n- **vCPU, memória, disco, rede** são "alugados" da máquina física. A empresa pode **superalocar** CPU (mais vCPUs que núcleos) porque nem todas as VMs usam tudo ao mesmo tempo.\n- **Contenção:** se muitas VMs disputam, aparece **CPU Ready** (VM esperando CPU) e **ballooning/swap** de memória.\n\n**Sintomas**\n- VM lenta sem processo pesado dentro dela: olhe CPU Ready, memória do host, latência do datastore.\n- "Disco cheio" no host: snapshots esquecidos.\n\n**Boa prática:** dimensione pelo uso real, não "para garantir"; mais vCPU nem sempre é mais rápido.',
    casos:
      '**Caso 1 — VM lenta, mas ela mesma está ociosa.**\nO host está com CPU Ready alto: outra VM consome tudo. Mover uma VM para outro host do cluster ou reservar recursos resolve.\n\n**Caso 2 — datastore cheio e VMs travando.**\nSnapshots antigos cresceram. Consolidar/apagar os snapshots (após validar) libera espaço.\n\n**Caso 3 — servidor "caiu" sem aviso.**\nO host falhou; o cluster HA reiniciou as VMs em outro host em poucos minutos. Você explica ao usuário que é uma reinicialização automática, não perda de dados.',
  },
});
