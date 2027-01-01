import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ciberseguranca.m01.a05',
  resumo:
    'Higiene de segurança: atualizações, backup 3-2-1, menor privilégio, criptografia de disco, ransomware, backup offline e imutável, teste de restauração, resposta a incidentes NIST preparação detecção contenção erradicação recuperação lições aprendidas, LGPD, comunicação, evidências, checklist pessoal e de equipe.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O básico bem-feito vence o sofisticado mal-feito',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maioria dos incidentes explora **falhas conhecidas**, **senhas fracas**, **falta de backup** e **erro humano**. Por isso, antes de qualquer ferramenta cara, faça o **básico**: **atualize**, use **senhas únicas e MFA**, mantenha **backups 3-2-1 testados**, aplique o **menor privilégio**, **criptografe** discos e **tenha um plano** para reagir. Higiene reduz o risco, mas **não o elimina**: por isso a **resposta a incidentes** também faz parte.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Atualizações e hábitos são a **higiene diária**, que evita a maioria das doenças. O plano de resposta é a **brigada de incêndio**: ensaiada **antes**, para agir com calma quando o alarme tocar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Hábito', 'Protege contra'],
              linhas: [
                ['Atualizações', 'exploração de falhas conhecidas'],
                ['Senhas únicas e MFA', 'roubo e reutilização de credenciais'],
                ['Backup 3-2-1 testado', 'ransomware, falha de disco, erro humano'],
                ['Menor privilégio', 'estrago de uma conta invadida'],
                ['Criptografia de disco', 'perda ou roubo do equipamento'],
                ['Plano de resposta', 'caos e lentidão durante o incidente'],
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
          titulo: 'Backup 3-2-1 e ransomware',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A regra **3-2-1**: **3 cópias** dos dados, em **2 tipos de mídia** diferentes, com **1 cópia fora do local**. O **ransomware** **criptografa** os dados e exige resgate; cópias **conectadas** à rede podem ser criptografadas também. Por isso a melhor defesa é o **backup offline ou imutável** e, sobretudo, **restauração testada**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Avaliando a regra 3-2-1 (dados FICTÍCIOS)\ncopias = [\n    {"midia": "disco", "local": "dentro"},\n    {"midia": "nuvem", "local": "fora"},\n    {"midia": "disco", "local": "dentro"},\n]\nmidias = {c["midia"] for c in copias}\ntem_fora = any(c["local"] == "fora" for c in copias)\n\nok = len(copias) >= 3 and len(midias) >= 2 and tem_fora\nprint("Cópias:", len(copias), "| mídias:", len(midias), "| cópia fora:", tem_fora)\nprint("Regra 3-2-1 atendida" if ok else "Regra 3-2-1 NÃO atendida")',
              legenda:
                'A regra é simples de **verificar** e difícil de **manter** sem rotina. Acrescente: **uma cópia offline ou imutável** e **teste de restauração**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Pergunta de verificação'],
              linhas: [
                [
                  'Abrangência',
                  'o backup cobre tudo o que importa (bancos, arquivos, configurações)?',
                ],
                ['Frequência', 'quanto de trabalho se perde entre cópias (RPO)?'],
                ['Tempo de restauração', 'quanto demora voltar (RTO)?'],
                ['Isolamento', 'uma conta invadida consegue apagar as cópias?'],
                ['Teste', 'quando foi a última restauração de verdade?'],
                ['Criptografia', 'as cópias estão protegidas contra vazamento?'],
              ],
            },
          ],
        },
        {
          titulo: 'Resposta a incidentes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fase (NIST)', 'O que se faz'],
              linhas: [
                ['**Preparação**', 'plano, contatos, ferramentas, treinamento, backups'],
                ['**Detecção e análise**', 'confirmar, classificar, estimar o escopo e o impacto'],
                [
                  '**Contenção, erradicação e recuperação**',
                  'isolar, remover a causa, restaurar e validar',
                ],
                ['**Lições aprendidas**', 'registrar, corrigir a causa-raiz, ajustar o plano'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Conter primeiro, investigar depois**: desconectar da rede (sem desligar às pressas, para preservar evidências na memória) evita que o problema se espalhe.',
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
          titulo: 'Roteiro: computador suspeito de infecção',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Desconecte da rede', texto: 'Cabo e Wi-Fi. Não desligue às pressas.' },
                {
                  titulo: 'Avise a equipe de segurança',
                  texto: 'Quem, quando, o que foi visto; registre o horário.',
                },
                {
                  titulo: 'Preserve evidências',
                  texto: 'Fotos da tela, nome de arquivos, mensagens de resgate.',
                },
                {
                  titulo: 'Avalie o escopo',
                  texto: 'Outras máquinas ou compartilhamentos foram afetados?',
                },
                {
                  titulo: 'Erradique a causa',
                  texto: 'Remova a ameaça e corrija a falha (atualização, credencial).',
                },
                {
                  titulo: 'Restaure de backup limpo',
                  texto: 'Depois de validar que a causa foi eliminada.',
                },
                { titulo: 'Troque credenciais', texto: 'Senhas e tokens possivelmente expostos.' },
                {
                  titulo: 'Aprenda e comunique',
                  texto: 'Relatório, melhorias e, se houver dados pessoais, avaliação da LGPD.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Checklist pessoal e de equipe',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Feito?'],
              linhas: [
                ['Atualizações automáticas ligadas', '[ ]'],
                ['Gerenciador de senhas e MFA no e-mail, banco e redes', '[ ]'],
                ['Backup 3-2-1 com cópia offline e restauração testada', '[ ]'],
                ['Conta sem administrador no uso diário', '[ ]'],
                ['Disco criptografado e tela bloqueada', '[ ]'],
                ['Cuidado com Wi-Fi público (use VPN ou dados móveis)', '[ ]'],
                ['Contatos de emergência e plano de resposta impressos', '[ ]'],
                ['Treinamento e simulações periódicas', '[ ]'],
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
                'Em TI, a **higiene** é a maior parte do trabalho de segurança: **inventário**, **patches**, **contas**, **backups**, **monitoramento**. Quem mantém isso em dia **previne** a maioria dos incidentes e, quando um acontece, **reduz o tempo e o custo** da recuperação. É um excelente **ponto de partida** para carreiras em **infraestrutura** e **segurança**.',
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
              texto: '**Adiar atualizações** indefinidamente.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Backup que nunca foi testado.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Cópia no mesmo computador** ou **sempre conectada** à rede.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pagar o resgate** como primeira opção: não garante a devolução e incentiva novos ataques.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Limpar tudo antes de preservar evidências.**',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Esconder o incidente** por medo.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar conta administradora** para tarefas comuns.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Incidentes com dados pessoais** podem exigir **comunicação à ANPD e aos titulares** nos termos da **LGPD**. Acione o **encarregado (DPO)** e o **jurídico** o quanto antes; não decida isso sozinho.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma pequena empresa foi atingida por **ransomware**. Por ter **backup offline** testado, o caso foi resolvido em **um dia**: máquina **isolada**, **causa corrigida** (um **VPN desatualizado**), **restauração** e **troca de senhas**. Em uma empresa vizinha, **sem backup isolado**, o prejuízo foi de **semanas** e de **dados perdidos**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: gestão de vulnerabilidades e resiliência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **gestão de vulnerabilidades** é um **ciclo**: **inventariar** ativos, **varrer** em busca de falhas, **priorizar** (pela **gravidade CVSS**, pela **exploração ativa** e pela **criticidade do ativo**), **corrigir** (patches ou mitigações) e **verificar**. Listas como o **KEV** (vulnerabilidades exploradas) ajudam a priorizar. **Backups imutáveis** usam **WORM** ou **bloqueio de objetos**, e **cofres isolados** (*air gap*) reduzem o risco de exclusão por invasores. **EDR/XDR** detectam comportamentos anômalos nos dispositivos; **SIEM** centraliza **logs** para **correlação**; **SOAR** automatiza respostas. **Exercícios de mesa** e **simulações** validam o plano. Métricas úteis: **MTTD** (tempo para detectar) e **MTTR** (tempo para responder). **Segmentação de rede** limita a propagação lateral, e **contas privilegiadas** devem ter **MFA, registro de sessões e acesso temporário (just-in-time)**. **Continuidade de negócios** (RTO/RPO) conecta a segurança à **operação**. Normas como **ISO 27001**, **CIS Controls** e **NIST CSF** oferecem **listas de controles** por nível de maturidade. Para pequenas organizações, comece pelos **CIS Controls de grupo 1**.',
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
                ['Básico', 'atualizar, MFA, backup, menor privilégio, cifrar'],
                ['3-2-1', '3 cópias, 2 mídias, 1 fora do local'],
                ['Ransomware', 'backup offline ou imutável e restauração testada'],
                ['Resposta', 'preparar, detectar, conter, erradicar, recuperar, aprender'],
                ['Primeiro passo', 'conter (isolar da rede)'],
                ['LGPD', 'avisar DPO e jurídico'],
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
                  'O que diz a regra 3-2-1?',
                  'três cópias, em dois tipos de mídia, com uma fora do local',
                ],
                [
                  'Qual a primeira ação ao suspeitar de infecção?',
                  'desconectar o computador da rede e avisar a segurança',
                ],
                [
                  'Por que testar a restauração?',
                  'porque backup que nunca foi restaurado é apenas uma hipótese',
                ],
                [
                  'Por que não pagar o resgate como primeira opção?',
                  'porque não garante a devolução dos dados e incentiva novos ataques',
                ],
                [
                  'O que fazer depois de resolver um incidente?',
                  'registrar, corrigir a causa-raiz e melhorar o plano',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu **Fundamentos de Cibersegurança**: risco e tríade CIA, senhas e MFA, phishing, injeção de SQL e higiene com resposta a incidentes. O próximo passo da jornada é **Inteligência Artificial**.',
                'Revise a **lista de hábitos** e aplique-a às suas contas ainda hoje.',
                'Lembre-se: pratique segurança **apenas em ambientes próprios ou autorizados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
