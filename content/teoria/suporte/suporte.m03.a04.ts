import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m03.a04',
  resumo:
    'Citrix e VDI: virtualização de aplicativos e desktops, VDI persistente e não persistente, Citrix Workspace, StoreFront, Delivery Controller, VDA, perfis, sessões, desconexão e logoff, desempenho e diagnóstico.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O computador que roda em outro lugar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em **virtualização de desktops e aplicativos**, o programa (ou o Windows inteiro) **roda em um servidor** do data center, e o usuário só recebe a **imagem** e envia teclado e mouse pela rede. O **Citrix** é uma das plataformas mais usadas. Vantagens: acesso de qualquer lugar, dados que **não ficam** no equipamento do usuário, manutenção centralizada e desempenho constante, mesmo em máquinas simples.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É **controlar um carro por controle remoto**: o carro (sessão) está em outro lugar, você só vê o que a câmera mostra e manda comandos. Se a conexão falha ou a câmera trava, o problema pode estar em vários pontos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'O que o usuário recebe', 'Exemplo'],
              linhas: [
                [
                  'Aplicativo virtual',
                  'a janela de **um programa** rodando no servidor',
                  'ERP, sistema legado',
                ],
                [
                  'Desktop virtual (VDI)',
                  'uma **área de trabalho** inteira',
                  'Windows corporativo em uma máquina virtual',
                ],
                [
                  'Desktop em servidor compartilhado (RDS/multi-sessão)',
                  'sessão em servidor usado por muitas pessoas',
                  'perfis de uso simples',
                ],
                [
                  'DaaS (nuvem)',
                  'desktop virtual fornecido como serviço',
                  'Windows 365, Citrix DaaS',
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
          titulo: 'Componentes (visão do suporte)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Componente', 'Função'],
              linhas: [
                ['Citrix Workspace (cliente)', 'aplicativo no computador/celular do usuário'],
                ['StoreFront / Workspace (portal)', 'lista os aplicativos e desktops do usuário'],
                ['Gateway / NetScaler', 'acesso seguro de fora da rede'],
                ['Delivery Controller', 'decide em qual servidor/máquina abrir a sessão'],
                ['VDA (Virtual Delivery Agent)', 'agente na máquina virtual/servidor'],
                [
                  'Servidores de perfil e de arquivos',
                  'guardam as configurações e arquivos do usuário',
                ],
                ['Licenciamento e diretório (AD)', 'autorização e identidade'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Usuário → Citrix Workspace → Portal/Gateway → Delivery Controller → VDA (servidor/VM)\n                                                               ↓\n                                              Aplicativo ou desktop roda aqui; a tela volta ao usuário (HDX/ICA)',
              legenda:
                'Quando algo falha, identifique **em qual salto** da cadeia o problema aparece.',
            },
          ],
        },
        {
          titulo: 'Sessões: ativa, desconectada e logoff',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estado', 'Significado', 'Observação'],
              linhas: [
                ['Ativa', 'usuário conectado e usando', ''],
                [
                  'Desconectada',
                  'janela fechada sem sair; a sessão continua no servidor',
                  'consome recursos; expira por política',
                ],
                ['Ociosa', 'sem atividade por um tempo', 'pode ser desconectada automaticamente'],
                ['Logoff', 'sessão encerrada', 'dados não salvos podem ser perdidos'],
              ],
              legenda:
                'Fechar a janela **não** é sair: o usuário volta à mesma sessão. Em problemas de travamento, é comum precisar **desconectar** ou **encerrar** a sessão (por quem tem permissão).',
            },
          ],
        },
        {
          titulo: 'VDI persistente e não persistente',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica', 'Impacto no suporte'],
              linhas: [
                [
                  'Persistente',
                  'cada usuário tem a **mesma** máquina virtual sempre',
                  'alterações permanecem; corrupção também',
                ],
                [
                  'Não persistente',
                  'máquina "limpa" a cada sessão, a partir de uma imagem',
                  'alterações locais **somem**; o perfil e os dados ficam em servidores',
                ],
              ],
              legenda:
                'Em ambientes não persistentes, **não** instale nem salve nada na máquina virtual: use as pastas de perfil e de rede.',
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
          titulo: '"Não consigo abrir o aplicativo no Citrix"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Em que etapa falha?',
                  texto: 'Portal não abre, aplicativo não inicia, abre e fecha, fica lento?',
                },
                {
                  titulo: 'Cliente e navegador',
                  texto: 'Versão do Citrix Workspace, atualização, cache do navegador.',
                },
                {
                  titulo: 'Rede',
                  texto: 'Está na rede corporativa ou usando VPN/Gateway? Há bloqueio de portas?',
                },
                {
                  titulo: 'Conta e licenças',
                  texto: 'A conta está bloqueada? Pertence ao grupo do aplicativo?',
                },
                {
                  titulo: 'Sessão anterior',
                  texto: 'Há uma sessão desconectada travada? Pedir que seja encerrada.',
                },
                {
                  titulo: 'Máquina de destino',
                  texto: 'O VDA está registrado e saudável? (equipe de plataforma)',
                },
                {
                  titulo: 'Escale com dados',
                  texto: 'Usuário, horário, aplicativo e mensagem ou código do erro.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Lentidão em sessão virtual',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Possível causa', 'Como perceber'],
              linhas: [
                [
                  'Rede do usuário (Wi-Fi fraco, VPN congestionada)',
                  'lentidão em tudo, "engasgos" de vídeo e cursor',
                ],
                ['Servidor sobrecarregado', 'vários usuários relatando no mesmo horário'],
                ['Perfil grande ou lento', 'logon demorado, antes da área de trabalho'],
                ['Aplicativo específico (consulta lenta)', 'só um sistema está lento'],
                ['Dispositivo do usuário', 'computador antigo, vídeo/áudio redirecionado'],
                [
                  'Periféricos redirecionados',
                  'impressoras e USB mapeados causando atraso no logon',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Impressão, arquivos e dispositivos na sessão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A sessão virtual enxerga o computador do usuário por **redirecionamento**: impressoras locais, unidades de disco, USB, áudio e câmera podem ser mapeados. Por política de segurança, muitos desses redirecionamentos são **desativados**. Quando "a impressora local não aparece" ou "o pen drive não abre", a causa costuma ser **política**, e não defeito.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas que centralizam sistemas críticos em Citrix/VDI, o suporte precisa **ler a arquitetura**: o problema é do cliente, da rede, do portal, da sessão ou do servidor? Aprender a **delimitar** e a coletar dados (usuário, horário, aplicativo, erro) é o que permite à equipe de plataforma resolver rápido, e é uma competência que se transfere para qualquer ambiente de nuvem.',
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
                '**Salvar arquivos na máquina virtual** em ambiente não persistente: tudo some ao fim da sessão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Deixar sessões desconectadas** por dias: consomem memória e licenças; aplicam-se limites por política.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Encerrar a sessão de alguém** sem aviso: pode perder trabalho não salvo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instalar versões antigas do cliente** ou de fontes não oficiais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Culpar o servidor** sem descartar a rede do usuário: VPN e Wi-Fi são causas frequentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Liberar redirecionamento de USB** por conta própria: risco de vazamento e de malware.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Perfis gigantes** (Downloads, Área de Trabalho com muitos arquivos): logon lento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados em VDI são da empresa:** copiar para o computador pessoal viola política; esclareça ao usuário os canais autorizados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda segunda-feira, às 8h, a abertura do desktop virtual levava mais de cinco minutos. A análise mostrou que o logon simultâneo de centenas de pessoas sobrecarregava o servidor de **perfis**, agravado por perfis de 5 GB com arquivos em "Downloads". A equipe de plataforma ativou o redirecionamento de pastas, limitou o tamanho do perfil e escalonou a inicialização. O suporte reforçou a orientação: **dados vão para pastas de rede**, não para o perfil.',
            },
          ],
        },
        {
          titulo: 'Por dentro: protocolos de exibição e mecanismos de balanceamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O Citrix usa o protocolo **HDX** (sobre ICA) para enviar a imagem comprimida, o som e os periféricos, **adaptando a qualidade à latência e à largura de banda**: por isso, em redes fracas, o texto pode ficar embaçado e o vídeo menos fluido. O **Delivery Controller** distribui as sessões entre os servidores e as máquinas disponíveis (balanceamento por carga), registrando o estado do VDA. Se um VDA perde o registro, ele deixa de receber sessões ("máquina não registrada"), e usuários podem receber mensagens de "sem recursos disponíveis". O monitoramento (como o Director) mostra **tempo de logon por etapa** (autenticação, perfil, GPO, shell), uma ferramenta valiosa para saber **onde** a lentidão ocorre.',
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
                ['Virtualização', 'o programa roda no servidor; o usuário vê a tela'],
                ['Componentes', 'Workspace, portal, gateway, controller, VDA'],
                ['Sessões', 'ativa, desconectada, logoff'],
                ['Persistente x não persistente', 'alterações locais permanecem x somem'],
                ['Diagnóstico', 'em qual salto da cadeia falha?'],
                ['Dados', 'nas pastas de rede, nunca na VM'],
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
                  'O que é VDI?',
                  'desktops virtuais que rodam em servidores e são acessados remotamente',
                ],
                ['Fechar a janela do Citrix encerra a sessão?', 'não, ela fica desconectada'],
                [
                  'O que significa um VDA não registrado?',
                  'a máquina não recebe sessões do controller',
                ],
                [
                  'Onde guardar arquivos em VDI não persistente?',
                  'em pastas de rede ou no perfil gerenciado',
                ],
                [
                  'Por que a qualidade da imagem varia?',
                  'o protocolo se adapta à rede e à latência',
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
                'Próxima aula: **Acesso remoto e método para sistemas corporativos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
