import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m01.a01',
  resumo:
    'Windows Server: funções e recursos, AD DS, DNS, DHCP, servidor de arquivos, DFS, IIS, Hyper-V, ADCS, NPS, impressão, Server Manager, Windows Admin Center, PowerShell, RSAT, Server Core, edições Standard e Datacenter, licenciamento, princípio da função mínima, superfície de ataque.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Um servidor, vários serviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **servidor** oferece serviços a **muitos clientes** ao mesmo tempo. No **Windows Server**, cada serviço que a máquina presta é uma **função** (*role*), e os complementos são **recursos** (*features*). Uma mesma máquina pode acumular funções, mas em ambientes corporativos o comum é **separar as funções críticas** (diretório, certificados, arquivos, aplicações) em servidores distintos, para **reduzir o impacto de uma falha** e a **superfície de ataque**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **condomínio**: há a portaria (autenticação, o AD), a administração que cuida das plantas (DNS e DHCP), o arquivo morto (servidor de arquivos) e o salão de festas (aplicações web). Cada setor é uma **função**. Se tudo funcionasse numa sala só, um problema em um serviço afetaria todos os outros, e o risco de invasão seria maior.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Função', 'Para que serve', 'Observação'],
              linhas: [
                [
                  'AD DS',
                  'diretório e autenticação (usuários, computadores, grupos)',
                  'coração do ambiente Windows corporativo',
                ],
                ['DNS', 'resolução de nomes', 'o AD depende do DNS correto'],
                ['DHCP', 'entrega de endereços IP', 'escopos, reservas, redundância'],
                [
                  'Servidor de arquivos e DFS',
                  'compartilhamento e namespace',
                  'permissões, quotas, replicação',
                ],
                ['IIS', 'servidor web', 'aplicações e sites'],
                ['Hyper-V', 'virtualização', 'VMs no próprio Windows Server'],
                ['ADCS', 'autoridade certificadora', 'certificados internos'],
                ['NPS', 'RADIUS', 'Wi-Fi corporativo e VPN'],
                ['Serviços de impressão', 'filas e drivers', 'gerência centralizada'],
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
          titulo: 'Ferramentas de administração',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Uso', 'Quando escolher'],
              linhas: [
                [
                  'Server Manager',
                  'painel local e de vários servidores',
                  'tarefas gráficas do dia a dia',
                ],
                [
                  'Windows Admin Center',
                  'administração web de servidores, clusters e VMs',
                  'gestão centralizada moderna',
                ],
                [
                  'PowerShell',
                  'linha de comando com objetos e automação',
                  'tarefas repetidas, relatórios, lotes',
                ],
                [
                  'RSAT',
                  'ferramentas de administração nas estações de TI',
                  'administrar sem entrar no servidor',
                ],
                [
                  'Console MMC',
                  'snap-ins (Usuários e Computadores do AD, DNS, DHCP)',
                  'administração clássica',
                ],
                ['Gerenciador de Eventos / `Get-WinEvent`', 'logs do sistema', 'diagnóstico'],
              ],
              legenda:
                'Administrar **de uma estação** com RSAT e PowerShell remoto evita **entrar interativamente** nos servidores, o que reduz o risco de exposição de credenciais.',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Listar funções e recursos instalados (exemplo; exige permissão de administrador)\nGet-WindowsFeature | Where-Object Installed | Select-Object Name, DisplayName\n\n# Instalar uma função com as ferramentas de gerenciamento (teste primeiro com -WhatIf)\nInstall-WindowsFeature -Name DHCP -IncludeManagementTools -WhatIf\n\n# Ver serviços parados que deveriam estar em execução\nGet-Service | Where-Object { $_.StartType -eq "Automatic" -and $_.Status -ne "Running" } |\n    Select-Object Name, Status, StartType',
              legenda:
                'O parâmetro **`-WhatIf`** mostra o que **aconteceria**, sem fazer. Comandos de exemplo: teste em laboratório antes de usar em produção.',
            },
          ],
        },
        {
          titulo: 'Server Core e superfície de ataque',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Server Core** é a instalação **sem interface gráfica completa**: administra-se por PowerShell, Windows Admin Center ou RSAT. Tem **menos componentes**, portanto **menos atualizações**, **menos reinícios** e **menor superfície de ataque**. É a escolha recomendada para muitas funções (AD DS, DNS, DHCP, Hyper-V, arquivos). A **Experiência Desktop** é útil em aplicações que exigem interface, ou para quem ainda está aprendendo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'Server Core', 'Com Experiência Desktop'],
              linhas: [
                ['Interface', 'linha de comando/ferramentas remotas', 'gráfica completa'],
                ['Superfície de ataque', 'menor', 'maior'],
                ['Patches e reinícios', 'menos', 'mais'],
                ['Consumo de recursos', 'menor', 'maior'],
                ['Curva de aprendizado', 'maior no início', 'menor no início'],
                ['Compatibilidade de aplicações', 'pode ter limites', 'ampla'],
              ],
            },
          ],
        },
        {
          titulo: 'Edições e licenciamento (visão geral)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As edições principais são **Standard** e **Datacenter**; a diferença mais citada é o **direito de virtualização** (quantas VMs Windows podem rodar licenciadas por host) e alguns recursos avançados de armazenamento e rede. O licenciamento usa **licenças por núcleo**, e **CALs** (licenças de acesso de cliente) para usuários ou dispositivos. **Regras e versões mudam**: confirme sempre com a documentação oficial da Microsoft ou com o time de licenciamento da organização.',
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
          titulo: 'Roteiro para entender um servidor que você não conhece',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o servidor',
                  texto: 'Nome, função, ambiente (produção ou teste), responsável, criticidade.',
                },
                {
                  titulo: 'Veja as funções instaladas',
                  texto: 'Server Manager ou `Get-WindowsFeature`.',
                },
                {
                  titulo: 'Veja os serviços e o que está parado',
                  texto: 'Serviços automáticos que não estão em execução são pistas.',
                },
                {
                  titulo: 'Confira o espaço em disco e a memória',
                  texto: 'Disco cheio derruba serviços.',
                },
                {
                  titulo: 'Leia os eventos recentes',
                  texto: 'Erros e avisos do sistema e da aplicação.',
                },
                {
                  titulo: 'Veja as atualizações e o último reinício',
                  texto: 'Última instalação de patches e uptime.',
                },
                {
                  titulo: 'Consulte o CMDB e a documentação',
                  texto: 'Quem depende desse servidor? Há runbook?',
                },
                {
                  titulo: 'Só então mexa, com plano de reversão',
                  texto: 'Mudanças seguem o processo de gestão de mudanças.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Um inventário simples com PowerShell',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '$computador = $env:COMPUTERNAME\n$so = Get-CimInstance Win32_OperatingSystem\n$disco = Get-CimInstance Win32_LogicalDisk -Filter "DriveType=3"\n\n[pscustomobject]@{\n    Servidor      = $computador\n    Sistema       = $so.Caption\n    UltimoBoot    = $so.LastBootUpTime\n    MemoriaLivreGB = [math]::Round($so.FreePhysicalMemory / 1MB, 1)\n    DiscoC_LivreGB = [math]::Round(($disco | Where-Object DeviceID -eq "C:").FreeSpace / 1GB, 1)\n} | Format-List',
              legenda:
                'O resultado é um **objeto** que você pode exportar (`Export-Csv`) para montar um inventário. Exemplo ilustrativo, com dados do próprio servidor; não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Princípio da função mínima',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Boa prática', 'Por quê'],
              linhas: [
                [
                  'Uma função crítica por servidor, quando possível',
                  'falha e ataque ficam contidos',
                ],
                ['Instalar só o necessário', 'menos componentes, menos vulnerabilidades'],
                ['Remover funções que não são mais usadas', 'reduz a superfície de ataque'],
                ['Padronizar a imagem de instalação', 'previsibilidade e suporte'],
                ['Documentar cada servidor', 'quem responde e quem depende dele'],
                ['Separar ambientes', 'teste não afeta produção'],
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
                'No suporte e na infraestrutura, **entender o que cada função faz e do que depende** acelera o diagnóstico: se o login falha, você pensa em **AD, DNS, relógio e rede**; se o compartilhamento some, pensa em **servidor de arquivos, DFS e permissões**. Isso também ajuda a **escalar chamados com clareza** ao time certo.',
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
              texto: '**Tudo em um servidor só:** uma falha derruba todos os serviços.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instalar funções "por precaução":** cada componente é uma porta a mais para atacar e atualizar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Administrar por sessão remota interativa com conta de domínio privilegiada** em servidores comuns: credenciais ficam expostas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alterar servidor de produção sem mudança registrada.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer licenças e CALs:** risco legal e financeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Servidor sem dono:** ninguém sabe o que faz e ninguém o atualiza.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar o firewall "para testar" e esquecer.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ambiente de laboratório não é produção.** Teste comandos e mudanças em laboratório e use `-WhatIf`. Nunca execute um script copiado sem entender cada linha.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um servidor antigo acumulava **DHCP, impressão e arquivos**. Um dia, uma atualização exigiu reinício em horário comercial, e os três serviços pararam juntos: ninguém recebeu IP novo, ninguém imprimiu e as pastas sumiram. A equipe **separou as funções** em servidores distintos, com **DHCP redundante**, e combinou **janelas de manutenção**. O incidente virou um **projeto de melhoria**, com documentação e dono para cada servidor.',
            },
          ],
        },
        {
          titulo: 'Por dentro: funções, serviços e dependências',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Funções do Windows Server instalam **serviços**, **componentes** e **regras de firewall**. Muitos serviços têm **dependências** (o DHCP depende da pilha de rede; o AD DS depende do DNS e do relógio correto). Por isso a ordem de inicialização importa, e em **falhas após reinício** é comum encontrar um serviço que **não subiu** porque outro não estava disponível. A **administração remota** usa protocolos como **WinRM** (PowerShell remoto) e **RPC**, com autenticação Kerberos no domínio. O **Windows Admin Center** conecta-se por **HTTPS** e usa PowerShell por baixo. Em **conformidade**, *baselines* de segurança (CIS e Microsoft Security Baseline) padronizam a configuração; **GPO** e ferramentas de gerência de configuração as aplicam. A **edição** e a **versão** do sistema têm **ciclos de suporte** com datas de fim: um servidor fora de suporte **não recebe correções de segurança**, o que o torna risco. Confira as datas na documentação oficial (ciclo de vida do produto).',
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
                ['Função x recurso', 'função = serviço prestado; recurso = complemento'],
                ['Funções comuns', 'AD DS, DNS, DHCP, arquivos, IIS, Hyper-V, ADCS, NPS'],
                ['Ferramentas', 'Server Manager, WAC, PowerShell, RSAT'],
                ['Server Core', 'sem GUI; menor superfície de ataque'],
                ['Função mínima', 'só o necessário, um serviço crítico por servidor'],
                ['-WhatIf', 'simula antes de executar'],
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
                  'O que é uma função (role) no Windows Server?',
                  'um serviço que o servidor presta, como AD DS, DNS ou DHCP',
                ],
                [
                  'Qual a vantagem do Server Core?',
                  'menor superfície de ataque, menos patches e menos recursos consumidos',
                ],
                [
                  'Para que serve o parâmetro -WhatIf?',
                  'mostrar o que o comando faria, sem executar a alteração',
                ],
                [
                  'Por que separar funções críticas em servidores diferentes?',
                  'para conter falhas e reduzir o impacto de ataques',
                ],
                [
                  'Por que conferir o ciclo de vida do sistema?',
                  'porque versões sem suporte não recebem correções de segurança',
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
                'Próxima aula: **AD avançado: replicação, FSMO e saúde**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
