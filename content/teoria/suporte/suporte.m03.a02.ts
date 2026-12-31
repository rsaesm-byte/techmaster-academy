import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m03.a02',
  resumo:
    'Microsoft 365 E1 e E3: licenças, serviços (Exchange Online, Teams, SharePoint, OneDrive), diferenças entre planos, portal de administração, Entra ID, caixas compartilhadas, grupos, retenção, fluxo de e-mail e diagnóstico.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A suíte na nuvem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Microsoft 365** reúne em uma assinatura os serviços de colaboração da empresa: **e-mail e calendário** (Exchange Online), **mensagens e reuniões** (Teams), **arquivos** (OneDrive e SharePoint) e **identidade** (Microsoft Entra ID). Cada pessoa recebe uma **licença** que determina quais serviços e recursos pode usar. As empresas costumam ter planos diferentes por perfil, como **E1** (essencial, sobretudo online) e **E3** (completo, com aplicativos desktop e mais segurança).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **plano de assinatura de telefonia com pacotes**: todos recebem o básico (ligações), mas o pacote maior inclui mais serviços (dados, streaming). A licença é o pacote contratado por cada usuário.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso (visão geral)', 'E1', 'E3'],
              linhas: [
                [
                  'E-mail e calendário (Exchange Online)',
                  'sim (caixa de 50 GB)',
                  'sim (caixa de 100 GB e arquivo morto)',
                ],
                [
                  'Teams, SharePoint, OneDrive',
                  'sim (versão web e móvel)',
                  'sim, com 1 TB+ de armazenamento por usuário',
                ],
                [
                  'Aplicativos Office instalados (Word, Excel...)',
                  '**não** (apenas web e mobile)',
                  '**sim** (Microsoft 365 Apps desktop)',
                ],
                [
                  'Segurança e conformidade avançadas',
                  'básica',
                  'ampliada (DLP, retenção, políticas avançadas)',
                ],
                ['Recursos adicionais de gestão de dispositivos', 'limitados', 'incluídos'],
              ],
              legenda:
                'Os planos e limites mudam com o tempo e com o contrato: confirme no portal da empresa.',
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
          titulo: 'Os serviços principais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Serviço', 'O que faz', 'Problemas típicos'],
              linhas: [
                [
                  'Exchange Online',
                  'e-mail, calendário, contatos, caixas compartilhadas',
                  'caixa cheia, regras, delegação, entrega',
                ],
                [
                  'Teams',
                  'chat, reuniões, canais, chamadas',
                  'áudio/vídeo, convidados, permissões de canal',
                ],
                [
                  'SharePoint',
                  'sites e bibliotecas de documentos da equipe',
                  'permissões, sincronização, versões',
                ],
                [
                  'OneDrive',
                  'arquivos pessoais, sincronizados com o computador',
                  'sincronização travada, cota, arquivos duplicados',
                ],
                [
                  'Entra ID',
                  'identidade, login único (SSO), MFA, acesso condicional',
                  'login, MFA, conta sem licença',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Licença e identidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se uma pessoa **não tem licença** atribuída, aplicativos como o Outlook, o Teams ou o OneDrive mostram mensagens de **conta sem licença** ou funcionam parcialmente. A atribuição é feita (em geral automaticamente por grupo) no **centro de administração** por quem tem a permissão. A identidade pode ser **só na nuvem** ou **híbrida** (sincronizada com o AD local); em ambientes híbridos, uma alteração local leva alguns minutos para chegar à nuvem.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Fluxo híbrido típico:\n  Usuário criado/alterado no AD local\n        ↓ sincronização (Entra Connect) a cada ~30 min\n  Entra ID (nuvem)  →  licença atribuída por grupo  →  Exchange Online, Teams, OneDrive\n\nSe a pessoa "não aparece" ou "está sem licença": confira a sincronização e o grupo de licença.',
              legenda:
                'Diagnosticar o **ponto da cadeia** em que o problema ocorre economiza muito tempo.',
            },
          ],
        },
        {
          titulo: 'Caixas e grupos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Para quê', 'Observação'],
              linhas: [
                ['Caixa pessoal', 'e-mail de uma pessoa', 'licenciada'],
                [
                  'Caixa compartilhada',
                  'e-mail de um time (suporte@, financeiro@)',
                  'normalmente **sem licença** (até 50 GB); acesso por permissão',
                ],
                ['Lista de distribuição', 'envia a vários destinatários', 'não tem caixa'],
                [
                  'Grupo do Microsoft 365',
                  'e-mail, calendário, arquivos e Teams compartilhados',
                  'membros e proprietários',
                ],
                ['Contato / convidado', 'pessoas externas', 'permissões limitadas'],
                [
                  'Recurso (sala/equipamento)',
                  'reservas de salas',
                  'aceita ou recusa automaticamente',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Retenção e recuperação',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Itens apagados vão para **Itens Excluídos** e, depois, para **Itens Recuperáveis** por um período (por padrão, 14 dias, podendo chegar a 30 ou mais com configuração). Políticas de **retenção** e **retenção legal** podem manter dados por mais tempo por exigência jurídica. Por isso a recuperação de um e-mail apagado depende da **política** e deve ser pedida logo.',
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
          titulo: '"Não recebo e-mails" ou "não consigo enviar"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Delimite',
                  texto: 'Só uma pessoa ou várias? Só de um remetente? Só externos?',
                },
                {
                  titulo: 'Cheque a caixa',
                  texto: 'Está cheia? Regras que movem mensagens? Pasta de Lixo Eletrônico?',
                },
                { titulo: 'Confirme a licença', texto: 'A conta está licenciada e ativa?' },
                {
                  titulo: 'Rastreie a mensagem',
                  texto: 'Use o rastreamento de mensagens do centro de administração (quem pode).',
                },
                {
                  titulo: 'Interprete o retorno de erro',
                  texto: 'Os códigos de NDR (por exemplo, 5.1.1, 5.7.1) indicam o motivo.',
                },
                {
                  titulo: 'Escale ao time de mensageria',
                  texto: 'Com remetente, destinatário, data e hora e o código do erro.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Entendendo respostas de não entrega',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Significado comum', 'Ação'],
              linhas: [
                ['5.1.1', 'destinatário não existe', 'conferir o endereço'],
                ['5.2.2', 'caixa do destinatário cheia', 'avisar o destinatário'],
                ['5.7.1', 'sem permissão/bloqueado por política', 'verificar regras e permissão'],
                [
                  '5.4.x / 4.x.x',
                  'falha de roteamento ou temporária',
                  'aguardar e reenviar; escalar se persistir',
                ],
              ],
              legenda: 'O código (e a mensagem completa) é a **melhor evidência** para o N2.',
            },
          ],
        },
        {
          titulo: 'OneDrive e Teams: problemas comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Verificações'],
              linhas: [
                [
                  'OneDrive "sincronização pendente"',
                  'espaço em disco, nome de arquivo com caracteres inválidos, caminho longo, arquivo aberto, conta correta',
                ],
                [
                  'Teams sem áudio na reunião',
                  'dispositivo de áudio selecionado, permissões do sistema, fone conectado, versão do aplicativo',
                ],
                [
                  'Não vê um canal ou arquivo',
                  'é membro da equipe/grupo? permissão na biblioteca?',
                ],
                ['Convidado externo não entra', 'política de acesso a convidados da empresa'],
                ['Arquivos apagados do SharePoint', 'lixeira do site (93 dias) e do usuário'],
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
                'Em empresas de grande porte, o Microsoft 365 é o ambiente em que os colaboradores passam a maior parte do dia. O suporte precisa saber **diferenciar** problemas de licença, de identidade, de cliente (aplicativo) e de serviço, além de consultar a **página de status** dos serviços (Service Health) quando muitos usuários relatam o mesmo sintoma.',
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
                '**Remover a licença** de um usuário para "resolver": a caixa e os arquivos podem ser apagados após o período de retenção.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Excluir uma conta** sem converter caixas ou preservar dados (arquivos, e-mail, grupos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dar permissão total em caixa de outras pessoas** sem autorização e registro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Regras de redirecionamento automático para endereços externos:** vazamento de dados; geralmente bloqueado por política.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir lista de distribuição com grupo** e caixa compartilhada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer os tempos de sincronização** (nuvem x local) e diagnosticar errado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Instruir o usuário a baixar aplicativos "de fora"** em vez de usar o portal corporativo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Privacidade:** o conteúdo de e-mails e arquivos é confidencial. Acesso do suporte só com chamado, justificativa e registro.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um grupo de usuários reclamou que "o Outlook desktop não abre" depois da troca de plano de E3 para E1. O novo plano **não inclui** os aplicativos instalados, e a ativação do Office falhou. A orientação foi usar o Outlook na web e no celular, e o time de gestão avaliou o caso: quem precisa do desktop mantém a E3. Uma troca de licença **altera recursos**; comunicar isso evita dezenas de chamados.',
            },
          ],
        },
        {
          titulo: 'Por dentro: Exchange Online e o caminho do e-mail',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ao enviar um e-mail, o Exchange Online faz a **resolução do destinatário**, aplica **regras de transporte** (anti-spam, anti-phishing, DLP, rodapés), e entrega a mensagem na caixa de destino ou a envia à internet pelo **registro MX** do domínio de destino. Três registros DNS reduzem a falsificação: **SPF** (quem pode enviar pelo domínio), **DKIM** (assinatura criptográfica) e **DMARC** (o que fazer com mensagens que falham). Mensagens suspeitas podem ir para **quarentena**, onde o administrador ou o usuário podem liberá-las. Entender esse caminho ajuda a explicar por que um e-mail "sumiu" e a saber em qual etapa pesquisar.',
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
                ['E1 x E3', 'E1 sem apps desktop; E3 com apps e mais segurança'],
                ['Serviços', 'Exchange, Teams, SharePoint, OneDrive, Entra ID'],
                ['Licença', 'sem licença = sem serviço'],
                ['Caixa compartilhada', 'sem licença, por permissão'],
                ['NDR', 'código e mensagem são a evidência'],
                ['Retenção', 'itens apagados são recuperáveis por tempo limitado'],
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
                  'Qual a principal diferença entre E1 e E3?',
                  'a E3 inclui aplicativos desktop e recursos avançados',
                ],
                ['Que serviço cuida do e-mail?', 'Exchange Online'],
                ['O que fazer com um NDR?', 'ler o código e a mensagem e usar como evidência'],
                ['Caixa compartilhada precisa de licença?', 'normalmente não, até certo tamanho'],
                [
                  'Por que não remover a licença sem planejar?',
                  'pode causar perda de dados após a retenção',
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
                'Próxima aula: **E-mail: POP, IMAP, SMTP, Exchange e entrega**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
