import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m02.a02',
  resumo:
    'Contas, bloqueios, senhas e MFA no suporte: causas de bloqueio, política de senhas, redefinição, validação de identidade, expiração, MFA, autenticador, SSPR, contas de serviço, sessões em cache e investigação de "não consigo logar".',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: '"Não consigo logar"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'É um dos chamados mais frequentes e, ao mesmo tempo, um dos mais variados: pode ser **senha errada**, **conta bloqueada**, **senha expirada**, **conta desativada**, **MFA com problema**, **relógio errado**, **sessão em cache desatualizada**, **sem rede** ou **falha do serviço de autenticação**. O método é **separar a causa** perguntando e verificando, em vez de sempre redefinir a senha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É uma **porta com vários trincos**: documento válido (conta ativa), chave certa (senha), segundo cadeado (MFA), horário de funcionamento (política) e a própria porta funcionando (rede e servidor). O trabalho é descobrir qual trinco está travando.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Mensagem ou sintoma', 'Causa provável', 'Ação'],
              linhas: [
                [
                  '"Nome de usuário ou senha incorretos"',
                  'digitação, Caps Lock, senha antiga salva',
                  'conferir; testar em outro local',
                ],
                [
                  '"Esta conta está bloqueada"',
                  'tentativas erradas (política de bloqueio)',
                  'investigar a **origem** antes de desbloquear',
                ],
                ['"A senha expirou"', 'política de validade', 'troca guiada'],
                [
                  '"Esta conta está desabilitada"',
                  'desligamento, afastamento ou erro',
                  '**não reabilitar sem autorização**',
                ],
                [
                  'Aprovação MFA não chega',
                  'aplicativo, notificações, celular trocado',
                  'reinício do método com validação forte',
                ],
                [
                  '"Não há servidores de logon disponíveis"',
                  'sem rede/VPN ou DC inacessível',
                  'diagnosticar conectividade',
                ],
                [
                  'Entra com senha antiga no notebook',
                  'credencial em cache',
                  'conectar à rede corporativa e atualizar',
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
          titulo: 'Política de senhas e bloqueio',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Função'],
              linhas: [
                [
                  'Comprimento e complexidade',
                  'dificultam adivinhação; frases longas são melhores que símbolos obrigatórios',
                ],
                [
                  'Expiração',
                  'troca periódica (hoje, muitas empresas só exigem troca em caso de suspeita)',
                ],
                ['Histórico', 'impede reutilizar senhas anteriores'],
                ['Limite de tentativas', 'bloqueio temporário após N tentativas erradas'],
                ['Duração do bloqueio', 'desbloqueio automático após alguns minutos ou manual'],
              ],
              legenda:
                'Os valores exatos variam por empresa e devem ser consultados na política oficial.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Contas que **bloqueiam repetidamente** costumam ter uma **origem** (celular com senha antiga, unidade de rede mapeada, tarefa agendada, serviço). Apenas desbloquear não resolve.',
            },
          ],
        },
        {
          titulo: 'MFA: autenticação em mais de um fator',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fator', 'Exemplos'],
              linhas: [
                ['Algo que você **sabe**', 'senha, PIN'],
                [
                  'Algo que você **tem**',
                  'aplicativo autenticador, token, chave de segurança, celular',
                ],
                ['Algo que você **é**', 'biometria (impressão digital, rosto)'],
              ],
            },
            {
              tipo: 'texto',
              texto:
                'O **MFA** (autenticação multifator) exige dois ou mais desses fatores, reduzindo muito o risco de contas invadidas por senhas vazadas. Os problemas típicos são o **celular trocado ou perdido**, as notificações bloqueadas, o relógio do aparelho errado (códigos temporais falham) e o **cansaço de MFA** (aprovar por impulso uma notificação não solicitada).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Se alguém recebe notificações de MFA que **não iniciou**, é sinal de que a senha foi exposta: **não aprove**, troque a senha e comunique à segurança.',
            },
          ],
        },
        {
          titulo: 'Validação de identidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes de redefinir senha, desbloquear ou alterar método de MFA, é preciso **confirmar que quem pede é quem diz ser**. Usam-se canais independentes: chamado aberto pelo próprio usuário autenticado, ligação para um número cadastrado, confirmação do gestor, perguntas de verificação definidas pela empresa. É a principal defesa contra **engenharia social**.',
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
          titulo: 'Roteiro para "não consigo logar"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o contexto',
                  texto:
                    'Onde tenta logar: computador, VPN, e-mail, sistema? Mensagem exata? Desde quando?',
                },
                {
                  titulo: 'Valide a identidade',
                  texto: 'Pelo procedimento oficial, antes de qualquer alteração.',
                },
                {
                  titulo: 'Verifique o estado da conta',
                  texto: 'Ativa, bloqueada, senha expirada, última troca.',
                },
                {
                  titulo: 'Teste um segundo ponto',
                  texto: 'Outro serviço ou dispositivo: isola conta de máquina.',
                },
                {
                  titulo: 'Resolva com a ação mínima',
                  texto: 'Desbloquear, redefinir ou orientar; não faça mais do que o necessário.',
                },
                {
                  titulo: 'Investigue a causa se for recorrente',
                  texto: 'Descubra de onde vêm as tentativas.',
                },
                {
                  titulo: 'Oriente o usuário',
                  texto: 'Como evitar a repetição e quando procurar o suporte.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Investigando bloqueios recorrentes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Possível origem', 'Como investigar', 'Correção'],
              linhas: [
                [
                  'Celular ou tablet com senha antiga',
                  'perguntar sobre e-mail e Wi-Fi no celular; ver o dispositivo de origem nos registros',
                  'atualizar a senha no aparelho',
                ],
                [
                  'Unidade de rede ou programa com senha salva',
                  'Gerenciador de Credenciais do Windows',
                  'atualizar ou remover credenciais salvas',
                ],
                [
                  'Tarefa agendada ou serviço com a conta do usuário',
                  'revisar tarefas e serviços em computadores que ele usa',
                  'usar conta de serviço adequada',
                ],
                [
                  'Sessão aberta em outro computador',
                  'verificar sessões ativas e RDP',
                  'encerrar a sessão antiga',
                ],
                ['Tentativas maliciosas', 'muitos IPs, horários estranhos', 'acionar a segurança'],
              ],
            },
          ],
        },
        {
          titulo: 'Trocando de celular com MFA',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Antes da troca',
                  texto: 'O usuário deve registrar o novo aparelho enquanto ainda tem o antigo.',
                },
                {
                  titulo: 'Se já perdeu o antigo',
                  texto: 'Validação de identidade forte (gestor, canal oficial).',
                },
                {
                  titulo: 'Redefinir o método',
                  texto: 'Pelo console de identidade, registrando o chamado.',
                },
                {
                  titulo: 'Reconfigurar',
                  texto: 'O usuário adiciona o novo autenticador e testa.',
                },
                {
                  titulo: 'Revogar o antigo',
                  texto: 'Remover o aparelho antigo para evitar uso indevido.',
                },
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
                'Contas e acessos são a **porta de entrada** da segurança de uma empresa. O atendimento equilibra dois objetivos: **resolver rápido** (o usuário parado perde produtividade) e **proteger** (um acesso concedido ao impostor é um incidente). A habilidade valorizada é aplicar o **procedimento de validação** sem atrito desnecessário, reconhecer padrões suspeitos e registrar bem cada ação.',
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
                '**Redefinir senha sem validar a identidade:** é a porta favorita da engenharia social.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Informar a nova senha por canais inseguros** (chat aberto, e-mail comum, recado): use o método aprovado e exija troca no primeiro acesso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reabilitar conta desativada** sem autorização do gestor ou do RH.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desbloquear repetidamente** sem investigar a origem.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pedir a senha do usuário** para "testar": ninguém do suporte deve conhecer a senha de ninguém.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Remover o MFA** para "resolver mais rápido" sem registro e validação.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o relógio:** hora errada no computador ou celular quebra Kerberos e códigos temporais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Pressão e urgência são táticas de engenharia social** ("sou diretor, preciso agora"). O procedimento vale para todos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma analista de contas ligava toda segunda-feira dizendo que sua conta estava bloqueada. Desbloqueios repetidos não resolviam. A investigação mostrou que o **celular pessoal**, com o e-mail corporativo configurado, tentava sincronizar com a senha antiga a cada fim de semana, esgotando o limite. Ao atualizar a senha no aparelho, os bloqueios cessaram. A solução estava **fora do computador**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tokens, cache e sincronização',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Após o logon, o Windows guarda **credenciais em cache** (permitem entrar em um notebook fora da rede com a última senha válida) e o usuário recebe **tokens** (tíquetes Kerberos e tokens de sessão em serviços na nuvem) com validade limitada. Por isso a mudança de senha ou de grupos **não é instantânea** para tudo: aplicativos já abertos usam o token antigo até renovarem. Em ambientes híbridos (AD local + nuvem), a senha é **sincronizada** entre o AD e o provedor de identidade, o que pode levar alguns minutos. Entender esses tempos evita diagnósticos errados e ajuda a orientar o usuário ("saia e entre de novo", "aguarde 5 minutos").',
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
                [
                  'Causas de falha de login',
                  'senha, bloqueio, expiração, conta desativada, MFA, rede, hora',
                ],
                ['Validar identidade', 'antes de qualquer alteração'],
                ['Bloqueio recorrente', 'investigar a origem'],
                ['MFA', 'algo que sabe, tem ou é'],
                ['Cache e tokens', 'mudanças demoram a refletir'],
                ['Senhas', 'nunca pedidas nem compartilhadas'],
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
                  'O que fazer antes de redefinir uma senha?',
                  'validar a identidade do solicitante pelo procedimento oficial',
                ],
                [
                  'Por que investigar bloqueios recorrentes?',
                  'a causa costuma ser uma credencial antiga em outro dispositivo ou serviço',
                ],
                [
                  'O que fazer com notificações de MFA não solicitadas?',
                  'não aprovar, trocar a senha e avisar a segurança',
                ],
                [
                  'A mudança de senha vale na hora em todos os aplicativos?',
                  'não, tokens e cache podem levar algum tempo para renovar',
                ],
                ['O suporte pode pedir a senha do usuário?', 'não'],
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
                'Próxima aula: **GPO e gerenciamento de dispositivos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
