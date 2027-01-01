import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m03.a04',
  resumo:
    'EDR, SIEM e eventos de segurança: agente de endpoint, detecção comportamental, isolamento, SOC, coleta de logs, correlação, alertas, eventos Windows 4624 4625 4740 4720 4728 4732 4672 1102, força bruta, movimento lateral, falsos positivos, playbooks, retenção, triagem.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ver, entender e reagir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **EDR** (*Endpoint Detection and Response*) é um **agente instalado no equipamento** que observa **comportamentos** (processos, arquivos, rede, registro) para **detectar** atividade suspeita e **responder** (isolar a máquina, encerrar um processo, coletar evidências). O **SIEM** (*Security Information and Event Management*) **concentra logs** de muitas fontes (AD, firewalls, servidores, nuvem, EDR), **correlaciona** eventos e **gera alertas**. O **SOC** (centro de operações de segurança) **analisa** os alertas e conduz a resposta.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O **EDR** é um **vigia em cada sala**: ele vê o que acontece ali e pode **trancar a porta** se algo estranho ocorre. O **SIEM** é a **central de monitoramento** que junta as imagens de todos os vigias e câmeras e percebe padrões que **uma câmera sozinha** não mostraria, como a **mesma pessoa** testando **várias portas** em sequência.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Foco', 'Exemplo de ação'],
              linhas: [
                [
                  'Antivírus tradicional',
                  'assinaturas conhecidas',
                  'bloquear arquivo malicioso conhecido',
                ],
                [
                  'EDR',
                  'comportamento no endpoint',
                  'isolar a máquina, matar processo, coletar dados',
                ],
                [
                  'SIEM',
                  'correlação de logs de toda a empresa',
                  'alertar sobre força bruta seguida de sucesso',
                ],
                [
                  'SOAR',
                  'automação de respostas',
                  'executar um playbook (bloquear conta, abrir chamado)',
                ],
                ['NDR/firewall/IDS', 'tráfego de rede', 'detectar varreduras e exfiltração'],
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
          titulo: 'Eventos do Windows que todo suporte deve reconhecer',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['ID', 'Significado', 'Por que importa'],
              linhas: [
                [
                  '4624',
                  'logon bem-sucedido',
                  'base para entender quem entrou, de onde e como (tipo de logon)',
                ],
                ['4625', 'falha de logon', 'muitas falhas seguidas indicam força bruta'],
                ['4740', 'conta bloqueada', 'origem do bloqueio (qual máquina)'],
                ['4720', 'conta criada', 'contas novas inesperadas'],
                [
                  '4728 / 4732',
                  'membro adicionado a grupo (global / local)',
                  'inclusão em grupos privilegiados',
                ],
                ['4672', 'privilégios especiais atribuídos', 'logon com privilégios altos'],
                ['1102', 'log de auditoria apagado', 'tentativa de apagar rastros'],
              ],
              legenda:
                'Os **IDs** e o detalhamento dependem da versão e da **política de auditoria**. Consulte a documentação e o time de segurança para o que é coletado no seu ambiente.',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Leitura: últimas 20 falhas de logon (4625) em um servidor, com horário e conta\nGet-WinEvent -FilterHashtable @{ LogName = "Security"; Id = 4625 } -MaxEvents 20 |\n    Select-Object TimeCreated,\n        @{ n = "Conta";   e = { $_.Properties[5].Value } },\n        @{ n = "Origem";  e = { $_.Properties[19].Value } }\n\n# Bloqueios de conta (4740) nas últimas 24h\n$desde = (Get-Date).AddHours(-24)\nGet-WinEvent -FilterHashtable @{ LogName = "Security"; Id = 4740; StartTime = $desde } |\n    Select-Object TimeCreated, @{ n = "Conta"; e = { $_.Properties[0].Value } },\n                               @{ n = "Origem"; e = { $_.Properties[1].Value } }',
              legenda:
                'Consultas de **leitura**; requerem permissão para ler o log Security. Os índices de `Properties` variam por evento e versão: **valide em um exemplo real** antes de confiar.',
            },
          ],
        },
        {
          titulo: 'Sinais de alerta e correlação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Padrão', 'Possível significado'],
              linhas: [
                [
                  'Muitas falhas (4625) e depois um sucesso (4624)',
                  '**força bruta** ou *password spraying* bem-sucedido',
                ],
                ['Logons em horário ou país incomuns', 'conta comprometida'],
                ['Conta nova + adição a grupo privilegiado', '**persistência** e escalonamento'],
                ['Mesma conta em várias máquinas em pouco tempo', '**movimento lateral**'],
                ['Log de segurança apagado (1102)', 'tentativa de esconder rastros'],
                ['Processo incomum abrindo o PowerShell e baixando arquivos', 'execução maliciosa'],
                ['Grande envio de dados para fora', '**exfiltração**'],
              ],
            },
          ],
        },
        {
          titulo: 'Falsos positivos e ajuste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nem todo alerta é ataque. Uma **varredura autorizada**, um **script mal feito** ou um **usuário com senha antiga em um celular** geram ruído. O trabalho do SOC e do suporte é **triar**: **é real? qual o impacto? o que fazer agora?** Regras bem ajustadas reduzem o ruído; mas **desligar alertas por cansaço** é perigoso. Ajustes devem ser **documentados e revisados**.',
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
          titulo: 'Roteiro: triagem de um alerta de segurança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia o alerta inteiro',
                  texto: 'O que disparou? Em qual ativo e usuário? Quando?',
                },
                {
                  titulo: 'Veja o contexto',
                  texto: 'Esse usuário/máquina costuma fazer isso? É horário normal?',
                },
                {
                  titulo: 'Correlacione',
                  texto: 'Outros eventos do mesmo usuário/máquina/IP no mesmo período.',
                },
                {
                  titulo: 'Classifique a gravidade',
                  texto: 'Impacto potencial × confiança na detecção.',
                },
                {
                  titulo: 'Contenha se for necessário e autorizado',
                  texto: 'Isolar máquina, bloquear conta, seguindo o playbook.',
                },
                {
                  titulo: 'Preserve evidências',
                  texto: 'Não reinicie nem apague: anote horários, capture dados.',
                },
                {
                  titulo: 'Escale ao SOC/resposta a incidentes',
                  texto: 'Com os fatos, não suposições.',
                },
                {
                  titulo: 'Registre e retroalimente',
                  texto: 'O que aprendemos para ajustar regras?',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Correlação simples (simulada)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dados FICTÍCIOS: detectar "muitas falhas e depois sucesso" por conta em uma janela\nfrom collections import defaultdict\n\neventos = [  # (minuto, conta, tipo)\n    (1, "ana", 4625), (1, "ana", 4625), (2, "ana", 4625), (2, "ana", 4625),\n    (3, "ana", 4625), (3, "ana", 4624),\n    (5, "beto", 4624), (9, "beto", 4624),\n]\npor_conta = defaultdict(list)\nfor minuto, conta, tipo in eventos:\n    por_conta[conta].append(tipo)\n\nfor conta, tipos in por_conta.items():\n    falhas = tipos.count(4625)\n    if falhas >= 5 and tipos[-1] == 4624:\n        print(f"ALERTA: {conta} teve {falhas} falhas seguidas de sucesso -> revisar")',
              legenda:
                'É o **raciocínio** por trás de uma regra de SIEM: **contar, janelar e combinar** eventos. Em produção, as regras usam linguagens do próprio SIEM e limites calibrados.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de monitoramento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Enviar logs de AD, servidores, firewall e nuvem ao SIEM', 'visão completa'],
                ['Sincronizar relógios (NTP)', 'correlação depende de horário correto'],
                [
                  'Proteger os logs (acesso restrito, cópia imutável)',
                  'o invasor tenta apagar rastros',
                ],
                ['Definir retenção conforme política e leis', 'investigação e conformidade'],
                ['Playbooks por tipo de alerta', 'resposta consistente'],
                ['Ajustar regras e medir falsos positivos', 'evitar fadiga de alertas'],
                ['Exercícios de resposta a incidentes', 'o time treina antes da crise'],
                ['Integrar EDR e SIEM', 'contexto de endpoint + rede + identidade'],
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
                'O suporte frequentemente é o **primeiro a ver** um sinal: "minha conta bloqueia sozinha", "abriu um programa estranho", "o antivírus alertou". **Reconhecer o padrão**, **preservar evidências** e **escalar bem** é uma competência que diferencia quem trata apenas o sintoma de quem **ajuda a conter um incidente**.',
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
              texto: '**Ignorar alertas** por serem "sempre falsos".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reiniciar ou formatar** uma máquina suspeita antes de coletar evidências.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Apagar logs** "para liberar espaço".' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desativar o EDR** para "resolver" um problema de desempenho sem autorização.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Relógios desalinhados**, que impedem a correlação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Excesso de regras sem dono**, que gera ruído e cegueira.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conclusões precipitadas** ("foi o usuário") sem evidências.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Evidências são frágeis.** Em suspeita de incidente, **não altere** a máquina além do necessário para conter, **registre tudo** (quem, quando, o quê) e siga o procedimento de resposta da organização. Logs e dados de usuários são **sensíveis**: acesse só o necessário (LGPD).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O SIEM alertou **muitas falhas de logon** em uma conta de serviço, seguidas de **sucesso** vindo de um país atípico. O analista conferiu que a conta **não deveria** fazer logon interativo, **isolou o servidor** pelo EDR e **acionou a resposta a incidentes**. A investigação achou uma **senha fraca e reutilizada**. As contas de serviço passaram a ter **senhas longas e gerenciadas**, **logon interativo proibido** e **alerta específico**. O SIEM não "resolveu" nada sozinho: **pessoas e processo** fecharam o ciclo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: telemetria, regras e MITRE ATT&CK',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O EDR coleta **telemetria** do endpoint (criação de processos, módulos carregados, conexões, alterações de registro) e aplica **detecções comportamentais** e **aprendizado de máquina**, além de **inteligência de ameaças**. O SIEM **normaliza** logs de formatos diferentes para um **esquema comum**, armazena, indexa e aplica **regras de correlação** (limite, sequência, lista de exceções). O **MITRE ATT&CK** é um catálogo de **táticas e técnicas** de atacantes (acesso inicial, execução, persistência, escalonamento, movimento lateral, exfiltração) usado para **mapear detecções**. **Cobertura** de log é um desafio: auditoria avançada do Windows, **Sysmon**, logs de **DNS** e **proxy** aumentam o valor. **Retenção** e **custo** de armazenamento precisam ser balanceados com a necessidade de investigação retroativa. O **SOAR** automatiza respostas (enriquecer um IP, bloquear conta, abrir chamado) com **aprovação humana** para ações de maior impacto. Indicadores de qualidade: **tempo médio de detecção (MTTD)** e de **resposta (MTTR)**. Detalhes dependem da ferramenta; use a documentação e o time de segurança.',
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
                ['EDR', 'agente no endpoint: detecta e responde'],
                ['SIEM', 'centraliza e correlaciona logs'],
                [
                  'Eventos',
                  '4624/4625 logon; 4740 bloqueio; 4720 conta criada; 4728/4732 grupo; 4672 privilégios; 1102 log apagado',
                ],
                ['Padrões', 'falhas + sucesso, conta nova privilegiada, movimento lateral'],
                ['Evidências', 'preservar; não reiniciar/apagar'],
                ['Triagem', 'é real? impacto? ação?'],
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
                  'Qual a diferença entre EDR e SIEM?',
                  'o EDR atua no endpoint; o SIEM centraliza e correlaciona logs de várias fontes',
                ],
                ['O que indica o evento 4625?', 'falha de logon'],
                [
                  'Por que não reiniciar uma máquina suspeita antes de coletar evidências?',
                  'porque se perdem informações voláteis importantes',
                ],
                [
                  'Por que sincronizar relógios é importante para o SIEM?',
                  'porque a correlação depende de horários corretos',
                ],
                ['O que significa o evento 1102?', 'que o log de auditoria foi apagado'],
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
                'Próxima aula: **Privilégio mínimo, PAM e auditoria**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
