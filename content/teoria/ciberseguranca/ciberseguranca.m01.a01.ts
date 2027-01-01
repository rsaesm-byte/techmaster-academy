import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ciberseguranca.m01.a01',
  resumo:
    'Tríade CIA e modelo de ameaças: confidencialidade, integridade, disponibilidade, ativos, ameaças, vulnerabilidades, risco, impacto, probabilidade, mitigar transferir aceitar evitar, defesa em profundidade, controles preventivos detectivos corretivos, classificação da informação, menor privilégio.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Segurança é raciocinar sobre risco',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Segurança da informação** não é uma lista de ferramentas: é um **jeito de pensar**. Primeiro se pergunta **o que vale proteger** (os **ativos**), **contra o quê** (as **ameaças**), **por onde** (as **vulnerabilidades**) e **quanto custaria** um incidente (o **impacto**). Só depois se escolhem as defesas, **proporcionais ao risco**. A base desse raciocínio é a **tríade CIA**: **Confidencialidade**, **Integridade** e **Disponibilidade**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em **proteger uma casa**: a **cortina fechada** é a confidencialidade (ninguém vê dentro), o **lacre na porta** é a integridade (você percebe se alguém mexeu) e **ter a chave e a luz funcionando** é a disponibilidade. Ladrões são **ameaças**; uma janela destrancada é a **vulnerabilidade**; o prejuízo do furto é o **impacto**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Pilar', 'Garante que...', 'Exemplos de defesa', 'Exemplo de ataque'],
              linhas: [
                [
                  '**Confidencialidade**',
                  'só quem deve, vê',
                  'criptografia, controle de acesso, MFA',
                  'vazamento de banco de clientes',
                ],
                [
                  '**Integridade**',
                  'dados não são alterados sem autorização',
                  'hashes, assinaturas, logs, controle de versão',
                  'adulterar o valor de uma fatura',
                ],
                [
                  '**Disponibilidade**',
                  'o sistema está acessível quando preciso',
                  'backup, redundância, monitoramento',
                  'negação de serviço, ransomware',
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
          titulo: 'Vocabulário do risco',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Termo', 'Significa', 'Exemplo'],
              linhas: [
                ['Ativo', 'o que tem valor', 'cadastro de clientes, servidor, reputação'],
                ['Ameaça', 'o que pode causar dano', 'invasor, erro humano, incêndio'],
                [
                  'Vulnerabilidade',
                  'fraqueza que pode ser explorada',
                  'senha fraca, software desatualizado',
                ],
                [
                  'Risco',
                  'chance de uma ameaça explorar uma vulnerabilidade × impacto',
                  'vazamento por senha de admin fraca',
                ],
                ['Controle', 'medida que reduz o risco', 'MFA, backup, treinamento'],
              ],
              legenda:
                'Sem **ativo valioso**, **ameaça real** e **vulnerabilidade explorável**, não há risco relevante. Cortar **qualquer** ponto reduz o risco.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Priorizando riscos (dados FICTÍCIOS): risco = probabilidade x impacto, de 1 a 5\nriscos = [\n    ("Senha de admin fraca",        4, 5),\n    ("Servidor sem atualização",    3, 4),\n    ("Queda de energia no rack",    2, 4),\n    ("Pen drive perdido sem cifra", 3, 3),\n]\nfor nome, prob, imp in sorted(riscos, key=lambda r: r[1] * r[2], reverse=True):\n    print(f"{prob * imp:>2}  {nome}")',
              legenda:
                'Uma **matriz simples de risco** já ajuda a decidir **por onde começar**. Os números são fictícios e subjetivos: o valor está na conversa que eles provocam.',
            },
          ],
        },
        {
          titulo: 'Tratar o risco: quatro caminhos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando faz sentido', 'Exemplo'],
              linhas: [
                [
                  '**Mitigar**',
                  'dá para reduzir a probabilidade ou o impacto',
                  'ativar MFA, aplicar atualizações',
                ],
                [
                  '**Transferir**',
                  'outra parte assume parte do dano',
                  'seguro cibernético, contratar nuvem com SLA',
                ],
                [
                  '**Aceitar**',
                  'o custo de tratar supera o dano e a chefia concorda',
                  'sistema de teste sem dados reais',
                ],
                [
                  '**Evitar**',
                  'a atividade não compensa o risco',
                  'não guardar dados que não precisa',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Quem decide aceitar um risco é o dono do negócio**, e não o analista. Registre a decisão: "aceitamos o risco X por Y meses, com revisão em Z".',
            },
          ],
        },
        {
          titulo: 'Tipos de controle',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Objetivo', 'Exemplo'],
              linhas: [
                ['Preventivo', 'impedir o incidente', 'MFA, firewall, permissões mínimas'],
                ['Detectivo', 'perceber rápido', 'logs, alertas, monitoramento'],
                ['Corretivo', 'reduzir o dano e recuperar', 'backup, plano de resposta'],
                ['Dissuasivo', 'desencorajar', 'avisos, auditoria visível'],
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
          titulo: 'Roteiro: analisar um sistema em 20 minutos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste os ativos',
                  texto: 'Dados de clientes, servidor, senhas, site, notebooks.',
                },
                {
                  titulo: 'Dê valor a cada um',
                  texto: 'O que acontece se vazar, for alterado ou ficar fora do ar?',
                },
                {
                  titulo: 'Imagine as ameaças',
                  texto: 'Atacante externo, erro de funcionário, falha de equipamento, desastre.',
                },
                {
                  titulo: 'Aponte as vulnerabilidades',
                  texto: 'Senhas fracas, sem backup, sem atualização, acesso excessivo.',
                },
                {
                  titulo: 'Relacione ao pilar da CIA',
                  texto: 'Cada ameaça atinge confidencialidade, integridade ou disponibilidade?',
                },
                { titulo: 'Estime probabilidade e impacto', texto: 'Escala simples de 1 a 5.' },
                {
                  titulo: 'Escolha os controles',
                  texto: 'Comece pelos de maior risco e menor custo.',
                },
                {
                  titulo: 'Registre e revise',
                  texto: 'Um risco tratado hoje pode reaparecer com uma mudança.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Loja virtual (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Análise FICTÍCIA de uma loja virtual\nAtivo ............ cadastro de clientes (nomes, e-mails, endereços)\nAmeaça ........... invasor quer revender os dados\nVulnerabilidade .. senha do painel admin fraca e sem segundo fator\nPilar atingido ... confidencialidade\nImpacto .......... alto (multa da LGPD, perda de confiança)\nControles ........ senha longa + MFA (preventivo), alerta de login novo (detectivo),\n                   plano de resposta e comunicação (corretivo)\nDecisão .......... mitigar; revisar em 90 dias',
              legenda:
                'Várias defesas juntas formam a **defesa em profundidade**: se uma falha, a próxima segura.',
            },
          ],
        },
        {
          titulo: 'Hábitos de quem pensa em segurança',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Hábito', 'Por quê'],
              linhas: [
                [
                  'Perguntar "o que pode dar errado?" antes de lançar',
                  'barato no início, caro depois',
                ],
                [
                  'Dar só o acesso necessário (menor privilégio)',
                  'limita o estrago de uma conta invadida',
                ],
                [
                  'Classificar a informação (pública, interna, confidencial)',
                  'define o nível de proteção',
                ],
                ['Não guardar o que não precisa', 'o que não existe não vaza'],
                ['Separar funções', 'ninguém faz e aprova sozinho uma operação crítica'],
                ['Treinar pessoas', 'o elo humano faz parte do sistema'],
                ['Testar a recuperação', 'backup que nunca foi restaurado é uma hipótese'],
                ['Documentar decisões de risco', 'rastreabilidade'],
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
                'Em **qualquer área de TI**, saber classificar um incidente pelo pilar atingido e propor controles proporcionais é o que transforma "a rede caiu" em "**disponibilidade** do sistema X, impacto Y, ação Z". Essa linguagem é a base de **auditorias**, **LGPD**, **ISO 27001** e de carreiras em **segurança**.',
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
              texto: '**Comprar ferramenta antes de entender o risco.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Focar só na confidencialidade** e esquecer a disponibilidade (backup, redundância) e a integridade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tratar tudo como crítico**: sem prioridade, nada é protegido direito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Segurança por obscuridade**: achar que "ninguém conhece meu sistema".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Uma camada só**: se ela falha, não sobra nada.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar o fator humano.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança total não existe.** O objetivo é **reduzir o risco a um nível aceitável**, com custo compatível. Quem promete "100% seguro" está vendendo ilusão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma clínica pequena investia em **antivírus caro**, mas guardava **backup no mesmo computador** do sistema. Um ransomware criptografou **tudo**, inclusive as cópias. A análise por CIA teria mostrado o óbvio: a **disponibilidade** dependia de **um ponto único**. Custo da correção: um **HD externo** guardado fora do local e um teste mensal de restauração.',
            },
          ],
        },
        {
          titulo: 'Por dentro: modelos de ameaça e defesa em profundidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos formais ajudam a **não esquecer ameaças**: o **STRIDE** classifica em **falsificação (Spoofing)**, **adulteração (Tampering)**, **repúdio (Repudiation)**, **vazamento de informação (Information disclosure)**, **negação de serviço (DoS)** e **elevação de privilégio**. Já o **DREAD** e matrizes qualitativas ajudam a **priorizar**. O **Zero Trust** parte do princípio de que **nenhuma rede é confiável por padrão**: cada acesso é **verificado** (identidade, dispositivo, contexto). A **defesa em profundidade** combina camadas: **física**, **rede**, **host**, **aplicação**, **dados** e **pessoas**. Além da **tríade CIA**, fala-se em **autenticidade** e **não repúdio** (provar quem fez o quê). **Regulações** como a **LGPD** exigem **medidas técnicas e administrativas** proporcionais ao risco dos dados pessoais e **comunicação de incidentes**. Normas como **ISO/IEC 27001** e o **NIST CSF** organizam esse trabalho em ciclos de **identificar, proteger, detectar, responder e recuperar**. Consulte as normas e a política da sua organização.',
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
                ['CIA', 'confidencialidade, integridade, disponibilidade'],
                ['Risco', 'ameaça × vulnerabilidade × impacto'],
                ['Tratamento', 'mitigar, transferir, aceitar, evitar'],
                ['Controles', 'preventivo, detectivo, corretivo'],
                ['Prioridade', 'proteja mais o que vale mais'],
                ['Camadas', 'defesa em profundidade'],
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
                ['Qual pilar um ataque que derruba o site atinge?', 'a disponibilidade'],
                [
                  'Qual a diferença entre ameaça e vulnerabilidade?',
                  'a ameaça é o que pode causar dano; a vulnerabilidade é a fraqueza explorada',
                ],
                [
                  'Quais as quatro formas de tratar um risco?',
                  'mitigar, transferir, aceitar ou evitar',
                ],
                [
                  'Por que usar várias camadas de defesa?',
                  'porque se uma falhar as outras ainda protegem',
                ],
                ['Quem deve aceitar um risco?', 'o dono do negócio, com registro da decisão'],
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
                'Próxima aula: **Senhas, hash, sal e autenticação multifator**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
