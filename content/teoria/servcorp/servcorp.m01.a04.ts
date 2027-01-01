import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m01.a04',
  resumo:
    'Servidor de arquivos: compartilhamento SMB, permissões NTFS, permissão efetiva, herança, Negar, A-G-DL-P, grupos, quotas, FSRM, sombras de volume, DFS namespace e replicação, auditoria, acessos negados, ransomware e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Duas camadas de permissão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um servidor de arquivos Windows, o acesso passa por **duas camadas**: o **compartilhamento** (SMB, acesso pela rede, como `\\\\servidor\\pasta`) e as **permissões NTFS** (no sistema de arquivos). A **permissão efetiva** é a **mais restritiva** das duas quando o acesso vem pela rede. Uma prática comum: compartilhar com **Authenticated Users** e fazer o **controle fino no NTFS**, que vale também para quem acessa localmente e tem **herança** e **auditoria** mais ricas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como entrar em um **escritório**: a **portaria do prédio** (compartilhamento) decide quem chega ao andar, e a **chave de cada sala** (NTFS) decide em quais salas a pessoa entra. Para abrir uma sala, você precisa passar pelas **duas**; vale sempre **a regra mais rígida**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Permissão NTFS', 'Permite'],
              linhas: [
                ['Leitura', 'ver e abrir arquivos'],
                ['Leitura e execução', 'ler e executar programas'],
                ['Gravação', 'criar e gravar dados'],
                ['Modificação', 'ler, gravar, alterar e excluir'],
                ['Controle total', 'tudo, incluindo alterar permissões e assumir posse'],
                [
                  'Negar',
                  'bloqueia a permissão; **prevalece** sobre as que permitem (use com cautela)',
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
          titulo: 'Permissão efetiva',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Compartilhamento', 'NTFS', 'Acesso pela rede'],
              linhas: [
                ['Leitura', 'Modificação', 'Leitura (o mais restritivo)'],
                ['Modificação', 'Leitura', 'Leitura'],
                ['Controle total', 'Modificação', 'Modificação'],
                ['Modificação', 'Sem permissão', 'Sem acesso'],
                [
                  'Authenticated Users: Modificação',
                  'Grupo "GG-RH": Modificação',
                  'Só o grupo RH modifica',
                ],
              ],
              legenda:
                'Regra: **interseção** entre compartilhamento e NTFS. Em permissões **do mesmo nível**, as permissões de vários grupos se **somam**, e **Negar** vence.',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Ver permissões NTFS e compartilhamentos (leitura)\nGet-Acl "D:\\Dados\\RH" | Format-List\nGet-SmbShare | Select-Object Name, Path, Description\nGet-SmbShareAccess -Name "RH"\n\n# Criar compartilhamento (exemplo; teste em laboratório)\nNew-SmbShare -Name "RH" -Path "D:\\Dados\\RH" -FullAccess "Authenticated Users" -WhatIf',
              legenda:
                'Nomes de pasta e grupos são **fictícios**. Lembre: no desenho "compartilha com todos e controla no NTFS", as permissões finas ficam **em um só lugar**.',
            },
          ],
        },
        {
          titulo: 'A-G-DL-P: organizando por grupos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Permissões dadas a **pessoas** viram bagunça. O modelo **A-G-DL-P** organiza: **A**ccounts (contas) entram em **G**rupos globais (por função ou departamento), que entram em **D**omain **L**ocal (grupos locais de domínio que representam **o acesso a um recurso**), que recebem a **P**ermissão na pasta. Assim, **mudar de setor** é mudar de grupo, e **dar acesso a uma pasta** é colocar um grupo no grupo do recurso.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Conta: maria.silva\n   └─ Grupo global:   GG-RH                       (o que Maria É: pessoal do RH)\n        └─ Grupo local de domínio: DL-Pasta-RH-Modificar     (o que se PODE: modificar a pasta RH)\n              └─ Permissão NTFS: Modificação em D:\\Dados\\RH\n\nMudança de setor: remover Maria de GG-RH e incluir em GG-Financeiro.  Nenhuma pasta precisa ser alterada.',
              legenda:
                'O nome dos grupos segue um **padrão** (prefixo, recurso, nível de acesso), o que torna a auditoria simples. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Herança, dono e quotas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Detalhe'],
              linhas: [
                [
                  'Herança',
                  'subpastas herdam permissões da pasta superior; quebrar a herança deve ser exceção documentada',
                ],
                ['Dono da pasta', 'pessoa/área responsável por aprovar acessos (não é o TI)'],
                ['Quotas e FSRM', 'limitam tamanho, bloqueiam tipos de arquivo e geram relatórios'],
                [
                  'Cópias de sombra (versões anteriores)',
                  'permitem recuperar arquivos apagados ou alterados',
                ],
                ['Auditoria', 'registra acessos e alterações importantes'],
                ['Acesso baseado em enumeração', 'usuário só vê as pastas às quais tem acesso'],
              ],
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
          titulo: 'DFS: um nome só para vários servidores',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **DFS (Distributed File System)** tem duas partes. O **DFS Namespace** cria um **caminho lógico único** (`\\\\empresa.local\\dados\\RH`) que aponta para pastas em **servidores diferentes**, e permite **trocar o servidor de destino** sem mudar o caminho dos usuários. O **DFS Replication (DFS-R)** **replica** o conteúdo entre servidores (por exemplo, matriz e filial), que serve para **proximidade e redundância**. Atenção: **replicação não é backup** (uma exclusão também é replicada).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Solução com DFS'],
              linhas: [
                [
                  'Migrar o servidor de arquivos sem avisar os usuários',
                  'trocar o destino do namespace',
                ],
                ['Filial com acesso rápido a arquivos', 'réplica local com DFS-R'],
                ['Caminho simples e estável', 'namespace com nomes lógicos'],
                ['Disponibilidade', 'mais de um destino por pasta'],
                ['Proteção contra exclusão', 'backup e cópias de sombra, não o DFS-R'],
              ],
            },
          ],
        },
        {
          titulo: 'Roteiro: "não consigo acessar a pasta"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o caminho e o sintoma',
                  texto: 'Mensagem exata: não encontrado, acesso negado, lentidão?',
                },
                {
                  titulo: 'Confirme a rede',
                  texto: 'O usuário alcança o servidor (nome, VPN, DNS)?',
                },
                {
                  titulo: 'Verifique a conta e os grupos',
                  texto:
                    'O usuário está nos grupos certos? Precisa refazer logon para atualizar o token?',
                },
                {
                  titulo: 'Veja a permissão efetiva',
                  texto: 'Guia "Acesso efetivo" no NTFS e o compartilhamento.',
                },
                {
                  titulo: 'Veja o DFS',
                  texto: 'O destino do namespace está disponível? Replicação em dia?',
                },
                { titulo: 'Procure Negar', texto: 'Uma negação explícita vence tudo.' },
                {
                  titulo: 'Envolva o dono da pasta',
                  texto: 'Acessos novos exigem aprovação dele.',
                },
                { titulo: 'Registre o que foi feito', texto: 'Para auditoria e conhecimento.' },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório simples de tamanho por pasta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Tamanho por subpasta (leitura; pode demorar em pastas grandes)\n$raiz = "D:\\Dados"\nGet-ChildItem $raiz -Directory | ForEach-Object {\n    $tam = (Get-ChildItem $_.FullName -Recurse -File -ErrorAction SilentlyContinue |\n            Measure-Object Length -Sum).Sum\n    [pscustomobject]@{ Pasta = $_.Name; TamanhoGB = [math]::Round($tam / 1GB, 2) }\n} | Sort-Object TamanhoGB -Descending | Format-Table -AutoSize',
              legenda:
                'Caminhos fictícios. Para servidores grandes, prefira os **relatórios do FSRM** e rode fora do horário de pico. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Servidores de arquivos geram **muitos chamados** ("preciso de acesso", "apaguei sem querer", "está lento", "acabou o espaço"). Quem domina **permissão efetiva, grupos A-G-DL-P, cópias de sombra, quotas e DFS** resolve rápido, **sem conceder acesso demais** e deixando tudo **documentado e auditável**.',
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
              texto: '**Permissões para pessoas em vez de grupos:** bagunça impossível de auditar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**"Todos: Controle total":** qualquer ransomware ou erro humano pode apagar tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar Negar à toa:** efeitos inesperados e difíceis de depurar.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Quebrar a herança sem registro.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dar acesso sem autorização do dono.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Achar que o DFS-R é backup.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que mudar grupos exige novo logon** para atualizar o token do usuário.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Ransomware ataca compartilhamentos de rede.** Permissões mínimas, cópias de sombra, backups **imutáveis** e monitoramento de atividade anormal em arquivos reduzem o estrago.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um estagiário recebeu, por engano, **Modificação** em uma pasta de contratos e apagou uma subpasta. As **cópias de sombra** permitiram recuperá-la em minutos, mas a revisão mostrou que **dezenas de pessoas** tinham acesso sem necessidade. O time adotou o modelo **A-G-DL-P**, **donos de pasta** aprovando acessos e **revisão semestral** dos grupos. O incidente virou **governança**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: SMB, ACLs e tokens',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O acesso por rede usa o protocolo **SMB** (versões modernas têm **criptografia** e **assinatura**; versões antigas, como o SMB1, são **inseguras e devem ser desabilitadas**). As permissões NTFS são **ACLs** (listas de controle de acesso) com **ACEs** (entradas) que referenciam **SIDs**; o **token de acesso** do usuário, criado no **logon**, lista seu SID e os de seus grupos, e por isso **mudanças de grupo só valem em um novo logon**. A **herança** é um recurso das ACLs (flags nas ACEs), e **negações explícitas** têm precedência sobre permissões explícitas, que têm precedência sobre herdadas (regras de ordenação). O **FSRM** oferece **quotas**, **telas de arquivo** (bloqueio de extensões) e **relatórios de armazenamento**; a **desduplicação** reduz o espaço; e a **auditoria de objetos** gera eventos (como o **4663**) para SIEM. **Versões anteriores** usam o serviço de cópias de sombra de volume (**VSS**), que **não substitui backup**. Em nuvem híbrida, existem serviços como o **Azure Files** e a **sincronização de arquivos**; avalie se há necessidade e consulte a documentação oficial.',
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
                ['Duas camadas', 'compartilhamento + NTFS; vale o mais restritivo'],
                ['A-G-DL-P', 'contas → grupo global → grupo local de domínio → permissão'],
                ['Negar', 'prevalece; usar com cautela'],
                ['DFS', 'namespace (caminho único) + replicação'],
                ['Cópias de sombra', 'recuperam versões; não substituem backup'],
                ['Token', 'mudança de grupo exige novo logon'],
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
                  'Como se calcula a permissão efetiva pela rede?',
                  'pela interseção entre o compartilhamento e o NTFS, valendo a mais restritiva',
                ],
                [
                  'O que significa A-G-DL-P?',
                  'contas em grupos globais, que entram em grupos locais de domínio, que recebem a permissão',
                ],
                ['O DFS Replication substitui o backup?', 'não: exclusões também são replicadas'],
                [
                  'Por que mudanças de grupo só valem após novo logon?',
                  'porque o token de acesso é criado no logon',
                ],
                [
                  'Por que usar grupos em vez de pessoas nas permissões?',
                  'para facilitar a gestão, a mudança de setor e a auditoria',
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
                'Próxima aula: **PowerShell para administração**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
