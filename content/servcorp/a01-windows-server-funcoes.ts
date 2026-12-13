import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv01 = montar({
  id: 'servcorp.m01.a01',
  titulo: 'Windows Server: funções e administração',
  objetivo: 'Entender funções e recursos do Windows Server e as ferramentas de administração.',
  pre: ['fundamentos.m02.a01', 'redes.m01.a01'],
  min: 30,
  diag: mc(
    'O que é uma função (role) no Windows Server?',
    'Um serviço principal que o servidor oferece, como AD DS, DNS, DHCP ou arquivos',
    [
      ['Um tipo de usuário com senha administrativa', 'Isso é permissão.'],
      ['Um modelo de notebook corporativo', 'Não é hardware.'],
    ],
    'Funções definem o papel do servidor.',
    0,
  ),
  simples: {
    titulo: 'O servidor e seus papéis',
    texto:
      'Um **servidor** oferece serviços a muitos clientes. No Windows Server, cada serviço é uma **função** (role):\n- **AD DS:** diretório e autenticação.\n- **DNS e DHCP.**\n- **Servidor de arquivos e DFS.**\n- **IIS:** web.\n- **Hyper-V:** virtualização.\n- **ADCS:** certificados.\n- **NPS:** RADIUS.\n- **Impressão.**\n\n**Administração:**\n- **Server Manager** e **Windows Admin Center.**\n- **PowerShell:** `Get-WindowsFeature`, `Install-WindowsFeature`, `Get-Service`, `Get-EventLog`/`Get-WinEvent`.\n- **RSAT** nas estações de administradores.\n- **Server Core:** instalação sem interface, menor superfície de ataque.\n\n**Edições:** Standard e Datacenter (diferem em licenciamento de virtualização). Versões têm **ciclo de vida**; confirme datas na Microsoft.\n\n**Boas práticas:**\n- Um **papel principal** por servidor quando possível.\n- **Patches** por janelas.\n- **Backups** testados.\n- **Monitoramento.**\n- **Documentação** (função, dono, dependências).\n\n**Atenção:** administrar servidores exige **autorização**, **gestão de mudanças** e contas privilegiadas separadas.',
    essencial:
      'Funções definem o que o servidor faz; administre por ferramentas oficiais, com mudanças registradas e privilégio mínimo.',
    guiado:
      'Antes de mexer:\n1. Qual função?\n2. Quem é o dono?\n3. Há mudança aprovada?\n4. Há backup?',
    tecnico:
      '**Core vs Desktop Experience**: o Core reduz patches e riscos. **Roles/Features** podem ser instalados por PowerShell. **Cluster de failover** dá alta disponibilidade. **Logs** (System, Application, Security) são a fonte da verdade. **Contas de serviço gerenciadas (gMSA)** evitam senhas fixas. Servidores devem ter **hardening** e estar em **zonas apropriadas**.',
  },
  analogia: {
    titulo: 'Restaurante com praças',
    texto:
      'Cada praça da cozinha tem uma função (grelha, saladas, sobremesas). Um servidor com muitas funções vira cozinha bagunçada: uma falha derruba tudo.',
    limites:
      'Na cozinha a divisão é visível; no servidor, funções acumuladas se escondem e acumulam risco.',
  },
  demo: {
    titulo: 'Quais funções?',
    instrucoes: 'Lista as funções de um servidor e aponta se acumula demais.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function avaliar(funcoes) {\n  return funcoes.length > 2 ? "Muitas funções" : "Adequado";\n}\nconsole.log(avaliar(["AD DS", "DNS"]), avaliar(["AD DS", "DNS", "Arquivos", "IIS"]));',
    },
  },
  tecnica: {
    titulo: 'Ferramentas',
    texto: '- Server Manager e Admin Center.\n- PowerShell.\n- RSAT.\n- Server Core.',
  },
  diagrama: {
    titulo: 'Mudança em servidor',
    nos: [
      { forma: 'inicio', texto: 'Necessidade de alterar um servidor' },
      { forma: 'passo', texto: 'Registrar a mudança e o backup' },
      { forma: 'passo', texto: 'Executar na janela aprovada' },
      { forma: 'fim', texto: 'Validar e documentar' },
    ],
    descricao: 'Nunca sem registro.',
  },
  exemplo: {
    titulo: 'Funções instaladas',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Get-WindowsFeature | Where-Object Installed\n\nAD-Domain-Services\nDNS\nFile-Services',
    },
    comentarios: [
      { linha: 1, texto: 'Lista as funções ativas.' },
      { linha: 3, texto: 'Diretório.' },
      { linha: 4, texto: 'DNS.' },
      { linha: 5, texto: 'Serviços de arquivos.' },
    ],
  },
  guiado: [
    prever(
      'Qual instalação do Windows Server não tem interface gráfica?',
      'Instalação reduzida',
      ['server core', 'core'],
      'Server Core.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que ter um papel principal por servidor?',
      'Para limitar o impacto de falhas e simplificar a manutenção',
      [
        ['Para ocupar menos espaço no datacenter', 'Não é a razão.'],
        ['Para evitar o uso de PowerShell', 'Não relaciona.'],
      ],
      'Reduz risco acumulado.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual ferramenta administra servidores remotamente a partir da estação do administrador?',
      'RSAT',
      ['rsat', 'windows admin center'],
      'RSAT e o Admin Center.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que servidores exigem gestão de mudanças?',
      'Porque alterações afetam muitos usuários',
      [
        ['Porque servidores não podem ser alterados', 'Podem, com controle.'],
        ['Porque o Windows exige aprovação do fabricante', 'Não exige.'],
      ],
      'Impacto coletivo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva avaliar(funcoes): devolva "Muitas funções" se a lista tiver mais de 2 itens; senão "Adequado".',
    'function avaliar(funcoes) {\n  // seu código aqui\n}',
    'function avaliar(funcoes) {\n  return funcoes.length > 2 ? "Muitas funções" : "Adequado";\n}',
    'avaliar',
    [
      { argumentos: [['AD DS', 'DNS']], esperado: 'Adequado' },
      { argumentos: [['a', 'b', 'c']], esperado: 'Muitas funções' },
      { argumentos: [[]], esperado: 'Adequado' },
    ],
    ['Use length.', 'Operador ternário.'],
    'Foco por servidor reduz risco.',
  ),
  rec: [
    associar(
      'Associe a função à descrição.',
      [
        ['AD DS', 'Diretório e autenticação'],
        ['DFS', 'Namespace de arquivos'],
        ['NPS', 'Servidor RADIUS'],
        ['Hyper-V', 'Virtualização'],
      ],
      'Funções.',
    ),
    completar(
      'Complete a ferramenta de administração remota.',
      '___ instala ferramentas de administração em estações',
      [{ aceitas: ['RSAT'], feedback: 'Remote Server Administration Tools.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que preferir Server Core em alguns servidores.',
    modelo:
      'Porque tem menos componentes, menos patches e menor superfície de ataque, exigindo administração remota e PowerShell.',
    rubrica: [
      'Citou menos componentes',
      'Citou superfície de ataque',
      'Citou administração remota',
    ],
  },
  resumo: [
    'Funções definem o papel.',
    'PowerShell administra.',
    'Server Core reduz riscos.',
    'Mudanças com registro.',
  ],
  cards: [
    ['Função?', 'Serviço do servidor.'],
    ['Remoto?', 'RSAT.'],
    ['Core?', 'Sem GUI.'],
    ['Mudança?', 'Registrada.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: Windows Server.', 'Segurança: hardening.', 'Automação: PowerShell.'],
    profissional: 'Entender funções é o primeiro passo para operar servidores.',
  },
  extra: {
    contexto:
      'Quase todo serviço de uma empresa roda em servidores: autenticação, arquivos, impressão, DNS, DHCP, aplicações. O Windows Server é o sistema mais comum nessas funções. Entender o que cada **função** faz explica por que um servidor parado derruba tantas coisas ao mesmo tempo.',
    fundamentos:
      '**Funções (roles) e recursos (features)**\n\nUm servidor é "especializado" ao instalar funções:\n- **AD DS:** controlador de domínio (contas, grupos, políticas).\n- **DNS e DHCP:** nomes e endereços.\n- **Servidor de arquivos:** compartilhamentos e permissões.\n- **Servidor de impressão.**\n- **IIS:** servidor web.\n- **Hyper-V:** virtualização.\n- **ADCS:** certificados.\n\n**Ferramentas de administração**\n- **Gerenciador do Servidor (Server Manager):** instala funções, vê alertas e serviços.\n- **MMC e snap-ins:** consoles específicos (dsa.msc, dnsmgmt.msc, gpmc.msc).\n- **PowerShell e Windows Admin Center:** administração em escala e remota.\n- **Server Core:** instalação **sem interface gráfica**, menor superfície de ataque e menos atualizações.\n\n**Boas práticas**\n1. **Uma função principal por servidor** quando possível (isolar falhas).\n2. **Nunca administre logado como administrador em estações comuns;** use contas administrativas separadas e acesso remoto controlado.\n3. **Atualizações** em janela de manutenção, com backup/snapshot prévio.\n4. **Registro de eventos** (Visualizador de Eventos) como primeira fonte de diagnóstico.\n\n**Serviços e dependências:** um serviço pode depender de outros; se um falha ao iniciar, olhe a aba *Dependências* e o log do sistema.',
    casos:
      '**Caso 1 — usuários sem login em uma unidade.**\nO controlador de domínio da unidade está desligado. No Server Manager do site, o serviço NTDS e o DNS não iniciaram após falta de energia. Reiniciar os serviços e checar o disco resolve; o evento do sistema mostrava o motivo.\n\n**Caso 2 — servidor lento depois da atualização.**\nReinicio pendente após patch; serviço de atualização consumindo CPU. Aguarda-se a conclusão e reinicia-se na janela.\n\n**Caso 3 — administração remota segura.**\nEm vez de conectar por RDP em todos, você usa `Enter-PSSession srv01` com sua conta administrativa e registra o que foi feito no chamado.',
  },
});
