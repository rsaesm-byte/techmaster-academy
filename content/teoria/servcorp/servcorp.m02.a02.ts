import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m02.a02',
  resumo:
    'VDI e perfis: Citrix, delivery controller, StoreFront, gateway, VDA, RDSH multissessão, VDI persistente e não persistente, imagem mestre, Machine Creation Services, Provisioning, perfis, FSLogix, profile container, logon lento, IOPS, boot storm, licenças, capacidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O computador do usuário mora no servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **VDI** (*Virtual Desktop Infrastructure*) e em soluções como o **Citrix**, a área de trabalho do usuário **roda no data center** e é **exibida remotamente** no dispositivo dele. Isso centraliza **segurança**, **atualizações** e **dados**, e permite trabalhar de qualquer lugar; em troca, **a qualidade da experiência depende** da infraestrutura: hosts, armazenamento, rede, licenças e **perfis**. Um único elo fraco prejudica **muitos usuários ao mesmo tempo**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como um **serviço de táxi corporativo**: em vez de cada pessoa ter o próprio carro (PC), a empresa mantém uma **frota central**. Se a garagem, o combustível ou as rotas falharem, **todo mundo** atrasa. Já a manutenção fica muito mais simples: troca-se o modelo uma vez e toda a frota é atualizada.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Função'],
              linhas: [
                ['Hosts e hipervisor', 'executam as VMs ou os servidores multissessão'],
                ['VDA (agente)', 'software que expõe a sessão ao usuário'],
                ['Delivery Controller', 'decide qual recurso entregar e gerencia o site'],
                ['StoreFront / portal', 'lista os aplicativos e desktops do usuário'],
                ['Gateway', 'acesso externo seguro (com MFA)'],
                ['Banco de dados do site', 'estado e configuração'],
                ['Licenças', 'direito de uso, limites de sessões'],
                ['Armazenamento rápido', 'IOPS para boot e logon'],
                ['Perfis (FSLogix etc.)', 'configurações e dados do usuário'],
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
          titulo: 'Tipos de entrega e de desktop',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Como funciona', 'Vantagem', 'Atenção'],
              linhas: [
                [
                  'VDI persistente',
                  'cada usuário tem a sua VM, que mantém alterações',
                  'personalização, aplicações individuais',
                  'mais VMs para atualizar e proteger',
                ],
                [
                  'VDI não persistente',
                  'a VM volta ao estado da imagem a cada sessão',
                  'padronização, fácil de reparar',
                  'depende de bom perfil e de apps na imagem',
                ],
                [
                  'Multissessão (RDSH)',
                  'vários usuários no mesmo servidor',
                  'eficiência de recursos',
                  'um usuário pesado afeta os outros',
                ],
                [
                  'Aplicativos publicados',
                  'só o app é entregue',
                  'leve e controlado',
                  'compatibilidade e impressão',
                ],
              ],
            },
            {
              tipo: 'texto',
              texto:
                'A **imagem mestre** é o "molde": atualizada em janela e distribuída para as VMs. Um **erro na imagem afeta todos** que a usam, por isso o processo exige **teste (piloto)** e **reversão** fácil.',
            },
          ],
        },
        {
          titulo: 'Perfis de usuário e o logon lento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **perfil** reúne configurações, documentos locais, cache e dados de aplicativos. Em desktops **não persistentes**, é preciso **levar o perfil até a sessão**. Perfis **grandes**, **corrompidos** ou **servidos por armazenamento lento** deixam o **logon demorado** e são **a causa mais comum** de reclamações. O **FSLogix** monta o perfil como um **disco virtual (VHD/VHDX)** de um compartilhamento de rede, dando ao usuário a sensação de perfil local. Outras soluções (Citrix Profile Management) têm o mesmo objetivo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Ação típica'],
              linhas: [
                [
                  'Logon lento de um usuário',
                  'perfil grande, cache de e-mail/Teams, arquivos no desktop',
                  'limpar/limitar, redirecionar pastas, excluir caches do perfil',
                ],
                [
                  'Logon lento de todos às 8h',
                  '**boot/logon storm**, armazenamento saturado',
                  'escalonar boots, aumentar capacidade, ajustar políticas',
                ],
                [
                  'Perfil "em branco" ou erro',
                  'contêiner do perfil bloqueado ou corrompido',
                  'verificar sessões presas, restaurar do backup, seguir o procedimento',
                ],
                [
                  'Configurações que não persistem',
                  'regra de exclusão, GPO em conflito',
                  'revisar configuração do FSLogix/GPO',
                ],
                [
                  'Sessão travando',
                  'falta de memória no host, antivírus, aplicação',
                  'métricas do host e da sessão',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Capacidade, IOPS e licenças',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um VDI tem **picos** previsíveis: **início da manhã** (logons simultâneos) e **retorno do almoço**. O armazenamento precisa suportar as **IOPS** desses picos, e o planejamento considera **usuários simultâneos**, **CPU e RAM por sessão** e **margem** para falhas. As **licenças** (sistema, VDI/Citrix, aplicações) limitam sessões e precisam ser **monitoradas**: licença esgotada vira "ninguém entra".',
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
          titulo: 'Roteiro: "o desktop virtual está lento ou não abre"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Defina o escopo', texto: 'Um usuário, um grupo, todos? Desde quando?' },
                {
                  titulo: 'Separe rede de servidor',
                  texto: 'Conexão do usuário (Wi-Fi, VPN, latência) versus sessão.',
                },
                {
                  titulo: 'Veja a fase do problema',
                  texto: 'Autenticação, enumeração, lançamento da sessão, logon (perfil), uso.',
                },
                { titulo: 'Veja o perfil', texto: 'Tamanho, bloqueios, erros do FSLogix.' },
                { titulo: 'Veja o host e o armazenamento', texto: 'CPU, memória, latência, IOPS.' },
                {
                  titulo: 'Veja licenças e controladores',
                  texto: 'Limites atingidos? Serviços do site?',
                },
                { titulo: 'Veja mudanças recentes', texto: 'Imagem nova, patch, política.' },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Horário, usuário, host, fase, prints e logs.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Raciocínio sobre o logon (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Tempo de logon de um usuário (dados FICTÍCIOS):\n   Autenticação ............ 2 s\n   Lançamento da sessão .... 6 s\n   Carga do perfil (FSLogix) 48 s    <- gargalo\n   Aplicação de políticas .. 9 s\n   Shell pronto ............ 5 s\n   Total ................... 70 s\n\nHipóteses sobre os 48 s do perfil:\n   - contêiner com 18 GB (cache de e-mail e Teams)\n   - compartilhamento com latência alta\n   - antivírus escaneando o disco virtual na montagem\nAções: reduzir cache, revisar exclusões do antivírus, medir o armazenamento.',
              legenda:
                'Decompor o logon **em fases** mostra onde está o tempo. Números fictícios, só para treinar o raciocínio.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Imagem mestre versionada e testada', 'reversão rápida'],
                ['Janela de atualização e piloto', 'erro não atinge todos'],
                ['Limites e limpeza de perfil', 'logon mais rápido'],
                ['Armazenamento dimensionado para picos', 'evitar logon/boot storm'],
                ['Monitorar sessões, logon e licenças', 'prevenir e diagnosticar'],
                ['MFA no acesso externo', 'segurança'],
                ['Backup do banco do site e dos perfis', 'recuperação'],
                ['Documentação e runbooks', 'atendimento consistente'],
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
                'Em empresas com milhares de colaboradores remotos, o VDI é uma **ferramenta crítica**. O suporte que entende **fases do logon, perfil e capacidade** resolve rápido o que parece "lentidão genérica" e **escala com precisão**, o que reduz o tempo de indisponibilidade.',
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
              texto: '**Tratar todo problema de VDI como "rede do usuário".**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Atualizar a imagem mestre em produção sem piloto.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Perfis sem limite nem limpeza:** o logon degrada com o tempo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Apagar o perfil do usuário sem backup ou autorização.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o pico da manhã** no dimensionamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer licenças:** esgotam sem aviso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Exceções de antivírus sem critério** (ou nenhuma exceção onde é necessária).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mexer em perfis e imagens afeta dados e trabalho de pessoas.** Use o processo de mudança, faça backup e confirme com o dono antes de apagar ou recriar um perfil.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda segunda-feira às 8h, o logon passava de 2 minutos. O monitoramento mostrou **pico de latência no armazenamento** dos perfis, causado por **todos os usuários abrindo o Outlook e baixando o cache**. As ações: **limitar o cache**, **mover perfis para armazenamento mais rápido** e **escalonar** a inicialização de pools. O tempo de logon voltou a **menos de 40 segundos**. Fechar o ciclo com dados é o que mostra **causa e efeito**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: do clique à sessão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao clicar em um desktop no portal, o usuário se **autentica** (às vezes com MFA), o portal pergunta ao **Delivery Controller** quais recursos ele pode usar e qual **VDA** está disponível; o controlador **registra** a sessão, o **VDA** estabelece a conexão (protocolo de exibição otimizado, como o HDX) e o **perfil** é montado. Em **VDI não persistente**, a VM é criada a partir da **imagem** (por exemplo, com discos diferenciais), e a alteração descartada no fim. O **FSLogix** usa **filtros de sistema de arquivos** para **redirecionar** o acesso ao perfil para o VHDX montado, e existem **contêineres separados** (perfil e Office) e **regras de redirecionamento e exclusão**. **Boot storm** e **logon storm** acontecem quando muitas VMs/sessões iniciam juntas e saturam o armazenamento. **Antivírus** em VDI exige **exclusões e otimizações** específicas. Detalhes e versões variam; use a documentação do fabricante.',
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
                ['VDI / Citrix', 'desktop no servidor, exibido remotamente'],
                ['Persistente x não persistente', 'guarda alterações x volta à imagem'],
                ['Imagem mestre', 'erro afeta todos; testar em piloto'],
                ['Perfil', 'grande/corrompido = logon lento; FSLogix monta VHDX'],
                ['Picos', 'manhã e pós-almoço; IOPS'],
                ['Licenças', 'monitorar limites'],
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
                  'Qual a vantagem do desktop não persistente?',
                  'padronização e facilidade de reparo, pois volta ao estado da imagem',
                ],
                [
                  'Qual a causa mais comum de logon lento em VDI?',
                  'perfil grande, corrompido ou em armazenamento lento',
                ],
                [
                  'O que faz o FSLogix?',
                  'monta o perfil do usuário como um disco virtual a partir de um compartilhamento',
                ],
                [
                  'Por que testar a imagem mestre em um piloto?',
                  'porque um erro nela afeta todos que a utilizam',
                ],
                [
                  'O que é um logon storm?',
                  'muitos usuários entrando ao mesmo tempo e saturando o armazenamento',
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
                'Próxima aula: **Armazenamento: SAN, NAS, RAID e desempenho**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
