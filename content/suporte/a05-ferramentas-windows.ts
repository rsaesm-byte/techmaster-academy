import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd05 = montar({
  id: 'suporte.m01.a05',
  titulo: 'Ferramentas de diagnóstico no Windows',
  objetivo:
    'Usar os principais comandos de rede, política, sistema e logs do Windows para diagnosticar rapidamente.',
  pre: ['suporte.m01.a04'],
  min: 30,
  diag: mc(
    'Qual comando mostra a configuração completa de rede, incluindo IP, gateway e DNS?',
    'ipconfig /all',
    [
      [
        'ping, que testa a resposta de um destino específico',
        'ping testa um destino, não mostra a configuração.',
      ],
      ['whoami, que mostra o usuário e o domínio logados', 'whoami mostra a identidade.'],
    ],
    'ipconfig /all é o ponto de partida da rede.',
    0,
  ),
  simples: {
    titulo: 'A caixa de ferramentas',
    texto:
      '**Rede:**\n- `ipconfig /all`: IP, máscara, gateway, DNS, DHCP.\n- `ipconfig /release` e `/renew`: renova o IP pelo DHCP.\n- `ipconfig /flushdns`: limpa o cache de DNS.\n- `ping destino`: o destino responde?\n- `nslookup nome`: o DNS resolve?\n- `tracert destino`: por onde o pacote passa.\n- `Test-NetConnection servidor -Port 443`: a porta abre?\n\n**Usuário e política:**\n- `whoami /all`: usuário, grupos e privilégios.\n- `gpupdate /force`: reaplica as políticas.\n- `gpresult /r`: quais GPOs foram aplicadas.\n\n**Sistema:**\n- `systeminfo`: versão, hotfixes, domínio.\n- `hostname`: nome da máquina.\n- `services.msc` e `Get-Service`: serviços.\n- `eventvwr.msc`: logs de eventos.\n- `sfc /scannow` e `DISM /Online /Cleanup-Image /RestoreHealth`: reparar o Windows.\n\n**Dica:** copie a saída no chamado como evidência.',
    essencial:
      'Cada comando responde a uma pergunta: tenho IP? o nome resolve? a porta abre? a política chegou? o serviço está rodando?',
    guiado:
      'Fluxo rápido:\n1. ipconfig /all.\n2. ping no gateway.\n3. nslookup do destino.\n4. Test-NetConnection na porta.',
    tecnico:
      'Alguns comandos exigem **PowerShell como administrador**. `ping` pode ser bloqueado por firewall sem indicar falha real: use `Test-NetConnection` na porta do serviço. `gpresult /h relatorio.html` gera um relatório completo. `Get-WinEvent` filtra logs por ID e data. `netstat -ano` mostra conexões e o PID do processo. Sempre registre **data, hora e máquina** das evidências.',
  },
  analogia: {
    titulo: 'Painel do carro',
    texto:
      'Os comandos são os mostradores: cada um mede uma coisa e, juntos, dizem onde o problema está.',
    limites: 'Um mostrador do carro lê sozinho; os comandos precisam ser interpretados por você.',
  },
  demo: {
    titulo: 'Qual comando usar?',
    instrucoes: 'Mapeia o sintoma ao comando mais indicado.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function comando(sintoma) {\n  const m = { "sem-ip": "ipconfig /all", "dns": "nslookup", "politica": "gpresult /r", "caminho": "tracert", "porta": "Test-NetConnection" };\n  return m[sintoma] || "eventvwr.msc";\n}\nconsole.log(comando("dns"), comando("politica"), comando("desconhecido"));',
    },
  },
  tecnica: {
    titulo: 'Comandos essenciais',
    texto: '- ipconfig /all\n- ping e tracert\n- nslookup\n- gpresult /r e gpupdate /force',
  },
  diagrama: {
    titulo: 'Do sintoma ao comando',
    nos: [
      { forma: 'inicio', texto: 'Usuário sem acesso ao sistema' },
      { forma: 'passo', texto: 'ipconfig /all: tem IP e DNS?' },
      { forma: 'passo', texto: 'nslookup: o nome resolve?' },
      { forma: 'fim', texto: 'Test-NetConnection: a porta abre?' },
    ],
    descricao: 'Camada por camada.',
  },
  exemplo: {
    titulo: 'Teste de porta',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Test-NetConnection erp.empresa.local -Port 443\n\nComputerName     : erp.empresa.local\nRemotePort       : 443\nTcpTestSucceeded : True',
    },
    comentarios: [
      { linha: 1, texto: 'Testa a conexão TCP na porta do serviço.' },
      { linha: 5, texto: 'True indica que a porta respondeu.' },
    ],
  },
  guiado: [
    prever(
      'O que significa um IP 169.254.x.x em um computador?',
      'IPv4 Address: 169.254.12.7',
      ['sem dhcp', 'não obteve ip do dhcp', 'apipa', 'falha no dhcp'],
      'É o endereço automático (APIPA): o DHCP não respondeu.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que faz gpupdate /force?',
      'Reaplica imediatamente as políticas de grupo',
      [
        ['Atualiza o Windows para a versão mais recente', 'Isso é o Windows Update.'],
        ['Reinicia todos os serviços do computador', 'Não reinicia serviços.'],
      ],
      'Útil após mudanças de política.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual comando mostra quais GPOs estão aplicadas ao usuário?',
      'gpresult /r',
      ['gpresult', 'gpresult /r'],
      'gpresult resume as políticas aplicadas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que ping falhar nem sempre indica queda do servidor?',
      'Porque firewalls podem bloquear o ICMP e o serviço continuar ativo',
      [
        ['Porque o ping só funciona em redes sem firewall', 'Ele funciona em muitas redes.'],
        ['Porque o ping sempre falha em servidores Windows', 'Não falha sempre.'],
      ],
      'Teste a porta do serviço.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva comando(sintoma): "sem-ip" devolve "ipconfig /all", "dns" devolve "nslookup", "politica" devolve "gpresult /r", "caminho" devolve "tracert", "porta" devolve "Test-NetConnection"; qualquer outro devolve "eventvwr.msc".',
    'function comando(sintoma) {\n  // seu código aqui\n}',
    'function comando(sintoma) {\n  const m = { "sem-ip": "ipconfig /all", "dns": "nslookup", "politica": "gpresult /r", "caminho": "tracert", "porta": "Test-NetConnection" };\n  return m[sintoma] || "eventvwr.msc";\n}',
    'comando',
    [
      { argumentos: ['dns'], esperado: 'nslookup' },
      { argumentos: ['porta'], esperado: 'Test-NetConnection' },
      { argumentos: ['x'], esperado: 'eventvwr.msc' },
      { argumentos: ['sem-ip'], esperado: 'ipconfig /all' },
    ],
    ['Use um objeto como tabela.', 'Defina o padrão com ||.'],
    'Um roteiro mental de comandos agiliza o diagnóstico.',
  ),
  rec: [
    associar(
      'Associe o comando à pergunta.',
      [
        ['ipconfig /all', 'Tenho IP, gateway e DNS?'],
        ['nslookup', 'O nome resolve?'],
        ['Test-NetConnection', 'A porta abre?'],
        ['gpresult /r', 'Quais políticas chegaram?'],
      ],
      'Comandos do Windows.',
    ),
    completar(
      'Complete o comando que limpa o cache de DNS.',
      'ipconfig /___',
      [{ aceitas: ['flushdns'], feedback: 'Limpa o cache de resolução de nomes.' }],
      'Nove letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado:
      'Explique como usar os comandos de rede em sequência para achar a camada do problema.',
    modelo:
      'Primeiro ipconfig /all para ver se há IP, gateway e DNS, depois ping no gateway, nslookup no destino para o DNS e Test-NetConnection na porta do serviço, descobrindo em qual etapa a comunicação falha.',
    rubrica: ['Citou ipconfig /all', 'Citou ping, nslookup ou tracert', 'Citou o teste de porta'],
  },
  resumo: [
    'ipconfig /all mostra a rede.',
    'nslookup testa o DNS.',
    'Test-NetConnection testa a porta.',
    'gpresult /r mostra as GPOs.',
  ],
  cards: [
    ['APIPA?', '169.254.x.x.'],
    ['Reaplicar GPO?', 'gpupdate /force.'],
    ['Limpar DNS?', 'ipconfig /flushdns.'],
    ['Reparar o Windows?', 'sfc e DISM.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: DHCP, DNS e portas.',
      'Fundamentos da Computação: terminal.',
      'Servidores: Active Directory e GPO.',
    ],
    profissional: 'Esses comandos resolvem a maior parte dos diagnósticos do dia a dia.',
  },
  extra: {
    contexto:
      'Muitos problemas de Windows se resolvem em 2 minutos se você souber onde olhar: gerenciador de tarefas, visualizador de eventos, serviços, configurações de rede. Sem essas ferramentas, o técnico depende de "reiniciar e torcer".\n\nElas também dão evidências para escalar: um print do evento de erro vale mais que "o PC está estranho".',
    fundamentos:
      '**As ferramentas e o que cada uma revela**\n\n- **Gerenciador de Tarefas (Ctrl+Shift+Esc):** quem consome CPU, memória, disco e rede agora. Aba *Inicializar* mostra o que abre com o Windows.\n- **Visualizador de Eventos (eventvwr):** registro do que aconteceu, com data e causa. Em *Logs do Windows > Sistema/Aplicativo*, procure por **Erro** e **Crítico** no horário do problema.\n- **Serviços (services.msc):** se um serviço essencial (ex.: Spooler de impressão) está parado, reinicie e veja o resultado.\n- **Gerenciador de Dispositivos (devmgmt.msc):** driver com triângulo amarelo indica problema.\n- **Prompt/PowerShell:** `ipconfig /all` (rede), `ping` (alcance), `sfc /scannow` (reparar arquivos do sistema), `gpupdate /force` (política de grupo), `whoami` (quem está logado).\n- **Monitor de Confiabilidade (perfmon /rel):** linha do tempo de falhas.\n\n**Ordem prática:** sintoma > horário exato > evento do sistema > serviço envolvido > driver > rede.',
    casos:
      '**Caso 1 — PC lento de manhã.**\nGerenciador de Tarefas: disco a 100%. Quem consome? Um processo de atualização/antivírus rodando varredura. Aguardar ou agendar fora do horário; não é defeito do equipamento.\n\n**Caso 2 — impressora não imprime.**\n`services.msc`: Spooler de Impressão parado. Você inicia o serviço, limpa a fila e a impressão volta. Sem olhar o serviço, você poderia reinstalar o driver à toa.\n\n**Caso 3 — tela azul ocasional.**\nVisualizador de Eventos, no horário da falha: erro crítico "Kernel-Power" após queda de energia, ou driver de vídeo. Você anota o código do erro e o horário para escalar ao N2 com evidência, em vez de apenas relatar "deu tela azul".',
  },
});
