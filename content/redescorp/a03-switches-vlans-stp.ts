import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const rc03 = montar({
  id: 'redescorp.m01.a03',
  titulo: 'Switches: MAC, STP e agregação',
  objetivo:
    'Entender como o switch encaminha quadros, o papel do STP, da agregação de links e como diagnosticar loops.',
  pre: ['redescorp.m01.a02'],
  min: 30,
  diag: mc(
    'O que o switch usa para decidir por qual porta enviar um quadro?',
    'A tabela de endereços MAC',
    [
      ['Apenas o endereço IP de destino do pacote', 'Isso é decisão do roteador.'],
      ['O nome do computador de destino', 'Não usa nomes.'],
    ],
    'Switches aprendem MACs por porta.',
    0,
  ),
  simples: {
    titulo: 'O cérebro do andar',
    texto:
      'O **switch** liga os dispositivos da LAN (camada 2).\n\n**Como funciona:**\n- Aprende o **MAC** de origem em cada porta e monta a **tabela MAC**.\n- Encaminha o quadro só para a porta do destino; se desconhece, **inunda** (flood).\n\n**Camadas:** **acesso** (usuários), **distribuição** e **núcleo (core)**. Switches **L3** também roteiam entre VLANs.\n\n**STP (Spanning Tree):** evita **loops** em redes com caminhos redundantes bloqueando portas. Um loop causa **tempestade de broadcast** que derruba a rede. Variantes modernas: **RSTP/MSTP**. Portas de usuário devem usar **PortFast** e **BPDU Guard** para evitar loops por cabo ligado errado.\n\n**Agregação de links (LACP/EtherChannel):** junta várias portas em um link lógico para mais banda e redundância.\n\n**Sintomas de problema:**\n- Rede muito lenta ou caindo em todo o andar: possível loop.\n- LED piscando muito em todas as portas.\n- MAC flapping nos logs.\n\n**Comandos úteis:** `show mac address-table`, `show spanning-tree`, `show interfaces status`, `show etherchannel summary`.',
    essencial:
      'O switch aprende MACs por porta; STP evita loops; LACP agrega links; loops derrubam o andar inteiro.',
    guiado:
      'Rede do andar caiu:\n1. Veja se há loop.\n2. Veja STP.\n3. Veja a porta do uplink.\n4. Veja logs.',
    tecnico:
      '**BPDU Guard** desliga a porta que recebe BPDU onde não deveria. **Storm control** limita broadcast. **Port security** limita MACs por porta. **Uplink** saturado causa lentidão geral. **Switch não gerenciável** de mesa ligado em duas tomadas é causa clássica de loop. **Empilhamento (stack)** facilita a gestão.',
  },
  analogia: {
    titulo: 'Central de correspondência',
    texto:
      'O switch é o carteiro do prédio: aprende em que sala cada pessoa está e entrega direto. Se há dois caminhos em círculo, a carta fica rodando para sempre (loop).',
    limites:
      'O carteiro para a carta duplicada; no loop de rede, quadros se multiplicam e saturam tudo.',
  },
  demo: {
    titulo: 'Tabela MAC',
    instrucoes: 'Simula o aprendizado de MACs por porta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function aprender(tabela, mac, porta) {\n  tabela[mac] = porta;\n  return tabela;\n}\nconst t = {};\naprender(t, "AA:01", 3);\naprender(t, "BB:02", 5);\nconsole.log(t, t["AA:01"]);',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto:
      '- Tabela MAC por porta.\n- STP evita loops.\n- LACP agrega links.\n- PortFast e BPDU Guard no acesso.',
  },
  diagrama: {
    titulo: 'Loop na rede',
    nos: [
      { forma: 'inicio', texto: 'Rede do andar inteira lenta ou caída' },
      { forma: 'decisao', texto: 'Há broadcast excessivo ou MAC flapping?' },
      { forma: 'passo', texto: 'Achar a porta ou o switch do loop' },
      { forma: 'fim', texto: 'Desligar a porta e corrigir a ligação' },
    ],
    descricao: 'Procure a ligação em círculo.',
  },
  exemplo: {
    titulo: 'Alerta de loop',
    codigo: {
      linguagem: 'shell',
      fonte:
        '%SW_MATM-4-MACFLAP_NOTIF: Host 0011.2233.4455 in vlan 10 is flapping between port Gi0/5 and port Gi0/9',
    },
    comentarios: [
      { linha: 1, texto: 'MAC alternando entre duas portas.' },
      { linha: 1, texto: 'Indício clássico de loop.' },
    ],
  },
  guiado: [
    prever(
      'O que MAC flapping indica?',
      'Host flapping between port Gi0/5 and Gi0/9',
      ['loop', 'loop na rede', 'um loop'],
      'O mesmo MAC aparecendo em duas portas sugere loop.',
      [],
      [],
      'shell',
    ),
    mc(
      'Para que serve o BPDU Guard?',
      'Desligar a porta de acesso que recebe BPDU, evitando loops por ligação errada',
      [
        ['Aumentar a velocidade das portas do switch', 'Não faz isso.'],
        ['Criptografar o tráfego da LAN', 'Não é criptografia.'],
      ],
      'Protege contra switches ligados indevidamente.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o switch faz quando desconhece o MAC de destino?',
      'MAC desconhecido',
      ['inunda', 'flood', 'envia a todas as portas'],
      'Flooding até aprender.',
      [],
      [],
      'shell',
    ),
    mc(
      'O que o LACP oferece?',
      'Banda maior e redundância ao agregar vários links em um',
      [
        ['Resolução de nomes de computadores', 'Isso é DNS.'],
        ['Distribuição automática de IPs', 'Isso é DHCP.'],
      ],
      'Agregação de links.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva aprender(tabela, mac, porta): grave a porta para o MAC no objeto e devolva o objeto.',
    'function aprender(tabela, mac, porta) {\n  // seu código aqui\n}',
    'function aprender(tabela, mac, porta) {\n  tabela[mac] = porta;\n  return tabela;\n}',
    'aprender',
    [
      { argumentos: [{}, 'AA', 3], esperado: { AA: 3 } },
      { argumentos: [{ AA: 3 }, 'BB', 5], esperado: { AA: 3, BB: 5 } },
      { argumentos: [{ AA: 3 }, 'AA', 7], esperado: { AA: 7 } },
    ],
    ['Use o MAC como chave.', 'Sobrescrever atualiza a porta.'],
    'É assim que o switch aprende e atualiza a tabela.',
  ),
  rec: [
    associar(
      'Associe o recurso à função.',
      [
        ['STP', 'Evita loops em camada 2'],
        ['LACP', 'Agrega links'],
        ['Port security', 'Limita MACs por porta'],
        ['Storm control', 'Limita broadcast'],
      ],
      'Switching.',
    ),
    completar(
      'Complete a tabela usada para encaminhar quadros.',
      'O switch consulta a tabela ___',
      [{ aceitas: ['MAC'], feedback: 'Tabela MAC.' }],
      'Três letras.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um loop derruba a rede.',
    modelo:
      'Quadros de broadcast ficam circulando e se multiplicam em caminhos em círculo, consumindo toda a banda e a CPU dos switches, o que causa tempestade de broadcast e lentidão ou queda.',
    rubrica: [
      'Citou o caminho circular',
      'Citou multiplicação ou broadcast',
      'Citou o efeito na rede',
    ],
  },
  resumo: [
    'Switch aprende MACs por porta.',
    'STP evita loops.',
    'MAC flapping indica loop.',
    'LACP agrega links.',
  ],
  cards: [
    ['Tabela?', 'MAC.'],
    ['Loop?', 'STP evita.'],
    ['Agregar?', 'LACP.'],
    ['Proteger acesso?', 'BPDU Guard.'],
  ],
  conexoes: {
    disciplinas: ['Redes: camada 2.', 'Servidores: conectividade.', 'Segurança: port security.'],
    profissional: 'Entender o switch resolve boa parte dos problemas de andar.',
  },
  extra: {
    contexto:
      'O switch é o "cruzamento inteligente" da rede local: ele decide para qual porta enviar cada pacote. Quando você entende MAC, STP e agregação de links, entende por que a rede inteira pode "enlouquecer" com um cabo ligado errado e por que alguns links duplos são mais rápidos e outros não.',
    fundamentos:
      '**Como o switch decide**\n\n- Aprende o **endereço MAC** de cada dispositivo na **tabela MAC**: "este MAC está na porta 12".\n- Se conhece o destino, envia só para aquela porta; se não, envia a todas (flooding), uma vez.\n\n**Loop e STP (Spanning Tree Protocol)**\nSe dois switches forem ligados por dois cabos sem proteção, o tráfego **circula para sempre** (tempestade de broadcast) e a rede cai. O STP elege um **switch raiz** e **bloqueia** portas redundantes, reabrindo-as se um link falhar. Variantes: **RSTP** (convergência em segundos) e **MSTP**.\n\n**Boas práticas**\n- **PortFast/Edge** em portas de usuário (sobe rápido) + **BPDU Guard** (desliga a porta se alguém conectar um switch).\n- Defina a **raiz** conscientemente (switch do núcleo), não deixe o STP escolher pelo MAC mais baixo.\n\n**Agregação de links (LACP / EtherChannel / LAG):** reúne vários cabos em um link lógico. Dá **capacidade somada** e **redundância**, mas cada fluxo individual usa um único cabo (balanceamento por hash).\n\n**Sintomas de loop:** LEDs piscando freneticamente, CPU do switch alta, rede lenta para todos, tabela MAC mudando de porta o tempo todo.',
    casos:
      '**Caso 1 — rede inteira cai após alguém "ligar uma tomada".**\nUm usuário conectou dois pontos de rede do mesmo switch com um cabo, criando loop. Sem BPDU Guard, a rede inteira sofre. Desconectar o cabo recupera; depois habilita-se a proteção.\n\n**Caso 2 — dois links de 1 Gbps, mas o download não passa de 1 Gbps.**\nMesmo com LACP, uma única transferência usa um único cabo (hash). Dois ou mais fluxos (vários usuários) usam os dois.\n\n**Caso 3 — notebook demora 30 s para ter rede.**\nA porta de usuário sem PortFast passa pelos estados do STP antes de encaminhar. Habilitar PortFast nas portas de borda resolve.',
  },
});
