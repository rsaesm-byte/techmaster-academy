import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m03.a05',
  resumo:
    'Privilégio mínimo, PAM e auditoria: contas privilegiadas, separação de contas, delegação, JIT, just-in-time, cofre de senhas, gravação de sessão, PAW, modelo em camadas, recertificação, offboarding, contas de serviço, gMSA, auditoria quem o quê quando onde, segregação de funções.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'As chaves do reino',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Contas privilegiadas** (administradores de domínio, de servidores, de bancos, de nuvem) são o **alvo mais valioso** de um ataque: quem as controla pode **criar contas, apagar logs, desativar proteções e roubar dados**. Por isso, o princípio central é o **privilégio mínimo**: cada pessoa, serviço e programa recebe **apenas o acesso necessário, pelo tempo necessário**. Ele é complementado por **PAM** (gestão de acesso privilegiado) e por **auditoria** (registrar e revisar quem fez o quê).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em um banco, **nem todo funcionário tem a chave do cofre**. Ela fica guardada, **exige dois responsáveis**, é usada **só quando há necessidade**, e **tudo é filmado e registrado**. Se alguém quiser a chave, **pede**, **justifica** e **devolve**. Esse é o espírito do **PAM**: o acesso poderoso é **excepcional, temporário e rastreável**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Como funciona'],
              linhas: [
                [
                  'Separar contas',
                  'conta do dia a dia (sem privilégio) + conta administrativa (só para administrar)',
                ],
                [
                  'Menor privilégio e delegação',
                  'permissões por tarefa e por OU, não "administrador de domínio para tudo"',
                ],
                ['MFA nas contas privilegiadas', 'reduz o risco de senha roubada'],
                [
                  'PAM / cofre de senhas',
                  'senhas guardadas, rotacionadas e retiradas com justificativa',
                ],
                ['Acesso just-in-time (JIT)', 'privilégio elevado só durante a tarefa'],
                ['Gravação de sessão', 'registro do que foi feito em sistemas críticos'],
                [
                  'PAW (estação de acesso privilegiado)',
                  'máquina dedicada e protegida para administrar',
                ],
                ['Recertificação', 'revisão periódica de quem tem acesso a quê'],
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
          titulo: 'Separação de contas e modelo em camadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma única conta usada para **ler e-mail, navegar e administrar servidores** é um risco enorme: um **phishing** no dia a dia entrega a chave de tudo. Por isso, o administrador tem **duas (ou mais) contas**: a **comum**, para o trabalho rotineiro, e a **administrativa**, usada **só em estações e sessões protegidas**. O **modelo em camadas** separa o acesso por nível de criticidade: **camada 0** (controladores de domínio, identidade), **camada 1** (servidores e aplicações) e **camada 2** (estações e usuários). **Credenciais de uma camada superior não devem ser usadas em camadas inferiores**, porque ficam **expostas** ali.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Risco', 'Boa prática'],
              linhas: [
                [
                  'Admin de domínio faz logon em estações de usuário',
                  'credencial pode ser roubada da memória',
                  'admin de domínio só em DCs/PAWs',
                ],
                [
                  'Conta de serviço com "Domain Admin"',
                  'serviço comprometido = domínio comprometido',
                  'permissões mínimas + gMSA',
                ],
                [
                  'Senha de administrador compartilhada por várias pessoas',
                  'sem rastreabilidade',
                  'contas pessoais + PAM/cofre',
                ],
                [
                  'Acesso nunca revisado',
                  '"acúmulo de privilégios" com o tempo',
                  'recertificação periódica',
                ],
                [
                  'Ex-funcionário ainda com acesso',
                  'risco interno e externo',
                  'offboarding imediato e automatizado',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Contas de serviço e segredos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Contas de serviço** (usadas por aplicações e rotinas) costumam ter **senhas antigas, nunca trocadas** e **privilégios demais**. Use contas **gerenciadas** (como **gMSA** no Windows, que têm senha **gerada e rotacionada** automaticamente), **identidades gerenciadas** na nuvem e **cofres de segredos**. **Nunca** coloque senhas em **scripts, repositórios ou planilhas**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Checklist rápido de uma conta de serviço (para revisão):\n  [ ] Tem dono identificado e finalidade documentada?\n  [ ] Tem só as permissões necessárias (nada de administrador de domínio)?\n  [ ] Logon interativo está PROIBIDO?\n  [ ] A senha é longa, única e rotacionada (ou é gMSA / identidade gerenciada)?\n  [ ] Os logs mostram o uso esperado (horários e origens)?\n  [ ] Há data de revisão e plano para desativar se não for mais usada?',
              legenda:
                'Lista de **revisão** para conversar com o dono da conta: o objetivo é **reduzir superfície**, e não "achar culpados".',
            },
          ],
        },
        {
          titulo: 'Auditoria: quem, o quê, quando e de onde',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Auditar** é **registrar e revisar** as ações relevantes: **quem** (conta), **o quê** (ação e objeto), **quando** (hora sincronizada) e **de onde** (máquina/IP). Os logs precisam ser **protegidos** (o administrador **não deve** conseguir apagar os próprios rastros), **retidos** pelo tempo exigido e **revisados**. A **segregação de funções** evita que uma pessoa só **execute e aprove** uma mudança crítica.',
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
          titulo: 'Roteiro: revisão de acessos privilegiados',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste as contas privilegiadas',
                  texto: 'Grupos administrativos do domínio, servidores, bancos, nuvem.',
                },
                {
                  titulo: 'Identifique o dono de cada conta',
                  texto: 'Pessoa, serviço ou função: quem responde por ela?',
                },
                {
                  titulo: 'Confirme a necessidade',
                  texto: 'Ainda faz esse trabalho? Precisa desse nível?',
                },
                {
                  titulo: 'Aplique o menor privilégio',
                  texto: 'Reduzir permissões, trocar por delegação ou JIT.',
                },
                {
                  titulo: 'Confira MFA e proteção',
                  texto: 'Toda conta privilegiada com MFA e em PAW quando possível.',
                },
                {
                  titulo: 'Revise contas de serviço e antigas',
                  texto: 'Desativar as sem uso; migrar para gMSA/identidade gerenciada.',
                },
                {
                  titulo: 'Registre a recertificação',
                  texto: 'Quem revisou, quando e o que mudou.',
                },
                {
                  titulo: 'Agende a próxima revisão',
                  texto: 'Periodicidade definida pela política.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Relatório simples de grupo privilegiado (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Leitura: membros de um grupo privilegiado do AD (exemplo; requer módulo ActiveDirectory)\nGet-ADGroupMember -Identity "Domain Admins" -Recursive |\n    Get-ADUser -Properties Enabled, LastLogonDate, PasswordLastSet |\n    Select-Object Name, SamAccountName, Enabled, LastLogonDate, PasswordLastSet |\n    Sort-Object LastLogonDate\n\n# Perguntas para a revisão:\n#  - Há contas desabilitadas ou sem logon há muito tempo?\n#  - Há contas comuns (do dia a dia) dentro do grupo?\n#  - Quantas pessoas realmente precisam estar aqui?',
              legenda:
                'Relatório de **leitura**. O número de membros de grupos como "Domain Admins" deve ser **o menor possível**. Exemplo ilustrativo; use apenas com autorização e sobre o seu ambiente.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Poucos administradores, com contas separadas', 'menor superfície'],
                ['MFA e PAW para privilegiados', 'proteger as credenciais'],
                ['JIT e aprovação para elevações', 'privilégio temporário e rastreável'],
                ['Cofre de senhas e rotação', 'sem senhas compartilhadas'],
                ['Auditoria protegida e revisada', 'detecção e prova'],
                ['Recertificação periódica', 'evitar acúmulo de acessos'],
                ['Offboarding imediato', 'fechar portas de quem saiu'],
                ['Segregação de funções', 'quem pede não aprova sozinho'],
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
                'No suporte você provavelmente terá **permissões elevadas** em algumas ferramentas. Usá-las **com disciplina** (conta separada, registro, sem compartilhar credenciais) é **parte da confiança** que a organização deposita em você. É também um **diferencial de carreira**: profissionais que entendem **PAM, auditoria e menor privilégio** migram mais facilmente para **segurança e infraestrutura**.',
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
              texto: '**Usar a conta de administrador para tudo**, inclusive e-mail e navegação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar senhas de administrador** por conveniência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acesso "temporário" que vira permanente.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Contas de serviço com privilégios de domínio.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Sem revisão de acessos:** ex-funcionários e mudanças de área mantêm permissões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Apagar ou alterar logs** para "limpar" o ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar credenciais privilegiadas em máquinas não confiáveis.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Privilégio é responsabilidade.** Tudo que uma conta privilegiada faz é atribuído a uma pessoa. Use-a **só quando necessário**, **registre** e **nunca** ceda a pedidos para "emprestar" acesso, mesmo de colegas ou gestores: siga o processo aprovado.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa revisão, descobriu-se que **uma conta de serviço** de um sistema de relatórios era **administradora do domínio** e tinha **senha de sete anos**. O sistema só precisava **ler um banco**. A equipe **reduziu as permissões**, **migrou para gMSA** e **proibiu logon interativo**. Meses depois, um incidente em uma máquina do mesmo sistema **não evoluiu** para o domínio, porque **já não havia privilégio** para ser explorado. **Menor privilégio transforma incidentes graves em incidentes pequenos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tokens, delegação e movimento lateral',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando alguém faz **logon** em uma máquina, **credenciais e tokens** podem ficar em **memória** (processo LSASS). Se um invasor tem acesso **administrativo local** a essa máquina, pode **extrair** credenciais de quem esteve logado (**pass-the-hash**, **pass-the-ticket**) e **se mover lateralmente**. Proteções: **Credential Guard**, **LAPS**, **tier model**, **restrição de logon** por GPO (negar logon de admin de domínio em estações), **grupo Protected Users**, **MFA**. A **delegação do AD** permite conceder direitos específicos (redefinir senhas, gerenciar grupos de uma OU) **sem** conceder administração total. **Kerberos delegation** mal configurada é uma fonte de escalonamento. No **PAM**, o **cofre** guarda segredos criptografados, o **proxy de sessão** registra comandos e telas, e o **JIT** cria/eleva contas com **prazo**. Em nuvem, as **funções (roles)** e **PIM** (gestão de identidade privilegiada) entregam elevação temporária com aprovação. **Auditoria** eficaz exige **política de auditoria avançada**, **envio ao SIEM**, **retenção** e **proteção contra alteração**. Adapte à sua organização com o time de segurança.',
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
                ['Menor privilégio', 'só o acesso necessário, pelo tempo necessário'],
                ['Separação de contas', 'comum x administrativa'],
                ['PAM', 'cofre, JIT, gravação de sessão, aprovação'],
                ['PAW / camadas', 'administrar de estações protegidas e por camada'],
                ['Contas de serviço', 'gMSA/identidades gerenciadas; sem logon interativo'],
                ['Auditoria', 'quem, o quê, quando, de onde; logs protegidos'],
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
                  'O que é o princípio do menor privilégio?',
                  'conceder apenas o acesso necessário, pelo tempo necessário',
                ],
                [
                  'Por que separar a conta do dia a dia da conta administrativa?',
                  'para que um phishing comum não entregue as chaves de administração',
                ],
                [
                  'O que é acesso just-in-time?',
                  'elevação temporária de privilégio apenas durante a tarefa',
                ],
                [
                  'Por que contas de serviço precisam de atenção especial?',
                  'porque costumam ter senhas antigas e privilégios demais',
                ],
                [
                  'Por que proteger os logs de auditoria?',
                  'para que nem administradores nem invasores apaguem os rastros',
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
                'Próxima aula: **Monitoramento de servidores e capacidade**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
