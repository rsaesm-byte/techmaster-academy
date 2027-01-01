import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ctfl.m01.a03',
  resumo:
    'Testes no ciclo de desenvolvimento no CTFL 4.0: shift-left, TDD, ATDD, BDD, DevOps, níveis de teste, componente, integração, sistema, aceite, tipos funcional e não funcional, caixa-preta e caixa-branca, confirmação, regressão, manutenção e análise de impacto',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O teste depende do modelo de ciclo de vida',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em modelos **sequenciais** (como cascata), o teste costuma vir após a construção. Em modelos **iterativos e incrementais**, ele ocorre em cada iteração e exige muita **regressão**. O programa pede que você saiba adaptar o teste ao modelo, e não o contrário.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine construir uma casa de uma vez e só inspecionar no fim, ou inspecionar **cada cômodo** ao ficar pronto. A segunda forma acha rachaduras antes de pintar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Ideia', 'Quando aparece'],
              linhas: [
                [
                  'Shift-left',
                  'testar o mais cedo possível',
                  'revisão de requisitos, testes no código',
                ],
                ['TDD', 'escrever o teste antes do código', 'nível de componente'],
                ['ATDD', 'testes derivados dos critérios de aceite', 'com o cliente'],
                ['BDD', 'comportamento em linguagem dado/quando/então', 'com negócio e time'],
                ['DevOps', 'integração e entrega contínuas com testes automáticos', 'pipeline'],
              ],
              legenda:
                'Todas as práticas puxam o teste para **antes** e para **mais perto** de quem constrói.',
            },
          ],
        },
        {
          titulo: 'Níveis de teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Níveis são **grupos de atividades organizados e gerenciados juntos**, cada um com objetivos, base de teste e responsáveis próprios.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Foco', 'Base de teste comum'],
              linhas: [
                ['Componente', 'unidades isoladas', 'código e projeto detalhado'],
                [
                  'Integração de componentes',
                  'interfaces entre componentes',
                  'projeto de software',
                ],
                ['Sistema', 'comportamento do sistema completo', 'requisitos e casos de uso'],
                ['Integração de sistemas', 'interação entre sistemas', 'arquitetura e contratos'],
                ['Aceite', 'prontidão para uso', 'necessidades do negócio'],
              ],
              legenda:
                'O aceite pode ser **do usuário (UAT)**, operacional, contratual/regulamentar, alfa ou beta.',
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
          titulo: 'Tipos de teste',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **tipo de teste** é um grupo de atividades com um objetivo de qualidade. Níveis e tipos se cruzam: dá para fazer teste de desempenho em nível de sistema ou de componente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Pergunta', 'Exemplo'],
              linhas: [
                ['Funcional', 'o sistema faz o que deve?', 'calcular o frete'],
                [
                  'Não funcional',
                  'como ele se comporta?',
                  'tempo de resposta, usabilidade, segurança',
                ],
                ['Caixa-preta', 'baseado na especificação', 'partição de equivalência'],
                ['Caixa-branca', 'baseado na estrutura', 'cobertura de decisão'],
                ['Confirmação', 'a correção funcionou?', 'reexecutar o caso que falhou'],
                ['Regressão', 'algo que funcionava quebrou?', 'reexecutar testes existentes'],
              ],
              legenda: 'Regressão é o grande alvo da **automação**.',
            },
          ],
        },
        {
          titulo: 'Teste de manutenção',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Depois de o sistema entrar em produção, alterações (correções, melhorias, migrações) exigem **teste de manutenção**. Antes de testar, faz-se a **análise de impacto**, que estima o que a mudança pode afetar e define o escopo de regressão. Uma mudança pequena pode tocar módulos distantes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const testes = [\n  { nome: "login", modulo: "acesso" },\n  { nome: "pagar com cartao", modulo: "pagamento" },\n  { nome: "gerar recibo", modulo: "pagamento" },\n];\nconst alterado = "pagamento";\nconst regressao = testes.filter((t) => t.modulo === alterado);\nconsole.log(regressao.map((t) => t.nome));',
              legenda:
                'Uma análise de impacto simples seleciona **regressão por módulo alterado**; na prática, a análise considera também dependências.',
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
          titulo: 'Escolhendo nível e tipo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique o objeto testado',
                  texto: 'Uma função isolada é componente; duas telas integradas são integração.',
                },
                {
                  titulo: 'Identifique o objetivo',
                  texto: 'Conferir a regra de negócio é funcional; medir o tempo é não funcional.',
                },
                {
                  titulo: 'Identifique a base',
                  texto: 'Especificação aponta caixa-preta; código aponta caixa-branca.',
                },
                {
                  titulo: 'Veja o momento',
                  texto: 'Depois de corrigir é confirmação; depois de mudar é regressão.',
                },
                { titulo: 'Confirme o modelo', texto: 'No ágil, tudo acontece a cada iteração.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Defeito corrigido no cálculo de desconto:\n1. teste de confirmação -> reexecutar o caso que falhou\n2. teste de regressão   -> reexecutar casos do módulo de pagamento\n3. análise de impacto   -> listar módulos que usam o cálculo',
              legenda: 'A ordem mais comum: **confirmar**, depois **regredir**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Explique **TDD**, **ATDD** e **BDD** em uma frase cada.',
                'Dê um exemplo de teste **funcional** e um **não funcional** para uma loja virtual fictícia.',
                'Cite dois motivos para automatizar **regressão**.',
                'Diferencie **teste de confirmação** de **teste de regressão**.',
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
              texto: 'Confundir **nível** (onde) com **tipo** (o quê).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: 'Dizer que o teste de **manutenção** só ocorre quando há defeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                'Achar que **caixa-branca** só existe no nível de componente: pode ser aplicada em outros níveis.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Confirmação** volta ao caso que falhou; **regressão** procura efeitos colaterais.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que regressão cresce',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada iteração acrescenta funcionalidades, e cada uma pode interferir nas anteriores. Sem automação, o custo da regressão cresce a cada ciclo até esmagar o time. Por isso a **pirâmide de testes** (tema do capítulo 5) defende muitos testes rápidos de componente e menos testes lentos de interface.',
            },
          ],
        },
        {
          titulo: 'Para a prova',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Capítulo 2: **6 questões**; domine níveis, tipos e os três tipos de manutenção.',
                'Saiba associar práticas (**TDD**, **ATDD**, **BDD**) ao que elas orientam.',
                'Reconheça **shift-left** como princípio, não como ferramenta.',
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
                'Em pipelines de entrega contínua, cada alteração dispara testes de componente e de integração; só o que passa avança. O papel do testador muda de executar testes para **desenhar boas verificações**, cuidar da confiabilidade dos testes automáticos e explorar o que a automação não cobre. Na entrevista, vale mostrar que você entende a **lógica de custo**: automatizar o que é repetitivo, estável e de alto valor, e reservar a exploração manual para o que é novo, arriscado ou difícil de prever. Também ajuda explicar como você priorizaria a regressão quando o tempo é curto, partindo dos módulos alterados e das áreas de maior risco.',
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
                ['Níveis', 'componente, integração, sistema, aceite'],
                ['Tipos', 'funcional, não funcional, caixa-preta, caixa-branca'],
                ['Confirmação', 'reexecutar o que falhou'],
                ['Regressão', 'achar efeitos colaterais'],
                ['Shift-left', 'testar cedo'],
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
                ['TDD escreve o quê primeiro?', 'o teste'],
                ['Qual teste segue uma mudança em produção?', 'manutenção'],
                ['O que antecede o teste de manutenção?', 'análise de impacto'],
                ['UAT é nível de quê?', 'aceite'],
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
                'Próxima aula: **Testes estáticos**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
