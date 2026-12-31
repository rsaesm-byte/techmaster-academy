import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m01.a05',
  resumo:
    'Ferramentas de diagnóstico no Windows para suporte: Gerenciador de Tarefas, Monitor de Recursos, Visualizador de Eventos, Gerenciador de Dispositivos, Serviços, msinfo32, ipconfig, ping, nslookup, tracert, sfc, DISM, gpresult e boas práticas de uso seguro.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A caixa de ferramentas do analista',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Windows traz, sem instalar nada, ferramentas para **observar** o que acontece no computador: processos, recursos, eventos, rede, dispositivos, políticas aplicadas. Saber qual ferramenta usar para cada pergunta é o que permite diagnosticar com rapidez. Esta aula trata das de **leitura e verificação**, que não alteram o sistema, e identifica as de **reparo**, que exigem cuidado e autorização.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **painel de um carro**: velocímetro, temperatura, luzes de aviso. Você não conserta olhando o painel, mas ele indica **onde** olhar. As ferramentas de reparo são a oficina: só entram quando o diagnóstico justifica.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Ferramenta'],
              linhas: [
                [
                  'O que está consumindo CPU, memória ou disco?',
                  'Gerenciador de Tarefas / Monitor de Recursos',
                ],
                ['O que aconteceu e quando?', 'Visualizador de Eventos'],
                ['Qual a configuração da máquina?', '`msinfo32` (Informações do Sistema)'],
                ['Um dispositivo ou driver falha?', 'Gerenciador de Dispositivos'],
                ['Um serviço está parado?', '`services.msc`'],
                ['Como está a rede?', '`ipconfig`, `ping`, `nslookup`, `tracert`'],
                ['Quais políticas foram aplicadas?', '`gpresult` / `rsop`'],
                ['Arquivos de sistema íntegros?', '`sfc /scannow`, `DISM`'],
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
          titulo: 'Desempenho: Gerenciador de Tarefas e Monitor de Recursos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aba / recurso', 'O que observar'],
              linhas: [
                ['Processos', 'quem usa mais CPU, memória, disco e rede'],
                [
                  'Desempenho',
                  'uso geral ao longo do tempo; memória em 90% ou mais é sinal de alerta',
                ],
                ['Inicializar', 'programas que iniciam com o Windows e seu impacto'],
                ['Serviços', 'estado dos serviços (em execução, parado)'],
                [
                  'Monitor de Recursos (`resmon`)',
                  'detalhes de disco (qual arquivo), rede (qual conexão) e memória',
                ],
              ],
              legenda:
                'Observe **padrões**: um pico curto é normal; uso alto **constante** com o computador ocioso indica problema.',
            },
          ],
        },
        {
          titulo: 'Rede: o básico em linha de comando',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                'ipconfig /all                 # endereço IP, máscara, gateway, DNS, DHCP\nping 127.0.0.1                # pilha de rede local funciona?\nping <gateway>                # alcança o roteador?\nping 8.8.8.8                  # alcança a internet por IP?\nnslookup intranet.exemplo.local   # o DNS resolve o nome?\ntracert servidor.exemplo.local    # por onde passa o caminho até o destino?',
              legenda:
                'Os comandos de rede **só leem** informações. Os nomes acima são fictícios: use os da sua rede.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Resultado', 'Interpretação'],
              linhas: [
                ['IP começando em `169.254.x.x`', 'o computador não recebeu endereço do DHCP'],
                ['`ping` ao gateway falha', 'problema local (cabo, Wi-Fi, VLAN, configuração)'],
                ['`ping` por IP funciona e por nome não', 'problema de **DNS**'],
                [
                  '`ping` funciona, mas o sistema não abre',
                  'problema na aplicação, porta, firewall ou proxy',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Eventos, serviços e políticas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                "# eventos de erro recentes do sistema (somente leitura)\nGet-WinEvent -FilterHashtable @{LogName='System'; Level=2; StartTime=(Get-Date).AddHours(-4)} -MaxEvents 20 |\n  Select-Object TimeCreated, ProviderName, Id, Message\n\n# estado de um serviço\nGet-Service -Name Spooler\n\n# políticas de grupo aplicadas ao usuário e ao computador\ngpresult /r",
              legenda:
                '`Level=2` filtra eventos de **erro**. O horário do evento ajuda a ligá-lo ao momento em que o usuário viu o problema.',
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
          titulo: 'Computador lento: sequência de verificação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Gerenciador de Tarefas',
                  texto: 'Quem consome CPU, memória e disco? É constante ou em picos?',
                },
                {
                  titulo: 'Disco',
                  texto: 'Espaço livre abaixo de 10% ou disco a 100% por muito tempo?',
                },
                { titulo: 'Inicialização', texto: 'Muitos programas iniciando com o Windows?' },
                { titulo: 'Eventos', texto: 'Há erros de disco, driver ou serviço no período?' },
                {
                  titulo: 'Atualizações e antivírus',
                  texto: 'Alguma varredura ou atualização em andamento?',
                },
                { titulo: 'Hardware', texto: 'Memória suficiente? Disco antigo? Temperatura?' },
              ],
            },
          ],
        },
        {
          titulo: 'Sem rede: sequência por camadas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Físico', texto: 'Cabo conectado? Wi-Fi ligado? Luz da porta?' },
                {
                  titulo: 'IP',
                  texto: '`ipconfig /all`: endereço válido, gateway e DNS corretos?',
                },
                { titulo: 'Gateway', texto: '`ping` ao gateway.' },
                { titulo: 'Internet', texto: '`ping` a um IP externo.' },
                { titulo: 'Nomes', texto: '`nslookup` e `ping` por nome.' },
                {
                  titulo: 'Aplicação',
                  texto: 'O sistema abre? Proxy, certificado, VPN, firewall?',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Ferramentas de reparo (com cautela)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Para quê', 'Cuidados'],
              linhas: [
                [
                  '`sfc /scannow`',
                  'verifica e repara arquivos de sistema',
                  'demora; precisa de administrador; registre o resultado',
                ],
                [
                  '`DISM /Online /Cleanup-Image /RestoreHealth`',
                  'repara a imagem do Windows',
                  'precisa de rede ou fonte; só se `sfc` indicar falha',
                ],
                [
                  '`chkdsk`',
                  'verifica o disco',
                  'pode exigir reinício e demorar muito; cuidado com discos com defeito',
                ],
                [
                  'Restauração do Sistema',
                  'volta a um ponto anterior',
                  'pode remover programas instalados depois',
                ],
                [
                  'Redefinir rede (`netsh` / Configurações)',
                  'limpa configurações de rede',
                  'pode remover VPNs e perfis Wi-Fi',
                ],
              ],
              legenda:
                'Sempre pergunte: "isso é reversível? há backup? tenho autorização?" antes de usar uma ferramenta de reparo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dominar essas ferramentas torna o atendimento muito mais rápido e dá **evidências** para escalar ("DNS não resolve, o ping por IP funciona") em vez de impressões ("a internet está ruim"). Muitos problemas são resolvidos em minutos com `ipconfig`, Eventos e Gerenciador de Tarefas. Em ambientes corporativos, acrescente a isso as ferramentas autorizadas pela empresa (acesso remoto, inventário, antivírus), sempre dentro das políticas.',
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
                '**Encerrar processos às cegas:** processos do sistema ou do antivírus não devem ser finalizados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Executar comandos copiados da internet** sem entender o efeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar contas com privilégios** para tudo: aplique o menor privilégio necessário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar a hora dos eventos:** correlacione com o momento do problema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reparar sem backup** (formatar, apagar perfil, `chkdsk` em disco com falhas).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar antivírus ou firewall** "para testar" sem autorização.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alterar o Registro** sem necessidade e sem exportar a chave antes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Máquinas corporativas** têm políticas de segurança e de gerenciamento: mudanças locais podem ser revertidas por GPO ou violar normas. Siga os procedimentos aprovados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário dizia que "a internet cai toda hora". O analista rodou `ipconfig /all` e viu um endereço `169.254.x.x` intermitente: o computador perdia o endereço DHCP. Ao comparar com outros equipamentos da mesma tomada de rede, o problema sumia com outro cabo. A causa era um **cabo de rede com mau contato**, e o problema só era visível no **momento da falha**. Capturar evidência (a saída do comando) no instante do problema mudou o rumo do diagnóstico.',
            },
          ],
        },
        {
          titulo: 'Por dentro: logs do Windows e contadores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Windows registra eventos em **logs** (Sistema, Aplicativo, Segurança, além de logs específicos de serviços) com **ID** e **fonte**: o ID do evento, junto com a mensagem, é a chave para pesquisar e correlacionar. Eventos de nível **Crítico** e **Erro** merecem atenção primeiro, mas um conjunto de **Avisos** pode revelar a causa (por exemplo, avisos de disco antes de uma falha). Já os **contadores de desempenho** medem séries temporais (fila de disco, páginas por segundo, tempo de CPU), úteis quando é preciso provar que a lentidão ocorre em um intervalo específico. Em ambientes com muitos computadores, essas informações são coletadas por ferramentas de monitoramento centralizadas.',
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
                ['Desempenho', 'Gerenciador de Tarefas e Monitor de Recursos'],
                ['Eventos', 'Visualizador de Eventos com data e hora'],
                ['Rede', '`ipconfig`, `ping`, `nslookup`, `tracert`, por camadas'],
                ['Políticas', '`gpresult /r`'],
                ['Reparo', '`sfc`/`DISM`/`chkdsk` com cautela e autorização'],
                ['Evidência', 'registrar saídas e horários'],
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
                ['Qual ferramenta mostra o consumo de CPU e memória?', 'Gerenciador de Tarefas'],
                ['O que indica um IP `169.254.x.x`?', 'falha em obter endereço do DHCP'],
                ['Se o ping por IP funciona e por nome não, o que suspeitar?', 'o DNS'],
                [
                  'Que cuidados tomar antes de ferramentas de reparo?',
                  'autorização, backup e saber se é reversível',
                ],
                [
                  'Por que correlacionar eventos com o horário?',
                  'para ligar o erro ao momento do problema',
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
                'Próxima aula: **Active Directory na prática do suporte**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
