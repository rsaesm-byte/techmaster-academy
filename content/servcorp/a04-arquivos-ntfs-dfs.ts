import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv04 = montar({
  id: 'servcorp.m01.a04',
  titulo: 'Servidor de arquivos: NTFS, compartilhamento e DFS',
  objetivo: 'Entender permissões NTFS e de compartilhamento, herança, quotas e DFS.',
  pre: ['servcorp.m01.a03'],
  min: 30,
  diag: mc(
    'Quando há permissão NTFS e de compartilhamento diferentes, qual vale?',
    'A mais restritiva das duas',
    [
      ['Sempre a de compartilhamento', 'Vale a mais restritiva.'],
      ['Sempre a NTFS', 'Vale a mais restritiva.'],
    ],
    'O efetivo é a combinação mais restritiva.',
    0,
  ),
  simples: {
    titulo: 'Pastas compartilhadas sob controle',
    texto:
      '**Duas camadas:**\n- **Compartilhamento (SMB):** acesso pela rede (`\\\\servidor\\\\pasta`).\n- **NTFS:** permissões no sistema de arquivos.\n\n**Efetiva = a mais restritiva** das duas. Prática comum: compartilhamento com Everyone/Authenticated Users e controle fino no NTFS.\n\n**Permissões NTFS:** Leitura, Gravação, Modificação, Controle total; **herança** de pastas superiores; **Negar** prevalece, mas use com cautela.\n\n**Boas práticas:**\n- Permissões por **grupos** (A-G-DL-P: contas em grupos globais, grupos de domínio local e permissão).\n- **Dono** da pasta decide o acesso.\n- **Quotas** e **FSRM** (bloqueio de tipos, relatórios).\n- **Shadow Copies** (versões anteriores) para restaurar arquivos.\n- **Auditoria** de acesso e exclusão.\n\n**DFS:** **DFS Namespaces** oferece um caminho único (`\\\\empresa.local\\\\dados`) independente do servidor; **DFS Replication** replica entre servidores.\n\n**Problemas comuns:**\n- **Acesso negado:** grupo, herança, bloqueio.\n- **Arquivo em uso:** sessão aberta (Gerenciamento do Computador > Arquivos abertos).\n- **Lentidão:** WAN, antivírus, disco, SMB.\n- **Pasta sumiu:** mapeamento por GPO, DFS fora.\n\n**Comandos:** `Get-SmbShare`, `Get-SmbOpenFile`, `Get-Acl`, `icacls`.',
    essencial:
      'Efetiva = a mais restritiva entre compartilhamento e NTFS; use grupos, DFS e auditoria.',
    guiado: 'Acesso negado:\n1. Compartilhamento.\n2. NTFS.\n3. Grupos do usuário.\n4. Herança.',
    tecnico:
      '**Access-based enumeration** esconde o que o usuário não acessa. **Cota** evita lotar o volume. **Mapeamento** por GPO ou script organiza as unidades. **OneDrive/SharePoint** substituem servidores de arquivos em muitos casos. **Ransomware** exige **backups imutáveis** e controle de escrita. **Token do usuário** só atualiza após novo logon: o usuário precisa **sair e entrar** depois de entrar em um grupo.',
  },
  analogia: {
    titulo: 'Portaria e sala',
    texto:
      'Para entrar numa sala: a portaria do prédio (compartilhamento) e a porta da sala (NTFS) precisam permitir. Vale o mais restritivo.',
    limites:
      'Duas portas físicas são óbvias; duas camadas de permissão podem passar despercebidas.',
  },
  demo: {
    titulo: 'Permissão efetiva',
    instrucoes: 'Retorna o nível mais restritivo entre duas permissões.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function efetiva(share, ntfs) {\n  const n = ["nenhum", "leitura", "modificar", "total"];\n  return n[Math.min(n.indexOf(share), n.indexOf(ntfs))];\n}\nconsole.log(efetiva("total", "leitura"), efetiva("modificar", "total"));',
    },
  },
  tecnica: {
    titulo: 'Camadas',
    texto:
      '- Compartilhamento e NTFS.\n- A mais restritiva vale.\n- Grupos em vez de pessoas.\n- DFS e Shadow Copies.',
  },
  diagrama: {
    titulo: 'Acesso negado a pasta',
    nos: [
      { forma: 'inicio', texto: 'Usuário sem acesso à pasta' },
      { forma: 'passo', texto: 'Conferir grupos e permissão NTFS' },
      { forma: 'decisao', texto: 'Grupo correto e herança OK?' },
      { forma: 'fim', texto: 'Ajustar com aprovação do dono e pedir novo logon' },
    ],
    descricao: 'Novo logon atualiza o token.',
  },
  exemplo: {
    titulo: 'ACL da pasta',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'icacls D:\\\\Dados\\\\Financeiro\nFIN-Modificar:(OI)(CI)(M)\nFIN-Leitura:(OI)(CI)(R)\nADMINS:(OI)(CI)(F)',
    },
    comentarios: [
      { linha: 2, texto: 'Grupo com modificação.' },
      { linha: 3, texto: 'Grupo com leitura.' },
      { linha: 4, texto: 'Administradores com controle total.' },
    ],
  },
  guiado: [
    prever(
      'Por que o usuário que entrou em um grupo precisa sair e entrar novamente?',
      'Novo grupo',
      ['token', 'para atualizar o token', 'atualizar o token de acesso'],
      'O token é gerado no logon.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que servem as Shadow Copies?',
      'Restaurar versões anteriores de arquivos e pastas',
      [
        ['Aumentar a velocidade da rede', 'Não é isso.'],
        ['Compartilhar impressoras', 'Não é isso.'],
      ],
      'Recuperação rápida.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o DFS Namespaces entrega?',
      'Caminho único',
      ['caminho único', 'um caminho independente do servidor', 'namespace'],
      'Abstrai o servidor físico.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual a prática recomendada para atribuir permissões?',
      'Usar grupos em vez de usuários individuais',
      [
        ['Permitir tudo para todos', 'Inseguro.'],
        ['Dar controle total ao usuário', 'Excessivo.'],
      ],
      'Grupos simplificam e auditam.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva efetiva(share, ntfs): devolva o menor nível entre "nenhum","leitura","modificar","total" (nessa ordem).',
    'function efetiva(share, ntfs) {\n  // seu código aqui\n}',
    'function efetiva(share, ntfs) {\n  const n = ["nenhum", "leitura", "modificar", "total"];\n  return n[Math.min(n.indexOf(share), n.indexOf(ntfs))];\n}',
    'efetiva',
    [
      { argumentos: ['total', 'leitura'], esperado: 'leitura' },
      { argumentos: ['modificar', 'total'], esperado: 'modificar' },
      { argumentos: ['nenhum', 'total'], esperado: 'nenhum' },
    ],
    ['Use índices da lista.', 'Pegue o menor.'],
    'A permissão efetiva é a mais restritiva.',
  ),
  rec: [
    associar(
      'Associe o termo ao uso.',
      [
        ['NTFS', 'Permissões no sistema de arquivos'],
        ['SMB', 'Compartilhamento pela rede'],
        ['DFS', 'Caminho único e replicação'],
        ['FSRM', 'Quotas e bloqueio de arquivos'],
      ],
      'Arquivos.',
    ),
    completar(
      'Complete o comando de ACL.',
      '___ mostra e altera permissões de pastas',
      [{ aceitas: ['icacls'], feedback: 'icacls.' }],
      'Seis letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como investigar um acesso negado a uma pasta.',
    modelo:
      'Verificar a permissão de compartilhamento e NTFS, os grupos do usuário, a herança e negações, e pedir novo logon após mudar grupos, sempre com aprovação do dono da pasta.',
    rubrica: [
      'Citou compartilhamento e NTFS',
      'Citou grupos e herança',
      'Citou novo logon e aprovação',
    ],
  },
  resumo: [
    'Permissão efetiva: a mais restritiva.',
    'Grupos, não pessoas.',
    'Novo logon atualiza o token.',
    'DFS e Shadow Copies.',
  ],
  cards: [
    ['Efetiva?', 'Mais restritiva.'],
    ['Versões?', 'Shadow Copies.'],
    ['Caminho único?', 'DFS.'],
    ['Grupo novo?', 'Novo logon.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: arquivos.', 'Segurança: permissões.', 'Backup: restauração.'],
    profissional: 'Permissões de arquivos geram muitos chamados.',
  },
  extra: {
    contexto:
      'Arquivos compartilhados são o coração do dia a dia: planilhas, documentos, pastas de setor. Os chamados mais comuns são "não tenho acesso", "apagaram minha pasta" e "está lento". Entender como **permissão de compartilhamento** e **NTFS** se combinam e o que é o **DFS** resolve a maioria deles.',
    fundamentos:
      '**Duas camadas de permissão**\n\n1. **Compartilhamento (share):** controla o acesso **pela rede** à pasta.\n2. **NTFS (segurança):** controla acesso ao arquivo/pasta **no disco**.\n\n**Vale a mais restritiva das duas.** Boa prática: share liberado a *Usuários autenticados* (ou *Todos*, com NTFS controlando) e controle detalhado por **NTFS**.\n\n**Níveis NTFS:** Leitura, Leitura e execução, Modificar, Controle total. Permissões são **herdadas** das pastas acima; "Negar" **vence** "Permitir".\n\n**Modelo de grupos (AGDLP):** Contas > Grupos globais (por função) > Grupos locais de domínio (por recurso) > Permissões. Facilita desligar/trocar pessoas: mexe-se no grupo.\n\n**DFS (Distributed File System)**\n- **DFS Namespaces:** caminho único e amigável (`\\\\empresa\\setores`) que aponta para vários servidores.\n- **DFS Replication:** mantém cópias entre sites.\n\n**Outros recursos úteis**\n- **Cópias de sombra / Versões anteriores:** recuperar arquivo apagado ou alterado.\n- **Cotas e filtros de arquivo (FSRM).**\n- **Auditoria:** quem acessou/apagou.\n\n**Para ver a permissão efetiva:** aba *Segurança > Avançado > Acesso Efetivo*.',
    casos:
      '**Caso 1 — "apaguei sem querer".**\nEm Propriedades da pasta, *Versões anteriores* mostra o estado de ontem; restaura-se o arquivo sem acionar o backup completo.\n\n**Caso 2 — acesso negado apesar de estar no grupo.**\nO usuário foi adicionado ao grupo, mas a sessão atual ainda não o recebeu. Logoff/logon atualiza o token. Se mesmo assim falha, há um "Negar" herdado.\n\n**Caso 3 — pasta lenta em filial.**\nO DFS direciona para o servidor da matriz. Configurar réplica local e o site no AD faz o cliente usar o servidor mais próximo.',
  },
});
