import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a08',
  resumo:
    'Ferramentas de teste e estratégia para a prova CTFL 4.0: tipos de ferramentas, benefícios e riscos da automação, 40 questões, 60 minutos, 65 por cento, distribuição por capítulo, níveis K1 K2 K3, plano de estudo, simulados, inscrição no BSTQB',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ferramentas de apoio ao teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O capítulo 6 é o **menor** do exame (**2 questões**), mas ajuda a entender a automação que aparece em todo o programa. Ferramentas apoiam diferentes atividades: **gestão** (testes, requisitos, defeitos), **teste estático**, **modelagem e implementação**, **execução e cobertura**, **desempenho** e **colaboração**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Categoria', 'Exemplos de uso'],
              linhas: [
                ['Gestão de teste e de defeitos', 'registrar casos, execuções e defeitos'],
                ['Teste estático', 'analisar código sem executar'],
                ['Execução e cobertura', 'rodar casos automaticamente e medir cobertura'],
                ['Desempenho e monitoramento', 'simular carga e observar tempo'],
                ['Integração contínua', 'rodar testes a cada alteração'],
              ],
              legenda: 'O exame cobra **tipos e finalidade**, e não marcas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Automatizar é como **contratar uma máquina de lavar**: excelente para o que se repete, inútil para decidir se a roupa combina.',
            },
          ],
        },
        {
          titulo: 'Benefícios e riscos da automação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Benefícios', 'Riscos'],
              linhas: [
                ['menos trabalho repetitivo', 'expectativas irreais sobre a ferramenta'],
                [
                  'execução mais rápida e consistente',
                  'subestimar o esforço de manutenção dos scripts',
                ],
                [
                  'mais tempo para testes criativos',
                  'dependência excessiva e esquecimento do teste manual',
                ],
                [
                  'avaliação objetiva (cobertura, métricas)',
                  'falta de conhecimento ou suporte do fornecedor',
                ],
              ],
              legenda: 'Boa automação começa com **objetivo claro** e cresce aos poucos.',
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
          titulo: 'Estrutura do exame',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Dado', 'Valor'],
              linhas: [
                ['Questões', '40, de múltipla escolha'],
                ['Tempo', '60 minutos'],
                ['Aprovação', '65% (26 acertos)'],
                ['Capítulo 1 Fundamentos', '8 questões'],
                ['Capítulo 2 Ciclo de desenvolvimento', '6 questões'],
                ['Capítulo 3 Testes estáticos', '4 questões'],
                ['Capítulo 4 Técnicas de teste', '11 questões'],
                ['Capítulo 5 Gerenciamento', '9 questões'],
                ['Capítulo 6 Ferramentas', '2 questões'],
              ],
              legenda: 'A soma é **40**. O capítulo 4 sozinho pesa mais que um quarto da prova.',
            },
            {
              tipo: 'texto',
              texto:
                'Os níveis de conhecimento são **K1** (lembrar, 8 questões), **K2** (entender, 24 questões) e **K3** (aplicar, 8 questões). Mais da metade da prova pede compreender, e não decorar.',
            },
          ],
        },
        {
          titulo: 'Tática na hora da prova',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'total, acertos_minimos = 40, 26\nprint(acertos_minimos / total)   # 0.65\ntempo = 60\nprint(tempo / total)             # 1.5 minuto por questao',
              legenda:
                'Em média, **1,5 minuto por questão**. Marque as difíceis, siga em frente e volte no fim.',
            },
            {
              tipo: 'lista',
              itens: [
                'Leia a **pergunta antes** das alternativas.',
                'Elimine primeiro as alternativas **claramente erradas**.',
                'Desconfie de **palavras absolutas** (sempre, nunca, todos).',
                'Em questões de cálculo, faça a conta no rascunho e **confira as unidades**.',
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
          titulo: 'Plano de estudo em quatro semanas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Semana 1',
                  texto: 'Capítulos 1 e 2: vocabulário, princípios, níveis e tipos.',
                },
                {
                  titulo: 'Semana 2',
                  texto:
                    'Capítulos 3 e 4: revisões e, principalmente, técnicas com muitos exercícios.',
                },
                {
                  titulo: 'Semana 3',
                  texto: 'Capítulos 5 e 6: plano, estimativa, risco, defeitos e ferramentas.',
                },
                {
                  titulo: 'Semana 4',
                  texto: 'Simulados cronometrados, revisão dos erros e das fórmulas.',
                },
                { titulo: 'Véspera', texto: 'Releia o glossário e descanse.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Rotina diária (45 a 60 min):\n  15 min  revisar anotações e termos\n  25 min  exercícios do capítulo do dia\n  10 min  registrar os erros e o motivo de cada um\nSábado: um simulado completo de 40 questões em 60 minutos',
              legenda:
                'Registrar **por que errou** (vocabulário, conta, pressa) é o que mais acelera o aprendizado.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Monte a **tabela de pesos** do exame de cabeça e confira.',
                'Faça um simulado com **40 questões em 60 minutos** e marque as que demorou.',
                'Escreva uma **ficha** com as fórmulas e definições que mais erra.',
                'Explique em duas frases um **benefício** e um **risco** da automação.',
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
          titulo: 'Armadilhas comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Estudar só o capítulo favorito: o capítulo 4 e o 5 somam **20 de 40** questões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Decorar respostas de simulados sem entender o **porquê**.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Achar que automação **substitui** o teste manual.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Confira **preço, data, local e regras** do exame no site do BSTQB antes de se inscrever, pois esses dados mudam.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que a certificação mostra',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O CTFL mostra que você domina o **vocabulário e os fundamentos** usados pela indústria de teste e que passou por uma avaliação externa. Ela não substitui experiência prática, mas abre portas em vagas de entrada, em que recrutadores usam a certificação como filtro. A validade é vitalícia e não há pré-requisitos, de acordo com o que informam os materiais do ISTQB e do BSTQB.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Revise **todas as aulas** deste preparatório e refaça os exercícios K3.',
                'Use **o programa oficial (syllabus)** em português e o glossário do ISTQB, gratuitos no site da entidade.',
                'Faça simulados oficiais ou de fontes confiáveis, sabendo que este curso **não é** um simulado oficial.',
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
                'Depois da aprovação, coloque a certificação no currículo e no perfil profissional, e transforme o conteúdo em prática: escreva casos de teste para um projeto seu, participe de revisões de requisitos e registre defeitos de forma clara. Em entrevistas, histórias curtas que mostram como você aplicou uma técnica valem mais do que listar siglas. Quem se prepara bem para a prova também se prepara bem para o trabalho. Mantenha um caderno de erros com a data, o capítulo, o motivo e a regra correta: reler esse caderno na véspera rende mais do que reler o material inteiro, e o hábito de analisar as próprias falhas é justamente o que se espera de quem trabalha com qualidade.',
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
                ['Exame', '40 questões, 60 minutos, 65%'],
                ['Pesos', '8, 6, 4, 11, 9 e 2'],
                ['Níveis', 'K1 lembrar, K2 entender, K3 aplicar'],
                ['Automação', 'ótima para repetir, cara de manter'],
                ['Estudo', 'exercícios e simulados cronometrados'],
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
                ['Quantos acertos para passar?', '26'],
                ['Qual capítulo pesa mais?', 'o 4, com 11 questões'],
                ['Tempo por questão?', '1,5 minuto em média'],
                ['Onde confirmar preço e data?', 'no BSTQB'],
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
                'Você concluiu o preparatório. Agora monte seu plano, faça simulados cronometrados e confirme os dados da inscrição no BSTQB.',
                'Revisite as aulas de técnicas e gerenciamento sempre que errar um exercício.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
