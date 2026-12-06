import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv05 = montar({
  id: 'servcorp.m01.a05',
  titulo: 'PowerShell para administração',
  objetivo:
    'Usar PowerShell para consultar, filtrar e automatizar tarefas de AD, arquivos e serviços.',
  pre: ['servcorp.m01.a04'],
  min: 30,
  diag: mc(
    'Qual a vantagem do PowerShell sobre a interface gráfica em tarefas em massa?',
    'Automatizar e repetir ações em muitos objetos de forma consistente',
    [
      ['Evitar a necessidade de permissões', 'As permissões continuam necessárias.'],
      ['Funcionar apenas sem rede', 'Funciona em rede.'],
    ],
    'Scripts escalam tarefas.',
    0,
  ),
  simples: {
    titulo: 'Automatize o repetitivo',
    texto:
      'PowerShell trabalha com **objetos** e **pipeline** (`|`).\n\n**Verbos-substantivos:** `Get-`, `Set-`, `New-`, `Remove-`.\n\n**Exemplos:**\n- `Get-ADUser -Filter {Enabled -eq $false}`\n- `Get-ADComputer -Filter * | Select-Object Name,LastLogonDate`\n- `Get-Service | Where-Object Status -eq Stopped`\n- `Get-WinEvent -FilterHashtable @{LogName="Security";Id=4740}`\n- `Get-ChildItem -Recurse | Measure-Object Length -Sum`\n\n**Boas práticas:**\n- **`-WhatIf`** e **`-Confirm`** antes de alterar.\n- **Exportar** resultados (`Export-Csv`).\n- **Testar** em poucos objetos.\n- **Registrar** o que foi executado.\n- Evitar **senhas em scripts**; usar cofre/credencial segura.\n- **Comentar** e versionar scripts.\n\n**Cuidado:** comandos em massa são poderosos e perigosos; confirme o escopo. **Execução remota:** `Invoke-Command`, `Enter-PSSession`. **Política de execução** controla scripts.\n\n**No service desk:** muitos relatórios (contas bloqueadas, máquinas sem logon, serviços parados) são consultas simples.',
    essencial:
      'Objetos e pipeline; sempre simule com -WhatIf, teste em poucos itens e registre o que executou.',
    guiado:
      'Antes de executar em massa:\n1. Consulta só leitura.\n2. -WhatIf.\n3. Poucos itens.\n4. Registrar.',
    tecnico:
      '**Módulos** (ActiveDirectory, Hyper-V) ampliam comandos. **Funções e parâmetros** reaproveitam código. **Try/Catch** trata erros. **Logs** de transcrição (`Start-Transcript`) documentam. **ScriptBlock logging** auxilia a segurança. **Credenciais** devem usar mecanismos seguros. **Revisão por pares** reduz erros em scripts críticos.',
  },
  analogia: {
    titulo: 'Máquina de lavar programável',
    texto:
      'Em vez de lavar peça por peça, você programa o ciclo e a máquina repete. Programar errado lava tudo errado.',
    limites:
      'A máquina tem botão de parar; um script em massa pode causar dano antes de você perceber.',
  },
  demo: {
    titulo: 'Filtrar objetos',
    instrucoes: 'Filtra contas desabilitadas em uma lista.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function desabilitadas(contas) {\n  return contas.filter((c) => !c.ativa).map((c) => c.nome);\n}\nconsole.log(desabilitadas([{ nome: "ana", ativa: true }, { nome: "rui", ativa: false }]));',
    },
  },
  tecnica: {
    titulo: 'Boas práticas',
    texto:
      '- Simule com -WhatIf.\n- Teste em poucos objetos.\n- Exporte e registre.\n- Sem senhas em scripts.',
  },
  diagrama: {
    titulo: 'Script seguro',
    nos: [
      { forma: 'inicio', texto: 'Tarefa em massa' },
      { forma: 'passo', texto: 'Consulta só de leitura' },
      { forma: 'passo', texto: 'Simular com -WhatIf' },
      { forma: 'fim', texto: 'Executar em lote pequeno e registrar' },
    ],
    descricao: 'Reduza o risco.',
  },
  exemplo: {
    titulo: 'Relatório de contas',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Get-ADUser -Filter {Enabled -eq $false} -Properties LastLogonDate |\n  Select-Object Name,LastLogonDate |\n  Export-Csv contas-desabilitadas.csv',
    },
    comentarios: [
      { linha: 1, texto: 'Filtra contas desabilitadas.' },
      { linha: 2, texto: 'Seleciona campos.' },
      { linha: 3, texto: 'Exporta para análise.' },
    ],
  },
  guiado: [
    prever(
      'Qual parâmetro simula uma ação sem executá-la?',
      'Simulação',
      ['-whatif', 'whatif'],
      '-WhatIf mostra o que aconteceria.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que evitar senhas dentro de scripts?',
      'Porque podem vazar e dar acesso indevido',
      [
        ['Porque aumentam o tamanho do script', 'Não é a razão.'],
        ['Porque o PowerShell não aceita texto', 'Aceita texto.'],
      ],
      'Use credenciais seguras.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o pipeline faz?',
      'Operador |',
      ['passa a saída de um comando para o próximo', 'encadeia comandos', 'encadear'],
      'Encadeia comandos.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual o primeiro passo ao criar um script de alteração em massa?',
      'Executar uma consulta somente leitura para ver o escopo',
      [
        ['Executar direto em todos os objetos', 'Arriscado.'],
        ['Remover o log do script', 'Contraproducente.'],
      ],
      'Veja o escopo antes de alterar.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva desabilitadas(contas): receba uma lista de {nome, ativa} e devolva os nomes das contas com ativa falso.',
    'function desabilitadas(contas) {\n  // seu código aqui\n}',
    'function desabilitadas(contas) {\n  return contas.filter((c) => !c.ativa).map((c) => c.nome);\n}',
    'desabilitadas',
    [
      {
        argumentos: [
          [
            { nome: 'ana', ativa: true },
            { nome: 'rui', ativa: false },
          ],
        ],
        esperado: ['rui'],
      },
      { argumentos: [[]], esperado: [] },
      {
        argumentos: [
          [
            { nome: 'x', ativa: false },
            { nome: 'y', ativa: false },
          ],
        ],
        esperado: ['x', 'y'],
      },
    ],
    ['Filtre por ativa falsa.', 'Mapeie os nomes.'],
    'Consultas filtradas são a base dos relatórios.',
  ),
  rec: [
    associar(
      'Associe o item à função.',
      [
        ['Get-', 'Consulta'],
        ['Set-', 'Altera'],
        ['-WhatIf', 'Simula'],
        ['Export-Csv', 'Exporta dados'],
      ],
      'PowerShell.',
    ),
    completar(
      'Complete o operador de pipeline.',
      'O operador ___ encadeia comandos',
      [{ aceitas: ['|'], feedback: 'Pipe.' }],
      'Um caractere.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que usar -WhatIf antes de alterações em massa.',
    modelo:
      'Porque mostra o que seria alterado sem executar, permitindo conferir o escopo e evitar erros em muitos objetos.',
    rubrica: ['Citou simulação', 'Citou conferir escopo', 'Citou evitar erros em massa'],
  },
  resumo: [
    'Objetos e pipeline.',
    'Simule com -WhatIf.',
    'Teste em poucos itens.',
    'Registre o que executou.',
  ],
  cards: [
    ['Simular?', '-WhatIf.'],
    ['Encadear?', 'Pipe.'],
    ['Exportar?', 'Export-Csv.'],
    ['Senhas?', 'Nunca no script.'],
  ],
  conexoes: {
    disciplinas: [
      'Automação: scripts.',
      'Servidores: administração.',
      'Segurança: privilégio mínimo.',
    ],
    profissional: 'PowerShell transforma tarefas repetitivas em relatórios e automações.',
  },
  extra: {
    contexto:
      'PowerShell transforma tarefas repetitivas em segundos: criar 50 contas, achar contas bloqueadas, reiniciar serviço em 20 servidores, extrair relatórios. Para quem quer crescer na TI, é a ferramenta que separa "resolver chamados" de "automatizar o problema".',
    fundamentos:
      "**Ideias-chave do PowerShell**\n\n- **Cmdlets** no formato **Verbo-Substantivo:** `Get-Service`, `Restart-Service`, `Get-ADUser`.\n- **Objetos, não texto:** cada comando devolve objetos com propriedades; o **pipeline (`|`)** passa objetos ao próximo comando.\n- **Descoberta:** `Get-Help cmdlet -Examples`, `Get-Command *service*`, `Get-Member`.\n\n**Padrões de uso**\n`Get-Service | Where-Object Status -eq 'Stopped' | Select-Object Name, Status`\n`Get-ADUser -Filter 'Enabled -eq $false' | Select-Object Name, SamAccountName`\n- **Filtrar cedo:** use `-Filter` do próprio cmdlet em vez de buscar tudo e filtrar depois.\n- **`-WhatIf` e `-Confirm`:** simulam ou pedem confirmação antes de uma ação destrutiva.\n- **`Export-Csv`:** gera relatórios.\n- **Remoto:** `Invoke-Command -ComputerName srv01,srv02 { ... }`.\n\n**Segurança**\n- **Execution Policy** controla scripts, mas **não é barreira de segurança**.\n- Nunca grave senhas em scripts; use cofres/credenciais seguras.\n- **Registre (log)** o que o script faz e teste em ambiente controlado.\n\n**Boas práticas:** nomes claros, comentários, tratamento de erro (`try/catch`), um script faz **uma coisa** bem.",
    casos:
      "**Caso 1 — achar contas bloqueadas.**\n`Search-ADAccount -LockedOut | Select Name,LastLogonDate` lista bloqueadas em segundos; antes eram 10 minutos clicando.\n\n**Caso 2 — reiniciar serviço em vários servidores.**\n`Invoke-Command -ComputerName srv01,srv02,srv03 { Restart-Service Spooler }` com `-WhatIf` antes para conferir o alvo.\n\n**Caso 3 — relatório de espaço em disco.**\n`Get-PSDrive -PSProvider FileSystem | Select Name, @{n='LivreGB';e={[math]::Round($_.Free/1GB,1)}}` e exporta para CSV para o chefe.",
  },
});
