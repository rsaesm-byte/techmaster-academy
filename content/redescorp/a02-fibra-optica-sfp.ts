import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc02 = montar({
  id: 'redescorp.m01.a02',
  titulo: 'Fibra óptica, SFP e PoE',
  objetivo:
    'Entender fibra monomodo e multimodo, conectores e transceptores SFP e a alimentação PoE.',
  pre: ['redescorp.m01.a01'],
  min: 30,
  diag: mc(
    'Quando a fibra costuma ser preferida ao cabo de par trançado?',
    'Em distâncias longas, links entre prédios ou andares e altas velocidades',
    [
      ['Apenas para ligar a impressora na mesa', 'Não é uso típico.'],
      ['Quando o cabo de cobre é mais barato', 'Em geral a fibra é mais cara.'],
    ],
    'Fibra vence em distância e imunidade a interferência.',
    0,
  ),
  simples: {
    titulo: 'Luz no lugar de eletricidade',
    texto:
      'A **fibra óptica** transmite pulsos de luz.\n\n**Tipos:**\n- **Multimodo (OM3/OM4):** distâncias menores (centenas de metros), mais barata.\n- **Monomodo (OS2):** longas distâncias (quilômetros).\n\n**Conectores:** LC (mais comum em SFP), SC, ST. **Polaridade** (Tx liga a Rx) importa.\n\n**SFP/SFP+/QSFP:** módulos encaixáveis no switch que definem velocidade e meio (cobre, fibra multimodo, monomodo). O módulo precisa ser **compatível** com a fibra e com o outro lado (mesmo comprimento de onda).\n\n**Limpeza:** sujeira no conector é causa clássica de falha. Nunca olhe diretamente para a luz da fibra.\n\n**PoE (Power over Ethernet):**\n- **802.3af:** até 15,4 W.\n- **802.3at (PoE+):** até 30 W.\n- **802.3bt:** até 60-90 W.\nAlimenta telefones IP, câmeras e access points. Orçamento total de potência do switch é limitado.\n\n**Problemas:** fibra dobrada além do raio, conector sujo, módulo incompatível, polaridade invertida, orçamento PoE esgotado.',
    essencial:
      'Fibra para distância e velocidade; SFP precisa casar com a fibra; PoE depende do orçamento de potência do switch.',
    guiado:
      'Link de fibra caído:\n1. Verifique luz Tx/Rx.\n2. Limpe os conectores.\n3. Confira o par.\n4. Confira o SFP.',
    tecnico:
      '**DOM/DDM** mostra potência óptica do módulo (`show interfaces transceiver`). **Atenuação** soma conectores e emendas. **Orçamento de potência** do link define o alcance. Em PoE, o switch **reserva** a classe do dispositivo. **SFP de terceiros** podem ser bloqueados por alguns fabricantes. Fibra **não sofre** interferência eletromagnética.',
  },
  analogia: {
    titulo: 'Mangueira de luz',
    texto:
      'A fibra é como uma mangueira por onde passa luz: se estiver suja, dobrada ou invertida, a luz não chega do outro lado.',
    limites:
      'Na mangueira a água sai; na fibra, a luz apagada pode significar só uma ponta invertida.',
  },
  demo: {
    titulo: 'Orçamento PoE',
    instrucoes: 'Calcula se o switch tem potência para os dispositivos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function cabe(orcamento, dispositivos) {\n  const total = dispositivos.reduce((a, b) => a + b, 0);\n  return total <= orcamento;\n}\nconsole.log(cabe(370, [15, 15, 30, 30]), cabe(60, [30, 30, 15]));',
    },
  },
  tecnica: {
    titulo: 'Fibra e SFP',
    texto:
      '- OM3/OM4: multimodo.\n- OS2: monomodo.\n- SFP/SFP+: módulos.\n- PoE: af 15 W, at 30 W, bt até 90 W.',
  },
  diagrama: {
    titulo: 'Link de fibra',
    nos: [
      { forma: 'inicio', texto: 'Link de fibra sem luz' },
      { forma: 'passo', texto: 'Verificar potência Tx/Rx' },
      { forma: 'passo', texto: 'Limpar conectores e conferir o par' },
      { forma: 'fim', texto: 'Trocar patch cord ou SFP' },
    ],
    descricao: 'Da mais simples à mais cara.',
  },
  exemplo: {
    titulo: 'Potência óptica',
    codigo: {
      linguagem: 'shell',
      fonte: 'show interfaces transceiver\n  Tx power: -2.1 dBm\n  Rx power: -35.0 dBm',
    },
    comentarios: [
      { linha: 2, texto: 'Potência de transmissão normal.' },
      { linha: 3, texto: 'Rx muito baixo: perda no trajeto ou conector sujo.' },
    ],
  },
  guiado: [
    prever(
      'O que verificar quando o Rx de uma fibra está muito baixo?',
      'Rx power: -35 dBm',
      ['limpeza', 'conector sujo', 'fibra', 'perda no trajeto'],
      'Sujeira, dobra ou perda na fibra reduz o sinal.',
      [],
      [],
      'shell',
    ),
    mc(
      'Qual tipo de fibra é indicado para quilômetros de distância?',
      'Monomodo (OS2)',
      [
        ['Multimodo OM3 em qualquer distância', 'Tem alcance menor.'],
        ['Cabo UTP Cat5e', 'Não é fibra.'],
      ],
      'Monomodo tem maior alcance.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o PoE entrega pelo cabo de rede?',
      'PoE',
      ['energia', 'alimentação', 'energia elétrica'],
      'Dados e energia pelo mesmo cabo.',
      [],
      [],
      'shell',
    ),
    mc(
      'Por que o switch pode não alimentar mais um access point?',
      'Porque o orçamento total de potência PoE foi esgotado',
      [
        ['Porque o access point está muito próximo do switch', 'A distância não é essa causa.'],
        ['Porque o cabo é muito colorido', 'Cor não tem relação.'],
      ],
      'O orçamento de potência é limitado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva cabe(orcamento, dispositivos): devolva true se a soma de dispositivos (watts) for menor ou igual ao orçamento.',
    'function cabe(orcamento, dispositivos) {\n  // seu código aqui\n}',
    'function cabe(orcamento, dispositivos) {\n  const total = dispositivos.reduce((a, b) => a + b, 0);\n  return total <= orcamento;\n}',
    'cabe',
    [
      { argumentos: [370, [15, 15, 30, 30]], esperado: true },
      { argumentos: [60, [30, 30, 15]], esperado: false },
      { argumentos: [0, []], esperado: true },
    ],
    ['Some os watts.', 'Compare com o orçamento.'],
    'Planejar o orçamento evita equipamentos sem energia.',
  ),
  rec: [
    associar(
      'Associe o item ao uso.',
      [
        ['OS2', 'Fibra monomodo para longas distâncias'],
        ['OM4', 'Fibra multimodo de curta distância'],
        ['SFP', 'Módulo encaixável do switch'],
        ['802.3at', 'PoE+ até 30 W'],
      ],
      'Fibra e PoE.',
    ),
    completar(
      'Complete o conector mais comum em SFP.',
      'O conector ___ é comum em módulos SFP',
      [{ aceitas: ['LC'], feedback: 'Conector LC.' }],
      'Duas letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que limpar o conector de fibra é parte do diagnóstico.',
    modelo:
      'Sujeira ou poeira no conector atenua ou bloqueia a luz e é uma das causas mais comuns de falha, então limpar antes de trocar peças evita gastos desnecessários.',
    rubrica: [
      'Citou sujeira ou atenuação',
      'Citou causa comum',
      'Citou evitar troca desnecessária',
    ],
  },
  resumo: [
    'Fibra para distância e velocidade.',
    'OM multimodo, OS2 monomodo.',
    'SFP deve ser compatível.',
    'PoE tem orçamento de potência.',
  ],
  cards: [
    ['Monomodo?', 'OS2.'],
    ['PoE+?', '30 W.'],
    ['Rx baixo?', 'Limpeza ou perda.'],
    ['SFP?', 'Módulo encaixável.'],
  ],
  conexoes: {
    disciplinas: ['Redes: meios físicos.', 'Datacenter: conectividade.', 'Eletrônica: potência.'],
    profissional: 'Saber ler a potência óptica e o orçamento PoE evita trocas às cegas.',
  },
  extra: {
    contexto:
      'Quando a distância ou a velocidade ultrapassa o que o cobre aguenta, entra a fibra óptica: ligação entre prédios, andares, racks e data center. Junto vêm os SFPs (módulos) e o PoE (energia pelo cabo de rede), usados em câmeras, telefones IP e pontos Wi-Fi. Saber o básico evita comprar o módulo errado ou "queimar" uma porta.',
    fundamentos:
      '**Fibra óptica**\n\nA luz viaja pelo núcleo de vidro. Não sofre interferência elétrica e atinge quilômetros.\n\n- **Multimodo (OM3/OM4):** núcleo largo, distâncias curtas (até algumas centenas de metros), dentro de prédios. Normalmente cor **água/turquesa**.\n- **Monomodo (OS2):** núcleo fino, longas distâncias (km). Geralmente **amarela**.\n\n**Conectores:** LC (mais comum em SFP), SC, ST. Fibra **suja** é causa clássica de perda: limpe antes de conectar e nunca olhe para a ponta de uma fibra ativa.\n\n**SFP / SFP+ / QSFP:** módulo removível que se encaixa no switch e define o tipo de ligação (cobre, fibra multimodo, monomodo). SFP = 1 Gbps, SFP+ = 10 Gbps. **O módulo e a fibra devem combinar** (SR com multimodo, LR com monomodo) e **os dois lados** precisam do mesmo tipo.\n\n**PoE (802.3af/at/bt):** alimenta o dispositivo pelo cabo de rede. af = 15,4 W, at (PoE+) = 30 W, bt (PoE++) = 60–90 W. O switch tem **orçamento de potência** total (ex.: 370 W para o equipamento todo).\n\n**Atenção:** conectar equipamento sem PoE em porta PoE normalmente é seguro (negociação), mas padrões antigos "passivos" podem danificar.',
    casos:
      '**Caso 1 — link de fibra não sobe.**\nSFP de monomodo em um lado e multimodo no outro. Mesmo padrão nas duas pontas resolve.\n\n**Caso 2 — câmeras reiniciam.**\nO switch tem 24 portas PoE e orçamento de 185 W; 12 câmeras de 15 W (180 W) são ok, mas ao adicionar mais duas, o limite estoura. A solução é um switch com orçamento maior ou injetores PoE.\n\n**Caso 3 — perda de sinal intermitente.**\nO conector LC estava sujo de poeira. Limpeza com ferramenta apropriada restabelece o sinal; trocar fibra seria desnecessário.',
  },
});
