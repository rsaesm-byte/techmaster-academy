import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'carreira.m01.a05',
  resumo:
    'Carreira, portfólio e precificação de serviços: trilhas em TI, aprendizado contínuo, portfólio, currículo, valor da hora, horas produtivas, custos, impostos, margem, escopo e prazo, proposta, contrato',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Planejar a carreira',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma carreira em TI raramente é uma linha reta. Há **trilhas** como suporte, infraestrutura, desenvolvimento, dados, segurança e produto, e é comum **migrar** entre elas ao longo dos anos. Um bom plano combina **objetivo** (onde quero chegar), **lacunas** (o que falta aprender) e **evidências** (projetos, certificações e experiências que comprovem a competência).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Função', 'Exemplo'],
              linhas: [
                ['Objetivo', 'direção', 'analista de dados em 2 anos'],
                ['Lacunas', 'o que estudar', 'SQL avançado e estatística'],
                ['Projetos', 'evidências', 'painel de vendas com dados fictícios'],
                ['Rede de contatos', 'oportunidades', 'comunidades, colegas e eventos'],
                ['Revisão periódica', 'ajustes', 'a cada 6 meses'],
              ],
              legenda: 'O plano é **revisado**, não fixo.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma carreira é como uma **viagem** com mapa: você escolhe um destino, mas ajusta a rota conforme encontra estradas fechadas e atalhos.',
            },
          ],
        },
        {
          titulo: 'Portfólio e currículo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **portfólio** mostra o que você sabe fazer: poucos projetos **bem explicados**, com problema, solução, tecnologias, resultados e link para o código. O **currículo** resume formação, experiência e projetos, com foco no que interessa à vaga.',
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
          titulo: 'Precificar serviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem presta serviços precisa definir o **valor da hora** com base em **quanto precisa ganhar**, nos **custos** e nas **horas realmente faturáveis**. Nem todas as horas do mês são pagas: há reuniões, propostas, estudo, impostos e descanso. Por isso, o valor da hora calculado dividindo o salário desejado por 160 horas costuma ser **baixo demais**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const rendaDesejada = 6000;   // por mes (fictício)\nconst custosMensais = 900;    // ferramentas, internet, contador\nconst impostosPercentual = 0.10;\nconst horasFaturaveis = 80;   // horas realmente cobradas\n\nconst bruto = (rendaDesejada + custosMensais) / (1 - impostosPercentual);\nconst valorHora = bruto / horasFaturaveis;\nconsole.log("Faturamento necessario: " + bruto.toFixed(2));\nconsole.log("Valor da hora: " + valorHora.toFixed(2));',
              legenda:
                'As **80 horas faturáveis** (e não 160) mostram por que o valor da hora precisa ser maior.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Valor fictício'],
              linhas: [
                ['Renda desejada', 'R$ 6.000'],
                ['Custos mensais', 'R$ 900'],
                ['Impostos', '10%'],
                ['Horas faturáveis', '80'],
                ['Valor da hora', 'cerca de R$ 95,83'],
              ],
              legenda: 'Os números são um **exemplo**: cada caso tem tributação e custos próprios.',
            },
          ],
        },
        {
          titulo: 'Escopo, prazo e contrato',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Para cobrar bem, defina o **escopo** (o que está incluído e o que não está), o **prazo**, as **etapas de pagamento** e o número de **revisões**. Prefira registrar em uma **proposta** ou **contrato** simples. Projetos com preço fechado precisam de **margem de segurança** para imprevistos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Regras de tributação, registro de empresa e contratos variam. Para o caso real, consulte um **contador** e, se necessário, um advogado.',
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
          titulo: 'Montando seu plano',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina a direção',
                  texto: 'Escolha uma trilha para os próximos 12 a 24 meses.',
                },
                { titulo: 'Liste as lacunas', texto: 'Conhecimentos e práticas que faltam.' },
                {
                  titulo: 'Crie três projetos de portfólio',
                  texto: 'Com dados fictícios e README claro.',
                },
                { titulo: 'Calcule seu valor da hora', texto: 'Use a fórmula com seus números.' },
                { titulo: 'Revise a cada seis meses', texto: 'Ajuste metas, projetos e preços.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Proposta simples (fictícia)\nProjeto: painel de vendas para loja X\nInclui: 3 telas, filtros por mês e exportação em planilha\nNão inclui: integração com sistemas externos\nPrazo: 15 dias úteis após o recebimento dos dados\nPagamento: 50% no início e 50% na entrega\nRevisões: até 2 rodadas',
              legenda:
                'Deixar claro **o que não está incluído** evita conflitos e trabalho não pago.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escreva um **plano de 12 meses** com objetivo, três lacunas e três projetos.',
                'Calcule o valor da hora com **renda, custos e horas** realistas.',
                'Escreva a **descrição** de um projeto de portfólio em cinco linhas.',
                'Monte uma **proposta** com escopo, prazo, pagamento e revisões.',
              ],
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
              texto: '**Cobrar pelo preço de quem está começando** sem cobrir custos e impostos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escopo aberto**: o cliente pede sempre mais pelo mesmo valor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Portfólio com dados ou sistemas reais** de empregadores ou clientes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Acumular certificados** sem projetos que mostrem uso prático.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Não existe uma carreira "certa". Acompanhe o **mercado atual** (vagas, salários, tecnologias) em fontes confiáveis, pois ele muda.',
            },
          ],
        },
        {
          titulo: 'Por dentro: valor percebido e posicionamento',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O preço de um serviço depende tanto do **custo** quanto do **valor percebido** pelo cliente. Resolver um problema que custa caro ao cliente (perda de vendas, retrabalho, risco) justifica um preço maior do que entregar horas de trabalho genérico. Por isso, profissionais que se **especializam** e explicam resultados em termos de negócio conseguem posicionar melhor o seu trabalho. Ao mesmo tempo, vale fazer uma **pesquisa de mercado** para conhecer faixas de preços de serviços semelhantes, sem perder de vista o seu próprio custo mínimo.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que deve ter um portfólio?** Poucos projetos bem explicados, com problema, solução e resultados.',
                '**Por que não dividir por 160 horas?** Nem todas as horas são faturáveis.',
                '**O que definir no escopo?** O que inclui, o que não inclui, prazo e revisões.',
                '**Como planejar carreira?** Objetivo, lacunas, evidências e revisão.',
              ],
            },
          ],
        },
        {
          titulo: 'Na prática profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Empregado ou autônomo, vale registrar suas **conquistas com números** ("automatizei uma rotina que economizava 5 horas por semana"), manter o currículo atualizado e cultivar relações profissionais. Em negociações salariais ou de preço, prepare argumentos com resultados e referências de mercado. Lembre-se de que o aprendizado é contínuo: reserve um tempo semanal fixo para estudar e praticar, e revise o plano sempre que mudar de fase.',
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
                ['Plano', 'objetivo, lacunas, evidências, revisão'],
                ['Portfólio', 'poucos projetos bem explicados'],
                ['Valor da hora', 'considera custos, impostos e horas faturáveis'],
                ['Escopo', 'o que inclui e o que não inclui'],
                ['Contador', 'para tributação e registro'],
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
                ['Por que 160 horas é enganoso?', 'nem todas são faturáveis'],
                ['Portfólio com dados reais?', 'não'],
                ['O que evita trabalho não pago?', 'escopo e revisões definidos'],
                ['Quando revisar o plano?', 'a cada seis meses'],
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
                'Você concluiu **Empreendedorismo, Ética e Carreira em TI**: do Canvas ao plano de carreira e à precificação de serviços.',
                'Pratique montando o seu **plano de 12 meses** e a sua **proposta de serviço**.',
                'Próxima disciplina: **Projeto Integrador** (diga "Continue" para seguir).',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
