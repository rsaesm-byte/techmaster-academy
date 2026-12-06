import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv08 = montar({
  id: 'servcorp.m02.a03',
  titulo: 'Armazenamento: SAN, NAS, RAID e desempenho',
  objetivo: 'Entender níveis de RAID, SAN e NAS, IOPS e latência, e capacidade.',
  pre: ['servcorp.m02.a02'],
  min: 30,
  diag: mc(
    'Qual a função principal do RAID 1?',
    'Espelhar dados em dois discos para tolerar a falha de um',
    [
      ['Dividir dados sem redundância para ganhar velocidade', 'Isso é RAID 0.'],
      ['Apagar dados antigos automaticamente', 'Não faz isso.'],
    ],
    'RAID 1 é espelhamento.',
    0,
  ),
  simples: {
    titulo: 'Onde os dados vivem',
    texto:
      '**RAID** combina discos:\n- **RAID 0:** distribui (velocidade, **sem** proteção).\n- **RAID 1:** espelho.\n- **RAID 5:** paridade, tolera 1 disco.\n- **RAID 6:** tolera 2 discos.\n- **RAID 10:** espelho + distribuição (desempenho e proteção).\n\n**RAID não é backup**: protege contra falha de disco, não contra exclusão, corrupção ou ransomware.\n\n**Tipos de armazenamento:**\n- **DAS:** discos no servidor.\n- **NAS:** compartilhamento de arquivos pela rede (SMB/NFS).\n- **SAN:** blocos por rede dedicada (Fibre Channel/iSCSI).\n\n**Métricas:** **IOPS**, **throughput** e **latência**. Latência alta degrada VMs e bancos.\n\n**Capacidade:** crescimento, **thin provisioning**, **snapshots**, **deduplicação**.\n\n**Falhas:** disco degradado, **hot spare**, **rebuild** (reconstrução lenta e arriscada), **caminho** de rede (multipath).\n\n**Alertas:** SMART, latência, espaço livre (mantenha folga, por exemplo >15%).\n\n**Operação:** ao trocar disco, confirme **qual** disco, o **estado do array** e se há **backup**.',
    essencial:
      'RAID protege de falha de disco, não de erro humano; monitore capacidade, latência e rebuild.',
    guiado: 'Storage lento:\n1. Latência.\n2. Espaço livre.\n3. Rebuild.\n4. Rede/caminho.',
    tecnico:
      '**RAID 5** com discos grandes tem risco no rebuild; prefira RAID 6/10. **Cache** de escrita exige bateria. **Tiering** coloca dados quentes em SSD. **Multipath** dá redundância de caminho. **Replicação** entre sites protege de desastre. **Nunca** remova disco sem identificar o correto.',
  },
  analogia: {
    titulo: 'Cofres do banco',
    texto:
      'RAID é ter cópias dos documentos em cofres diferentes: se um cofre falha, o outro guarda. Mas se o documento for rasgado antes da cópia, ambos têm o rasgado.',
    limites: 'O cofre é físico; no RAID, a cópia é sincronizada, inclusive o erro.',
  },
  demo: {
    titulo: 'Tolerância de falha',
    instrucoes: 'Informa quantos discos cada RAID tolera.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function tolera(tipo) {\n  const m = { raid0: 0, raid1: 1, raid5: 1, raid6: 2, raid10: 1 };\n  return m[tipo];\n}\nconsole.log(tolera("raid5"), tolera("raid6"), tolera("raid0"));',
    },
  },
  tecnica: {
    titulo: 'Resumo',
    texto:
      '- RAID 0, 1, 5, 6, 10.\n- RAID não é backup.\n- NAS e SAN.\n- IOPS, throughput e latência.',
  },
  diagrama: {
    titulo: 'Disco degradado',
    nos: [
      { forma: 'inicio', texto: 'Alerta de disco degradado' },
      { forma: 'passo', texto: 'Identificar o disco e o estado do array' },
      { forma: 'passo', texto: 'Garantir backup e trocar o disco' },
      { forma: 'fim', texto: 'Acompanhar o rebuild' },
    ],
    descricao: 'Cuidado ao trocar o disco certo.',
  },
  exemplo: {
    titulo: 'Estado do array',
    codigo: {
      linguagem: 'powershell',
      fonte: 'Array RAID6: Degraded\nDisco 7: Failed\nHot spare: em rebuild (42%)',
    },
    comentarios: [
      { linha: 1, texto: 'Array com perda de disco.' },
      { linha: 2, texto: 'Disco com falha.' },
      { linha: 3, texto: 'Reconstrução em andamento.' },
    ],
  },
  guiado: [
    prever(
      'Qual RAID tolera duas falhas de disco?',
      'RAID...',
      ['raid 6', 'raid6', '6'],
      'RAID 6.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que RAID não substitui backup?',
      'Porque protege contra falha de disco, não contra exclusão, corrupção ou ransomware',
      [
        ['Porque RAID é sempre mais lento', 'Não é isso.'],
        ['Porque RAID só funciona com um disco', 'Usa vários.'],
      ],
      'Backup é independente.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual tipo de armazenamento entrega blocos por rede dedicada?',
      'SAN',
      ['san'],
      'SAN.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que ter espaço livre no storage?',
      'Para evitar quedas de desempenho e falhas por falta de espaço',
      [
        ['Para economizar energia', 'Não é a razão.'],
        ['Para diminuir a latência da rede', 'Não relaciona.'],
      ],
      'Folga evita parada.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva tolera(tipo): devolva 0 para raid0, 1 para raid1, 1 para raid5, 2 para raid6 e 1 para raid10.',
    'function tolera(tipo) {\n  // seu código aqui\n}',
    'function tolera(tipo) {\n  const m = { raid0: 0, raid1: 1, raid5: 1, raid6: 2, raid10: 1 };\n  return m[tipo];\n}',
    'tolera',
    [
      { argumentos: ['raid0'], esperado: 0 },
      { argumentos: ['raid5'], esperado: 1 },
      { argumentos: ['raid6'], esperado: 2 },
      { argumentos: ['raid10'], esperado: 1 },
    ],
    ['Use um objeto.', 'Retorne o valor da chave.'],
    'Conhecer a tolerância orienta o projeto.',
  ),
  rec: [
    associar(
      'Associe o RAID à característica.',
      [
        ['RAID 0', 'Velocidade sem proteção'],
        ['RAID 1', 'Espelhamento'],
        ['RAID 5', 'Paridade'],
        ['RAID 10', 'Espelho com distribuição'],
      ],
      'RAID.',
    ),
    completar(
      'Complete a métrica de operações por segundo.',
      '___ mede operações de disco por segundo',
      [{ aceitas: ['IOPS'], feedback: 'IOPS.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o rebuild é um período de risco.',
    modelo:
      'Durante a reconstrução o array fica sem ou com menos redundância e sob alta carga; outra falha pode causar perda de dados.',
    rubrica: ['Citou redundância reduzida', 'Citou carga', 'Citou risco de perda'],
  },
  resumo: [
    'RAID não é backup.',
    'RAID 6 tolera duas falhas.',
    'SAN, NAS, DAS.',
    'Monitore latência e espaço.',
  ],
  cards: [
    ['RAID 1?', 'Espelho.'],
    ['SAN?', 'Blocos.'],
    ['IOPS?', 'Operações por segundo.'],
    ['Rebuild?', 'Risco.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: storage.', 'Backup: proteção.', 'Virtualização: datastores.'],
    profissional: 'Armazenamento mal dimensionado derruba aplicações.',
  },
  extra: {
    contexto:
      'Todo dado do servidor mora em algum lugar: discos locais, NAS, SAN. A forma como os discos são organizados (**RAID**) decide **quantos discos podem falhar** sem perder dados e **quão rápido** o sistema responde. Quando se ouve "disco com defeito" ou "lentidão no armazenamento", esses conceitos explicam o risco e a prioridade.',
    fundamentos:
      '**Tipos de armazenamento**\n\n- **DAS:** discos ligados direto ao servidor.\n- **NAS:** armazenamento em rede por **arquivos** (SMB/NFS); ideal para compartilhamentos.\n- **SAN:** rede dedicada que entrega **blocos** (iSCSI/Fibre Channel); usada por virtualização e bancos de dados.\n\n**RAID (resumo)**\n- **RAID 0:** divide dados entre discos. Rápido, **sem proteção** (um disco falha, perde tudo).\n- **RAID 1:** espelho. Um disco pode falhar. Metade da capacidade.\n- **RAID 5:** divisão com paridade. Tolera **1** falha; boa capacidade; escrita mais lenta; reconstrução longa em discos grandes.\n- **RAID 6:** tolera **2** falhas.\n- **RAID 10:** espelho + divisão. Rápido e seguro; metade da capacidade.\n\n**RAID não é backup:** protege contra falha de disco, **não** contra exclusão, ransomware ou incêndio.\n\n**Desempenho**\n- **IOPS** (operações por segundo), **latência** (ms) e **throughput** (MB/s).\n- **SSD/NVMe** têm latência muito menor que HDD.\n- Latência alta de armazenamento deixa **todas as VMs** lentas.\n\n**Falhas:** **disco degradado** (um membro falhou, RAID funcionando sem proteção). Troque rápido; durante a reconstrução o desempenho cai e o risco aumenta.',
    casos:
      '**Caso 1 — alerta de disco falho em RAID 5.**\nO array está **degradado**. Priorize: confirme backup recente, troque o disco (hot-swap) e monitore a reconstrução. Uma segunda falha antes de terminar perde tudo.\n\n**Caso 2 — todas as VMs lentas ao mesmo tempo.**\nA latência do datastore subiu para 80 ms. Há backup rodando e saturando o storage. Reagendar para o período noturno resolve.\n\n**Caso 3 — "temos RAID, então não precisamos de backup".**\nUm ransomware criptografa os arquivos; o RAID replica a criptografia. Só o backup isolado recupera os dados.',
  },
});
