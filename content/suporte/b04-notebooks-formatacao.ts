import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const sd09 = montar({
  id: 'suporte.m02.a04',
  titulo: 'Notebooks Dell, Asus, HP e Lenovo: BIOS, imagem e domínio',
  objetivo:
    'Preparar e formatar notebooks corporativos: BIOS/UEFI, boot, Secure Boot, TPM, BitLocker, drivers e ingresso no domínio.',
  pre: ['suporte.m02.a03'],
  min: 30,
  diag: mc(
    'As teclas de acesso ao boot e à BIOS são iguais em todas as marcas?',
    'Não, variam por fabricante e modelo',
    [
      ['Sim, todas as marcas usam exatamente a mesma tecla', 'Variam por fabricante.'],
      ['Sim, a única tecla é Delete em qualquer notebook', 'Nem sempre é Delete.'],
    ],
    'Consulte o manual ou a tela inicial do fabricante.',
    0,
  ),
  simples: {
    titulo: 'Do zero ao pronto para uso',
    texto:
      '**Antes de formatar:** confirme **backup** do usuário, **licença**, imagem corporativa e **chave de recuperação do BitLocker**.\n\n**Teclas comuns (variam por modelo; confirme no fabricante):**\n- **Dell:** F12 (menu de boot), F2 (BIOS).\n- **HP:** F9 ou Esc (menu), F10 (BIOS).\n- **Lenovo:** F12 (menu), F1 ou F2 (BIOS); alguns têm botão Novo.\n- **Asus:** F8 ou Esc (menu), F2 ou Del (BIOS).\n\n**Configurações importantes:**\n- **UEFI** em vez de Legacy, **Secure Boot** ativo.\n- **TPM** habilitado (necessário para BitLocker e Windows 11).\n- Modo de disco **AHCI** (ou o padrão da empresa); em alguns modelos, RAID/Intel RST exige driver na instalação.\n- Senha de BIOS conforme política.\n\n**Fluxo de preparo:**\n1. Boot pelo pendrive ou PXE/imagem corporativa.\n2. Aplicar imagem ou instalar o Windows.\n3. Instalar **drivers** do fabricante (ou pacote da empresa).\n4. Renomear e **ingressar no domínio** na OU correta.\n5. Aplicar GPOs, software padrão, antivírus e **criptografia BitLocker**.\n6. Registrar no inventário (patrimônio, serial).',
    essencial:
      'Backup, BIOS correta, imagem, drivers, domínio na OU certa, criptografia e inventário.',
    guiado:
      'Checklist do preparo:\n1. Backup e chave BitLocker.\n2. UEFI, Secure Boot e TPM.\n3. Imagem e drivers.\n4. Domínio, OU, GPO e inventário.',
    tecnico:
      'Muitas empresas usam **imagem padrão** ou **Autopilot/SCCM** para provisionar sem formatar manualmente. Atenção ao **serial** e à **licença** embutida na BIOS. **Drivers de armazenamento** (Intel RST/VMD) podem impedir o instalador de ver o disco. Notebook com **BitLocker** sem chave fica inacessível: sempre salve a chave no AD/Entra ID. **Apague** discos com segurança em devoluções, conforme a política de descarte.',
  },
  analogia: {
    titulo: 'Montar uma estação',
    texto:
      'Preparar um notebook é como montar uma mesa de trabalho: estrutura (BIOS), móveis (sistema), ferramentas (software), chave da gaveta (BitLocker) e etiqueta de patrimônio.',
    limites:
      'Em uma mesa, esquecer algo é fácil de corrigir; esquecer a chave BitLocker pode travar o disco.',
  },
  demo: {
    titulo: 'Checklist de preparo',
    instrucoes: 'Verifica se todas as etapas do preparo foram feitas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function pronto(e) {\n  const etapas = ["backup", "bios", "imagem", "drivers", "dominio", "bitlocker", "inventario"];\n  return etapas.filter((x) => !e.includes(x));\n}\nconsole.log(pronto(["backup", "bios", "imagem"]));',
    },
  },
  tecnica: {
    titulo: 'Teclas por marca',
    texto:
      '- Dell: F12 e F2.\n- HP: F9/Esc e F10.\n- Lenovo: F12 e F1/F2.\n- Asus: F8/Esc e F2/Del.',
  },
  diagrama: {
    titulo: 'Preparo de notebook',
    nos: [
      { forma: 'inicio', texto: 'Notebook para formatar' },
      { forma: 'passo', texto: 'Backup e chave BitLocker' },
      { forma: 'passo', texto: 'BIOS, imagem e drivers' },
      { forma: 'fim', texto: 'Domínio, GPO, inventário e entrega' },
    ],
    descricao: 'Siga a ordem.',
  },
  exemplo: {
    titulo: 'Ingresso no domínio',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Add-Computer -DomainName empresa.local -OUPath "OU=Notebooks,OU=Estacoes,DC=empresa,DC=local" -Restart',
    },
    comentarios: [
      { linha: 1, texto: 'Ingressa a máquina já informando a OU correta.' },
      { linha: 1, texto: 'O reinício conclui o ingresso.' },
    ],
  },
  guiado: [
    prever(
      'O que pode impedir o instalador de enxergar o disco em alguns notebooks?',
      'O disco não aparece na instalação do Windows.',
      ['driver de armazenamento', 'intel rst', 'modo raid', 'driver'],
      'É preciso o driver de armazenamento (Intel RST/VMD) ou alterar o modo do disco.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que salvar a chave do BitLocker antes de formatar?',
      'Porque sem ela o disco criptografado pode ficar inacessível',
      [
        ['Porque ela é exigida para ligar o notebook novamente', 'Não é exigida para ligar.'],
        ['Porque ela acelera a instalação do Windows', 'Não acelera.'],
      ],
      'A chave de recuperação garante o acesso aos dados.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que se deve registrar ao entregar o notebook?',
      'Registro de patrimônio',
      ['serial', 'patrimônio', 'inventário', 'patrimonio'],
      'O inventário vincula o equipamento ao usuário.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que ingressar o computador já na OU correta?',
      'Para que as GPOs e os softwares certos cheguem logo',
      [
        ['Para o notebook usar menos bateria durante o uso', 'Não afeta a bateria.'],
        ['Para o Windows ocupar menos espaço no disco', 'Não afeta o espaço.'],
      ],
      'A OU define as políticas.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o preparo de um notebook.',
    [
      'Fazer backup e guardar a chave BitLocker',
      'Configurar UEFI, Secure Boot e TPM',
      'Aplicar a imagem e instalar drivers',
      'Ingressar no domínio na OU correta e registrar no inventário',
    ],
    'Backup, BIOS, imagem, domínio e inventário.',
  ),
  rec: [
    associar(
      'Associe a marca à tecla do menu de boot.',
      [
        ['Dell', 'F12'],
        ['HP', 'F9 ou Esc'],
        ['Lenovo', 'F12'],
        ['Asus', 'F8 ou Esc'],
      ],
      'Confirme sempre no fabricante.',
    ),
    completar(
      'Complete o recurso de criptografia de disco do Windows.',
      '___ criptografa o disco inteiro',
      [{ aceitas: ['BitLocker'], feedback: 'BitLocker usa o TPM.' }],
      'Nove letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique os riscos de formatar um notebook sem preparo.',
    modelo:
      'Pode perder dados do usuário sem backup, ficar sem acesso ao disco por falta da chave BitLocker, instalar sem drivers ou na OU errada, deixando o equipamento fora das políticas e do inventário.',
    rubrica: [
      'Citou perda de dados',
      'Citou a chave BitLocker',
      'Citou domínio, GPO ou inventário',
    ],
  },
  resumo: [
    'Backup e chave antes de formatar.',
    'Teclas variam por modelo.',
    'UEFI, Secure Boot e TPM.',
    'Domínio na OU correta e inventário.',
  ],
  cards: [
    ['Teclas de boot?', 'Variam por fabricante.'],
    ['Criptografia?', 'BitLocker e TPM.'],
    ['Onde ingressar?', 'Na OU correta.'],
    ['Inventário?', 'Serial e patrimônio.'],
  ],
  conexoes: {
    disciplinas: [
      'Hardware: BIOS e firmware.',
      'Segurança: criptografia e TPM.',
      'Servidores: domínio e imagem.',
    ],
    profissional: 'Padronizar o preparo reduz chamados futuros.',
  },
  extra: {
    contexto:
      'Em empresa grande, notebook novo ou formatado não é "instalar o Windows". Ele precisa sair com a **imagem padrão**, o nome certo, entrar no domínio, receber políticas, antivírus, criptografia e programas. Cada fabricante (Dell, Asus, HP, Lenovo) tem seu jeito de entrar na BIOS e seus pequenos truques.\n\nQuem domina isso faz em 40 minutos o que um iniciante faz em um dia, e sem deixar buracos de segurança.',
    fundamentos:
      '**Fluxo de preparação de um notebook**\n\n1. **Backup** dos dados do usuário (se for formatação).\n2. **BIOS/UEFI:** entre pelo atalho do fabricante e confira modo de boot (UEFI), **Secure Boot** e **TPM** habilitados (necessários para BitLocker e Windows 11).\n3. **Boot pela imagem corporativa** (rede/PXE ou pendrive) e aplicação do padrão da empresa.\n4. **Nome do computador** conforme o padrão (ex.: unidade + patrimônio).\n5. **Domínio:** ingresso com conta autorizada; objeto cai na OU correta.\n6. **Políticas e programas:** `gpupdate /force`, agente de gerenciamento, antivírus, Office, criptografia.\n7. **Entrega:** teste de login do usuário, impressoras, VPN e anotação do patrimônio.\n\n**Atalhos de BIOS comuns:** Dell F2 (boot único F12); HP Esc ou F10 (boot F9); Lenovo F1/F2 (boot F12); Asus F2 ou Del (boot Esc). Confirme sempre no manual do modelo.\n\n**Se o computador já está no domínio e será reformatado,** apague o objeto antigo ou reutilize o mesmo nome para evitar duplicidade e problemas de relação de confiança.',
    casos:
      '**Caso 1 — "relação de confiança com o domínio falhou".**\nNotebook formatado com o mesmo nome do antigo recusa o login. A senha de máquina no AD não confere com a nova instalação. Solução: remover/redefinir o objeto da máquina e reingressar no domínio.\n\n**Caso 2 — Windows 11 não instala.**\nO instalador reclama de requisitos. Na BIOS, TPM 2.0 estava desabilitado. Habilitado e com Secure Boot ativo, a instalação prossegue.\n\n**Caso 3 — boot não vê o pendrive.**\nEm modo UEFI, o pendrive precisa estar em formato compatível (GPT/FAT32). Você usa o menu de boot único do fabricante e escolhe a entrada "UEFI: nome do pendrive".',
  },
});
