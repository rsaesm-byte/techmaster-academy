import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd14 = montar({
  id: 'suporte.m03.a04',
  titulo: 'Citrix e VDI: sessões virtuais para o usuário',
  objetivo:
    'Entender a arquitetura do Citrix e do VDI e diagnosticar problemas de acesso, sessão, desempenho e perfil.',
  pre: ['suporte.m03.a03'],
  min: 30,
  diag: mc(
    'O que é VDI?',
    'Infraestrutura de desktop virtual: o desktop do usuário roda em um servidor e é acessado remotamente',
    [
      ['Um tipo de cabo de rede de alta velocidade', 'VDI não é cabo.'],
      ['Um programa de e-mail em nuvem para equipes', 'VDI não é e-mail.'],
    ],
    'O processamento ocorre no datacenter.',
    0,
  ),
  simples: {
    titulo: 'Trabalhar de longe, rodar no servidor',
    texto:
      '**VDI** entrega um **desktop virtual**; **aplicativos virtualizados** entregam só o programa. O **Citrix** é a plataforma mais comum.\n\n**Componentes (Citrix Virtual Apps and Desktops):**\n- **Workspace app:** cliente instalado no PC do usuário.\n- **StoreFront:** portal que lista os recursos.\n- **NetScaler/Gateway:** acesso seguro de fora.\n- **Delivery Controller:** orquestra as sessões.\n- **VDA:** agente no servidor ou VM que hospeda a sessão.\n- **Perfil do usuário** (ex.: FSLogix, perfil móvel) e **licenças**.\n\n**Protocolo:** ICA/HDX (porta 1494 e 2598 para sessão com confiabilidade; 443 via gateway).\n\n**Problemas comuns:**\n- **Não conecta:** Workspace desatualizado, rede, credenciais, gateway.\n- **Aplicativo não aparece:** permissão ou grupo errados.\n- **Sessão desconectada ou travada:** redefinir ou finalizar a sessão (com cuidado).\n- **Lentidão:** latência, recursos do servidor, perfil grande.\n- **Perfil corrompido:** logon com perfil temporário.\n\n**Diagnóstico:** teste de outra rede, outro dispositivo, outro usuário; verifique grupos do AD; use o console de monitoramento (Director) para ver estado e latência.',
    essencial:
      'Se o Citrix falha, descubra se é o cliente, a rede, o gateway, o controlador, o servidor da sessão ou o perfil.',
    guiado:
      'Citrix não abre:\n1. Atualizar Workspace.\n2. Testar outra rede.\n3. Ver grupos do AD.\n4. Ver sessão no Director.',
    tecnico:
      '**Sessão desconectada** mantém os programas rodando; **logoff** os encerra e libera licença. **Redefinir** é mais forte e pode perder dados. **Publicação** vincula aplicativos a grupos do AD. **Latência alta** (>150 ms) degrada a experiência. **Impressoras** e **pastas** mapeadas dependem de políticas. **Atualizações do VDA** e do Workspace devem seguir a janela de mudanças.',
  },
  analogia: {
    titulo: 'Computador remoto',
    texto:
      'O VDI é como controlar um computador potente em outro prédio por um vídeo: você vê a tela e teclas chegam lá, mas o trabalho acontece no servidor.',
    limites:
      'No remoto você controla um PC; no VDI, muitos usuários compartilham a mesma infraestrutura.',
  },
  demo: {
    titulo: 'Onde está o gargalo?',
    instrucoes: 'Aponta o componente provável pelo sintoma.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function suspeito(s) {\n  const m = { "nao-abre": "Cliente ou gateway", "sem-app": "Grupo do AD", "lento": "Latência ou servidor", "perfil": "Perfil do usuário" };\n  return m[s] || "Investigar";\n}\nconsole.log(suspeito("sem-app"), suspeito("lento"), suspeito("x"));',
    },
  },
  tecnica: {
    titulo: 'Componentes Citrix',
    texto:
      '- Workspace: cliente.\n- StoreFront e Gateway: acesso.\n- Delivery Controller e VDA: sessão.\n- Perfil e licença.',
  },
  diagrama: {
    titulo: 'Caminho da sessão',
    nos: [
      { forma: 'inicio', texto: 'Usuário abre o Workspace' },
      { forma: 'passo', texto: 'StoreFront e Gateway autenticam' },
      { forma: 'passo', texto: 'Delivery Controller escolhe o VDA' },
      { forma: 'fim', texto: 'Sessão ICA/HDX entregue' },
    ],
    descricao: 'Cada etapa pode falhar.',
  },
  exemplo: {
    titulo: 'Tipos de falha',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Sintoma: aplicativo não aparece\nSuspeita: usuário não está no grupo do AD\nSintoma: sessão lenta\nSuspeita: latência da rede ou servidor sobrecarregado',
    },
    comentarios: [
      { linha: 1, texto: 'Sintoma de publicação.' },
      { linha: 2, texto: 'Causa provável: permissão.' },
      { linha: 3, texto: 'Sintoma de desempenho.' },
      { linha: 4, texto: 'Causa provável: rede ou servidor.' },
    ],
  },
  guiado: [
    prever(
      'Se o aplicativo não aparece na lista do usuário, qual a primeira suspeita?',
      'Aplicativo não aparece no Workspace',
      ['grupo do ad', 'permissão', 'grupo', 'falta de grupo'],
      'Publicação costuma depender de grupo do AD.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual a diferença entre desconectar e fazer logoff da sessão?',
      'Desconectar mantém a sessão rodando; logoff encerra e libera recursos',
      [
        ['Não há diferença entre desconectar e fazer logoff', 'Há diferença importante.'],
        ['Desconectar apaga todos os arquivos do usuário', 'Não apaga.'],
      ],
      'Desconexão preserva a sessão.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é o VDA?',
      'Agente instalado no servidor/VM',
      ['agente da sessão', 'agente no servidor', 'o agente que hospeda a sessão'],
      'É quem hospeda a sessão do usuário.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que o Director é útil?',
      'Mostra estado, latência e detalhes das sessões para diagnóstico',
      [
        ['Instala o Workspace no PC do usuário automaticamente', 'Não instala.'],
        ['Substitui o controlador de domínio do AD', 'Não substitui.'],
      ],
      'Monitoramento acelera a investigação.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva suspeito(s): "nao-abre" devolve "Cliente", "sem-app" devolve "Grupo", "lento" devolve "Rede", "perfil" devolve "Perfil"; outro valor devolve "Investigar".',
    'function suspeito(s) {\n  // seu código aqui\n}',
    'function suspeito(s) {\n  const m = { "nao-abre": "Cliente", "sem-app": "Grupo", "lento": "Rede", "perfil": "Perfil" };\n  return m[s] || "Investigar";\n}',
    'suspeito',
    [
      { argumentos: ['nao-abre'], esperado: 'Cliente' },
      { argumentos: ['sem-app'], esperado: 'Grupo' },
      { argumentos: ['lento'], esperado: 'Rede' },
      { argumentos: ['perfil'], esperado: 'Perfil' },
      { argumentos: ['z'], esperado: 'Investigar' },
    ],
    ['Use um objeto como tabela.', 'Retorne o padrão se não achar.'],
    'Mapear sintoma para componente agiliza o atendimento.',
  ),
  rec: [
    associar(
      'Associe o componente à função.',
      [
        ['Workspace', 'Cliente no PC do usuário'],
        ['StoreFront', 'Portal de recursos'],
        ['Delivery Controller', 'Orquestra as sessões'],
        ['VDA', 'Hospeda a sessão'],
      ],
      'Citrix.',
    ),
    completar(
      'Complete o protocolo de sessão do Citrix.',
      'O protocolo ___/HDX entrega a sessão',
      [{ aceitas: ['ICA'], feedback: 'ICA/HDX.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como investigar uma sessão Citrix lenta.',
    modelo:
      'Verificar a latência da rede do usuário, a carga do servidor ou VDA no console de monitoramento, o perfil do usuário e comparar com outro usuário ou dispositivo para isolar a causa.',
    rubrica: [
      'Citou rede ou latência',
      'Citou servidor ou monitoramento',
      'Citou perfil ou comparação',
    ],
  },
  resumo: [
    'VDI roda o desktop no servidor.',
    'Workspace, StoreFront, Controller, VDA.',
    'Publicação depende de grupo do AD.',
    'Desconectar x logoff.',
  ],
  cards: [
    ['Cliente?', 'Workspace.'],
    ['Agente?', 'VDA.'],
    ['Aplicativo sumiu?', 'Grupo do AD.'],
    ['Protocolo?', 'ICA/HDX.'],
  ],
  conexoes: {
    disciplinas: [
      'Servidores: virtualização e VDI.',
      'Redes: latência e gateway.',
      'Segurança: acesso remoto.',
    ],
    profissional: 'Citrix e VDI dependem de rede, identidade e servidor funcionando juntos.',
  },
  extra: {
    contexto:
      'Citrix e VDI entregam um Windows ou um aplicativo "de dentro do servidor" ao usuário, que o acessa por qualquer computador. Muitos sistemas críticos da empresa são acessados assim. O problema do usuário pode estar no computador dele, na rede, no cliente Citrix ou no servidor — e cada um tem uma solução diferente.',
    fundamentos:
      '**Como funciona**\n\n- Na VDI/Citrix, o aplicativo **roda no servidor**. O computador do usuário só recebe **imagem, som e envia teclado e mouse** por um protocolo (HDX/ICA).\n- **Componentes:** o *Workspace app* (cliente no PC), o *StoreFront/Gateway* (porta de entrada), os *Delivery Controllers* (decidem onde abrir a sessão) e os *VDAs* (as máquinas/servidores que executam as sessões).\n- **Sessão:** pode estar **ativa**, **desconectada** (aberta no servidor, sem tela) ou **travada**.\n\n**Problemas e causas típicas**\n1. **Não abre o aplicativo:** cliente desatualizado, credencial errada, VDA indisponível.\n2. **Lentidão:** latência de rede (Wi-Fi ruim, VPN), servidor com pouca memória/CPU.\n3. **Impressão ou USB não aparece:** redirecionamento por política.\n4. **Sessão presa:** o administrador pode **fazer logoff** ou **redefinir** a sessão.\n\n**Teste rápido:** se o computador abre sites normalmente mas a sessão Citrix trava, a rede geral está ok; se a Citrix só trava para um usuário, é sessão/perfil dele; se trava para todos, é servidor.',
    casos:
      '**Caso 1 — usuário não consegue abrir o aplicativo.**\nVocê confirma que o Workspace app está atualizado e que o login funciona no portal. A sessão antiga está **desconectada** e travada. O administrador encerra essa sessão e o usuário reabre o aplicativo normalmente.\n\n**Caso 2 — Citrix lenta só em casa.**\nRede doméstica com Wi-Fi instável e VPN. Peça para testar via cabo e fechar downloads pesados; compare com o escritório antes de acionar o servidor.\n\n**Caso 3 — impressora local não aparece na sessão.**\nO redirecionamento de impressoras depende da política da sessão e do driver no servidor. Você abre o chamado para o time responsável, com nome da impressora e modelo, em vez de reinstalar driver no PC.',
  },
});
