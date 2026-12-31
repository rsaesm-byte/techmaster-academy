import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redes.m02.a02',
  resumo:
    'Wi-Fi: padrões 802.11, bandas 2,4/5/6 GHz, canais e interferência, SSID e BSSID, roaming, WPA2/WPA3 (Pessoal e Enterprise), 802.1X, riscos de redes abertas e como planejar e diagnosticar a cobertura.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Rede por rádio: conveniência com cuidados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Wi-Fi** (padrão IEEE 802.11) leva os dados pelo ar, em ondas de rádio. A conveniência vem com dois desafios: o **meio é compartilhado** (todos os dispositivos de um canal dividem o mesmo "espaço") e **qualquer pessoa ao alcance pode escutar** o sinal. Por isso, desempenho depende de bom planejamento de canais e cobertura, e a segurança depende de **criptografia e autenticação** corretas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Wi-Fi é como uma **sala onde todos conversam ao mesmo tempo**: só uma pessoa fala por vez em cada canal, e quanto mais gente e mais ruído, mais devagar fica. A criptografia é falar em um idioma que só os convidados entendem.',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Banda',
                'Alcance',
                'Velocidade',
                'Interferência',
                'Canais sem sobreposição',
              ],
              linhas: [
                [
                  '2,4 GHz',
                  'maior, atravessa melhor paredes',
                  'menor',
                  'alta (micro-ondas, Bluetooth, vizinhos)',
                  '3 (1, 6 e 11)',
                ],
                ['5 GHz', 'médio', 'alta', 'menor', 'muitos (alguns com radar/DFS)'],
                [
                  '6 GHz (Wi-Fi 6E/7)',
                  'menor',
                  'muito alta',
                  'mínima, banda nova',
                  'muitos, canais largos',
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
          titulo: 'Gerações do Wi-Fi',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nome comum', 'Padrão', 'Ano aprox.', 'Bandas', 'Destaque'],
              linhas: [
                ['Wi-Fi 4', '802.11n', '2009', '2,4 e 5 GHz', 'MIMO'],
                ['Wi-Fi 5', '802.11ac', '2014', '5 GHz', 'MU-MIMO no download'],
                [
                  'Wi-Fi 6 / 6E',
                  '802.11ax',
                  '2019 / 2021',
                  '2,4, 5 (e 6) GHz',
                  'OFDMA: melhor com muitos dispositivos',
                ],
                [
                  'Wi-Fi 7',
                  '802.11be',
                  '2024',
                  '2,4, 5 e 6 GHz',
                  'canais muito largos, múltiplos enlaces',
                ],
              ],
              legenda:
                'A velocidade real é bem menor que a "de catálogo", e é dividida entre os dispositivos ativos.',
            },
          ],
        },
        {
          titulo: 'Segurança: do aberto ao WPA3',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Protocolo', 'Situação', 'Observação'],
              linhas: [
                [
                  'Aberta (sem senha)',
                  '**insegura**',
                  'qualquer um escuta o tráfego; só com HTTPS/VPN',
                ],
                ['WEP', '**quebrado**', 'quebra em minutos; nunca usar'],
                ['WPA / TKIP', '**obsoleto**', 'evitar'],
                [
                  'WPA2-Personal (AES/CCMP)',
                  'aceitável',
                  'senha compartilhada; segura se a senha for forte',
                ],
                [
                  'WPA2/WPA3-Enterprise (802.1X)',
                  '**recomendado em empresas**',
                  'cada usuário se autentica com credenciais próprias',
                ],
                [
                  'WPA3-Personal (SAE)',
                  '**recomendado em casa**',
                  'resiste a ataques de dicionário offline',
                ],
              ],
              legenda:
                'Em empresas, prefira **802.1X** (usuário e senha ou certificado), assim desligar um colaborador não exige trocar a senha do Wi-Fi para todos.',
            },
          ],
        },
        {
          titulo: 'Termos importantes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significado'],
              linhas: [
                ['SSID', 'nome da rede (o que aparece na lista)'],
                ['BSSID', 'identificador (MAC) de cada ponto de acesso'],
                ['Roaming', 'trocar de ponto de acesso ao se mover, sem perder a conexão'],
                [
                  'RSSI / sinal',
                  'intensidade; em geral, −65 dBm ou melhor é bom; pior que −75 dBm é fraco',
                ],
                ['SNR', 'relação sinal/ruído: o que realmente determina a qualidade'],
                ['Controlador / mesh', 'gerenciam vários pontos de acesso de forma integrada'],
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
          titulo: 'Diagnosticando Wi-Fi lento ou instável',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Veja o sinal e a banda',
                  texto: 'O cliente está conectado em 2,4 GHz com sinal fraco?',
                },
                {
                  titulo: 'Conte quem está no ponto de acesso',
                  texto: 'Muitos dispositivos no mesmo AP dividem o canal.',
                },
                {
                  titulo: 'Procure interferência',
                  texto: 'Redes vizinhas no mesmo canal, micro-ondas, câmeras sem fio.',
                },
                {
                  titulo: 'Confira o ponto de acesso',
                  texto: 'Firmware, canal, potência e se há cabo de qualidade ligando o AP.',
                },
                {
                  titulo: 'Teste no cabo',
                  texto: 'Se no cabo está bom, o problema é o Wi-Fi; se não, é a rede por trás.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                'netsh wlan show interfaces        # SSID, BSSID, banda, canal, sinal (%), taxa de recepção/transmissão\nnetsh wlan show networks mode=bssid   # redes e canais ao redor\nnetsh wlan show wlanreport        # relatório HTML de conexões Wi-Fi do Windows',
              legenda: 'O `wlanreport` mostra desconexões e motivos ao longo dos últimos dias.',
            },
          ],
        },
        {
          titulo: 'Planejando a cobertura de um escritório',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Decisão', 'Boa prática'],
              linhas: [
                ['quantidade de APs', '1 a cada 15 a 25 pessoas, e cobertura sobreposta (~15%)'],
                [
                  'posição',
                  'no teto, no centro das áreas de uso, longe de paredes grossas e metal',
                ],
                ['canais', '2,4 GHz: 1, 6 e 11; 5 GHz: canais diferentes em APs vizinhos'],
                ['potência', 'nem sempre no máximo; deve ser equilibrada com a do cliente'],
                [
                  'redes (SSIDs)',
                  'poucos: corporativa, visitantes (isolada) e IoT; cada SSID consome tempo de ar',
                ],
                ['cabeamento', 'cabo Cat6 até cada AP, com PoE'],
              ],
              legenda:
                'Um **levantamento de campo** (*site survey*) com ferramentas apropriadas evita planejar no escuro.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nos chamados de Wi-Fi, a pergunta que mais ajuda é "**onde** e **quando**?". Problemas em um lugar específico apontam para cobertura ou interferência; problemas em um horário (início do expediente, reuniões) apontam para excesso de dispositivos; problemas só em um aparelho apontam para o driver ou a configuração do cliente. Documentar o local exato e o AP ao qual o cliente estava associado (BSSID) permite à equipe de rede agir com precisão.',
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
                '**Rede de visitantes ligada na rede interna:** quem entra no Wi-Fi de visitantes passa a alcançar sistemas internos. Isole por VLAN e firewall.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Senha única e antiga compartilhada por todos:** impossível revogar para uma pessoa só. Use 802.1X ou senhas individuais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escolher canais ao acaso ou com tudo em "auto" sem verificar:** APs vizinhos se atrapalham.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Potência máxima em todos os APs:** o AP "grita" mais do que o notebook consegue responder e cria sinais pegajosos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conectar-se a Wi-Fi aberto sem proteção:** é fácil montar uma rede falsa com o mesmo nome (*evil twin*).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**WPS e senhas padrão** do roteador são vulnerabilidades conhecidas. Desative o WPS e altere as credenciais administrativas.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda tarde, o Wi-Fi da sala de reuniões fica lento. O levantamento mostra que o AP da sala usa o canal 6 em 2,4 GHz, o mesmo de quatro redes vizinhas, e que os notebooks estão presos nessa banda por sinal insistente. A solução: habilitar o direcionamento de banda (*band steering*) para o 5 GHz, mudar o canal e reduzir a potência do AP do corredor. Reclamações cessaram e nenhum equipamento novo foi comprado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: 802.1X e o que acontece ao autenticar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No WPA2/WPA3-Enterprise, o dispositivo (*suplicante*) fala com o AP (*autenticador*), que repassa a conversa a um servidor **RADIUS** (*servidor de autenticação*), ligado ao diretório (como o Active Directory). O método (por exemplo EAP-TLS, com certificados, ou PEAP, com usuário e senha) prova quem é o usuário; se aprovado, o servidor entrega a **chave de sessão** e pode até indicar a **VLAN** em que o usuário vai entrar. Cada usuário recebe chaves diferentes, por isso espiar o tráfego do vizinho deixa de ser possível.',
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
                ['Bandas', '2,4 alcança mais; 5 e 6 são mais rápidas'],
                ['Canais 2,4 GHz', '1, 6 e 11'],
                ['Segurança', 'WPA3 ou WPA2-Enterprise'],
                ['WEP e aberto', 'não usar sem proteção'],
                ['802.1X', 'autenticação individual via RADIUS'],
                ['Visitantes', 'rede isolada'],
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
                ['Quais canais não se sobrepõem em 2,4 GHz?', '1, 6 e 11'],
                [
                  'Por que preferir 802.1X em empresas?',
                  'cada usuário tem credenciais próprias, fáceis de revogar',
                ],
                ['O que é um SSID?', 'o nome da rede Wi-Fi'],
                ['Por que não usar Wi-Fi aberto sem VPN?', 'o tráfego pode ser escutado'],
                ['Como isolar visitantes?', 'VLAN própria e regras de firewall'],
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
                'Próxima aula: **HTTPS e TLS**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
