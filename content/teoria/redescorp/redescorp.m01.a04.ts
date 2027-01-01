import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m01.a04',
  resumo:
    'Diagnóstico físico e na porta do switch: estados connected notconnect err-disabled disabled, velocidade e duplex, auto-negociação, erros CRC runts giants, colisões, late collision, VLAN da porta, port security, PoE, descartes, contadores, show interfaces, interpretação e ação segura.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A porta conta a história',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao investigar um ponto de rede, **olhar a porta do switch** é o passo que mais informa. Ela diz se há **link**, a **velocidade e o duplex** negociados, a **VLAN** atribuída, se há **erros** e se foi **desligada por proteção**. Com isso você distingue problemas de **cabo**, de **dispositivo**, de **configuração** e de **segurança**, e decide se resolve sozinho ou **escala com evidências**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A porta é como o **painel de um carro conectado**: as luzes dizem se há **contato** (link), a **marcha** (velocidade), se o motor **falha** (erros) ou se o sistema **travou o carro por segurança** (err-disabled). Ler o painel antes de abrir o capô **evita abrir o motor à toa**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significado', 'Causas comuns'],
              linhas: [
                ['connected / up', 'link ativo', 'normal'],
                [
                  'notconnect / down',
                  'sem link',
                  'cabo, dispositivo desligado, porta ou placa com problema',
                ],
                [
                  'err-disabled',
                  '**desligada pelo sistema** por proteção',
                  'port security, BPDU Guard, loop, excesso de tempestade',
                ],
                [
                  'disabled / admin down',
                  'desligada por um administrador',
                  'decisão manual, porta sem uso',
                ],
                [
                  'connected com velocidade baixa',
                  'negociação em 10/100',
                  'cabo ruim, placa, configuração fixa diferente',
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
          titulo: 'Velocidade, duplex e erros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **auto-negociação** combina **velocidade** (10/100/1000...) e **duplex** (full/half) entre os dois lados. Se um lado está **fixo** e o outro **automático**, pode ocorrer **duplex mismatch**: a conexão "funciona", mas **lenta e com erros**. Os **contadores de erro** ajudam a localizar a causa:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Contador', 'O que indica', 'Suspeita principal'],
              linhas: [
                [
                  'CRC / FCS',
                  'quadros corrompidos no caminho',
                  'cabo ruim, interferência, conector, SFP',
                ],
                ['Input errors', 'erros gerais de recepção', 'camada física ou duplex'],
                [
                  'Runts / giants',
                  'quadros curtos/longos demais',
                  'duplex, MTU, placa com defeito',
                ],
                [
                  'Collisions / late collisions',
                  'colisões (em half duplex)',
                  '**duplex mismatch** ou cabo longo',
                ],
                [
                  'Output drops / discards',
                  'saída congestionada',
                  '**saturação**, QoS, enlace subdimensionado',
                ],
                ['Input drops', 'descartes na entrada', 'sobrecarga do switch'],
                [
                  'Flaps / link down recorrentes',
                  'link subindo e descendo',
                  'cabo, conector, SFP ou placa com defeito',
                ],
              ],
              legenda:
                'Erros que **crescem** ao longo do tempo importam mais que números antigos: **limpe os contadores**, aguarde e **veja se aumentam**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Trecho FICTÍCIO de "show interface" (resumo):\n  GigabitEthernet1/0/12 is up, line protocol is up\n   Description: Sala 3 - Mesa 12\n   Full-duplex, 100Mb/s      <-- deveria ser 1000Mb/s\n   Input errors: 1843, CRC: 1790, runts: 0\n   Output drops: 0\n\nLeitura:\n  - O link negociou só 100 Mb/s e há CRC crescendo: indício de cabo/conector de má qualidade.\n  - Ações: trocar cordões, testar o cabo fixo, refazer terminação; depois limpar os contadores e observar.',
              legenda:
                'A sintaxe e os campos variam por fabricante; a **lógica de leitura** é a mesma.',
            },
          ],
        },
        {
          titulo: 'Proteções que desligam portas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Proteção', 'Quando dispara', 'O que fazer'],
              linhas: [
                [
                  'Port security',
                  'mais MACs do que o permitido, ou MAC desconhecido',
                  'identificar o equipamento; só reativar com autorização',
                ],
                [
                  'BPDU Guard',
                  'porta de acesso recebeu BPDU (switch ligado)',
                  'remover o switch/loop; depois reativar',
                ],
                [
                  'Storm control',
                  'excesso de broadcast/multicast',
                  'procurar loop ou dispositivo com defeito',
                ],
                [
                  'UDLD/loop detection',
                  'link unidirecional ou loop',
                  'inspecionar o cabo e a fibra',
                ],
                ['Segurança (802.1X)', 'falha de autenticação', 'credencial, certificado, NAC'],
              ],
              legenda:
                'Uma porta em **err-disabled** é o sistema **protegendo a rede**. **Descubra a causa** antes de reativá-la, ou ela cairá de novo (ou **você reabre uma brecha**).',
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
          titulo: 'Roteiro: ler a porta de um ponto com problema',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Localize a porta',
                  texto: 'Pelo mapa de pontos/patch panel, ou pela tabela MAC do dispositivo.',
                },
                { titulo: 'Veja o estado', texto: 'up, down, err-disabled ou admin down?' },
                {
                  titulo: 'Veja a velocidade e o duplex',
                  texto: 'Esperado 1 Gbps full? Algo negociou 100 Mbps ou half?',
                },
                {
                  titulo: 'Veja a VLAN',
                  texto: 'A porta está na VLAN do usuário (ex.: dados, voz)?',
                },
                { titulo: 'Veja os contadores', texto: 'CRC, erros, descartes; estão crescendo?' },
                {
                  titulo: 'Veja PoE e segurança',
                  texto: 'Potência fornecida, violação de port security.',
                },
                {
                  titulo: 'Aja no menor escopo seguro',
                  texto: 'Trocar cordão, testar outro ponto; reativar porta só se autorizado.',
                },
                {
                  titulo: 'Registre e escale com evidências',
                  texto: 'Switch, porta, estado, contadores e o que foi feito.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Tabela de decisão (simulada)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Triagem simplificada de portas (dados FICTÍCIOS)\ndef diagnosticar(estado, velocidade_mbps, crc_crescendo, vlan_ok):\n    if estado == "err-disabled":\n        return "Protecao acionada: descobrir a causa (port security, BPDU Guard, loop) antes de reativar"\n    if estado in ("notconnect", "down"):\n        return "Sem link: cordao, tomada, dispositivo, porta"\n    if velocidade_mbps < 1000 and crc_crescendo:\n        return "Link degradado: cabo/conector; certificar e refazer terminacao"\n    if not vlan_ok:\n        return "VLAN errada: corrigir com autorizacao (mudanca padrao)"\n    return "Porta saudavel: investigar camadas superiores (IP, DNS, aplicacao)"\n\nfor caso in [("connected", 100, True, True), ("err-disabled", 0, False, True), ("connected", 1000, False, False)]:\n    print(caso, "->", diagnosticar(*caso))',
              legenda:
                'Um **fluxo de decisão** como este vira o **runbook** do suporte de campo. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'O que o suporte pode e não pode fazer',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ação', 'Quem pode', 'Observação'],
              linhas: [
                ['Trocar cordão/tomada', 'suporte/campo', 'sem risco para a rede'],
                [
                  'Mudar VLAN da porta do usuário',
                  'conforme permissão e processo (mudança padrão)',
                  'registrar e confirmar o motivo',
                ],
                [
                  'Reativar porta err-disabled',
                  'rede ou suporte autorizado',
                  'só depois de achar a causa',
                ],
                ['Alterar uplinks, STP, trunks', 'equipe de rede', 'mudança normal, com janela'],
                ['Desligar porta', 'conforme procedimento', 'avisar e registrar'],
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
                'Chamados de "**sem rede**" e "**rede lenta**" são comuns. Quem lê a porta (estado, velocidade, erros, VLAN) **resolve ou escala com precisão**: "porta Gi1/0/12 do SW-3A, 100 Mb/s com CRC crescendo, cordão e tomada já trocados". Isso **reduz idas e vindas** e mostra profissionalismo.',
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
              texto: '**Reativar uma porta err-disabled sem descobrir a causa.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Forçar velocidade/duplex em um lado só.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Olhar contadores antigos** sem limpar e observar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mudar a VLAN** sem confirmar o motivo e o responsável.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar port security ou BPDU Guard** "para resolver".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Mexer em portas de uplink** como se fossem de usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só no LED** do switch, sem ver as estatísticas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudar portas é mudar a segurança da rede.** VLAN errada pode expor dados ou dar acesso indevido. Siga o procedimento, registre quem pediu e por quê, e **nunca** abra exceções de segurança por pressão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma impressora **sumia da rede** várias vezes ao dia. A porta estava **"up"**, mas com **flaps** frequentes e **CRC crescendo**. O suporte trocou o cordão, sem efeito; o **certificador** apontou o **cabo fixo** reprovado no **NEXT**. O técnico **refez a terminação** e os erros **zeraram**. Sem ler os contadores, o time teria trocado a impressora e o switch sem necessidade.',
            },
          ],
        },
        {
          titulo: 'Por dentro: auto-negociação, MTU e contadores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **auto-negociação** usa **pulsos de link** (FLP) para anunciar capacidades; em **1000BASE-T** é **obrigatória** para configurar o modo **mestre/escravo** dos pares. Configurar **fixo em um lado** desabilita o anúncio e o outro lado **assume half duplex**, gerando **colisões tardias** (*late collisions*) porque o lado full não respeita o CSMA/CD. A **MTU** padrão é 1500 bytes; **jumbo frames** (até cerca de 9000) exigem suporte **fim a fim**, e uma divergência gera **giants** e falhas difíceis de achar. **CRC** indica corrupção; **drops** indicam **congestionamento**, não cabo. O **SNMP** e o **streaming de telemetria** permitem coletar contadores periodicamente e detectar **tendências** (erros crescentes) **antes** da queda. **Logs** (syslog) mostram **mudanças de estado** (*link flap*), eventos de **segurança** e **err-disable**. Em **PoE**, eventos como **sobrecarga** e **falha de detecção** aparecem nos logs. As ações corretivas devem ser **mínimas e reversíveis**, com **registro** e, quando afetarem a produção, **mudança aprovada**.',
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
                ['Estados', 'up, down, err-disabled, admin down'],
                ['Velocidade/duplex', 'esperado 1G full; 100M ou half = suspeita'],
                ['Erros', 'CRC = físico; drops = congestionamento'],
                ['err-disabled', 'descobrir a causa antes de reativar'],
                ['VLAN', 'conferir e mudar só com processo'],
                ['Contadores', 'limpar e observar se crescem'],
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
                  'O que significa uma porta em err-disabled?',
                  'que foi desligada por uma proteção do sistema, como port security ou BPDU Guard',
                ],
                [
                  'O que sugere CRC crescendo numa porta?',
                  'problema físico, como cabo, conector ou módulo ruim',
                ],
                [
                  'O que é um duplex mismatch?',
                  'um lado em full duplex e outro em half, causando lentidão e colisões',
                ],
                [
                  'Por que limpar os contadores antes de observar?',
                  'para ver se os erros estão crescendo agora',
                ],
                [
                  'Por que não reativar uma porta err-disabled sem investigar?',
                  'porque ela cairá de novo ou pode reabrir uma falha de segurança',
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
                'Próxima aula: **Método de diagnóstico da camada física**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
