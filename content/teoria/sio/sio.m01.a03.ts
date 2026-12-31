import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sio.m01.a03',
  resumo:
    'CRM: gestão do relacionamento com o cliente, funil de vendas, leads e oportunidades, ciclo de vida do cliente, indicadores (conversão, CAC, LTV, churn), automação e cuidados com a LGPD.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Cliente é o centro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Conquistar um cliente novo custa, em geral, **muito mais** do que manter um existente. O **CRM** (*Customer Relationship Management*) é a estratégia, o processo e o sistema que **registram cada contato** com clientes e potenciais clientes: quem é, o que comprou, o que perguntou, em que etapa da negociação está, quem da equipe falou com ele. O resultado: ninguém "esquece" um cliente, e a empresa atende de forma consistente, mesmo quando a equipe muda.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Sem CRM, o conhecimento sobre os clientes vive na **cabeça e no WhatsApp de cada vendedor**. Se ele sai da empresa, o histórico vai embora junto. O CRM transforma esse conhecimento em um **patrimônio da empresa**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Lead', texto: 'Contato com potencial interesse, ainda não qualificado.' },
                { termo: 'Oportunidade', texto: 'Lead qualificado, com negociação em andamento.' },
                {
                  termo: 'Funil de vendas',
                  texto: 'Etapas pelas quais o cliente avança até comprar.',
                },
                { termo: 'Pós-venda', texto: 'Suporte, sucesso do cliente e recompra.' },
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
          titulo: 'O funil de vendas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que acontece', 'Exemplo'],
              linhas: [
                ['Atração', 'a pessoa descobre a empresa', 'anúncio, indicação, busca no Google'],
                ['Lead', 'deixa um contato', 'preenche formulário para baixar um material'],
                [
                  'Qualificação',
                  'verifica-se interesse, orçamento e urgência',
                  'ligação de diagnóstico',
                ],
                ['Proposta', 'envio e negociação do orçamento', 'proposta comercial'],
                ['Fechamento', 'cliente aceita e contrata', 'contrato assinado'],
                [
                  'Pós-venda',
                  'entrega, suporte, relacionamento',
                  'onboarding, pesquisa de satisfação, renovação',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O funil é **estreito no fim**: de 100 leads, talvez 20 virem oportunidades e 5 fechem. Melhorar a conversão em **qualquer etapa** aumenta o resultado final.',
            },
          ],
        },
        {
          titulo: 'O que um CRM guarda',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Informações'],
              linhas: [
                ['Contato / conta', 'nome, empresa, e-mail, telefone, cargo, origem'],
                ['Interações', 'ligações, e-mails, reuniões, mensagens, anotações'],
                ['Oportunidades', 'valor, etapa, probabilidade, data prevista, responsável'],
                ['Tarefas e lembretes', 'próximos passos com prazo'],
                ['Atendimento', 'chamados, reclamações, histórico de soluções'],
                ['Campanhas', 'de onde veio o lead, qual ação o trouxe'],
              ],
            },
          ],
        },
        {
          titulo: 'Indicadores essenciais',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Indicador', 'Significa', 'Como calcular'],
              linhas: [
                [
                  'Taxa de conversão',
                  'quantos avançam de uma etapa à seguinte',
                  'clientes fechados / leads × 100',
                ],
                ['Ciclo de vendas', 'tempo médio entre o lead e o fechamento', 'média dos dias'],
                ['Ticket médio', 'valor médio de cada venda', 'receita / nº de vendas'],
                ['CAC', 'custo de adquirir um cliente', '(marketing + vendas) / novos clientes'],
                [
                  'LTV',
                  'quanto um cliente rende ao longo da relação',
                  'ticket médio × compras por ano × anos de relação',
                ],
                [
                  'Churn',
                  'clientes que cancelam em um período',
                  'cancelamentos / clientes no início × 100',
                ],
              ],
              legenda:
                'Uma regra comum em negócios de assinatura: o **LTV** deve ser bem maior que o **CAC** (muitas empresas buscam 3 vezes ou mais).',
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
          titulo: 'Exemplo numérico',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'Mês: 400 leads, 80 oportunidades, 20 clientes novos\nInvestimento em marketing + vendas: R$ 30.000\n\nConversão lead -> cliente = 20 / 400 = 5%\nCAC = 30.000 / 20 = R$ 1.500 por cliente\nTicket médio R$ 600/mês, relação média de 24 meses\nLTV = 600 x 24 = R$ 14.400\nLTV / CAC = 14.400 / 1.500 = 9,6  (saudável)',
              legenda: 'Os números são fictícios, só para treinar o raciocínio.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se a conversão cai de 5% para 3% sem mudar o investimento, o CAC sobe de R$ 1.500 para R$ 2.500. O CRM permite descobrir **em que etapa** o funil está vazando.',
            },
          ],
        },
        {
          titulo: 'Automação e integração',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Uso'],
              linhas: [
                ['Fluxos automáticos', 'e-mail de boas-vindas, lembrete de proposta sem resposta'],
                ['Pontuação de leads (lead scoring)', 'priorizar quem tem mais chance de comprar'],
                [
                  'Integração com e-mail e WhatsApp Business',
                  'registrar conversas automaticamente',
                ],
                ['Integração com ERP', 'pedido ganho vira faturamento'],
                ['Painéis', 'funil, metas e previsão de vendas'],
              ],
            },
          ],
        },
        {
          titulo: 'Atendimento e pós-venda',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O relacionamento não acaba na venda. Um bom CRM também organiza **chamados**, **garantias**, **renovações** e **pesquisas de satisfação** (NPS, CSAT). Clientes bem atendidos compram de novo e indicam; os mal atendidos cancelam e reclamam publicamente. Para o suporte de TI interno, a lógica é a mesma, só que o "cliente" é o colaborador: o histórico de chamados mostra problemas recorrentes e orienta melhorias.',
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
                '**CRM como "agenda de contatos".** Sem registrar interações e próximos passos, vira lista morta. O valor está no **histórico** e nas **tarefas**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Equipe que não preenche.** Se registrar dá trabalho e ninguém usa os dados, ninguém registra. Simplifique os campos e mostre o benefício.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Cadastro duplicado e sujo.** Três versões do mesmo cliente destroem a visão única. Padronize e deduplique.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medir só vendas fechadas.** Sem acompanhar as etapas, não se sabe onde o funil vaza.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**LGPD:** é preciso ter **base legal** (consentimento, execução de contrato, legítimo interesse) para tratar dados pessoais, informar a finalidade, permitir **descadastro** e **corrigir ou apagar** dados quando solicitado. Compra de listas de contatos sem consentimento é arriscada e fere a lei.',
            },
          ],
        },
        {
          titulo: 'Por dentro: visão 360° do cliente',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ideal de um CRM maduro é a **visão 360° do cliente**: reunir em um só lugar compras (do ERP), atendimentos (suporte), conversas (e-mail e mensagens), cobranças (financeiro) e comportamento (site e aplicativo). Isso exige **integração de dados** e **governança**: definir quais dados são coletados, quem acessa e por quanto tempo são guardados. Na prática, essa integração é um dos projetos mais desafiadores e mais valiosos que a área de tecnologia entrega para o negócio.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Defina as etapas do funil com critérios claros de entrada e saída.',
                'Todo contato termina com um **próximo passo e uma data**.',
                'Revise a qualidade dos dados periodicamente e respeite a LGPD.',
              ],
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
                ['CRM', 'estratégia, processo e sistema do relacionamento'],
                ['Funil', 'atração, lead, qualificação, proposta, fechamento, pós-venda'],
                ['Conversão', 'fechados / leads'],
                ['CAC', 'custo para conquistar um cliente'],
                ['LTV', 'valor do cliente ao longo da relação'],
                ['Churn', 'taxa de cancelamento'],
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
                  'Qual a diferença entre lead e oportunidade?',
                  'oportunidade é um lead qualificado em negociação',
                ],
                [
                  'Como calcular a taxa de conversão?',
                  'clientes fechados dividido pelos leads, vezes 100',
                ],
                ['O que é churn?', 'taxa de clientes que cancelam'],
                [
                  'Por que registrar um próximo passo em cada contato?',
                  'para que nenhuma oportunidade seja esquecida',
                ],
                [
                  'O que a LGPD exige no uso de dados de clientes?',
                  'base legal, finalidade clara, descadastro e correção ou exclusão',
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
                'Faça os exercícios e os desafios.',
                'Próxima aula: **BI: dados que viram decisão**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
