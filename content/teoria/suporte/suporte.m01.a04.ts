import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m01.a04',
  resumo:
    'Comunicação no suporte: escuta ativa, linguagem clara, empatia, gestão de expectativas, lidar com usuários irritados, registro de chamados, artigos de base de conhecimento, modelos de resposta e feedback.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Suporte é técnica e pessoas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Dois analistas com o mesmo conhecimento técnico podem ter resultados muito diferentes: aquele que **comunica bem** obtém informações melhores, resolve mais rápido, gera menos retrabalho e deixa o usuário confiante. Comunicação no suporte tem três frentes: **com o usuário** (clareza e empatia), **com a equipe** (registro e escalonamento) e **com a organização** (base de conhecimento e indicadores).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a diferença entre um **guia de turismo** e um **mapa**: ambos levam ao destino, mas o guia explica, tranquiliza e adapta a rota à pessoa. Um bom atendimento resolve o problema e deixa a pessoa sabendo o que aconteceu.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Princípio', 'Na prática'],
              linhas: [
                [
                  'Escute primeiro',
                  'deixe a pessoa explicar; repita com suas palavras para confirmar',
                ],
                ['Seja claro', 'frases curtas, sem siglas desnecessárias'],
                [
                  'Mostre empatia',
                  'reconheça o impacto: "entendo que isso atrapalha seu fechamento"',
                ],
                [
                  'Gerencie expectativas',
                  'diga o que vai fazer, quanto tempo e o que precisa dela',
                ],
                ['Dê previsibilidade', 'avise as mudanças de prazo antes do vencimento'],
                ['Feche o ciclo', 'confirme a solução e oriente como evitar'],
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
          titulo: 'Linguagem para cada público',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Em vez de...', 'Prefira...'],
              linhas: [
                [
                  '"Seu perfil está corrompido e o cache do Outlook falhou."',
                  '"A cópia local do seu e-mail apresentou um erro; vou recriá-la, e seus e-mails continuam seguros no servidor."',
                ],
                [
                  '"Abre um chamado."',
                  '"Vou registrar este pedido agora, e o número será enviado ao seu e-mail."',
                ],
                [
                  '"Isso não é comigo."',
                  '"Isso é tratado pelo time de rede. Já encaminhei com todas as informações e te aviso quando houver retorno."',
                ],
                ['"Você deve ter clicado errado."', '"Vamos conferir juntos o passo a passo."'],
              ],
              legenda: 'Adapte o nível técnico ao interlocutor, sem ser condescendente.',
            },
          ],
        },
        {
          titulo: 'Lidando com usuários irritados',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ouça sem interromper',
                  texto: 'Quem está irritado precisa se sentir ouvido antes de receber soluções.',
                },
                { titulo: 'Reconheça o impacto', texto: '"Entendo, isso atrapalha seu trabalho."' },
                {
                  titulo: 'Não leve para o lado pessoal',
                  texto: 'A frustração é com a situação, não com você.',
                },
                { titulo: 'Foque no que será feito', texto: 'Ações, prazos e próximos passos.' },
                {
                  titulo: 'Cumpra o que prometeu',
                  texto: 'Nada recupera confiança como um retorno no prazo combinado.',
                },
                {
                  titulo: 'Se houver abuso, escale',
                  texto: 'Respeito é mútuo: acione o líder em caso de agressão.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Registro e base de conhecimento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **artigo de conhecimento** transforma a solução de um chamado em um guia reutilizável: qualquer pessoa da equipe (e, se for público, o próprio usuário) poderá resolver o mesmo problema sem escalar. Um bom artigo é curto, tem **sintoma**, **causa**, **solução em passos** e **quando escalar**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Título: Outlook não abre e mostra "Não é possível iniciar o Microsoft Outlook"\nAplica-se a: Windows 10/11, Microsoft 365 Apps\nSintoma: Ao abrir, aparece a mensagem de erro e o programa fecha.\nCausa provável: perfil de e-mail corrompido.\nSolução:\n  1. Feche o Outlook.\n  2. Abra Painel de Controle > Email (Microsoft Outlook) > Mostrar perfis.\n  3. Adicione um novo perfil e defina como padrão.\n  4. Abra o Outlook e confirme que as caixas aparecem.\nObservação: e-mails ficam no servidor; arquivos .pst locais precisam ser reanexados.\nEscalar se: o erro persistir com novo perfil ou com outros usuários (possível falha do serviço).\nÚltima revisão: (data) | Autor: (nome)',
              legenda:
                'Artigos com data e autor facilitam a revisão e evitam instruções obsoletas.',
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
          titulo: 'Modelos de mensagem',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '[Em atendimento]\nOlá, Carlos. Já estou analisando seu chamado. Preciso apenas confirmar: o problema ocorre\ntambém com outro navegador? Assim que me responder, sigo com o teste.\n\n[Pendente com o usuário]\nCarlos, para avançarmos preciso da captura da tela com a mensagem de erro. Vou aguardar até\namanhã às 10h; depois disso o chamado será encerrado, e você pode reabri-lo quando quiser.\n\n[Solução]\nCarlos, o acesso foi restabelecido: a causa era uma permissão removida na mudança de setor.\nPode confirmar se está tudo certo? Se algo voltar a falhar, responda este e-mail.',
              legenda: 'Todo modelo deve ser editado: personalize o nome e o contexto.',
            },
          ],
        },
        {
          titulo: 'Do chamado ao artigo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o padrão',
                  texto: 'Quando o mesmo problema aparece 3 ou mais vezes, vale um artigo.',
                },
                {
                  titulo: 'Escreva em linguagem simples',
                  texto: 'Imagine quem lerá: um colega novo ou o próprio usuário.',
                },
                {
                  titulo: 'Teste os passos',
                  texto: 'Siga o artigo como se fosse seu primeiro dia.',
                },
                { titulo: 'Publique e vincule', texto: 'Anexe o artigo aos chamados semelhantes.' },
                {
                  titulo: 'Revise periodicamente',
                  texto: 'Sistemas mudam; artigos antigos geram erros.',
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
                'Quem escreve bem destaca-se em qualquer equipe de TI: chamados claros evitam escalonamentos, artigos bons reduzem o volume, comunicados de incidente passam segurança à empresa, e documentação de processos mostra **maturidade**. Para quem planeja evoluir de suporte para áreas de engenharia ou análise, essa habilidade é uma das mais valorizadas.',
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
              texto: '**Respostas secas** ("feito", "resolvido") sem explicar nem confirmar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Termos técnicos sem tradução** com usuários de outras áreas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Prometer o que não controla** ("hoje sem falta") e não cumprir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Culpar o usuário** ou outras áreas na resposta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Registrar dados sensíveis** (senhas, documentos, dados de saúde) no chamado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Artigos desatualizados ou sem teste** que levam a mais chamados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Copiar e colar modelos** sem adaptar: soa impessoal e pode conter informações erradas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Confidencialidade:** conversas e informações de usuários e áreas só devem ser compartilhadas com quem precisa delas para a resolução.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma analista passou a incluir, em cada fechamento de chamado, uma frase de prevenção ("para evitar, salve o arquivo em outra pasta antes de fechar o programa"), e a registrar artigos para os 10 problemas mais repetidos. Em três meses, a categoria "arquivo não abre" caiu 35% em volume. Comunicar **por que** o problema ocorreu e como evitá-lo gera menos chamados do que apenas corrigi-lo todas as vezes.',
            },
          ],
        },
        {
          titulo: 'Por dentro: comunicação não violenta e escrita objetiva',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Técnicas simples elevam a qualidade da escrita de suporte: usar a **voz ativa** ("reiniciei o serviço"), começar pelo que o leitor precisa saber ("seu acesso foi restabelecido") e só depois explicar o contexto; separar **fatos** de **interpretações**; evitar adjetivos emocionais; e usar listas numeradas para instruções. Em conversas difíceis, a **comunicação não violenta** (observação, sentimento, necessidade, pedido) ajuda a manter o foco na solução: "Observei que o chamado ficou 2 dias sem retorno; entendo sua preocupação; vou priorizá-lo e te dar uma posição hoje às 16h".',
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
                ['Escuta e empatia', 'ouvir, reconhecer o impacto'],
                ['Clareza', 'linguagem adequada ao público'],
                ['Expectativas', 'prazo e próximos passos'],
                ['Registro', 'completo, sem dados sensíveis'],
                ['Base de conhecimento', 'sintoma, causa, solução, quando escalar'],
                ['Fechar o ciclo', 'confirmar a solução e orientar'],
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
                  'Por que a comunicação importa no suporte?',
                  'reduz retrabalho e melhora a confiança e a resolução',
                ],
                [
                  'O que contém um bom artigo de conhecimento?',
                  'sintoma, causa, solução em passos e quando escalar',
                ],
                [
                  'Como lidar com um usuário irritado?',
                  'ouvir, reconhecer o impacto e focar nas ações',
                ],
                ['Pode-se registrar senhas no chamado?', 'não'],
                ['Quando criar um artigo?', 'quando o mesmo problema se repete'],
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
                'Próxima aula: **Ferramentas de diagnóstico no Windows**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
