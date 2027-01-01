import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m01.a03',
  resumo:
    'GPO avançada: precedência LSDOU, herança, Block Inheritance, Enforced, filtros de segurança, filtros WMI, loopback, configuração de computador e usuário, preferências, gpresult, RSoP, gpupdate, replicação SYSVOL, ordem de vínculo, boas práticas e solução de problemas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Políticas centrais para muitas máquinas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **Política de Grupo (GPO)** aplica **configurações** a **computadores** e **usuários** do domínio: bloqueio de tela, mapeamento de unidades, instalação de certificados, restrições de software, firewall. As GPOs são **vinculadas** a **site, domínio ou OU** e seguem uma **ordem de precedência**, a **LSDOU**: **Local → Site → Domínio → OU**. **A mais próxima do objeto vence**, exceto quando a GPO superior está marcada como **Enforced**. Saber **por que uma configuração chegou ou não** a uma máquina é a habilidade central.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como as **regras de um prédio**: o **regulamento geral do condomínio** (domínio) vale para todos, mas o **bloco** (OU) pode ter regras próprias, e o **apartamento** (computador local) também. Em geral, a **regra mais específica** vence; só uma **regra imposta pela administração** (Enforced) se sobrepõe às locais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mecanismo', 'Efeito', 'Quando usar'],
              linhas: [
                ['Herança (padrão)', 'OUs filhas recebem GPOs das superiores', 'normal'],
                [
                  'Block Inheritance',
                  'a OU bloqueia GPOs superiores (não bloqueia Enforced)',
                  'exceções bem justificadas',
                ],
                [
                  'Enforced',
                  'a GPO superior se impõe e não pode ser bloqueada',
                  'regras corporativas obrigatórias',
                ],
                [
                  'Filtro de segurança',
                  'a GPO só vale para os grupos/objetos listados',
                  'aplicar a um grupo específico',
                ],
                [
                  'Filtro WMI',
                  'condição técnica (SO, fabricante, modelo)',
                  'aplicar só a um tipo de máquina',
                ],
                [
                  'Loopback',
                  'aplica configurações de usuário conforme o computador',
                  'quiosques, VDI, salas compartilhadas',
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
          titulo: 'Computador x usuário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma GPO tem duas metades: **Configuração do Computador** (aplicada na **inicialização**, a todos que usarem a máquina) e **Configuração do Usuário** (aplicada no **logon**, onde quer que o usuário entre). Por isso, **onde você vincula** e **quais objetos** estão na OU importam: uma configuração de **usuário** vinculada a uma OU que só tem **computadores** **não tem efeito** (a menos que use **loopback**).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'A configuração é de usuário, mas a GPO está na OU de computadores?',
                  'não aplica, exceto com loopback',
                ],
                [
                  'Quando uma configuração de computador é aplicada?',
                  'na inicialização e a cada atualização em segundo plano (cerca de 90 minutos, com variação)',
                ],
                ['Quando a de usuário?', 'no logon e em atualizações periódicas'],
                [
                  'Como forçar a atualização?',
                  '`gpupdate /force` (em alguns casos, exige novo logon ou reinício)',
                ],
                [
                  'O que é o loopback "Merge" e "Replace"?',
                  'Merge soma as configurações do usuário às do computador; Replace usa só as do computador',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Filtros de segurança (atenção ao Read)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **filtro de segurança** define **quem** recebe a GPO: por padrão, **Authenticated Users**. Para aplicar a um grupo específico, **remova** Authenticated Users e **adicione o grupo** com **Read** e **Apply group policy**. **Atenção:** desde uma atualização de segurança antiga, o computador precisa da permissão de **leitura (Read)** da GPO para processá-la: se você remover Authenticated Users e não der **Read** ao grupo de computadores (ou a Domain Computers), a GPO **deixa de ser aplicada** a todos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Configuração no filtro', 'Resultado'],
              linhas: [
                ['Authenticated Users (Read + Apply)', 'aplica a todos (padrão)'],
                ['Só o grupo "GG-Financeiro" com Read + Apply', 'aplica só a esse grupo'],
                ['Grupo com Apply, sem Read', '**não aplica** (erro comum)'],
                ['Grupo com "Negar Apply"', 'exclui o grupo'],
              ],
            },
          ],
        },
        {
          titulo: 'Depuração',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# No cliente (leitura/relatório)\ngpresult /r                           # resumo no console\ngpresult /h C:\\Temp\\relatorio.html   # relatório HTML detalhado (aplicadas, negadas e por quê)\ngpupdate /force                       # reaplica as políticas\n\n# Com o módulo GroupPolicy (RSAT) para administrar\nGet-GPO -All | Select-Object DisplayName, GpoStatus, ModificationTime\nGet-GPOReport -Name "GPO-Seguranca-Estacoes" -ReportType Html -Path C:\\Temp\\gpo.html\nGet-GPInheritance -Target "OU=Financeiro,DC=empresa,DC=local"',
              legenda:
                'O relatório `gpresult /h` mostra **quais GPOs foram aplicadas, quais foram negadas e o motivo** (filtro, WMI, vazio, herança). Nomes e domínio são **fictícios**. Exemplo ilustrativo.',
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
          titulo: 'Roteiro: a GPO não aplicou',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o objeto e a OU',
                  texto: 'O computador/usuário está na OU onde a GPO está vinculada?',
                },
                {
                  titulo: 'Veja o vínculo',
                  texto: 'Está habilitado? Há vínculo em OU pai com Enforced ou bloqueio?',
                },
                {
                  titulo: 'Rode `gpresult /h` no cliente',
                  texto: 'A GPO aparece em aplicadas ou negadas? Por quê?',
                },
                {
                  titulo: 'Confira o filtro de segurança',
                  texto: 'O objeto está no filtro? Há Read + Apply?',
                },
                { titulo: 'Confira o filtro WMI', texto: 'A condição é verdadeira nessa máquina?' },
                {
                  titulo: 'Confira a replicação do SYSVOL',
                  texto: 'A política chegou ao DC que o cliente usa?',
                },
                {
                  titulo: 'Confira se o tipo de configuração combina com o objeto',
                  texto: 'Usuário vs. computador, loopback.',
                },
                {
                  titulo: 'Teste em uma máquina piloto antes de ampliar',
                  texto: 'E registre a mudança.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Lendo um resultado de gpresult (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Objetos de política de grupo aplicados (computador):\n   GPO-Base-Seguranca        (Enforced)\n   GPO-Estacoes-Financeiro\nObjetos de política negados:\n   GPO-Quiosque-Loopback     Motivo: Filtragem de segurança\n   GPO-Notebooks-Bitlocker   Motivo: Filtro WMI (condição falsa)\n\nLeitura:\n - Base de segurança aplicou (imposta pelo domínio).\n - Quiosque foi negada: computador não está no grupo filtrado, o que é esperado.\n - BitLocker foi negada pelo filtro WMI: esta máquina não é notebook, o que também é esperado.',
              legenda:
                'Dados **fictícios**. Aprenda a **distinguir o esperado do problema**: negar uma GPO por filtro pode ser exatamente o desenho correto.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de desenho',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                [
                  'Poucas GPOs, bem nomeadas',
                  'nomes como GPO-Estacoes-Seguranca explicam o objetivo',
                ],
                ['Uma GPO por finalidade', 'fácil de testar e reverter'],
                ['Desabilitar a metade não usada', 'menos processamento (computador ou usuário)'],
                ['Evitar excesso de Block e Enforced', 'heranças previsíveis'],
                ['Filtros de segurança com grupos', 'e sempre com Read'],
                ['Testar em OU piloto', 'antes de ampliar'],
                ['Documentar cada GPO', 'objetivo, responsável, data'],
                ['Fazer backup das GPOs', 'e exportar relatórios periodicamente'],
                ['Evitar senhas em preferências', 'nunca guarde credenciais em GPO'],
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
                'GPOs estão por trás de boa parte do que a empresa padroniza: **bloqueio de tela, certificados, atualizações, firewall, impressoras, unidades de rede**. Quando "o atalho sumiu" ou "a tela não bloqueia", a causa é muito frequentemente uma GPO. Quem sabe **ler um relatório de resultado** resolve em minutos o que de outra forma demandaria dias de tentativa e erro.',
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
                '**Remover Authenticated Users sem dar Read** ao grupo: a GPO deixa de aplicar a todos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Vincular no domínio** algo que devia ir para uma OU: afeta todas as máquinas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Editar a GPO padrão do domínio** ("Default Domain Policy") sem cuidado: prefira criar uma GPO nova.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Testar em produção:** use piloto.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Excesso de Enforced e Block Inheritance:** ninguém mais entende o que vale.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar senhas em GPO** (preferências com senha): podem ser recuperadas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esperar efeito imediato:** as políticas têm intervalo de atualização; use `gpupdate` e, se necessário, novo logon.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudança em GPO é mudança em produção.** Passe pelo processo de gestão de mudanças, com plano de reversão (backup da GPO) e comunicação. Um erro pode afetar **milhares de máquinas** em minutos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um analista quis aplicar uma GPO só ao grupo "Diretoria". Removeu **Authenticated Users** do filtro e adicionou o grupo com "Apply". Resultado: **nenhum computador aplicou a política**, pois faltava **Read** para os computadores. A correção foi dar **Read** a Domain Computers (ou ao grupo adequado) e manter **Apply** só à Diretoria. Detalhes de permissão explicam **a maior parte dos "mistérios" de GPO**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: GPC, GPT e processamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada GPO tem duas partes: o **Group Policy Container (GPC)**, no AD (metadados, versão, vínculos), e o **Group Policy Template (GPT)**, no **SYSVOL** (arquivos de configuração). As duas precisam estar **consistentes** e **replicadas** (o SYSVOL usa **DFS-R**). O cliente processa as políticas em ordem (local, site, domínio, OU) e em **duas passadas** (computador, depois usuário), com **extensões do lado do cliente** (registro, scripts, preferências, segurança...). Há **processamento síncrono** (na inicialização e logon, mais lento e seguro) e **assíncrono** (em segundo plano). As **Group Policy Preferences (GPP)** oferecem itens mais flexíveis (unidades, atalhos, registros) com **segmentação por item** (*item-level targeting*), mas **não impõem** como as políticas: o usuário pode alterar. Em ambientes com **Intune**, configurações equivalentes vêm por **MDM**, e é preciso definir **qual mecanismo manda** quando há sobreposição (e evitar conflito).',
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
                ['LSDOU', 'Local, Site, Domínio, OU; a mais próxima vence'],
                ['Enforced', 'a superior se impõe'],
                ['Filtro de segurança', 'grupo com Read + Apply'],
                ['WMI', 'condição técnica'],
                ['Loopback', 'usuário conforme o computador'],
                ['gpresult /h', 'mostra aplicadas e negadas com motivo'],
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
                  'O que significa LSDOU?',
                  'a ordem de aplicação das GPOs: Local, Site, Domínio e OU',
                ],
                [
                  'O que faz a opção Enforced?',
                  'impõe a GPO superior, que não pode ser bloqueada pelas OUs filhas',
                ],
                [
                  'Por que o filtro de segurança precisa de Read?',
                  'porque sem leitura o computador não processa a GPO',
                ],
                [
                  'Como descobrir por que uma GPO não aplicou?',
                  'com gpresult /h, que mostra GPOs aplicadas e negadas e o motivo',
                ],
                [
                  'Para que serve o loopback?',
                  'aplicar configurações de usuário de acordo com o computador, como em quiosques',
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
                'Próxima aula: **Servidor de arquivos: NTFS, compartilhamento e DFS**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
