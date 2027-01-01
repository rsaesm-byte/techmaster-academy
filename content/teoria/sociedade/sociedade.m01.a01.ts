import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'sociedade.m01.a01',
  resumo:
    'Tecnologia, sociedade e inclusão digital: impactos, exclusão digital, acesso, habilidade, uso significativo, letramento digital, design inclusivo, alternativas, responsabilidade social',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A tecnologia muda tudo, mas não chega igual para todos',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A tecnologia transformou a forma como as pessoas **trabalham, estudam, se comunicam, se informam e consomem**. Hoje é possível abrir uma conta, agendar uma consulta, estudar um curso inteiro ou montar um negócio sem sair de casa. Esses avanços trazem **oportunidades enormes**, mas também criam novas formas de **desigualdade**: quem não tem internet, aparelho adequado ou habilidade para usar os serviços digitais fica em desvantagem.',
            },
            {
              tipo: 'texto',
              texto:
                'A **inclusão digital** é o esforço para que todas as pessoas possam **participar** da sociedade digital. Ela não se resume a entregar aparelhos: envolve **acesso**, **habilidade** e **uso significativo**. Quem projeta, desenvolve e opera sistemas influencia diretamente quem consegue ou não usar um serviço.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **ponte** sobre um rio. Se ela existe só no centro da cidade, quem mora do outro lado continua sem atravessar. Um serviço digital que exige o último aparelho e internet rápida é uma ponte que nem todos alcançam.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Dimensão', 'Pergunta', 'Exemplo de barreira'],
              linhas: [
                [
                  'Acesso',
                  'a pessoa tem conexão e equipamento?',
                  'falta de internet no bairro, celular antigo',
                ],
                ['Habilidade', 'a pessoa sabe usar?', 'nunca usou um aplicativo de banco'],
                [
                  'Uso significativo',
                  'o serviço resolve algo real para ela?',
                  'sistema complicado que não atende à necessidade',
                ],
                ['Renda', 'a pessoa pode pagar?', 'custo do plano de dados e do aparelho'],
              ],
              legenda: 'Cada barreira pede uma solução diferente.',
            },
          ],
        },
        {
          titulo: 'Benefícios e riscos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Benefício', 'Risco associado'],
              linhas: [
                ['Serviços públicos online', 'quem não tem acesso perde direitos'],
                ['Ensino a distância', 'quem não tem equipamento fica fora'],
                ['Telemedicina', 'pessoas idosas com dificuldade de uso'],
                ['Trabalho remoto', 'isolamento e excesso de jornada'],
                ['Automação de processos', 'perda de empregos em tarefas repetitivas'],
              ],
              legenda:
                'Toda tecnologia traz ganhos e riscos; cabe a quem a constrói observar os dois lados.',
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
          titulo: 'Exclusão e inclusão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **exclusão digital** se soma a outras desigualdades: **renda**, **idade**, **região**, **escolaridade** e **deficiência**. Quando serviços essenciais passam a ser **apenas digitais**, a barreira deixa de ser uma inconveniência e vira **perda de direitos**. Por isso, oferecer **alternativas** (balcão, telefone, atendimento assistido) é parte de um projeto responsável.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Letramento digital** é mais do que saber clicar: é usar a tecnologia com **compreensão e senso crítico**, reconhecendo golpes, entendendo permissões e avaliando a qualidade das informações.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const regioes = [\n  { nome: "Centro", pessoas: 1000, comAcesso: 920 },\n  { nome: "Periferia", pessoas: 1000, comAcesso: 610 },\n];\nfor (const r of regioes) {\n  const taxa = Math.round((r.comAcesso / r.pessoas) * 100);\n  console.log(r.nome + ": " + taxa + "% com acesso");\n}',
              legenda: 'Números simples tornam visível uma desigualdade que o dia a dia esconde.',
            },
          ],
        },
        {
          titulo: 'Design inclusivo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Projetar de forma **inclusiva** significa considerar desde o início a **diversidade de pessoas**: idade, habilidade, idioma, equipamento e contexto de uso. Algumas práticas: **linguagem simples**, **telas leves** que funcionam com internet lenta, **fontes legíveis**, **instruções claras** e **testes com pessoas reais** de perfis diferentes. Quando um sistema funciona bem para quem tem mais dificuldade, costuma funcionar melhor para todos.',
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
          titulo: 'Olhar de inclusão em um projeto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Liste quem vai usar',
                  texto: 'Pense em todos os perfis, não só no usuário típico.',
                },
                {
                  titulo: 'Descubra quem pode ficar de fora',
                  texto: 'Sem internet, com deficiência, com pouca experiência digital.',
                },
                {
                  titulo: 'Teste em condições ruins',
                  texto: 'Tela pequena, conexão lenta, aparelho antigo.',
                },
                {
                  titulo: 'Ofereça alternativas',
                  texto: 'Telefone, balcão, atendente, material impresso.',
                },
                { titulo: 'Ouça e ajuste', texto: 'Converse com pessoas reais e melhore.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Sistema: agendamento de consultas (FICTÍCIO)\nPúblico: moradores de toda a cidade\nRisco: pessoas sem internet ou sem celular\nAlternativas: telefone, balcão, atendente\nTeste: idosos e pessoas com pouca experiência digital\nMeta: 90% dos agendamentos concluídos sem ajuda',
              legenda:
                'A **meta** mede se a inclusão realmente aconteceu, não só se o sistema foi entregue.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha um serviço digital que você usa e liste **três pessoas** que poderiam ter dificuldade com ele.',
                'Proponha **duas alternativas não digitais** para um serviço de matrícula.',
                'Calcule a **taxa de acesso** de um bairro com 340 pessoas com internet em 500.',
                'Explique a diferença entre **acesso** e **uso significativo** com um exemplo.',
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
              texto:
                '**Projetar só para quem é igual à equipe**: a equipe costuma ter bom aparelho, boa internet e familiaridade digital.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tornar o serviço exclusivamente digital** sem alternativa para quem não consegue usar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir distribuir aparelhos com inclusão**: sem conexão e treinamento, o aparelho fica parado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar linguagem técnica** em mensagens e instruções para o público geral.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Inclusão não é um favor: em serviços essenciais, é **direito** das pessoas e **responsabilidade** de quem constrói o sistema.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a exclusão se acumula',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'As desigualdades digitais se reforçam mutuamente. Quem tem menos renda costuma ter aparelhos mais antigos e planos de dados limitados, o que reduz o uso e o aprendizado; com menos prática, a pessoa encontra mais dificuldade nos serviços e perde oportunidades, o que mantém a renda baixa. Políticas públicas de **conectividade**, escolas com **laboratórios** e programas de **capacitação** ajudam a interromper esse ciclo, e o setor de tecnologia contribui quando desenvolve produtos leves, simples e acessíveis.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é inclusão digital?** Acesso, habilidade e uso significativo da tecnologia.',
                '**O que é exclusão digital?** A falta de um ou mais desses elementos.',
                '**Como um sistema pode ser mais inclusivo?** Linguagem simples, telas leves, alternativas e testes com pessoas diversas.',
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
                'Quem trabalha em suporte percebe na ponta as diferentes realidades: pessoas que têm dificuldade com senhas, com atualizações ou com o uso básico do sistema. Em vez de tratar isso como falta de capacidade do usuário, o profissional maduro enxerga **oportunidades de melhoria** no sistema e no treinamento. Registrar as dúvidas mais frequentes e levá-las à equipe de desenvolvimento é uma forma concreta de **inclusão no dia a dia**.',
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
                ['Inclusão digital', 'acesso, habilidade e uso significativo'],
                ['Exclusão digital', 'falta de acesso, habilidade ou uso'],
                ['Letramento digital', 'uso crítico e consciente da tecnologia'],
                ['Design inclusivo', 'projetar considerando a diversidade de pessoas'],
                ['Alternativa', 'canal que não depende do digital'],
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
                ['Só entregar aparelhos resolve?', 'não, falta habilidade e uso com sentido'],
                ['Quem pode ficar de fora?', 'sem internet, idosos, pessoas com deficiência'],
                ['Como medir inclusão?', 'com metas e indicadores, como taxa de acesso'],
                ['Serviço só digital é problema?', 'sim, se não houver alternativa'],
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
                'Próxima aula: **Desenvolvimento sustentável, ODS e ESG**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
