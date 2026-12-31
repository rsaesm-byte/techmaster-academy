import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m04.a04',
  resumo:
    'Segurança no atendimento: phishing e engenharia social, validação de identidade, privilégio mínimo, senhas, incidentes de segurança, LGPD, dados pessoais e sensíveis, registro, descarte, ética e comunicação de incidentes.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O suporte é um alvo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem trabalha no suporte tem **acessos e confiança**: redefine senhas, instala programas, entra em máquinas, vê dados. Por isso é um **alvo preferido** de golpistas: é mais fácil enganar uma pessoa do que quebrar um sistema. A **engenharia social** (convencer alguém a fazer algo que não deveria) é a técnica mais comum. Ao mesmo tempo, o suporte vê dados pessoais constantemente, e a **LGPD** (Lei Geral de Proteção de Dados) estabelece regras sobre como tratá-los.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O suporte é o **porteiro do prédio**: conhece todos, tem as chaves e é muito solicitado. Um bom porteiro é **simpático e firme**: confere quem entra, mesmo que a pessoa diga que está com pressa ou que é o "dono".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica do golpista', 'Como se apresenta', 'Defesa'],
              linhas: [
                [
                  'Falsa urgência',
                  '"é para o diretor, agora!"',
                  'o procedimento vale para todos; confirme por canal oficial',
                ],
                [
                  'Falsa autoridade',
                  '"sou da segurança/TI/auditoria"',
                  'confirmar a identidade e o chamado',
                ],
                [
                  'Pretexto',
                  'histórias plausíveis ("perdi o celular, mude meu MFA")',
                  'validação forte, aprovação do gestor',
                ],
                ['Phishing', 'e-mail/mensagem com link ou anexo', 'não clicar; reportar'],
                [
                  'Vishing (voz) / Smishing (SMS)',
                  'ligações e mensagens falsas',
                  'não passar códigos nem senhas',
                ],
                ['Isca física', 'pen drive "esquecido"', 'não conectar; entregar à segurança'],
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
          titulo: 'Reconhecendo phishing',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sinal', 'Exemplo'],
              linhas: [
                [
                  'Remetente estranho ou domínio parecido',
                  '`suporte@empresa-ti.co` em vez de `@empresa.com.br`',
                ],
                ['Urgência ou ameaça', '"sua conta será bloqueada em 2 horas"'],
                ['Link que não corresponde ao texto', 'passando o mouse, o endereço é outro'],
                ['Pedido de senha, código ou dados', 'nenhum suporte legítimo pede senhas'],
                ['Anexo inesperado', '`.zip`, `.html`, `.docm`, `.iso`'],
                ['Erros e estilo diferente do habitual', 'tradução ruim, saudação genérica'],
                ['Oferta boa demais', 'prêmios, reembolsos'],
              ],
              legenda:
                'Em dúvida, **não clique**: reporte pelo canal oficial (botão de reporte ou e-mail da segurança).',
            },
          ],
        },
        {
          titulo: 'Princípios de segurança no atendimento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Aplicação'],
              linhas: [
                [
                  'Privilégio mínimo',
                  'usar a menor permissão necessária; contas de admin separadas',
                ],
                ['Validação de identidade', 'antes de senhas, MFA, acessos e informações'],
                ['Segregação de funções', 'quem pede não aprova; quem aprova não executa sozinho'],
                ['Registro e rastreabilidade', 'tudo no chamado; sem "favores" fora do sistema'],
                ['Necessidade de saber', 'só acessar dados necessários para o atendimento'],
                ['Defesa em profundidade', 'várias camadas: MFA, antivírus, política, treinamento'],
              ],
            },
          ],
        },
        {
          titulo: 'LGPD no dia a dia do suporte',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado'],
              linhas: [
                [
                  'Dado pessoal',
                  'informação que identifica ou pode identificar uma pessoa (nome, CPF, e-mail, telefone, localização)',
                ],
                [
                  'Dado pessoal sensível',
                  'saúde, origem racial, religião, opinião política, biometria, vida sexual, filiação sindical',
                ],
                ['Titular', 'a pessoa a quem os dados se referem'],
                [
                  'Controlador / Operador',
                  'quem decide o tratamento / quem trata em nome do controlador',
                ],
                [
                  'Bases legais',
                  'execução de contrato, obrigação legal, consentimento, legítimo interesse, entre outras',
                ],
                [
                  'Princípios',
                  'finalidade, necessidade, adequação, segurança, transparência, prevenção',
                ],
                [
                  'Incidente de segurança',
                  'vazamento, acesso indevido, perda de dados pessoais: exige comunicação interna imediata',
                ],
              ],
              legenda:
                'A empresa tem um **encarregado (DPO)** e procedimentos. O suporte aplica na prática: coletar o mínimo, proteger e comunicar.',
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
          titulo: 'Recebi um e-mail suspeito: roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Não clique, não responda, não abra anexos',
                  texto: 'O primeiro impulso certo é parar.',
                },
                {
                  titulo: 'Observe sem interagir',
                  texto: 'Remetente real, domínio, link (sem clicar), anexos.',
                },
                {
                  titulo: 'Reporte pelo canal oficial',
                  texto: 'Botão de reporte ou e-mail da segurança, encaminhando como anexo.',
                },
                {
                  titulo: 'Se já clicou ou digitou algo',
                  texto:
                    'Avise **imediatamente**; troque a senha; a segurança avaliará o dispositivo.',
                },
                {
                  titulo: 'Oriente colegas',
                  texto: 'Se vários receberam, informe a equipe de segurança para ação em massa.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Cuidados com dados no chamado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Não faça', 'Faça'],
              linhas: [
                [
                  'Pedir ou registrar senhas, tokens, códigos de MFA',
                  'peça que o usuário digite/aprove, sem informar a você',
                ],
                [
                  'Anexar documentos pessoais desnecessários',
                  'solicite apenas o essencial; indique o canal seguro',
                ],
                [
                  'Compartilhar capturas de tela com dados de terceiros',
                  'cobrir ou recortar o que não é necessário',
                ],
                [
                  'Conversar sobre o caso em canais abertos',
                  'usar o sistema de chamados e canais oficiais',
                ],
                [
                  'Guardar cópias em pen drive ou e-mail pessoal',
                  'manter nos sistemas autorizados',
                ],
                [
                  'Acessar a caixa de e-mail ou arquivos de alguém "por curiosidade"',
                  'somente com chamado, justificativa e registro',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Incidente de segurança: o que o suporte faz',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Reconheça os sinais',
                  texto:
                    'Contas acessadas fora do horário, arquivos criptografados, mensagens estranhas, vários usuários com o mesmo sintoma.',
                },
                {
                  titulo: 'Contenha sem destruir evidências',
                  texto:
                    'Desconecte da rede (cabo/Wi-Fi) conforme o procedimento; **não** desligue nem formate sem orientação.',
                },
                {
                  titulo: 'Comunique imediatamente',
                  texto: 'Canal de incidentes da empresa; não espere "ter certeza".',
                },
                {
                  titulo: 'Registre fatos e horários',
                  texto: 'O que viu, o que fez, quem foi avisado.',
                },
                {
                  titulo: 'Colabore com a investigação',
                  texto: 'Siga as instruções da equipe de segurança.',
                },
                {
                  titulo: 'Aprenda',
                  texto: 'Contribua para a base de conhecimento e para melhorias.',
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
                'Segurança e privacidade deixaram de ser "assunto de especialistas": estão no dia a dia de **todo** atendimento. Quem demonstra postura segura (valida, registra, comunica, protege dados) conquista a **confiança** da empresa e abre caminho para áreas como segurança da informação, governança e conformidade. Em muitas empresas, falhas de procedimento no suporte estão entre as **principais portas de entrada** de incidentes.',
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
                '**"Só dessa vez":** abrir exceções por pressão do cargo ou de colegas é a falha mais explorada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Compartilhar senha** por chat, e-mail ou telefone, sem canal seguro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esconder um erro** ("cliquei sem querer") com medo de punição: o atraso agrava o incidente. Uma cultura saudável premia o aviso rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Instalar ferramentas não homologadas** de acesso remoto ou de "limpeza".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acessar dados sem necessidade** (curiosidade, favores a conhecidos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Descartar equipamento sem apagar** de forma segura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Fotografar telas com dados** e enviar por aplicativos pessoais.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Confidencialidade e ética:** informações vistas no atendimento (salários, conversas, documentos) permanecem em sigilo, mesmo após o término do chamado e do vínculo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma pessoa ligou dizendo ser "da diretoria", com urgência, e pediu para redefinir a senha de um executivo e informar a nova por telefone. O analista **seguiu o procedimento**: negou, abriu o chamado e ligou para o número cadastrado do executivo. Era uma tentativa de golpe. O executivo agradeceu, e o caso virou treinamento para a equipe. A **firmeza educada** protegeu a empresa, e um registro bem feito permitiu à segurança identificar o número usado.',
            },
          ],
        },
        {
          titulo: 'Por dentro: cadeia de ataque e dados como ativo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ataques costumam seguir uma **cadeia**: reconhecimento (coleta de informações públicas sobre a empresa e as pessoas), **acesso inicial** (phishing, credenciais vazadas), **movimento lateral** (usar contas e máquinas para chegar a outras), **elevação de privilégio** e **ação final** (roubo de dados, ransomware). O suporte pode interromper essa cadeia nos primeiros elos: ao validar identidades, ao reconhecer e reportar mensagens suspeitas, ao proteger credenciais e ao manter sistemas atualizados. Pela ótica da LGPD, os dados pessoais têm **valor e responsabilidade**: a empresa pode ser responsabilizada por vazamentos, e a **minimização** (coletar e guardar o mínimo) reduz o risco de forma mais eficaz que qualquer ferramenta.',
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
                ['Engenharia social', 'o alvo é a pessoa; defesa é o procedimento'],
                ['Phishing', 'não clicar, reportar'],
                ['Privilégio mínimo', 'e segregação de funções'],
                ['LGPD', 'dados pessoais e sensíveis; minimizar e proteger'],
                ['Incidente', 'conter, comunicar já, registrar'],
                ['Ética', 'sigilo e necessidade de saber'],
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
                  'O que é engenharia social?',
                  'manipular pessoas para obter acessos ou informações',
                ],
                [
                  'O que fazer ao receber phishing?',
                  'não clicar nem responder e reportar pelo canal oficial',
                ],
                ['O suporte pode registrar senhas no chamado?', 'não'],
                [
                  'O que fazer ao suspeitar de incidente?',
                  'conter, comunicar imediatamente e registrar fatos',
                ],
                [
                  'O que são dados sensíveis na LGPD?',
                  'dados como saúde, biometria, religião, origem racial e opinião política',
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
                'Próxima aula: **Projeto final: casebook de cenários e indicadores**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
