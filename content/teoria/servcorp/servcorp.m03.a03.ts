import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m03.a03',
  resumo:
    'Hardening e gestão de patches: baselines CIS e Microsoft, superfície de ataque, serviços desnecessários, BitLocker, firewall, LAPS, contas padrão, WSUS, SCCM MECM, Intune, Windows Update for Business, anéis de implantação, janelas de manutenção, CVE, CVSS, priorização, exceções, verificação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Fechar portas e manter tudo atualizado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Hardening** (endurecimento) é **reduzir a superfície de ataque** de sistemas: remover o que não é necessário, configurar com segurança e limitar o que cada conta pode fazer. **Gestão de patches** é o processo contínuo de **aplicar correções** de forma **planejada, testada e verificada**. Juntos, impedem a maior parte dos ataques **oportunistas**, que exploram falhas **já conhecidas** e configurações fracas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como a **manutenção de um prédio**: **trancar** as portas que não precisam ficar abertas, **trocar fechaduras** (senhas únicas), **corrigir** problemas estruturais assim que descobertos (patches) e **verificar** se tudo foi feito (inspeção). Um prédio bem trancado, mas com uma janela quebrada conhecida por todos, **continua vulnerável**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ação de hardening', 'Exemplo'],
              linhas: [
                ['Remover o desnecessário', 'serviços, programas e funções que ninguém usa'],
                ['Seguir baselines', 'CIS Benchmarks, Microsoft Security Baseline'],
                ['Firewall local ativo', 'regras mínimas'],
                ['Criptografia de disco', 'BitLocker'],
                ['Contas', 'desabilitar padrão, privilégio mínimo'],
                ['**Senha de administrador local única**', '**LAPS** gerencia e rotaciona'],
                ['Logs e auditoria', 'eventos relevantes enviados ao SIEM'],
                ['Atualizações', 'sistema, aplicativos e firmware'],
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
          titulo: 'O ciclo da gestão de patches',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Inventário',
                  texto:
                    'Quais sistemas, versões e donos existem? (não se corrige o que não se conhece)',
                },
                {
                  titulo: 'Avaliação e priorização',
                  texto:
                    'Gravidade (CVSS), se há exploração ativa, exposição do ativo e criticidade.',
                },
                {
                  titulo: 'Teste em piloto',
                  texto: 'Grupo pequeno e representativo; observar impacto.',
                },
                {
                  titulo: 'Implantação em anéis',
                  texto: 'Piloto → amplo → críticos, com janelas.',
                },
                { titulo: 'Verificação', texto: 'Relatórios: instalado, pendente, falhou.' },
                {
                  titulo: 'Tratamento de exceções',
                  texto: 'Quem aceita o risco, por quanto tempo, com que mitigação.',
                },
                {
                  titulo: 'Relatório e melhoria',
                  texto: 'Indicadores: cobertura, tempo para corrigir.',
                },
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta', 'Perfil de uso'],
              linhas: [
                [
                  'WSUS',
                  'aprovação e distribuição de atualizações do Windows (ambientes tradicionais)',
                ],
                ['SCCM / MECM', 'gestão completa de software e atualizações'],
                [
                  'Intune / Windows Update for Business',
                  'gestão na nuvem, ótima para dispositivos remotos',
                ],
                [
                  'Ferramentas de terceiros',
                  'aplicativos fora da Microsoft (navegadores, PDF, Java)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Priorizar: nem tudo é urgente, mas o crítico não espera',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fator', 'Pergunta'],
              linhas: [
                ['Gravidade (CVSS)', 'qual a nota de severidade técnica?'],
                ['Exploração', 'existe ataque ativo ou código público de exploração?'],
                ['Exposição', 'o ativo está na internet ou só na rede interna?'],
                ['Criticidade do ativo', 'é um servidor essencial? guarda dados sensíveis?'],
                ['Compensações', 'há mitigação (desabilitar serviço, regra de firewall, WAF)?'],
              ],
              legenda:
                'Vulnerabilidades **exploradas ativamente** e em **ativos expostos** sobem na fila, independentemente da nota isolada.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Priorização simplificada (dados FICTÍCIOS): pontuação = gravidade + bônus\nitens = [\n    {"id": "VULN-A", "cvss": 9.8, "explorada": True,  "exposto": True,  "critico": True},\n    {"id": "VULN-B", "cvss": 7.5, "explorada": False, "exposto": False, "critico": False},\n    {"id": "VULN-C", "cvss": 8.1, "explorada": True,  "exposto": False, "critico": True},\n]\ndef pontos(v):\n    p = v["cvss"]\n    p += 3 if v["explorada"] else 0\n    p += 2 if v["exposto"] else 0\n    p += 1 if v["critico"] else 0\n    return p\nfor v in sorted(itens, key=pontos, reverse=True):\n    print(v["id"], round(pontos(v), 1))',
              legenda:
                'Só um **modelo de raciocínio**: cada organização define sua política e prazos (por exemplo, críticos em poucos dias). Não use números de exemplo como regra.',
            },
          ],
        },
        {
          titulo: 'LAPS: senha de administrador local única',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando todas as máquinas usam **a mesma senha de administrador local**, um invasor que a obtém em uma delas pode **se mover lateralmente** por todas. O **LAPS** (*Local Administrator Password Solution*) **gera senhas únicas e aleatórias**, as **rotaciona** e as **guarda** no diretório com **permissão restrita** para leitura. Assim, o suporte consulta a senha **quando precisa**, com **registro de acesso**.',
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
          titulo: 'Roteiro: "a máquina está sem atualização"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique a máquina e o dono',
                  texto: 'Está no inventário? Em qual grupo/anel?',
                },
                {
                  titulo: 'Veja a conectividade',
                  texto: 'Fica offline muito tempo? VPN? Espaço em disco?',
                },
                {
                  titulo: 'Veja o estado de atualização',
                  texto: 'Pendente, falhou, aguardando reinício?',
                },
                {
                  titulo: 'Leia o erro',
                  texto: 'Código do erro, log de atualização, serviço parado.',
                },
                {
                  titulo: 'Corrija a causa',
                  texto: 'Espaço, serviço, cache corrompido, conflito de política.',
                },
                {
                  titulo: 'Não force em horário crítico',
                  texto: 'Respeite a janela e avise o usuário.',
                },
                {
                  titulo: 'Reinicie quando necessário',
                  texto: 'Muitas correções só valem após reiniciar.',
                },
                { titulo: 'Verifique e registre', texto: 'A máquina voltou à conformidade?' },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório de conformidade (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dados fictícios de conformidade por anel\nanel = {\n    "Piloto":  {"total": 50,   "atualizadas": 50},\n    "Amplo":   {"total": 4000, "atualizadas": 3620},\n    "Criticos":{"total": 120,  "atualizadas": 96},\n}\nfor nome, d in anel.items():\n    pct = 100 * d["atualizadas"] / d["total"]\n    alerta = "  <- investigar" if pct < 95 else ""\n    print(f"{nome:9s} {pct:5.1f}% ({d[\'atualizadas\']}/{d[\'total\']}){alerta}")\n# Leitura: o anel "Criticos" está abaixo da meta; verificar janelas, exceções e falhas.',
              legenda:
                'Repare que **servidores críticos** costumam ficar **atrás**, porque exigem janelas restritas: por isso precisam de **atenção própria**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Detalhe'],
              linhas: [
                ['Política de prazos por gravidade', 'definida, comunicada e medida'],
                ['Anéis e piloto', 'reduzem o risco de uma atualização ruim'],
                ['Janelas e comunicação', 'o usuário sabe quando e por quê'],
                ['Exceções com dono e prazo', 'risco aceito formalmente'],
                ['Atualizar também firmware e aplicativos', 'não só o sistema operacional'],
                ['Desabilitar protocolos legados', 'SMB1, NTLMv1, TLS antigo'],
                ['BitLocker com chaves guardadas no diretório', 'recuperação e proteção de dados'],
                ['Medir cobertura e tempo de correção', 'melhoria contínua'],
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
                'Patches e hardening parecem "rotina", mas são o **maior retorno em segurança** por esforço. Quem entende **priorização, anéis, exceções e evidências** participa de conversas estratégicas e evita incidentes que, em análises pós-incidente, frequentemente se resumem a **"o patch existia há meses"**.',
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
              texto: '**Aplicar patches em tudo de uma vez**, sem piloto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar aplicativos de terceiros** (navegador, leitor de PDF, Java).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Máquinas "esquecidas"** fora do inventário e sem atualização.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Senha de administrador local igual em todas as máquinas.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desativar o firewall ou o antivírus "para funcionar".**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exceções sem prazo** que viram permanentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Hardening sem testar a aplicação:** algo que dependia de um protocolo antigo quebra.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança e disponibilidade andam juntas.** Um patch mal testado pode derrubar um serviço; um patch nunca aplicado pode derrubar a empresa inteira. A resposta é **processo**: teste, janela, reversão e comunicação.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma vulnerabilidade crítica em um serviço de acesso remoto foi divulgada, com **exploração ativa**. A equipe **priorizou os sistemas expostos**, aplicou **mitigação temporária** (regra de firewall) em horas e **o patch em anéis** nos dias seguintes. Uma dezena de máquinas **falhou** por falta de espaço em disco e foi tratada em seguida. O relatório final mostrou **100% de cobertura em 6 dias**, e o aprendizado virou **meta de prazo** na política.',
            },
          ],
        },
        {
          titulo: 'Por dentro: baselines, GPO e atestação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As **baselines** (CIS Benchmarks, **Microsoft Security Baseline**) são **conjuntos de configurações recomendadas** (centenas de itens) em níveis (por exemplo, nível 1 mais compatível e nível 2 mais restritivo). São aplicadas por **GPO**, **Intune** ou ferramentas de **gestão de configuração** (DSC, Ansible), e verificadas por **ferramentas de conformidade**. O **Secure Boot**, o **TPM**, a **integridade de código** e o **Credential Guard** reforçam a cadeia de confiança do dispositivo. No **BitLocker**, a **chave de recuperação** deve estar no diretório. Os **patches** têm **ciclos** (o Windows costuma ter liberações mensais) e podem ser **cumulativos**; **atualizações de qualidade** e de **funcionalidade** seguem calendários distintos. **CVE** identifica a vulnerabilidade e **CVSS** a sua gravidade técnica. Em **contêineres e nuvem**, a prática muda: **reconstruir a imagem** atualizada em vez de remendar a instância. **Atestação** e **conformidade de dispositivo** alimentam o **acesso condicional**: máquinas fora da política perdem acesso. Confirme os detalhes na documentação oficial e na política da sua organização.',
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
                ['Hardening', 'reduzir a superfície de ataque com baselines'],
                ['Patches', 'inventário → priorizar → piloto → anéis → verificar'],
                ['Priorização', 'gravidade + exploração + exposição + criticidade'],
                ['LAPS', 'senha de administrador local única e rotacionada'],
                ['Exceções', 'com dono, prazo e mitigação'],
                ['BitLocker', 'criptografia de disco; guardar as chaves'],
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
                  'O que é hardening?',
                  'reduzir a superfície de ataque, removendo o desnecessário e configurando com segurança',
                ],
                [
                  'Por que usar anéis de implantação?',
                  'para limitar o impacto de uma atualização problemática, testando em um grupo antes',
                ],
                [
                  'Para que serve o LAPS?',
                  'para ter senhas de administrador local únicas e rotacionadas em cada máquina',
                ],
                [
                  'O que torna uma vulnerabilidade mais urgente?',
                  'exploração ativa, exposição do ativo e criticidade do sistema',
                ],
                [
                  'Por que tratar exceções com prazo e dono?',
                  'para que o risco aceito seja formal e revisado, e não permanente e esquecido',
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
                'Próxima aula: **EDR, SIEM e eventos de segurança**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
