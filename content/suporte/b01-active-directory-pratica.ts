import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const sd06 = montar({
  id: 'suporte.m02.a01',
  titulo: 'Active Directory na prática do suporte',
  objetivo:
    'Entender usuários, grupos, computadores e OUs e executar as tarefas rotineiras de suporte com segurança.',
  pre: ['suporte.m01.a05'],
  min: 30,
  diag: mc(
    'Para que serve uma OU (Unidade Organizacional)?',
    'Organizar objetos do diretório e aplicar políticas e delegação por grupo de objetos',
    [
      ['Armazenar os arquivos pessoais dos usuários do domínio', 'OU não guarda arquivos.'],
      ['Substituir o servidor DNS da rede corporativa', 'OU não faz resolução de nomes.'],
    ],
    'OUs organizam e permitem aplicar GPOs e delegar tarefas.',
    0,
  ),
  simples: {
    titulo: 'O catálogo da empresa',
    texto:
      'O **Active Directory (AD)** é o diretório central: guarda usuários, grupos, computadores e permissões, e autentica quem entra na rede.\n\n**Objetos principais:**\n- **Usuário:** a identidade da pessoa.\n- **Grupo:** conjunto de usuários ou computadores; as permissões vão no grupo, não na pessoa.\n- **Computador:** a máquina ingressada no domínio.\n- **OU:** pasta lógica que organiza objetos e recebe GPOs.\n\n**Tarefas de rotina (com delegação):**\n- Desbloquear conta e redefinir senha.\n- Adicionar ou remover de grupos (conforme aprovação).\n- Localizar e mover computadores entre OUs.\n- Verificar a data da última senha e do último logon.\n\n**Fluxo de computadores:** em muitas empresas há uma OU de bloqueio ou quarentena para máquinas sem política e uma OU de realocação; o time da unidade move a máquina para a OU de origem. Confirme o processo da sua empresa.\n\n**PowerShell (módulo ActiveDirectory):**\n- `Get-ADUser nome -Properties *`\n- `Unlock-ADAccount nome`\n- `Get-ADComputer PC123`\n- `Get-ADGroupMember grupo`',
    essencial: 'AD guarda quem é quem; grupos dão permissão; OUs organizam e recebem políticas.',
    guiado:
      'Antes de alterar:\n1. Valide a identidade.\n2. Confirme a aprovação.\n3. Faça a alteração.\n4. Registre no chamado.',
    tecnico:
      '**Privilégio mínimo**: use contas administrativas separadas, só com a delegação necessária. **Replicação** entre controladores de domínio pode atrasar mudanças: uma alteração pode demorar a aparecer em outro site. **Contas de serviço** não devem ser alteradas sem o dono. **Exclusões** devem ser feitas com cautela; a Lixeira do AD permite restaurar, se estiver habilitada. Toda alteração em grupos de acesso deve ter **aprovação do gestor ou dono do recurso**.',
  },
  analogia: {
    titulo: 'Organização de arquivo',
    texto:
      'O AD é como o arquivo de uma empresa: pastas (OUs), fichas (objetos) e crachás por área (grupos). Quem tem o crachá do grupo entra na sala.',
    limites:
      'No arquivo físico, a ficha é única; no AD, mudanças podem demorar a replicar entre servidores.',
  },
  demo: {
    titulo: 'Grupo dá acesso',
    instrucoes: 'Simula a verificação de acesso por pertencimento a grupo.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function temAcesso(grupos, exigido) {\n  return grupos.includes(exigido);\n}\nconsole.log(temAcesso(["FIN-Leitura", "Todos"], "FIN-Leitura"), temAcesso(["Todos"], "FIN-Leitura"));',
    },
  },
  tecnica: {
    titulo: 'Permissão por grupo',
    texto:
      '- Dê permissão a grupos, não a pessoas.\n- Use nomes padronizados (AREA-Recurso-Nivel).\n- Remova o acesso quando a pessoa mudar de área.\n- Registre quem aprovou.',
  },
  diagrama: {
    titulo: 'Mover computador de OU',
    nos: [
      { forma: 'inicio', texto: 'Máquina em OU de bloqueio' },
      { forma: 'passo', texto: 'Validar o motivo e a unidade' },
      { forma: 'passo', texto: 'Mover para a OU de realocação' },
      { forma: 'fim', texto: 'Time da unidade move para a OU de origem' },
    ],
    descricao: 'Siga o fluxo da empresa.',
  },
  exemplo: {
    titulo: 'Consulta de usuário',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Get-ADUser ana.silva -Properties LockedOut,PasswordLastSet\n\nName          : Ana Silva\nLockedOut     : True\nPasswordLastSet : 02/12/2026 08:10',
    },
    comentarios: [
      { linha: 1, texto: 'Consulta com propriedades específicas.' },
      { linha: 4, texto: 'Conta bloqueada.' },
      { linha: 5, texto: 'Última troca de senha.' },
    ],
  },
  guiado: [
    prever(
      'Para dar acesso a 30 pessoas de uma pasta, o que usar?',
      'Dar permissão a cada pessoa ou a um grupo?',
      ['grupo', 'um grupo', 'a um grupo'],
      'Grupos simplificam a administração.',
      [{ resposta: 'cada pessoa', feedback: 'Gerenciar 30 permissões individuais é frágil.' }],
      [],
      'powershell',
    ),
    mc(
      'Por que usar contas administrativas separadas?',
      'Para limitar o dano se a conta do dia a dia for comprometida',
      [
        ['Para facilitar a recuperação da senha do usuário', 'Não é esse o objetivo.'],
        ['Para aumentar a velocidade do logon no domínio', 'Não afeta a velocidade.'],
      ],
      'Privilégio mínimo reduz o risco.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual cmdlet desbloqueia uma conta no AD?',
      'Unlock-...',
      ['unlock-adaccount', 'unlock-adaccount nome'],
      'Unlock-ADAccount desbloqueia contas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que uma mudança no AD pode demorar a aparecer em outro site?',
      'Por causa do tempo de replicação entre controladores de domínio',
      [
        ['Porque o AD só atualiza uma vez por semana', 'Não há esse ciclo fixo.'],
        ['Porque o DNS bloqueia alterações do diretório', 'O DNS não bloqueia.'],
      ],
      'A replicação não é instantânea entre sites.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene a alteração segura de grupo.',
    [
      'Validar a identidade de quem solicita',
      'Confirmar a aprovação do dono do recurso',
      'Alterar a associação ao grupo',
      'Registrar no chamado e avisar o usuário',
    ],
    'Identidade, aprovação, ação e registro.',
  ),
  rec: [
    associar(
      'Associe o objeto à função.',
      [
        ['Usuário', 'Identidade da pessoa'],
        ['Grupo', 'Conjunto que recebe permissões'],
        ['Computador', 'Máquina ingressada no domínio'],
        ['OU', 'Organiza e recebe GPOs'],
      ],
      'Objetos do AD.',
    ),
    completar(
      'Complete o cmdlet que consulta um usuário do AD.',
      'Get-AD___ ana.silva',
      [{ aceitas: ['User'], feedback: 'Get-ADUser consulta usuários.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que as permissões devem ser dadas a grupos e não a usuários.',
    modelo:
      'Porque grupos centralizam o controle: ao entrar ou sair da área, basta mudar a associação, sem revisar permissões em cada recurso, o que reduz erros, facilita auditoria e aplica o privilégio mínimo.',
    rubrica: [
      'Citou facilidade de administração',
      'Citou entrada e saída de pessoas',
      'Citou auditoria ou privilégio mínimo',
    ],
  },
  resumo: [
    'AD guarda usuários, grupos, computadores e OUs.',
    'Dê permissões a grupos.',
    'Use contas administrativas separadas.',
    'Registre aprovação e ação.',
  ],
  cards: [
    ['O que é OU?', 'Organiza objetos.'],
    ['Quem recebe permissão?', 'Grupos.'],
    ['Desbloquear?', 'Unlock-ADAccount.'],
    ['Replicação?', 'Pode atrasar mudanças.'],
  ],
  conexoes: {
    disciplinas: [
      'Servidores: Windows Server e AD.',
      'Segurança: privilégio mínimo.',
      'Redes: DNS e domínio.',
    ],
    profissional: 'O AD é a base de quase todo atendimento corporativo.',
  },
  extra: {
    contexto:
      'O Active Directory (AD) é o "cadastro central" da empresa: quase tudo que o usuário faz (logar no PC, abrir pasta de rede, usar impressora, acessar sistemas) passa por ele. Por isso, boa parte dos chamados de "não consigo acessar" termina em uma consulta ou ajuste no AD.\n\nPara o suporte, saber navegar no AD significa resolver sozinho coisas como conta bloqueada, usuário no grupo errado ou máquina na OU errada, sem esperar o N3.',
    fundamentos:
      '**Peças do AD que você mexe no dia a dia**\n\n- **Domínio:** a "empresa lógica" onde usuários e computadores são cadastrados (ex.: corp.empresa.com).\n- **Objetos:** usuários, computadores, grupos e impressoras.\n- **OU (Unidade Organizacional):** pasta que organiza objetos (por unidade, setor, tipo). É nela que se **aplicam políticas (GPO)** e se delega permissões.\n- **Grupos:** dão acesso a recursos. Em vez de liberar uma pasta para 40 pessoas, libera-se para um grupo e adicionam-se as pessoas ao grupo.\n- **Atributos:** nome, e-mail, gestor, telefone, último logon.\n\n**Ferramentas:** *Usuários e Computadores do Active Directory* (dsa.msc) e, em PowerShell, `Get-ADUser` e `Get-ADComputer` (com o módulo RSAT).\n\n**Regra de ouro:** conceda acesso por **grupo**, nunca individualmente. Facilita auditoria e desligamento.\n\n**Mover um computador de OU muda as políticas que ele recebe.** Por isso, máquinas em OU de bloqueio ou realocação ficam sem as políticas da unidade até voltarem para a OU de origem.',
    casos:
      '**Caso 1 — usuário sem acesso à pasta.**\nVocê confere os grupos do usuário no AD: ele não está em `GRP_Juridico_Leitura`. Após aprovação do gestor, você o adiciona ao grupo. Pede para ele **fazer logoff e logon** (o token de acesso só atualiza assim). Acesso liberado sem mexer na pasta.\n\n**Caso 2 — computador sem as políticas da unidade.**\nNotebook novo não mapeia o drive de rede. No AD, ele está na OU padrão "Computers". Você move para a OU da unidade; após `gpupdate /force` e reinício, as políticas chegam.\n\n**Caso 3 — achar a conta em segundos.**\n`Get-ADUser -Identity ana.silva -Properties LockedOut,LastLogonDate` mostra se está bloqueada e quando entrou pela última vez, sem abrir 5 telas.',
  },
});
