import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m01.a03',
  resumo:
    'Switches: tabela MAC, flooding, camada de acesso distribuição e núcleo, switch L3, SVI, VLAN, STP RSTP MSTP, root bridge, portas bloqueadas, PortFast, BPDU Guard, loop, broadcast storm, agregação de links LACP, EtherChannel, stack, port security.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O "carteiro inteligente" da rede local',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **switch** conecta os dispositivos de uma **LAN** e trabalha na **camada 2** (enlace). Ele **aprende o endereço MAC** de cada dispositivo pela porta de onde o quadro chega, guarda na **tabela MAC** e passa a **enviar cada quadro só à porta do destino**. Quando **não conhece** o destino (ou o quadro é de **broadcast**), ele **inunda** (*flood*) todas as portas da VLAN. Em redes de campus, os switches se organizam em **camadas**: **acesso** (usuários), **distribuição** (agrega e aplica políticas) e **núcleo/core** (transporte rápido). Switches **L3** também **roteiam** entre VLANs.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **prédio com porteiro**. Na primeira vez que um morador passa, o porteiro **anota o apartamento** dele (tabela MAC). Depois, quando chega correspondência para ele, **entrega direto na porta certa**. Se chega uma carta para alguém que ele **ainda não conhece**, ele **grita o nome** pelo corredor (flood) até alguém responder.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Função', 'Exemplo'],
              linhas: [
                [
                  'Acesso',
                  'conecta usuários, APs, impressoras',
                  'portas com VLAN, PoE, port security',
                ],
                [
                  'Distribuição',
                  'agrega os switches de acesso, aplica políticas, roteia entre VLANs',
                  'switch L3, ACLs, redundância',
                ],
                [
                  'Núcleo (core)',
                  'transporte rápido entre blocos/prédios',
                  'uplinks 10/40/100G, alta disponibilidade',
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
          titulo: 'STP: evitar loops',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Redes com **caminhos redundantes** (para tolerar falhas) criam **loops** no nível 2. Como quadros de **broadcast** não têm tempo de vida (TTL), um loop faz o tráfego **circular sem parar**, gerando uma **tempestade de broadcast** que **derruba a rede em segundos**. O **STP** (*Spanning Tree Protocol*) **elege uma raiz** (**root bridge**) e **bloqueia** as portas redundantes, **reabrindo-as** se um caminho falhar. As variantes **RSTP** (rápido) e **MSTP/PVST** convergem mais rápido e tratam várias VLANs.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Função', 'Onde usar'],
              linhas: [
                [
                  'PortFast / edge port',
                  'põe a porta em encaminhamento imediatamente',
                  'portas de usuário (nunca entre switches)',
                ],
                [
                  'BPDU Guard',
                  '**desliga** a porta que receber BPDU (switch ligado por engano)',
                  'portas de acesso com PortFast',
                ],
                ['Root Guard', 'impede que um switch indevido vire raiz', 'bordas da rede'],
                ['Loop Guard', 'protege contra perda de BPDUs', 'uplinks'],
                ['Storm control', 'limita broadcast/multicast excessivos', 'portas de acesso'],
              ],
              legenda:
                'A **root bridge** deve ser **escolhida de propósito** (normalmente um switch de core/distribuição), ajustando a **prioridade**, para não deixar um switch de acesso antigo assumir a raiz por sorte.',
            },
          ],
        },
        {
          titulo: 'Agregação de links',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Agregar links** (LACP/802.3ad, *EtherChannel*, *port-channel*) combina várias portas físicas em **um link lógico**, somando **banda** e oferecendo **redundância**: se um cabo cair, os outros seguem. O tráfego é **distribuído por fluxo** (hash de MAC/IP/porta), então **uma única conexão** não passa da velocidade de **um** link. **Os dois lados** precisam ter a **mesma configuração** (modo LACP, VLANs permitidas), ou o link **não forma** ou causa instabilidade.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Exemplo CONCEITUAL (FICTÍCIO) de um link agregado entre dois switches:\n  Switch A: Po1 = Gi1/0/47 + Gi1/0/48  (LACP ativo, trunk, VLANs 10,20,30)\n  Switch B: Po1 = Gi1/0/47 + Gi1/0/48  (LACP ativo, trunk, VLANs 10,20,30)\n\nVerificações:\n  - As duas portas de cada lado estão "bundled" (agrupadas)?\n  - As VLANs permitidas e a VLAN nativa são iguais dos dois lados?\n  - Velocidade e duplex iguais nas portas membro?\n  - O STP vê UM link lógico (e não dois caminhos)?',
              legenda:
                'A sintaxe de comandos **varia por fabricante**; o importante é a **lógica de verificação**.',
            },
          ],
        },
        {
          titulo: 'Como o switch decide: tabela MAC',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Comportamento'],
              linhas: [
                ['Quadro com MAC de destino conhecido', 'enviado apenas à porta correspondente'],
                ['Destino desconhecido', '**inunda** todas as portas da VLAN (menos a de origem)'],
                ['Broadcast (ex.: ARP, DHCP Discover)', 'enviado a todas as portas da VLAN'],
                [
                  'Mesmo MAC aparecendo em portas diferentes rapidamente',
                  '**MAC flapping**: possível loop ou duplicidade',
                ],
                ['Entrada antiga sem uso', 'expira (tempo de envelhecimento)'],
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
          titulo: 'Roteiro: "a rede inteira ficou lenta e os LEDs piscam sem parar"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Suspeite de loop',
                  texto: 'Todos os LEDs piscando juntos, rede inteira lenta, CPU do switch alta.',
                },
                {
                  titulo: 'Identifique a origem',
                  texto:
                    'Última mudança? Alguém ligou um cabo entre duas tomadas ou um mini-switch?',
                },
                {
                  titulo: 'Veja o STP e os logs',
                  texto: 'Mudanças de topologia, MAC flapping, err-disabled.',
                },
                {
                  titulo: 'Contenha com segurança',
                  texto: 'Desligar a porta suspeita ou desconectar o cabo recém-adicionado.',
                },
                {
                  titulo: 'Aguarde a convergência e valide',
                  texto: 'A rede normaliza em instantes?',
                },
                {
                  titulo: 'Corrija a causa',
                  texto: 'Remover o loop; aplicar BPDU Guard e storm control.',
                },
                { titulo: 'Comunique', texto: 'Avisar os afetados e registrar o incidente.' },
                { titulo: 'Previna', texto: 'Padronizar a configuração das portas de acesso.' },
              ],
            },
          ],
        },
        {
          titulo: 'Leitura de uma tabela MAC (simulada)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tabela MAC FICTÍCIA (trecho):\n  VLAN   MAC               Porta\n   20    aaaa.0001.1111    Gi1/0/5\n   20    aaaa.0002.2222    Gi1/0/6\n   20    aaaa.0003.3333    Gi1/0/24   <-- aparece também em Gi1/0/25 em seguida\n   20    aaaa.0003.3333    Gi1/0/25\n\nLeitura:\n  - O mesmo MAC alternando entre duas portas = MAC flapping.\n  - Causas: loop, cabo ligando duas tomadas, VM que migrou, balanceamento mal configurado.\n  - Ação: seguir o cabo/ponto, ver STP, desligar um dos caminhos e investigar.',
              legenda:
                'Saber **ler a tabela MAC** ajuda a **localizar** onde um dispositivo está e a **identificar loops**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas para portas de acesso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['VLAN correta e documentada por porta', 'segmentação'],
                [
                  'PortFast + BPDU Guard',
                  'inicialização rápida e proteção contra switches indevidos',
                ],
                ['Port security ou 802.1X', 'controle de quem conecta'],
                ['Storm control', 'limitar tempestades'],
                ['Desligar portas não usadas (e colocar em VLAN sem uso)', 'reduz risco'],
                ['Descrições nas portas', 'diagnóstico rápido'],
                ['Root bridge definida', 'topologia previsível'],
                ['Configuração padronizada e versionada', 'menos erros'],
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
                'Reconhecer um **loop** e **desarmá-lo rápido** é habilidade de primeira linha. Além disso, **entender a tabela MAC, o STP e a agregação** permite conversar com o time de rede com precisão, descrevendo **em qual switch e porta** o problema aparece.',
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
              texto: '**Ligar um mini-switch** sob a mesa com um cabo nas duas tomadas: loop.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar STP** "para ganhar velocidade".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**PortFast em portas que ligam switches**, sem BPDU Guard.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Deixar a raiz do STP ao acaso.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Agregação configurada só de um lado.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**VLANs permitidas diferentes** nos dois lados de um trunk/port-channel.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mexer em uplinks em horário de trabalho** sem mudança aprovada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Uplinks e configurações de STP afetam andares ou prédios inteiros.** Mudanças devem passar pelo processo, com janela, plano de reversão e comunicação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma tarde, **toda a rede de um andar** ficou lenta e depois caiu. Os LEDs de **todos os switches** piscavam sem parar. O NOC viu **MAC flapping** e **CPU em 100%** em um switch de acesso. Após **desconectar o cabo** que um colaborador ligara entre **duas tomadas da mesma mesa** (com um mini-switch), tudo voltou em segundos. A empresa habilitou **BPDU Guard** e **storm control** nas portas de acesso, e o problema **não se repetiu**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: BPDU, eleição da raiz e convergência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O STP troca **BPDUs** (*Bridge Protocol Data Units*) entre switches a cada poucos segundos. Cada switch tem um **Bridge ID** (prioridade + MAC); o **menor** vence a eleição da **raiz**. Cada switch calcula o **caminho de menor custo** até a raiz (custos dependem da velocidade dos links): a porta que leva à raiz é a **porta raiz**; em cada segmento, a de menor custo é a **designada**; as restantes ficam **bloqueadas** (ou **alternativas**, no RSTP). O **STP clássico** levava cerca de **30 a 50 segundos** para convergir (estados *listening* e *learning*); o **RSTP** usa negociação (proposta/acordo) e converge em **poucos segundos**. **PVST+** e **MSTP** permitem **balancear** VLANs entre links. O **MAC aging** (padrão de cerca de 5 minutos) limpa entradas antigas, e **mudanças de topologia** aceleram a limpeza para se **reaprender** caminhos. **Switches empilháveis** e **virtualização de chassi (VSS, vPC, MLAG)** apresentam vários switches como **um lógico**, permitindo **agregação entre equipamentos** sem bloqueio pelo STP. Detalhes e comandos variam entre fabricantes; consulte a documentação do seu equipamento.',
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
                ['Switch', 'aprende MACs; encaminha por porta; inunda se desconhece'],
                ['Camadas', 'acesso, distribuição, núcleo'],
                ['STP', 'evita loops bloqueando caminhos redundantes'],
                ['Proteções', 'PortFast + BPDU Guard, storm control'],
                ['Agregação', 'LACP: banda e redundância, config igual nos dois lados'],
                ['Sintoma de loop', 'LEDs piscando, rede lenta, MAC flapping'],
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
                  'O que o switch faz ao receber um quadro para um MAC desconhecido?',
                  'inunda o quadro por todas as portas da VLAN, menos a de origem',
                ],
                [
                  'Para que serve o STP?',
                  'evitar loops em redes com caminhos redundantes, bloqueando portas',
                ],
                [
                  'O que faz o BPDU Guard?',
                  'desliga a porta que receber BPDUs, evitando switches indevidos',
                ],
                [
                  'Por que uma única conexão não usa a soma dos links de uma agregação?',
                  'porque o tráfego é distribuído por fluxo e cada fluxo usa um link',
                ],
                [
                  'Qual o sintoma típico de um loop de camada 2?',
                  'rede lenta ou caída, LEDs piscando sem parar e MAC flapping',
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
                'Próxima aula: **Diagnóstico físico e na porta do switch**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
