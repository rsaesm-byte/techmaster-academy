import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m04.a04',
  resumo:
    'Resposta a incidentes de segurança: ciclo NIST preparação, detecção e análise, contenção erradicação recuperação, pós-incidente, ransomware, conta comprometida, phishing, vazamento de dados, isolamento, evidências, cadeia de custódia, comunicação, LGPD, playbooks, lições aprendidas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando o incidente é um ataque',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **incidente de segurança** é um evento que compromete (ou ameaça) a **confidencialidade, integridade ou disponibilidade** da informação: **ransomware**, **conta comprometida**, **phishing**, **vazamento de dados**, **malware**. A resposta segue um **ciclo** (do **NIST**): **Preparação → Detecção e análise → Contenção, erradicação e recuperação → Atividade pós-incidente**. O segredo é **ter treinado antes**: em crises, ninguém improvisa bem.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **plano de evacuação de um prédio**. Você **ensaia** (simulados), sabe **quem coordena**, **quais saídas usar** e **onde se reunir**. Quando o alarme toca, **ninguém discute o que fazer**: executa o plano, **ajuda os outros** e **só volta quando liberado**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Fase', 'Objetivo', 'Exemplos de atividades'],
              linhas: [
                [
                  'Preparação',
                  'estar pronto',
                  'política, playbooks, contatos, backups imutáveis, treinamentos, ferramentas',
                ],
                [
                  'Detecção e análise',
                  'saber que ocorreu e o escopo',
                  'alertas, triagem, classificação, coleta de evidências',
                ],
                [
                  'Contenção',
                  'parar a propagação',
                  'isolar máquina, bloquear conta, segmentar rede',
                ],
                [
                  'Erradicação',
                  'remover a causa',
                  'eliminar malware, corrigir vulnerabilidade, trocar credenciais',
                ],
                ['Recuperação', 'voltar à operação', 'restaurar de backup íntegro, monitorar'],
                [
                  'Pós-incidente',
                  'aprender',
                  'revisão, melhorias, relatórios e comunicações obrigatórias',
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
          titulo: 'Cenário 1: ransomware',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Fase', 'O que fazer (visão de suporte)', 'O que evitar'],
              linhas: [
                [
                  'Sinais',
                  'arquivos renomeados/criptografados, nota de resgate, lentidão súbita',
                  'ignorar ou "tentar abrir para ver"',
                ],
                [
                  'Contenção',
                  '**isolar da rede** (cabo/Wi-Fi) e avisar o SOC imediatamente',
                  'desligar sem orientação (a memória pode guardar evidências) ou continuar usando',
                ],
                [
                  'Análise',
                  'identificar escopo: quantas máquinas e compartilhamentos',
                  'apagar arquivos ou logs',
                ],
                [
                  'Erradicação e recuperação',
                  '**restaurar de backup íntegro** após erradicar; trocar credenciais',
                  'pagar ou negociar por conta própria; restaurar em ambiente ainda infectado',
                ],
                [
                  'Pós',
                  'revisão e melhorias (segmentação, backups imutáveis, EDR)',
                  'voltar à rotina sem tratar a causa',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Decisões como **pagar ou não o resgate**, **acionar autoridades** e **comunicar clientes** são da **liderança e do jurídico**, com o time de resposta. O suporte **contém, preserva e escala**.',
            },
          ],
        },
        {
          titulo: 'Cenário 2: conta comprometida',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Sinais:** logons incomuns, **regras de e-mail** criadas sem o usuário saber, **pedidos de MFA inesperados**, mensagens enviadas que a pessoa não escreveu. **Ação:** **redefinir a senha**, **revogar sessões e tokens**, **revisar e remover regras de caixa de correio e métodos de MFA desconhecidos**, verificar **acessos e atividade recentes**, procurar **movimentação lateral**, e orientar o usuário. Se for conta **privilegiada**, **elevar a gravidade**.',
            },
          ],
        },
        {
          titulo: 'Cenário 3: phishing e cenário 4: vazamento',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Passos principais'],
              linhas: [
                [
                  'Usuário relatou e-mail suspeito (sem clicar)',
                  'guardar evidências (cabeçalhos/anexo original), **remover das caixas** por ferramenta da empresa, **bloquear** remetente/URL, informar o SOC',
                ],
                [
                  'Usuário clicou ou digitou credenciais',
                  'tratar como **conta comprometida** e verificar a máquina; **trocar senha, revogar sessões**',
                ],
                [
                  'Anexo executado',
                  '**isolar** o dispositivo, acionar EDR e o SOC; não tentar "limpar" sozinho',
                ],
                [
                  'Suspeita de vazamento de dados',
                  '**preservar evidências**, acionar segurança e o jurídico/DPO; **prazos e obrigações da LGPD** ficam com o encarregado e a liderança',
                ],
              ],
            },
            {
              tipo: 'texto',
              texto:
                'A **LGPD** exige tratamento e, em certos casos, **comunicação** à autoridade e aos titulares em **prazos e condições** que o **encarregado (DPO)** e o **jurídico** avaliam. O suporte **não decide** isso, mas precisa **escalar sem demora** e **preservar os fatos**.',
            },
          ],
        },
        {
          titulo: 'Evidências e cadeia de custódia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Evidências** (logs, imagens de disco, dumps de memória, e-mails originais) podem ser necessárias para **investigação, seguro e processos legais**. A **cadeia de custódia** registra **quem coletou, quando, como e onde ficou armazenada**, garantindo **integridade** (por exemplo, com **hashes**). Regras práticas: **não altere** o que não precisa, **anote tudo**, **use ferramentas aprovadas** e **entregue a quem conduz a investigação**.',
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
          titulo: 'Roteiro: você suspeita de ransomware em uma máquina',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Mantenha a calma e não mexa à toa',
                  texto: 'Não tente abrir arquivos, apagar nem "limpar".',
                },
                {
                  titulo: 'Isole da rede',
                  texto: 'Desconectar cabo/Wi-Fi, ou isolar pelo EDR se autorizado.',
                },
                {
                  titulo: 'Não desligue sem orientação',
                  texto: 'Pode haver evidências na memória; siga o playbook.',
                },
                {
                  titulo: 'Acione o SOC/resposta a incidentes',
                  texto: 'Telefone e canal oficial, com os fatos.',
                },
                {
                  titulo: 'Anote o que viu',
                  texto: 'Horário, máquina, usuário, mensagens, arquivos afetados.',
                },
                {
                  titulo: 'Ajude a delimitar o escopo',
                  texto: 'Outras máquinas com sinais? Compartilhamentos afetados?',
                },
                {
                  titulo: 'Prepare a recuperação',
                  texto: 'Identifique backups íntegros; aguarde a liberação para restaurar.',
                },
                { titulo: 'Participe da revisão', texto: 'Lições e melhorias concretas.' },
              ],
            },
          ],
        },
        {
          titulo: 'Modelo de registro de um incidente de segurança',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'REGISTRO DE INCIDENTE DE SEGURANÇA (FICTÍCIO)\n  ID ............ SEC-2027-0042\n  Detectado em .. 10/01/2027 08:12 (alerta do EDR + chamado do usuário)\n  Tipo .......... Suspeita de ransomware (1 estação)\n  Gravidade ..... Alta (pode afetar compartilhamentos)\n  Ações ......... 08:15 isolada pelo EDR | 08:20 SOC notificado | 08:35 compartilhamentos verificados\n  Evidências .... nota de resgate (captura), lista de processos, logs do EDR (hash registrado)\n  Escopo ........ 1 estação; 3 pastas de rede com arquivos alterados\n  Recuperação ... restaurar pastas do backup de ontem (validado); reinstalar a estação (imagem limpa)\n  Comunicação ... gestor da área, SOC, DPO (avaliação LGPD)\n  Lições ........ reforçar bloqueio de macros, treinamento de phishing, segmentar compartilhamentos',
              legenda: 'Use **linguagem objetiva**, com horários e fatos. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de preparação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Playbooks por tipo de incidente', 'resposta rápida e consistente'],
                ['Contatos e escalonamento atualizados', 'saber quem acionar'],
                ['Backups imutáveis testados', 'recuperação sem pagar resgate'],
                ['Segmentação de rede e privilégio mínimo', 'conter a propagação'],
                ['EDR e SIEM com cobertura ampla', 'detectar cedo'],
                ['Simulados e exercícios de mesa', 'o time ensaia'],
                ['Treinamento contra phishing', 'reduz a porta de entrada'],
                [
                  'Procedimento de comunicação (interna e externa)',
                  'controlar a narrativa e cumprir obrigações',
                ],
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
                'Em um ataque real, o **suporte é a linha de frente**: é quem recebe a ligação, vê a tela e **decide nos primeiros minutos** se **isola, preserva e escala** ou **improvisa**. Quem domina o **playbook** protege a empresa e **ganha confiança** para atuar em **segurança (SOC/IR)**, uma das áreas de maior demanda.',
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
              texto: '**Tentar "resolver sozinho" sem acionar o SOC.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reiniciar, formatar ou reinstalar antes de coletar evidências.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Restaurar sem erradicar** a causa: reinfecta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não trocar credenciais** após o comprometimento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comunicar em canais comprometidos** (e-mail de uma conta invadida) para tratar o incidente.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Culpar o usuário** que relatou: desestimula novos relatos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esconder o incidente** por medo de represálias.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Velocidade e discrição.** Relatar cedo é sempre melhor do que relatar perfeito. Quem **reporta rápido** ajuda a **conter o dano**; quem esconde agrava. Siga o canal oficial e **não comente o incidente** fora de quem precisa saber.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um usuário abriu um anexo e viu a tela estranha. Em vez de desligar, ligou ao suporte. O analista **instruiu a desconectar o cabo**, **abriu o chamado de segurança** e **acionou o SOC**, que **isolou a máquina pelo EDR** e verificou o escopo: **só uma estação**, sem propagação. A equipe **reinstalou o equipamento**, **trocou credenciais** e **treinou a área**. Por ter **agido em minutos**, o incidente foi **pequeno**. O que define a gravidade muitas vezes é **a rapidez da primeira resposta**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a anatomia de um ataque e a resposta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ataques costumam seguir uma **cadeia**: **acesso inicial** (phishing, credenciais vazadas, vulnerabilidade exposta), **execução**, **persistência**, **escalonamento de privilégio**, **movimento lateral**, **coleta/exfiltração** e **impacto** (criptografia). O **ransomware moderno** faz **dupla extorsão**: **rouba dados** antes de criptografar. A resposta busca **interromper a cadeia** o mais cedo possível. **Indicadores de comprometimento (IoCs)** (hashes, IPs, domínios) ajudam a **varrer** o ambiente; **caça a ameaças** busca sinais sem alerta. **Análise forense** examina **discos, memória, logs e tráfego**. A **contenção** pode ser **de curto prazo** (isolar) e **de longo prazo** (segmentar, reconstruir). **Recuperação** segura considera **reconstruir sistemas a partir de imagens limpas**, **redefinir credenciais (incluindo o KRBTGT em casos graves de AD)** e **monitorar** reincidência. **Exercícios de mesa** (*tabletop*) testam decisões e comunicação sem risco. **Frameworks** como **NIST SP 800-61** e **MITRE ATT&CK** organizam processos e detecções. A **LGPD** e outras normas definem obrigações de **notificação**. Use a documentação e os procedimentos oficiais da sua organização.',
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
                  'Ciclo NIST',
                  'preparação → detecção/análise → contenção/erradicação/recuperação → pós-incidente',
                ],
                [
                  'Ransomware',
                  'isolar, não desligar sem orientação, acionar o SOC, restaurar de backup íntegro',
                ],
                ['Conta comprometida', 'resetar senha, revogar sessões, revisar MFA e regras'],
                ['Phishing', 'preservar, remover, bloquear, tratar cliques'],
                ['Evidências', 'preservar e registrar a cadeia de custódia'],
                ['LGPD', 'escalar ao DPO/jurídico sem demora'],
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
                  'Quais as fases do ciclo de resposta do NIST?',
                  'preparação, detecção e análise, contenção, erradicação e recuperação e pós-incidente',
                ],
                [
                  'Qual a primeira ação do suporte diante de suspeita de ransomware?',
                  'isolar a máquina da rede e acionar o SOC, sem apagar nem desligar sem orientação',
                ],
                [
                  'Por que não restaurar antes de erradicar a causa?',
                  'porque o sistema pode ser reinfectado',
                ],
                [
                  'O que é cadeia de custódia?',
                  'o registro de quem coletou, quando, como e onde guardou as evidências, garantindo integridade',
                ],
                [
                  'Por que relatar cedo é importante?',
                  'porque reduz o dano ao permitir conter o incidente mais rápido',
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
                'Próxima aula: **Projeto final: plano de continuidade, a queda do ERP**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
