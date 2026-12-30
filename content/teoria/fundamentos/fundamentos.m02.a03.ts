import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m02.a03',
  resumo:
    'Como cada dispositivo ganha um endereço na rede, o que significa o /24, como uma máscara separa "rede" de "dispositivo" e como calcular quantos endereços cabem numa sub-rede.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Endereços para se achar na rede',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para trocar dados, dois dispositivos precisam se encontrar. Cada um recebe um **endereço IP**, como um endereço de casa: parte identifica a "rua" (a **rede**) e parte identifica a "casa" (o **dispositivo**). Entender essa divisão permite organizar redes, resolver problemas de conexão e entender termos como máscara, gateway e CIDR.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um endereço IPv4 é um número de 32 bits, escrito em 4 blocos (octetos) de 0 a 255, separados por pontos: 192.168.1.10. Cada octeto tem 8 bits.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'IP', texto: 'Endereço do dispositivo na rede.' },
                {
                  termo: 'Máscara de sub-rede',
                  texto: 'Diz quantos bits do endereço são da rede e quantos são do dispositivo.',
                },
                {
                  termo: 'Gateway',
                  texto:
                    'O dispositivo (geralmente o roteador) que leva o tráfego para fora da rede.',
                },
                { termo: 'CIDR', texto: 'Notação /n: quantos bits iniciais pertencem à rede.' },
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
          titulo: 'Rede e dispositivo: a máscara',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A máscara marca com 1 os bits da parte de rede e com 0 os da parte de dispositivo. A máscara 255.255.255.0 tem 24 bits 1 seguidos, por isso se escreve **/24**: os três primeiros octetos são a rede; o último, o dispositivo.',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Notação',
                'Máscara',
                'Bits de dispositivo',
                'Endereços totais',
                'Hosts utilizáveis',
              ],
              linhas: [
                ['/8', '255.0.0.0', '24', '16.777.216', '16.777.214'],
                ['/16', '255.255.0.0', '16', '65.536', '65.534'],
                ['/24', '255.255.255.0', '8', '256', '254'],
                ['/26', '255.255.255.192', '6', '64', '62'],
                ['/30', '255.255.255.252', '2', '4', '2'],
              ],
              legenda:
                'Hosts utilizáveis = total - 2: um endereço é o da rede e outro é o broadcast.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Fórmula: com **h** bits de dispositivo, há 2 elevado a h endereços, dos quais **2^h - 2** podem ser usados por dispositivos.',
            },
          ],
        },
        {
          titulo: 'Endereços especiais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Endereço (exemplo)', 'Papel'],
              linhas: [
                [
                  'Primeiro da sub-rede (ex.: 192.168.1.0)',
                  'endereço da rede; não se atribui a um dispositivo',
                ],
                ['Último da sub-rede (ex.: 192.168.1.255)', 'broadcast: fala com todos da rede'],
                ['127.0.0.1', 'loopback: "eu mesmo"'],
                [
                  '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16',
                  'faixas privadas, usadas dentro de casas e empresas e não roteadas na internet',
                ],
                ['192.0.2.0/24', 'faixa reservada para documentação e exemplos'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Seu roteador de casa usa NAT: todos os dispositivos privados saem para a internet com um único endereço público. Por isso dois vizinhos podem ter o mesmo 192.168.1.10 sem conflito.',
            },
          ],
        },
        {
          titulo: 'IPv4 e IPv6',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O IPv4 tem cerca de 4,3 bilhões de endereços (2 elevado a 32), que já não bastam para tantos dispositivos. O **IPv6** usa 128 bits e escreve em hexadecimal (por exemplo, 2001:db8::1, faixa de documentação), oferecendo endereços praticamente ilimitados. Os dois convivem hoje.',
            },
          ],
        },
        {
          titulo: 'DHCP, gateway e DNS: o trio que faz a rede "funcionar"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando você conecta um aparelho, três informações costumam chegar automaticamente por **DHCP**: o endereço IP, a máscara e o gateway, além do servidor DNS. Se uma delas estiver errada, o sintoma é típico: sem IP, nada funciona; sem gateway, só se fala com a própria rede; sem DNS, os sites por nome falham, mas por número funcionam.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Provável causa', 'Teste rápido'],
              linhas: [
                [
                  'Endereço começa com 169.254',
                  'o DHCP não respondeu (autoconfiguração)',
                  'verificar cabo, Wi-Fi e servidor DHCP',
                ],
                [
                  'Acessa a rede local, mas não a internet',
                  'gateway ausente ou errado',
                  'ping no gateway',
                ],
                [
                  'Acessa por IP, mas não por nome',
                  'DNS errado ou fora do ar',
                  'ping 8.8.8.8 e depois ping de um nome',
                ],
                [
                  'Funciona e cai de vez em quando',
                  'IP duplicado na rede',
                  'conferir quem mais usa o mesmo IP',
                ],
              ],
              legenda:
                'Diagnosticar de dentro para fora: placa, IP, gateway, internet por número, internet por nome.',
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
          titulo: 'Calculando uma sub-rede passo a passo',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**Rede 192.168.1.0/26.** Bits de dispositivo = 32 - 26 = 6. Endereços totais = 2^6 = 64. Hosts utilizáveis = 62. Os blocos de 64 em 64: 192.168.1.0 a .63; .64 a .127; .128 a .191; .192 a .255.',
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ache os bits de dispositivo',
                  texto: '32 menos o número depois da barra.',
                },
                { titulo: 'Calcule o total', texto: '2 elevado aos bits de dispositivo.' },
                { titulo: 'Subtraia 2', texto: 'Hosts utilizáveis = total - 2.' },
                {
                  titulo: 'Descubra os blocos',
                  texto:
                    'O tamanho do bloco é o total de endereços; a rede começa em múltiplos desse tamanho.',
                },
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Exemplo do dispositivo 192.168.1.70 com /26: ele está no bloco .64 a .127. Endereço da rede: 192.168.1.64. Broadcast: 192.168.1.127. Primeiro host: .65; último host: .126.',
            },
          ],
        },
        {
          titulo: 'No código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function hostsUteis(prefixo) {\n  const bitsHost = 32 - prefixo;\n  return Math.max(0, 2 ** bitsHost - 2);\n}\nconsole.log(hostsUteis(24)); // 254\nconsole.log(hostsUteis(26)); // 62\nconsole.log(hostsUteis(30)); // 2',
              legenda: 'Dez linhas resolvem a conta que você faz no papel.',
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
                '**Esquecer de subtrair 2.** O primeiro e o último endereço da sub-rede não são de dispositivos. Uma /24 tem 256 endereços, mas só 254 hosts.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dois dispositivos com o mesmo IP na mesma rede.** Causa conflito e quedas intermitentes. Em redes domésticas e corporativas, o **DHCP** distribui os endereços automaticamente para evitar isso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sub-redes que se sobrepõem.** Ao dividir uma rede, cada bloco deve ser exclusivo; blocos que se sobrepõem fazem o tráfego ir para o lugar errado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Máscara e gateway errados são causas clássicas de "tenho IP mas não saio para a internet": se o gateway não está dentro da mesma sub-rede do dispositivo, ele não é alcançável.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Planeje uma faixa de endereços por finalidade (usuários, servidores, visitantes) e deixe folga para crescer.',
                'Documente o plano: qual faixa é de quem.',
                'Reserve endereços fixos para servidores e impressoras e use DHCP para o resto.',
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
                ['IPv4', '32 bits em 4 octetos'],
                ['/24', '255.255.255.0; 254 hosts'],
                ['Fórmula', 'hosts = 2^(32 - prefixo) - 2'],
                ['Rede e broadcast', 'primeiro e último endereços; não são de hosts'],
                ['Faixas privadas', '10/8, 172.16/12, 192.168/16'],
                ['Gateway', 'sai da rede'],
                ['IPv6', '128 bits; escrito em hexadecimal'],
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
                ['Quantos hosts cabem numa /28?', '2^4 - 2 = 14'],
                ['A máscara /16 é qual?', '255.255.0.0'],
                ['192.168.1.255 em /24 é o quê?', 'broadcast'],
                ['Para que serve o NAT?', 'compartilhar um IP público entre dispositivos privados'],
                ['O que é o gateway?', 'porta de saída da rede'],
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
                'Faça os exercícios e o laboratório de sub-redes.',
                'Próxima aula: **DNS e HTTP**, o que acontece quando você digita um site.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
