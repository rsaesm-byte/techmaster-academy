import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'devops.m01.a03',
  resumo:
    'Entrega e implantação contínuas: ambientes, homologação, rolling, blue-green, canário, rollback, feature flags, migração de banco, liberação gradual, plano de volta, indicadores',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Entregar com tranquilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Depois da integração contínua, o próximo passo é tornar a **liberação** para produção um evento comum, sem sustos. **Entrega contínua (CD)** significa que todo código aprovado no pipeline está **pronto para ir à produção** a qualquer momento; a decisão de liberar é de negócio. Na **implantação contínua**, a liberação é **automática**: passou em todas as verificações, vai para produção.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A diferença é um botão: na **entrega** contínua alguém aperta o botão de liberar; na **implantação** contínua o sistema aperta sozinho quando tudo está verde.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Quem decide a liberação', 'Requisito forte'],
              linhas: [
                ['Integração contínua', 'não se aplica', 'build e testes automáticos'],
                ['Entrega contínua', 'uma pessoa, com um clique', 'pacote sempre pronto'],
                [
                  'Implantação contínua',
                  'o próprio pipeline',
                  'testes e monitoramento muito confiáveis',
                ],
              ],
              legenda:
                'Nem toda empresa precisa chegar à implantação contínua; a entrega contínua já traz grande ganho.',
            },
          ],
        },
        {
          titulo: 'O caminho pelos ambientes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ambiente', 'Finalidade', 'Quem usa'],
              linhas: [
                ['Desenvolvimento', 'experimentar e integrar', 'equipe técnica'],
                [
                  'Homologação',
                  'testar com dados e configuração parecidos com produção',
                  'qualidade e área de negócio',
                ],
                ['Produção', 'atender os usuários reais', 'todos'],
              ],
              legenda:
                'Quanto mais parecido com produção for o ambiente de testes, menos surpresas na liberação.',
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
          titulo: 'Estratégias de implantação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Como funciona', 'Vantagem', 'Cuidado'],
              linhas: [
                [
                  'Rolling',
                  'atualiza os servidores aos poucos',
                  'usa poucos recursos extras',
                  'duas versões convivem por um tempo',
                ],
                [
                  'Blue-green',
                  'dois ambientes idênticos; o tráfego troca de um para o outro',
                  'volta rápida, basta trocar de novo',
                  'custa o dobro em recursos',
                ],
                [
                  'Canário',
                  'libera para uma pequena parte dos usuários e observa',
                  'descobre problemas com impacto pequeno',
                  'exige boas métricas',
                ],
              ],
              legenda:
                'A escolha depende do risco, do custo e da capacidade de observar o sistema.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O nome **canário** vem dos canários usados em minas: eram os primeiros a sentir o ar ruim e serviam de alerta para os mineiros.',
            },
          ],
        },
        {
          titulo: 'Rollback e feature flags',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Rollback** é voltar à versão anterior quando a nova apresenta problemas. Ele deve ser **planejado antes** da liberação, com o tempo esperado e quem o aciona. As **feature flags** vão além: o código novo é implantado **desligado** e só é ativado por configuração. Assim, **implantar** (colocar o código no ar) e **liberar** (expor ao usuário) viram decisões separadas.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const percentual = 10;\nfunction usaCanario(idUsuario) {\n  return idUsuario % 100 < percentual;\n}\nlet novos = 0;\nfor (let id = 1; id <= 200; id++) {\n  if (usaCanario(id)) novos++;\n}\nconsole.log(novos + " de 200 usuarios veem a versao nova");',
              legenda:
                'Usar o **id do usuário** garante que a mesma pessoa veja sempre a mesma versão, sem alternar a cada acesso.',
            },
          ],
        },
        {
          titulo: 'Cuidado com o banco de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Mudanças no banco são as mais difíceis de desfazer. A regra prática é fazer migrações **compatíveis com a versão antiga e a nova** durante a transição: primeiro **adicionar** uma coluna, depois fazer o código usá-la e só bem depois **remover** a antiga. Assim o rollback do código não quebra por causa do banco.',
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
          titulo: 'Roteiro de liberação gradual',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Implante sem expor',
                  texto: 'A versão nova entra em produção, mas sem receber usuários.',
                },
                { titulo: 'Libere para poucos', texto: 'Comece com 1 a 5% dos usuários.' },
                {
                  titulo: 'Observe',
                  texto: 'Compare erros, tempo de resposta e reclamações com a versão anterior.',
                },
                {
                  titulo: 'Amplie por etapas',
                  texto: '25%, 50% e 100% se os indicadores se mantiverem.',
                },
                { titulo: 'Volte se piorar', texto: 'Rollback ou desligar a feature flag.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Liberação: versão 2.4 do portal (FICTÍCIO)\nAmbientes: desenvolvimento > homologação > produção\nEstratégia: canário\n  Fase 1:   5% dos usuários por 1 hora\n  Fase 2:  25% se erros < 1%\n  Fase 3: 100% se erros < 1%\nRollback: reativar a versão 2.3 em até 10 minutos',
              legenda:
                'O plano deixa claro **quando avançar** e **como voltar**, antes de começar.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha entre **rolling**, **blue-green** e **canário** para um sistema bancário interno e justifique.',
                'Escreva o plano de rollback de uma liberação, com **tempo máximo** e **quem decide**.',
                'Explique como uma **feature flag** ajudaria a liberar uma tela nova só para o time de testes.',
                'Liste **três indicadores** que você observaria durante um canário.',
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
                '**Liberar sem plano de volta**: se algo der errado, a equipe improvisa sob pressão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Homologação muito diferente de produção**: os testes passam e o problema aparece só depois.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Liberar sexta-feira no fim do dia** sem monitoramento: um problema fica sem ninguém olhando.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acumular feature flags antigas** e nunca removê-las: o código vira um labirinto.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Migrações de banco que **apagam dados** não têm rollback real. Faça cópia e planeje com antecedência.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que liberar mais vezes é mais seguro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Parece contraditório, mas quem libera com frequência erra **menos** por liberação. Cada mudança é pequena, o processo é ensaiado e automatizado, e o rollback é praticado. Já quem libera uma vez por trimestre acumula centenas de mudanças e trata cada liberação como um evento de alto risco. A frequência transforma a liberação em **rotina**, e rotina bem automatizada tem menos falhas humanas.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Entrega x implantação contínua?** Na entrega, a liberação é decisão humana; na implantação, é automática.',
                '**O que é canário?** Liberar para poucos usuários e observar antes de ampliar.',
                '**O que é blue-green?** Dois ambientes idênticos com troca de tráfego.',
                '**Para que servem feature flags?** Separar implantar de liberar e permitir desligar rápido.',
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
                'Em empresas com muitos usuários, as liberações costumam seguir uma **janela combinada**, com comunicação prévia ao suporte e plano de contingência. Quem atua no atendimento precisa saber **quando** uma mudança entra no ar, para reconhecer mais rápido um chamado relacionado a ela. Quem atua com testes participa da **homologação** e da decisão de avançar de fase. Conhecer as estratégias de liberação ajuda a entender por que algumas pessoas recebem uma novidade antes de outras.',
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
                ['Entrega contínua', 'código sempre pronto para produção, com liberação humana'],
                ['Implantação contínua', 'liberação automática quando tudo passa'],
                ['Canário', 'liberar para poucos e observar'],
                ['Blue-green', 'dois ambientes com troca de tráfego'],
                ['Rollback', 'voltar à versão anterior'],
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
                  'O que separa feature flag e implantação?',
                  'o código vai desligado e é ligado depois',
                ],
                ['Por que planejar o rollback antes?', 'para agir rápido sob pressão'],
                ['Qual ambiente é parecido com produção?', 'homologação'],
                [
                  'Como o banco afeta o rollback?',
                  'migrações precisam ser compatíveis com as duas versões',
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
                'Próxima aula: **Contêineres e infraestrutura como código**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
