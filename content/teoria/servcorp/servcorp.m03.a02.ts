import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m03.a02',
  resumo:
    'Identidade moderna: SSO, SAML, OAuth 2.0, OpenID Connect, Kerberos, Microsoft Entra ID, identidade híbrida, Entra Connect, sincronização de hash de senha, pass-through, federação ADFS, MFA, FIDO2, SMS, acesso condicional, tokens, sessões, diagnóstico de falhas de login.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma identidade, muitos sistemas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **SSO (Single Sign-On)** permite que a pessoa se autentique **uma vez** e acesse **vários sistemas** sem digitar a senha de novo. Em vez de cada sistema guardar senhas, ele **confia em um provedor de identidade**. Isso melhora a **experiência** e a **segurança** (menos senhas, **MFA centralizado**, **desligamento rápido**). Dentro da rede do domínio, o **Kerberos** faz esse papel; na nuvem e em aplicações web, usam-se **SAML**, **OAuth 2.0** e **OpenID Connect**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **crachá do prédio** que abre várias portas. Você **prova quem é uma vez** na recepção (o provedor de identidade), recebe um crachá com prazo e cada porta (aplicação) **confere o crachá** sem pedir de novo seus documentos. Se o crachá for cancelado, todas as portas se fecham.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Protocolo', 'Uso típico', 'Em uma frase'],
              linhas: [
                [
                  'Kerberos',
                  'autenticação interna no domínio',
                  'tickets emitidos pelo controlador de domínio',
                ],
                [
                  'SAML',
                  'SSO corporativo em aplicações web',
                  'o provedor entrega uma **asserção** assinada',
                ],
                ['OAuth 2.0', '**autorização** delegada a APIs', 'tokens de acesso com escopos'],
                [
                  'OpenID Connect',
                  '**autenticação** sobre OAuth 2.0',
                  'token de identidade (ID token)',
                ],
                ['RADIUS / 802.1X', 'Wi-Fi e VPN corporativos', 'servidor de autenticação de rede'],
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
          titulo: 'Entra ID e identidade híbrida',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Microsoft Entra ID** (antes **Azure AD**) é o **diretório em nuvem** do Microsoft 365 e de milhares de aplicações. Em empresas com AD local, a **identidade híbrida** **sincroniza** usuários e grupos do AD para o Entra ID usando o **Entra Connect** (ou sincronização em nuvem). A **autenticação** pode ser feita de três formas:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Como autentica', 'Atenção'],
              linhas: [
                [
                  'Sincronização de hash de senha',
                  'o Entra valida com um **hash do hash** sincronizado',
                  'simples e resiliente; a nuvem valida',
                ],
                [
                  'Pass-through',
                  'a nuvem repassa a validação ao AD local por agentes',
                  'depende dos agentes e da conectividade local',
                ],
                [
                  'Federação (ex.: ADFS)',
                  'a nuvem redireciona ao provedor local',
                  'mais complexa, maior superfície e dependências',
                ],
              ],
              legenda:
                'Cada modelo tem **impactos em disponibilidade, segurança e suporte**. A escolha é decisão de arquitetura; o suporte precisa saber **qual está em uso**.',
            },
          ],
        },
        {
          titulo: 'MFA e acesso condicional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **MFA** combina fatores: algo que você **sabe** (senha), **tem** (celular, chave) e **é** (biometria). Métodos: **aplicativo autenticador** (bom), **chave FIDO2/passkey** (mais forte, resiste a phishing), **SMS** (mais fraco; sujeito a troca de chip e interceptação). O **acesso condicional** aplica regras por **usuário, aplicativo, dispositivo, localização e risco**: por exemplo, exigir MFA fora da rede corporativa, bloquear países, exigir dispositivo em conformidade.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Método de MFA', 'Segurança', 'Comentário'],
              linhas: [
                ['Chave FIDO2 / passkey', 'muito alta', 'resistente a phishing'],
                [
                  'Aplicativo autenticador com aprovação por número',
                  'alta',
                  'mitiga "fadiga de MFA"',
                ],
                [
                  'Aplicativo com simples "aprovar"',
                  'média',
                  'vulnerável a aprovações por cansaço',
                ],
                ['Código por SMS/voz', 'mais baixa', 'usar só quando não há alternativa'],
              ],
            },
          ],
        },
        {
          titulo: 'Problemas comuns de login',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causas a investigar'],
              linhas: [
                [
                  'Usuário alterou a senha e a nuvem ainda não aceita',
                  '**sincronização** atrasada ou falha do Entra Connect',
                ],
                [
                  'Bloqueio de conta que "volta"',
                  'dispositivos/aplicativos com a senha antiga tentando entrar',
                ],
                [
                  'MFA não chega ou expira',
                  'novo celular, registro antigo, fuso, notificações bloqueadas',
                ],
                [
                  'Acesso negado por política',
                  'regra de acesso condicional (local, dispositivo, risco)',
                ],
                [
                  'Loop de login no navegador',
                  'cookies/sessões, relógio, extensões, perfil corrompido',
                ],
                [
                  'Aplicativo pede login toda hora',
                  'tokens expirados, política de sessão, cache de credenciais',
                ],
                ['Login OK no site, falha no app', 'aplicativo legado sem autenticação moderna'],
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
          titulo: 'Roteiro: "não consigo entrar no sistema"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o sistema e o sintoma',
                  texto: 'Mensagem exata, horário, rede (interna, VPN, externa).',
                },
                {
                  titulo: 'Confirme a conta',
                  texto: 'Ativa? Bloqueada? Senha expirada? Foi alterada hoje?',
                },
                {
                  titulo: 'Separe: senha, MFA, política ou aplicação',
                  texto: 'Onde o fluxo para?',
                },
                {
                  titulo: 'Veja o registro de entradas (sign-in logs)',
                  texto: 'Mostra o motivo: MFA, acesso condicional, credencial inválida.',
                },
                { titulo: 'Confirme a sincronização', texto: 'A mudança do AD chegou à nuvem?' },
                {
                  titulo: 'Teste em outro navegador/dispositivo',
                  texto: 'Isola cache, perfil e extensões.',
                },
                { titulo: 'Confira o relógio e a rede', texto: 'Tokens dependem de hora correta.' },
                {
                  titulo: 'Escale com evidências',
                  texto: 'ID de correlação, horário, mensagem e o que já testou.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Lendo um registro de login (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Registro FICTÍCIO de entrada:\n  Usuário ........ maria.silva@empresa.exemplo\n  Aplicativo ..... Portal-RH\n  Resultado ...... Falha\n  Motivo ......... Acesso condicional: dispositivo não está em conformidade\n  Local .......... Rede externa, cidade X\n  MFA ............ Não solicitado (política bloqueou antes)\n\nLeitura:\n  - Não é senha nem MFA: a política exige dispositivo gerenciado e em conformidade.\n  - Ação: verificar se o notebook está registrado/gerenciado e em conformidade; NÃO desativar a política.\n  - Se for um dispositivo pessoal, orientar sobre a política aprovada.',
              legenda:
                'O registro **diz o motivo**. Aprender a ler é mais rápido e seguro do que tentar combinações.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de identidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['MFA para todos, com método forte para privilegiados', 'reduz comprometimento'],
                ['Acesso condicional com exceções documentadas', 'política clara e auditável'],
                [
                  'Contas de emergência (break-glass) protegidas e monitoradas',
                  'evitar bloqueio total',
                ],
                ['Revisão periódica de acessos e aplicativos', 'menor privilégio'],
                ['Desligamento imediato de acesso', 'offboarding seguro'],
                ['Monitorar entradas de risco', 'detecção precoce'],
                ['Documentar o modelo híbrido', 'suporte rápido'],
                ['Educar sobre phishing e fadiga de MFA', 'o humano é parte do controle'],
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
                'Boa parte dos chamados de **"não consigo entrar"** hoje envolve **MFA, sincronização e acesso condicional**. Saber **ler o registro de login** e distinguir **credencial, política e aplicação** reduz muito o tempo de atendimento e evita o atalho perigoso de **enfraquecer a segurança** para resolver o sintoma.',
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
                '**Desativar o MFA "só para este usuário"** sem processo e sem validação de identidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confirmar a identidade só pelo que o interlocutor diz** no telefone: vira porta para engenharia social.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Redefinir senha e enviar por chat aberto.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Excluir usuário à toa no diretório sincronizado** (pode apagar a conta da nuvem).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Aprovar notificação de MFA "para parar de tocar".**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar SMS como único fator** para contas críticas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Alterar regra de acesso condicional sem testar** (modo somente relatório).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Quem redefine credenciais é um alvo.** Siga o procedimento de **verificação de identidade**, registre o chamado e, em caso de suspeita de **conta comprometida**, acione a equipe de segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário recebeu, durante a noite, **dezenas de notificações de MFA** que não pediu. Ele aprovou uma "para parar". Era um **ataque de fadiga de MFA**: o invasor já tinha a senha (vazada). O suporte, ao ser acionado, **revogou as sessões**, **redefiniu a senha** e **alertou a segurança**. Depois, a empresa habilitou **correspondência de número** e **FIDO2** para perfis críticos. Um detalhe de configuração de MFA **mudou o desfecho**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tokens, sessões e revogação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em **OAuth 2.0/OIDC**, o cliente obtém **tokens**: um **token de acesso** (curta duração, para chamar APIs) e um **token de atualização** (mais longo, para obter novos). O **ID token** (JWT assinado) afirma **quem é o usuário**. O **SAML** entrega **asserções XML assinadas** ao provedor de serviço. Como os tokens têm **validade**, **revogar** o acesso não é instantâneo: a **revogação de sessões** e a **avaliação contínua de acesso** reduzem a janela. O **Kerberos** usa **tickets** (TGT e de serviço) com tempo limitado e exige **relógios alinhados**. O **Entra Connect** sincroniza atributos periodicamente (ciclos de alguns minutos) e tem um **escopo** de OUs; objetos fora do escopo **não sincronizam**. Em federação, a **indisponibilidade** do ADFS impede logins; em *password hash sync*, a nuvem segue funcionando mesmo com o local fora. **Autenticação moderna** versus **básica/legada**: protocolos legados não suportam MFA e **devem ser bloqueados**. Consulte a documentação oficial para detalhes e licenciamento.',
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
                ['SSO', 'uma autenticação, vários sistemas'],
                ['Protocolos', 'Kerberos (interno), SAML, OAuth 2.0, OIDC'],
                ['Entra ID', 'diretório em nuvem do Microsoft 365'],
                ['Híbrido', 'sincronização, pass-through ou federação'],
                ['MFA', 'FIDO2 > app com número > SMS'],
                ['Acesso condicional', 'regras por usuário, dispositivo, local e risco'],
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
                  'O que é SSO?',
                  'autenticar uma vez e acessar vários sistemas que confiam no mesmo provedor de identidade',
                ],
                [
                  'Qual a diferença entre hash sync e federação?',
                  'no hash sync a nuvem valida as senhas; na federação o login é redirecionado ao provedor local',
                ],
                [
                  'Por que o SMS é considerado um fator mais fraco?',
                  'por sujeitar-se a troca de chip e interceptação',
                ],
                [
                  'O que é um ataque de fadiga de MFA?',
                  'enviar muitas notificações até o usuário aprovar por cansaço',
                ],
                [
                  'Onde ver o motivo de uma falha de login na nuvem?',
                  'nos registros de entrada (sign-in logs)',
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
                'Próxima aula: **Hardening e gestão de patches**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
