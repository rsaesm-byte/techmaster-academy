import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m03.a01',
  resumo:
    'Wi-Fi corporativo: bandas 2,4 5 6 GHz, canais, largura de canal, padrões 802.11 ac ax be, SSID, BSSID, VLAN por SSID, controladora, AP leve, roaming, 802.11k v r, RSSI, SNR, interferência, cobertura, densidade, site survey, diagnóstico de sinal fraco e quedas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Rede sem fio é meio compartilhado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Wi-Fi** usa **ondas de rádio** em um meio **compartilhado**: todos os dispositivos de um canal **dividem o mesmo "tempo de fala"**. Por isso, qualidade depende de **cobertura** (sinal), **capacidade** (quantos usuários e quanto tráfego por área) e **interferência** (outros APs, Bluetooth, micro-ondas, paredes). Em empresas, os **access points (APs)** são **gerenciados por uma controladora** (local ou em nuvem), que define **SSIDs**, **canais**, **potência** e **políticas** de forma centralizada.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine uma **sala de reunião** com muita gente falando: só **uma pessoa por vez** é entendida em cada "canal". Se a sala está **cheia**, todos esperam mais. Se **duas salas vizinhas** usam a **mesma frequência**, uma atrapalha a outra. Bom Wi-Fi é **projetar salas** (células) **bem distribuídas**, sem conflito e sem lotação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Banda', 'Vantagem', 'Limitação'],
              linhas: [
                [
                  '2,4 GHz',
                  '**longo alcance**, atravessa paredes',
                  'só **3 canais sem sobreposição** (1, 6, 11); muita interferência',
                ],
                ['5 GHz', 'mais canais e **maior velocidade**', 'alcance menor'],
                [
                  '6 GHz (Wi-Fi 6E/7)',
                  '**mais limpo**, muitos canais largos',
                  'exige dispositivos compatíveis; alcance menor',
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
          titulo: 'Padrões, SSIDs e arquitetura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os padrões evoluíram: **Wi-Fi 5 (802.11ac)**, **Wi-Fi 6 (ax)**, **6E** (com 6 GHz) e **Wi-Fi 7 (be)**, oferecendo mais **eficiência em ambientes densos**. Na arquitetura corporativa, **cada SSID é mapeado a uma VLAN** (por exemplo, **Corporativo**, **Visitantes**, **IoT**), com **políticas de segurança e QoS** diferentes. Evite **muitos SSIDs** no mesmo AP: cada um gera **tráfego de gerência** (beacons) que **consome tempo de rádio**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado', 'Por que importa'],
              linhas: [
                ['SSID', 'nome da rede', 'experiência do usuário; mapeamento a VLAN'],
                ['BSSID', 'MAC do rádio do AP', 'identifica o AP ao diagnosticar'],
                [
                  'RSSI (dBm)',
                  'potência do sinal recebido',
                  '**-67 dBm** ou melhor costuma ser bom para dados; voz pede mais',
                ],
                ['SNR', 'sinal menos ruído', '**qualidade real** do enlace'],
                [
                  'Largura de canal',
                  '20/40/80/160 MHz',
                  'maior = mais velocidade, **menos canais** e mais interferência',
                ],
                ['Densidade', 'usuários por AP', 'capacidade e desempenho'],
                [
                  'Roaming',
                  'troca de AP durante o movimento',
                  'continuidade de chamadas e sessões',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Muito sinal não é sinal de qualidade: **potência alta demais** nos APs faz o cliente **ficar "preso"** ao AP distante e **degrada** a rede. Em geral, **mais APs com potência menor** é melhor que **poucos APs com potência máxima**.',
            },
          ],
        },
        {
          titulo: 'Roaming',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **roaming** é a decisão do **cliente** de trocar de AP. Os APs ajudam com os padrões **802.11k** (lista de vizinhos), **802.11v** (sugestão de troca) e **802.11r** (transição rápida, importante em **voz e vídeo**). **Clientes** decidem com base em **RSSI** e em suas próprias regras, por isso comportam-se de formas diferentes. Os sintomas de roaming ruim: **queda de chamada**, **videoconferência travando** ao andar, **"preso" em um AP** distante.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Ação'],
              linhas: [
                [
                  'Sinal fraco em um local',
                  'cobertura insuficiente, obstáculos',
                  'ajustar/adicionar AP (site survey)',
                ],
                [
                  'Lento com "sinal cheio"',
                  'alta **utilização do canal**, interferência, muitos clientes',
                  'verificar canal, largura, número de clientes',
                ],
                [
                  'Quedas ao andar',
                  'roaming lento, APs sem 802.11r/k/v, sobreposição insuficiente',
                  'ajustar potência, habilitar recursos',
                ],
                [
                  'Só alguns dispositivos falham',
                  'driver/placa antiga, banda não suportada',
                  'atualizar driver, verificar banda',
                ],
                [
                  'Não conecta ao SSID',
                  'senha/802.1X, VLAN/DHCP, ACL, capacidade do AP',
                  'logs da controladora',
                ],
                ['Conecta, mas sem internet', 'DHCP/DNS/VLAN do SSID', 'verificar IP recebido'],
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
          titulo: 'Roteiro: "o Wi-Fi está ruim"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o escopo',
                  texto: 'Um usuário, uma área, todo o prédio? Desde quando?',
                },
                {
                  titulo: 'Veja o dispositivo',
                  texto: 'Banda conectada, RSSI, AP (BSSID), velocidade negociada, driver.',
                },
                {
                  titulo: 'Veja o AP na controladora',
                  texto: 'Clientes conectados, utilização do canal, erros, reinícios.',
                },
                {
                  titulo: 'Veja o canal e a interferência',
                  texto: 'Canais iguais em APs vizinhos? Fontes externas?',
                },
                {
                  titulo: 'Veja a cobertura e o roaming',
                  texto: 'O cliente está no AP mais próximo? Potência excessiva?',
                },
                {
                  titulo: 'Veja a autenticação e a rede',
                  texto: '802.1X, DHCP, VLAN do SSID, DNS.',
                },
                {
                  titulo: 'Aplique o contorno',
                  texto: 'Mover-se, trocar de banda, cabo temporário.',
                },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Local, horário, BSSID, RSSI, SNR, prints da controladora.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Interpretando o estado de um cliente (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Estado FICTÍCIO de um notebook na controladora:\n  SSID ............ Corporativo      Banda: 2,4 GHz    Canal: 6 (20 MHz)\n  AP conectado .... AP-3B-02 (BSSID xx:xx:xx:xx:1A:02)\n  RSSI ............ -78 dBm          SNR: 12 dB        Velocidade: 24 Mbps\n  AP mais próximo . AP-3B-03 com RSSI -58 dBm (não usado)\n  Utilização do canal 6: 82%\n\nLeitura:\n  - O cliente está "preso" a um AP distante em 2,4 GHz, com canal muito ocupado.\n  - Ações: verificar se o dispositivo aceita 5 GHz (e incentivar via band steering), reduzir potência do AP distante,\n    habilitar 802.11k/v/r, e rever o plano de canais.',
              legenda:
                '**RSSI, SNR, banda e utilização do canal** juntos contam a história. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de projeto e operação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Site survey (predictivo e real)', 'projeto baseado em medições'],
                ['Priorizar 5/6 GHz; limitar 2,4 GHz', 'mais capacidade e menos interferência'],
                ['Canais de 20/40 MHz em ambientes densos', 'mais canais reutilizáveis'],
                ['Potência equilibrada e sobreposição moderada', 'roaming saudável'],
                ['Poucos SSIDs', 'menos sobrecarga'],
                ['Segmentação de SSIDs por VLAN', 'segurança'],
                ['Atualizar firmware e drivers', 'correções e desempenho'],
                ['Monitorar utilização, retransmissões e clientes por AP', 'capacidade e previsão'],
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
                '"**O Wi-Fi está lento**" é um dos chamados **mais frequentes**. Quem lê **RSSI, SNR, banda, canal e utilização** e consegue **explicar ao time de rede** o que vê, **resolve mais rápido** e evita "reiniciar o AP" como solução universal.',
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
              texto: '**Potência máxima em todos os APs**: sobreposição e clientes presos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Canais iguais em APs vizinhos** (interferência co-canal).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Muitos SSIDs** ocupando o rádio.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instalar AP "no corredor"** sem projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Roteadores Wi-Fi domésticos** plugados na rede da empresa (ilegítimos e inseguros).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só no número de barras** do dispositivo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Largura de canal alta** (80/160 MHz) em ambientes densos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Redes sem fio são alvo.** SSIDs abertos, senhas compartilhadas e APs não autorizados expõem a empresa. Reporte APs suspeitos (**rogue**) e mantenha a autenticação corporativa e a segmentação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Num andar de escritório, as reclamações eram de **"vídeo travando"** ao caminhar. Os APs estavam com **potência máxima** e **2,4 GHz ligado** em todos. Após **reduzir a potência**, **priorizar 5 GHz**, ajustar **canais** e habilitar **802.11k/v/r**, as quedas sumiram **sem comprar equipamentos**. O **ajuste fino** valeu mais que **mais hardware**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: CSMA/CA, airtime e OFDMA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Wi-Fi usa **CSMA/CA**: cada dispositivo **escuta o canal** antes de transmitir e **espera um tempo aleatório** se estiver ocupado; não há detecção de colisão como no Ethernet. Por isso, o **tempo de uso do meio (airtime)** é o recurso escasso: dispositivos **lentos** (taxa baixa) **ocupam mais tempo** para enviar os mesmos dados e **atrasam todos**. **Taxas de dados mínimas** configuradas corretamente **expulsam** clientes muito lentos e **liberam airtime**. O **Wi-Fi 6 (ax)** introduz **OFDMA** (dividir um canal em **subcanais** para vários clientes simultâneos), **MU-MIMO** melhorado, **BSS Coloring** (reduz interferência co-canal) e **TWT** (economia de bateria). O **Wi-Fi 6E** adiciona a banda de **6 GHz**, e o **Wi-Fi 7** traz **canais de 320 MHz**, **Multi-Link Operation** e **modulação 4096-QAM**. Nos canais de **5 GHz**, alguns exigem **DFS** (detecção de radar) e podem **mudar de canal** automaticamente, causando **quedas breves**. **Regulamentação** (ANATEL, no Brasil) define **potências e canais** permitidos. Ferramentas como **analisadores de espectro**, **mapas de calor** e **telemetria da controladora** ajudam na operação. Adapte as recomendações ao seu ambiente e aos manuais do fabricante.',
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
                ['Bandas', '2,4 (alcance, poucos canais), 5 (capacidade), 6 (limpa, 6E/7)'],
                ['SSID ↔ VLAN', 'cada rede com política própria'],
                ['RSSI/SNR', 'qualidade real do enlace'],
                ['Roaming', '802.11k/v/r ajudam'],
                ['Potência', 'equilibrada; mais APs com menos potência'],
                ['Airtime', 'clientes lentos atrasam todos'],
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
                  'Por que o 2,4 GHz tem mais problemas de interferência?',
                  'porque tem poucos canais sem sobreposição e muitas fontes de interferência',
                ],
                [
                  'O que é um site survey?',
                  'um levantamento, previsto ou medido, para projetar a cobertura e a capacidade do Wi-Fi',
                ],
                [
                  'Por que potência máxima em todos os APs pode piorar a rede?',
                  'porque causa sobreposição e mantém clientes presos a APs distantes',
                ],
                [
                  'Para que servem 802.11k, v e r?',
                  'para ajudar o roaming com listas de vizinhos, sugestões de troca e transição rápida',
                ],
                [
                  'O que é airtime?',
                  'o tempo de uso do canal de rádio, recurso compartilhado entre os clientes',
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
                'Próxima aula: **802.1X, RADIUS e NAC**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
