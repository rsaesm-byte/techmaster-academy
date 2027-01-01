import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m01.a05',
  resumo:
    'PowerShell para administração: objetos, pipeline, verbos-substantivos, Get-ADUser, Get-ADComputer, Get-Service, Get-WinEvent, Where-Object, Select-Object, Export-Csv, WhatIf, Confirm, remoto, módulos, funções, tratamento de erros, credenciais, registro de execução e boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Administrar com objetos, e não com texto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **PowerShell** é o interpretador de comandos e a linguagem de automação da Microsoft. Sua grande diferença é trabalhar com **objetos** (com propriedades e métodos) e não com texto solto, e isso permite **filtrar, ordenar e combinar** resultados pelo **pipeline** (`|`). Os comandos (*cmdlets*) seguem o padrão **Verbo-Substantivo**: `Get-` (consultar), `Set-` (alterar), `New-` (criar), `Remove-` (remover). Quem aprende esse padrão **adivinha** nomes de comandos que nunca viu.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como uma **linha de produção com esteiras**: cada estação (cmdlet) recebe **peças completas** (objetos) da anterior, examina, **separa as defeituosas** (`Where-Object`), **escolhe as partes** que interessam (`Select-Object`) e entrega à próxima. No texto puro, cada estação receberia só uma **foto** da peça e teria de adivinhar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Comando (exemplo)', 'O que faz'],
              linhas: [
                ['`Get-ADUser -Filter {Enabled -eq $false}`', 'lista usuários desabilitados'],
                [
                  '`Get-ADComputer -Filter * | Select-Object Name,LastLogonDate`',
                  'computadores e último logon',
                ],
                ['`Get-Service | Where-Object Status -eq Stopped`', 'serviços parados'],
                [
                  '`Get-WinEvent -FilterHashtable @{LogName="Security";Id=4740}`',
                  'eventos de bloqueio de conta',
                ],
                [
                  '`Get-ChildItem -Recurse | Measure-Object Length -Sum`',
                  'tamanho total de uma pasta',
                ],
                ['`Get-Help Get-Service -Examples`', 'ajuda com exemplos'],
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
          titulo: 'Pipeline, filtros e exportação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Contas de usuário ativas que não fazem logon há 90 dias (LEITURA; requer módulo ActiveDirectory)\n$limite = (Get-Date).AddDays(-90)\nGet-ADUser -Filter "Enabled -eq \'True\'" -Properties LastLogonDate |\n    Where-Object { $_.LastLogonDate -lt $limite } |\n    Select-Object Name, SamAccountName, LastLogonDate |\n    Sort-Object LastLogonDate |\n    Export-Csv -Path C:\\Temp\\inativos.csv -NoTypeInformation -Encoding UTF8',
              legenda:
                'Repare na sequência **consultar → filtrar → escolher colunas → ordenar → exportar**. Atenção: `LastLogonDate` é **replicado com atraso**, então trate o resultado como **indício** para revisão, e não como ordem de desativar. Dados de exemplo; não executado aqui.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Cmdlet', 'Função'],
              linhas: [
                ['`Where-Object`', 'filtra objetos por condição'],
                ['`Select-Object`', 'escolhe propriedades (colunas)'],
                ['`Sort-Object`', 'ordena'],
                ['`Group-Object`', 'agrupa e conta'],
                ['`Measure-Object`', 'soma, média, contagem'],
                ['`ForEach-Object`', 'executa um bloco para cada objeto'],
                ['`Export-Csv` / `ConvertTo-Json`', 'exporta dados'],
                [
                  '`Format-Table` / `Format-List`',
                  'apenas para exibir (não use no meio do pipeline de dados)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Segurança operacional: WhatIf, Confirm e tratamento de erros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Desabilitar uma conta: SEMPRE ensaiar primeiro\nDisable-ADAccount -Identity "joao.teste" -WhatIf          # mostra o que faria, sem fazer\nDisable-ADAccount -Identity "joao.teste" -Confirm         # pede confirmação\n\n# Função com tratamento de erro e registro\nfunction Desabilitar-ContaSegura {\n    [CmdletBinding(SupportsShouldProcess)]\n    param([Parameter(Mandatory)][string]$Conta)\n    try {\n        $u = Get-ADUser -Identity $Conta -ErrorAction Stop\n        if ($PSCmdlet.ShouldProcess($u.SamAccountName, "Desabilitar conta")) {\n            Disable-ADAccount -Identity $u\n            Add-Content -Path C:\\Temp\\acoes.log -Value "$(Get-Date -Format s) desabilitou $($u.SamAccountName)"\n        }\n    } catch {\n        Write-Warning "Falha em $Conta : $($_.Exception.Message)"\n    }\n}',
              legenda:
                '`SupportsShouldProcess` habilita **`-WhatIf` e `-Confirm`** na sua função. O **registro** (log) documenta quem, o quê e quando. Conta `joao.teste` é **fictícia**. Exemplo ilustrativo; teste em laboratório.',
            },
          ],
        },
        {
          titulo: 'Execução remota',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Vários servidores (lista fictícia), em paralelo, só leitura\n$servidores = "SRV-ARQ-01", "SRV-APP-02", "SRV-DC-01"\nInvoke-Command -ComputerName $servidores -ScriptBlock {\n    Get-Service -Name Spooler, W32Time | Select-Object PSComputerName, Name, Status\n} | Sort-Object PSComputerName',
              legenda:
                'O **PowerShell remoto** usa o **WinRM** e a autenticação do domínio. Prefira **contas administrativas dedicadas**, com o **menor privilégio** e **registro** das execuções.',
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
          titulo: 'Roteiro para automatizar com segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o objetivo e o escopo',
                  texto: 'Quais objetos? Quantos? Em quais OUs?',
                },
                {
                  titulo: 'Comece só consultando',
                  texto: 'Gere a lista e confira manualmente uma amostra.',
                },
                {
                  titulo: 'Exporte o "antes"',
                  texto: 'Guarde o estado atual (CSV) para reversão e auditoria.',
                },
                {
                  titulo: 'Teste com `-WhatIf` e em poucos objetos',
                  texto: 'Um, depois cinco, depois o lote.',
                },
                { titulo: 'Execute com registro', texto: 'Quem, o quê, quando, resultado.' },
                { titulo: 'Valide o resultado', texto: 'Reconsulte e compare com o esperado.' },
                {
                  titulo: 'Guarde o script com comentários',
                  texto: 'No repositório da equipe, com revisão.',
                },
                { titulo: 'Siga o processo de mudanças', texto: 'Ações em massa são mudanças.' },
              ],
            },
          ],
        },
        {
          titulo: 'Um relatório de serviços parados (simulado em Python)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Lógica análoga em Python, com dados fictícios (só para treinar o raciocínio de "filtrar e exportar")\nservicos = [\n    {"servidor": "SRV-ARQ-01", "nome": "Spooler", "status": "Running", "inicio": "Automatic"},\n    {"servidor": "SRV-ARQ-01", "nome": "Backup",  "status": "Stopped", "inicio": "Automatic"},\n    {"servidor": "SRV-APP-02", "nome": "Agendador", "status": "Stopped", "inicio": "Manual"},\n]\nproblemas = [s for s in servicos if s["inicio"] == "Automatic" and s["status"] != "Running"]\nfor p in problemas:\n    print(f"{p[\'servidor\']}: {p[\'nome\']} deveria estar em execução")\n# SRV-ARQ-01: Backup deveria estar em execução',
              legenda:
                'Em PowerShell seria `Get-Service | Where-Object { $_.StartType -eq "Automatic" -and $_.Status -ne "Running" }`. O raciocínio é o mesmo: **filtrar por condição**. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de scripts administrativos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Detalhe'],
              linhas: [
                ['Comentários e nomes claros', 'quem lê depois (inclusive você) entende'],
                ['Parâmetros, não valores fixos', 'reutilização e menos erros'],
                ['`-WhatIf` e `-Confirm`', 'em tudo que altera'],
                [
                  'Tratamento de erros (`try/catch`, `-ErrorAction Stop`)',
                  'falhar de forma controlada',
                ],
                ['Registro de execução', 'trilha de auditoria'],
                [
                  'Sem senhas no script',
                  'use cofre de segredos, identidades gerenciadas ou credenciais seguras',
                ],
                ['Controle de versão (Git)', 'histórico, revisão, reversão'],
                ['Assinar scripts e política de execução', 'quando a organização exigir'],
                ['Testar em laboratório', 'antes de produção'],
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
                'Automatizar com PowerShell é um diferencial: **relatórios de inventário, limpeza de contas, verificação de serviços, coleta de eventos e rotinas de onboarding/offboarding**. O cuidado é o mesmo de qualquer automação: **um erro se repete em escala**. Quem entrega **scripts seguros, revisados e com registro** ganha a confiança do time e a responsabilidade por tarefas maiores.',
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
              texto: '**Executar scripts copiados sem entender:** podem apagar ou expor dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alterar em massa sem `-WhatIf` e sem amostra.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Senhas em texto no script** ou no histórico de comandos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar cegamente em `LastLogonDate`** ou em dados replicados com atraso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar `Format-Table` no meio do pipeline:** transforma objetos em texto de exibição.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Filtrar depois de trazer tudo** (use `-Filter`/`-LDAPFilter` no servidor) em ambientes grandes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Executar com conta de administrador de domínio** para tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Scripts são código de produção.** Versione, revise por um colega, teste em laboratório e registre. Ações irreversíveis (excluir contas, apagar arquivos) pedem **confirmação explícita** e **backup**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma limpeza de contas inativas foi feita com um script que desabilitava todas as contas sem logon há 60 dias. O script ignorou **contas de serviço** e contas de pessoas em **licença longa**: **integrações pararam** e funcionários foram bloqueados ao voltar. A correção passou a **gerar primeiro um relatório para revisão**, **excluir OUs de serviço**, usar **`-WhatIf`** e **comunicar o desligamento previsto** com antecedência. Automação boa **respeita exceções**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: objetos .NET, módulos e segurança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O PowerShell é construído sobre o **.NET**: cada objeto é uma instância com **propriedades** e **métodos** (`Get-Member` mostra tudo). O **pipeline** passa objetos, e o **vínculo de parâmetros** decide como eles entram no próximo cmdlet (por valor ou por nome de propriedade). **Módulos** agrupam cmdlets (`ActiveDirectory`, `GroupPolicy`, `Microsoft.Graph`) e são carregados sob demanda. A **execução remota** usa o **WinRM** (e, no PowerShell moderno, também **SSH**). A **política de execução** (`Set-ExecutionPolicy`) é uma **salvaguarda contra execução acidental**, e não um controle de segurança forte. Para **auditoria**, é possível habilitar **registro de blocos de script**, **transcrição** e **registro de módulos**, que alimentam o SIEM. O modo **Constrained Language** e o **JEA (Just Enough Administration)** limitam o que um operador pode fazer (privilégio mínimo). Existem duas linhagens: o **Windows PowerShell 5.1** (embutido no Windows) e o **PowerShell 7+** (multiplataforma, de código aberto); confira a compatibilidade de módulos antes de migrar scripts.',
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
                ['Objetos e pipeline', 'comandos passam objetos, não texto'],
                ['Verbo-Substantivo', 'Get, Set, New, Remove'],
                ['Segurança', '-WhatIf, -Confirm, amostra, registro'],
                ['Remoto', 'Invoke-Command/WinRM com menor privilégio'],
                ['Senhas', 'nunca no script'],
                ['Scripts', 'versionados, revisados, testados'],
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
                  'Qual a grande diferença do PowerShell em relação a shells de texto?',
                  'ele trabalha com objetos, passados pelo pipeline',
                ],
                [
                  'Para que servem -WhatIf e -Confirm?',
                  'para ensaiar e confirmar ações antes de alterar algo',
                ],
                [
                  'Por que não colocar senhas em scripts?',
                  'porque ficam expostas em arquivos e históricos',
                ],
                [
                  'Por que tratar LastLogonDate como indício?',
                  'porque a informação é replicada com atraso e pode estar desatualizada',
                ],
                [
                  'Por que automações em massa exigem cuidado?',
                  'porque um erro se repete em escala em muitos objetos',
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
                'Próxima aula: **Virtualização: VMware, Hyper-V e recursos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
