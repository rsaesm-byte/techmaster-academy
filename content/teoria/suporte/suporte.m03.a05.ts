import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m03.a05',
  resumo:
    'Acesso remoto e método para sistemas corporativos (ERP, SRP, GCA e similares): ferramentas de suporte remoto, consentimento, segurança, VPN, RDP, perfis de acesso, método para problemas de aplicações e escalonamento ao dono do sistema.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ver o problema onde ele acontece',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos chamados só se resolvem **vendo a tela do usuário**. As ferramentas de **acesso remoto** permitem que o analista se conecte à máquina (com **consentimento** e registro) para observar, coletar informações e corrigir. Já os **sistemas corporativos** (ERP, sistemas de pessoal, de compras, de gestão de contratos e outros) têm donos, regras de negócio, perfis de acesso e equipes de suporte próprias: o analista de suporte atua como a **ponte** entre o usuário e essas equipes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **visita técnica a distância**: você entra na casa (computador) com a **permissão do morador**, olha o problema, ajuda e sai, deixando registro. Para problemas na "instalação elétrica do prédio" (o sistema), chama o síndico (o dono do sistema).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Ferramenta/Técnica', 'Uso', 'Observação'],
              linhas: [
                [
                  'Ferramenta de suporte remoto da empresa',
                  'assumir ou espelhar a sessão do usuário, com consentimento',
                  'aprovada pela segurança; registra sessões',
                ],
                [
                  'RDP (Área de Trabalho Remota)',
                  'conectar a servidores e máquinas',
                  'exige permissão, rede ou VPN',
                ],
                [
                  'VPN',
                  'acesso à rede corporativa de fora',
                  'pode ser a causa de falhas de sistemas internos',
                ],
                [
                  'Assistência Rápida (Windows)',
                  'ajuda pontual, com código',
                  'verificar se é permitida',
                ],
                [
                  'Gerenciamento remoto (PowerShell, MMC, inventário)',
                  'ações administrativas sem interação',
                  'somente por pessoas autorizadas',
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
          titulo: 'Regras de ouro do acesso remoto',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Por quê'],
              linhas: [
                [
                  '**Consentimento** do usuário (e, se aplicável, do gestor)',
                  'privacidade e confiança',
                ],
                ['Identificar quem pediu e confirmar o chamado', 'evitar engenharia social'],
                ['Avisar o que será feito e por quanto tempo', 'transparência'],
                ['Usar **a ferramenta aprovada** e uma conta com o menor privilégio', 'segurança'],
                [
                  '**Não** olhar documentos, e-mails ou conversas fora do necessário',
                  'confidencialidade',
                ],
                ['Encerrar a sessão e **registrar** o que foi feito', 'rastreabilidade'],
                [
                  'Nunca digitar senha do usuário (ele digita)',
                  'ninguém deve conhecer senhas alheias',
                ],
              ],
              legenda:
                'Ligações "do suporte" pedindo para instalar acesso remoto são um golpe comum: a regra é **o usuário nunca instala nada a pedido de um contato inesperado**.',
            },
          ],
        },
        {
          titulo: 'Perfis de acesso e donos de sistema',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Sistemas corporativos controlam o que cada pessoa faz por **perfis** (papéis): consultar, lançar, aprovar, administrar. Quem **concede** o perfil é o **gestor do sistema** (ou a área dona), geralmente após **aprovação do chefe imediato**, pelo fluxo de requisição. O suporte **não** concede acessos por conta própria, mas orienta o usuário sobre o procedimento e acompanha.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de problema', 'Quem resolve normalmente'],
              linhas: [
                ['Não consigo logar no computador/VPN', 'suporte de TI (identidade e rede)'],
                ['Sistema abre, mas falta uma opção/menu', 'perfil de acesso: gestor do sistema'],
                [
                  'Erro de dados ou regra de negócio ("não permite lançar")',
                  'área dona do sistema / suporte funcional',
                ],
                ['Sistema lento/fora do ar para todos', 'infraestrutura / suporte da aplicação'],
                ['Erro de impressão/relatório no sistema', 'suporte da aplicação + impressão'],
                ['Atualização/novo recurso', 'equipe de sistemas (mudança)'],
              ],
            },
          ],
        },
        {
          titulo: 'Método para chamados de sistemas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Descreva o sistema e o caminho',
                  texto: 'Nome do sistema, ambiente, menu/tela, a ação feita.',
                },
                {
                  titulo: 'Capture o erro exato',
                  texto: 'Captura de tela e texto (sem dados sensíveis).',
                },
                {
                  titulo: 'Teste o que é da TI',
                  texto: 'Rede, VPN, navegador/cliente, certificado, hora, conta.',
                },
                { titulo: 'Delimite', texto: 'Outros usuários? Outro computador? Outro horário?' },
                {
                  titulo: 'Cheque avisos e janelas',
                  texto: 'Manutenção, paradas programadas, comunicados.',
                },
                {
                  titulo: 'Escale ao grupo do sistema',
                  texto:
                    'Com todas as evidências, o dado de teste (se houver) e o impacto no negócio.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Evitando manipular dados de produção',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Corrigir dados de negócio (valores, aprovações, cadastros) **não é função do suporte de infraestrutura**. Mesmo que seja tecnicamente possível, só quem tem a responsabilidade e a autorização deve fazê-lo, com registro e aprovação.',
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
          titulo: 'Sessão de acesso remoto bem conduzida',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Combine o horário',
                  texto: 'O usuário deve estar disponível; salve trabalhos abertos.',
                },
                {
                  titulo: 'Confirme a identidade',
                  texto: 'Ligue ou use o canal oficial; confira se o chamado é dele.',
                },
                {
                  titulo: 'Explique e peça consentimento',
                  texto: '"Vou acessar sua tela para verificar o erro; levará uns 10 minutos."',
                },
                {
                  titulo: 'Conecte pela ferramenta aprovada',
                  texto: 'Sem copiar arquivos para locais compartilhados.',
                },
                {
                  titulo: 'Trabalhe de forma visível',
                  texto: 'Narre o que faz; evite abrir o que não é necessário.',
                },
                {
                  titulo: 'Finalize e remova tudo',
                  texto: 'Feche a sessão e limpe arquivos temporários.',
                },
                {
                  titulo: 'Registre',
                  texto: 'O que foi visto, feito e orientado; duração e ferramentas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de escalonamento a um sistema corporativo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sistema: Gestão de Compras (nome fictício) - ambiente de produção\nUsuária: Maria (matrícula fictícia 12345), Compras, Unidade Sul\nProblema: ao salvar o pedido, aparece "Perfil sem permissão para a operação \'Aprovar\'" (captura anexa)\nVerificações de TI: login e VPN ok; mesmo erro em outro computador; colega do mesmo cargo aprova normalmente\nHipótese: perfil de aprovação não atribuído à Maria após a mudança de cargo (dia 10/12)\nPedido: avaliação e ajuste do perfil pelo gestor do sistema, com aprovação da chefia (anexo)\nImpacto: 8 pedidos parados; prazo de fornecedor amanhã às 10h',
              legenda:
                'Todo o conteúdo é fictício. O formato mostra o que o dono do sistema precisa: **contexto, evidências, hipótese e impacto**.',
            },
          ],
        },
        {
          titulo: 'Quando o problema é a conexão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Teste', 'O que revela'],
              linhas: [
                [
                  'Acessar o sistema por outra rede (cabo, Wi-Fi, VPN)',
                  'problema de rede do usuário',
                ],
                ['Acessar outro sistema interno', 'se só um sistema falha, o problema é dele'],
                ['`nslookup` do nome do sistema', 'DNS correto?'],
                [
                  'Teste de porta (`Test-NetConnection -Port`)',
                  'a porta do serviço está acessível?',
                ],
                ['Outro navegador/perfil', 'extensões, cache, certificado, política do navegador'],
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
                'Em empresas com muitos sistemas, o atendimento de qualidade combina **domínio técnico** (rede, identidade, dispositivos) com **visão de processo** (o que o usuário tenta fazer e por que importa). Quem ganha a confiança dos donos de sistema, trazendo chamados bem descritos e filtrados, vira referência, e pode crescer para funções de analista de sistemas, de integração ou de infraestrutura.',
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
                '**Acessar sem consentimento** ou fora do chamado: viola a privacidade e a política.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pedir ou digitar a senha do usuário.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar ferramentas não homologadas** (aplicativos gratuitos de acesso remoto): risco de segurança.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Conceder perfil de acesso sem aprovação** ("só dessa vez").',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Corrigir dados de negócio** sem autorização do dono do sistema.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Escalar sem evidências** ("o sistema não funciona"): o dono do sistema devolve.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de encerrar a sessão ou de remover arquivos** deixados na máquina.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Engenharia social:** nunca inicie acesso remoto a pedido de um contato inesperado, e oriente os usuários a não aceitá-lo.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário relatava que "o sistema de compras não deixava aprovar". O suporte tentou reinstalar o cliente e limpar o cache, sem efeito. Ao comparar com um colega do mesmo cargo, ficou claro que era **perfil de acesso**, e não problema técnico. Em vez de insistir, o analista abriu a requisição ao gestor do sistema, com o contexto completo, e o ajuste saiu no mesmo dia. **Saber quando o problema não é da TI** economiza horas e evita ações arriscadas.',
            },
          ],
        },
        {
          titulo: 'Por dentro: sessão remota, UAC e privilégios',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas de acesso remoto operam em dois modos: **espelhamento** (você vê e controla a mesma sessão do usuário) e **sessão independente** (você entra com sua própria conta). No espelhamento, janelas de elevação de privilégio (**UAC**) rodam em um desktop seguro que algumas ferramentas não conseguem controlar sem um serviço instalado com privilégios; por isso é comum que a ferramenta corporativa tenha um **agente** instalado no computador. Esse agente é um alvo para atacantes, então suas atualizações, permissões e registros de auditoria são tratados com rigor. A regra de ouro permanece: acessar **somente** o necessário, pelo tempo necessário, com **registro** de tudo.',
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
                ['Acesso remoto', 'consentimento, ferramenta aprovada, registro'],
                ['Senhas', 'nunca pedidas ou digitadas pelo suporte'],
                ['Perfis de acesso', 'concedidos pelo gestor do sistema'],
                ['Método', 'sistema, erro, testes de TI, delimitação, escalonamento'],
                ['Dados de negócio', 'não são corrigidos pelo suporte'],
                ['Engenharia social', 'não aceitar acesso a pedido inesperado'],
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
                  'O que é indispensável antes de um acesso remoto?',
                  'consentimento do usuário e confirmação do chamado',
                ],
                [
                  'Quem concede um perfil de acesso a um sistema?',
                  'o gestor do sistema, após aprovação da chefia',
                ],
                [
                  'Que evidências incluir no escalonamento?',
                  'sistema, caminho, erro, testes de TI, delimitação e impacto',
                ],
                [
                  'O suporte pode corrigir dados de negócio?',
                  'não, é responsabilidade do dono do sistema',
                ],
                [
                  'Como reconhecer um golpe de falso suporte?',
                  'contato inesperado pedindo para instalar acesso remoto',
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
                'Próxima aula: **Impressão e periféricos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
