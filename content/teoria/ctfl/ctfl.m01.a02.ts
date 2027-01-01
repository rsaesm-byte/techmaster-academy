import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a02',
  resumo:
    'Processo de teste no CTFL 4.0: atividades de teste, planejamento, monitoramento e controle, análise, modelagem, implementação, execução, conclusão, testware, rastreabilidade, papéis de gestão de teste e teste, habilidades, independência, abordagem da equipe completa',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Teste é um processo com atividades',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O teste não é só executar casos. O programa descreve **sete grupos de atividades** que se repetem e se sobrepõem em cada projeto. Elas não são fases rígidas: em um ciclo iterativo, todas acontecem a cada iteração, de forma curta.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Compare com **cozinhar para um evento**: planejar o cardápio, acompanhar o andamento, analisar o que os convidados precisam, preparar receitas, organizar a cozinha, servir e, no fim, fechar e guardar as lições.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Atividade', 'Pergunta que responde', 'Produto típico'],
              linhas: [
                ['Planejamento', 'o que e como vamos testar?', 'plano de teste'],
                ['Monitoramento e controle', 'estamos no rumo?', 'relatórios e ações corretivas'],
                ['Análise', 'o que testar?', 'condições de teste'],
                ['Modelagem', 'como testar?', 'casos de teste'],
                ['Implementação', 'o que precisamos preparar?', 'procedimentos e dados de teste'],
                ['Execução', 'o que aconteceu?', 'resultados e relatos de defeito'],
                ['Conclusão', 'o que aprendemos e entregamos?', 'relatório final e lições'],
              ],
              legenda: 'Aprenda a **ordem lógica** e o **produto** de cada atividade.',
            },
          ],
        },
        {
          titulo: 'Testware e rastreabilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Testware** é todo produto de trabalho criado pelo teste: planos, condições, casos, scripts, dados, resultados, relatórios. A **rastreabilidade** liga a base de teste (requisito) às condições, casos e resultados. Com ela é possível responder quais requisitos foram cobertos e qual o impacto de uma mudança.',
            },
            {
              tipo: 'lista',
              itens: [
                'Sem rastreabilidade, a **cobertura** é um palpite.',
                'Com rastreabilidade, um requisito alterado aponta os casos a revisar.',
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
          titulo: 'Papéis e habilidades',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O programa reconhece dois papéis: **gestão de teste** (planejar, monitorar, controlar, liderar a equipe) e **teste** (analisar, modelar, implementar e executar). Uma pessoa pode acumular os dois. As habilidades valorizadas são técnicas e também humanas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Exemplos'],
              linhas: [
                ['Conhecimento de teste', 'técnicas, análise, modelagem'],
                ['Conhecimento do domínio e de tecnologia', 'regras do negócio, ferramentas'],
                ['Comunicação', 'relatar defeito sem culpar, escutar'],
                ['Pensamento analítico e crítico', 'questionar requisitos, ver riscos'],
                ['Curiosidade e atenção ao detalhe', 'perceber o que foge do padrão'],
              ],
              legenda: 'Habilidades humanas pesam tanto quanto as técnicas.',
            },
          ],
        },
        {
          titulo: 'Abordagem da equipe completa e independência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na **abordagem da equipe completa**, qualquer pessoa com conhecimento pode ajudar a garantir a qualidade: a qualidade é responsabilidade de todos. Já a **independência do teste** (quem testa não é quem escreveu) aumenta a chance de achar defeitos por viés diferente, mas pode gerar isolamento e demora. O equilíbrio é o ideal.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'atividades = ["planejamento", "analise", "modelagem",\n              "implementacao", "execucao", "conclusao"]\nfor i, nome in enumerate(atividades, start=1):\n    print(i, nome)\n# monitoramento e controle acontece durante todas as outras',
              legenda:
                'Lembrete: **monitoramento e controle** corre em paralelo às demais atividades, e não depois delas.',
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
          titulo: 'Ligando produto à atividade',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Leia o produto citado',
                  texto: 'Exemplo: "procedimentos de teste e dados preparados".',
                },
                {
                  titulo: 'Pergunte o que falta',
                  texto: 'Se ainda não executou, está antes da execução.',
                },
                {
                  titulo: 'Relacione à atividade',
                  texto: 'Preparar dados e ordem de execução é **implementação**.',
                },
                {
                  titulo: 'Confira o verbo',
                  texto: 'Escolher o que testar é **análise**; definir como é **modelagem**.',
                },
                {
                  titulo: 'Cheque a alternativa',
                  texto: 'Descarte as que trocam análise e modelagem.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Requisito: "cupom de 10% para compras acima de 100"\nAnálise    -> condição de teste: desconto aplicado acima de 100\nModelagem  -> casos: compra 99, compra 100, compra 101\nImplementação -> dados do cupom + ordem dos casos\nExecução   -> rodar e comparar resultado esperado x real',
              legenda: 'Mesmo requisito, **quatro atividades** com produtos diferentes.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Liste as **sete atividades** na ordem lógica e diga o produto de cada uma.',
                'Explique a diferença entre **condição de teste** e **caso de teste**.',
                'Dê um exemplo de **rastreabilidade** entre requisito e caso.',
                'Aponte uma vantagem e uma desvantagem da **independência** do teste.',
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
              texto: 'Trocar **análise** (o que testar) por **modelagem** (como testar).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Achar que as atividades são **fases sequenciais rígidas** em qualquer projeto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Esquecer que **conclusão** inclui arquivar testware e registrar lições aprendidas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Independência total não é sempre melhor: o excesso de distância reduz o conhecimento do contexto.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a base de teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **base de teste** é o conjunto de informações usado para analisar e modelar: requisitos, histórias, modelos de negócio, código e riscos. Quando a base é ruim (ambígua, incompleta), o problema se propaga para tudo o que vem depois. Testar a própria base, por meio de revisões, é um dos usos mais baratos do tempo de teste.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Decore o **produto de cada atividade**: as questões descrevem o produto e pedem a atividade.',
                'Saiba as responsabilidades dos **dois papéis** e que uma pessoa pode ter os dois.',
                'Lembre que a equipe completa **não elimina** a necessidade de especialistas em teste.',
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
                'Em times ágeis, as atividades aparecem em miniatura em cada história: refinar critérios, criar casos, preparar dados, executar e fechar. Manter a **rastreabilidade** simples (por exemplo, um identificador de requisito em cada caso) já evita perder cobertura quando o escopo muda. Vale ainda registrar, ao fechar cada ciclo, o que funcionou e o que atrasou: essas **lições aprendidas** são a matéria-prima da melhoria do processo e costumam render perguntas de entrevista sobre como você contribui além de executar casos.',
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
                  'Atividades',
                  'planejamento, monitoramento e controle, análise, modelagem, implementação, execução, conclusão',
                ],
                ['Testware', 'todos os produtos de trabalho do teste'],
                ['Rastreabilidade', 'liga requisito, caso e resultado'],
                ['Papéis', 'gestão de teste e teste'],
                ['Equipe completa', 'qualidade é de todos'],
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
                ['O que define o como testar?', 'modelagem'],
                ['O que define o que testar?', 'análise'],
                ['Monitoramento acontece quando?', 'durante todas as atividades'],
                ['Independência tem só vantagens?', 'não, pode gerar isolamento'],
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
                'Próxima aula: **Testes no ciclo de desenvolvimento**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
