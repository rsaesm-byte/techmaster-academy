import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m02.a02',
  resumo:
    'Escolher modelo e modo: resposta rápida, raciocínio estendido, busca na web, data de corte, tokens de raciocínio, custo e tempo, verificação de fontes, documentos longos, sinais para trocar de modo, RAG, modelos pequenos e grandes, ferramentas de cálculo.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ferramenta certa para a tarefa certa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Assistentes oferecem **modos e modelos** diferentes. Em geral: o modo **rápido** serve para tarefas simples; o modo de **raciocínio** dedica tempo a **problemas de várias etapas**; a **busca na web** traz **fatos recentes com fontes**. Usar o modo certo **poupa tempo**, **custo** e **erros**. E, em todos os casos, **confira as fontes**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como escolher **o meio de transporte**: para ir à padaria, vá a pé (resposta rápida); para uma viagem complicada com conexões, planeje a rota (raciocínio); para saber o **trânsito agora**, consulte um aplicativo em tempo real (busca).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Modo indicado', 'Por quê'],
              linhas: [
                ['reescrever, resumir, traduzir', 'rápido', 'pouca lógica, alta velocidade'],
                [
                  'contas, lógica, planejamento, código difícil',
                  'raciocínio',
                  'várias etapas a verificar',
                ],
                ['notícia de hoje, preço, lei atual', 'busca na web', 'o modelo tem data de corte'],
                ['documento longo seu', 'anexar e pedir trechos citados', 'base no seu material'],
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
          titulo: 'Data de corte e busca',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Todo modelo tem **data de corte**: **não conhece o que aconteceu depois**. A **busca** recupera páginas e as coloca no **contexto** (uma forma de **RAG**), permitindo respostas **atuais e com links**. Mas a busca pode trazer **páginas ruins, desatualizadas ou enviesadas**: **leia as fontes**, e não apenas a resposta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sem busca', 'Com busca'],
              linhas: [
                [
                  'responde com o que "aprendeu" até a data de corte',
                  'consulta a web no momento da pergunta',
                ],
                ['pode errar sobre fatos recentes', 'pode citar fontes e datas'],
                ['mais rápido e barato', 'mais lento, depende da qualidade dos sites'],
                ['bom para conceitos estáveis', 'bom para preços, notícias, leis, versões'],
              ],
            },
          ],
        },
        {
          titulo: 'Modo de raciocínio: quando vale?',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Modelos de **raciocínio** gastam **tokens extras** em etapas internas antes de responder. Isso **aumenta custo e tempo**, mas melhora **lógica, matemática, código e planejamento**. Para tarefas simples, podem ser **exagero**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Regras práticas (FICTÍCIAS, para adaptar):\nSE a tarefa é simples e sem risco            -> modo rápido\nSE há várias etapas, restrições ou contas     -> modo de raciocínio\nSE depende de fato atual                      -> busca na web + conferir fontes\nSE usa documento seu                          -> anexar e pedir trechos citados\nSE o resultado será usado em decisão/público  -> verificar sempre, qualquer modo',
              legenda:
                '**Comece simples**; suba o nível quando a resposta **falhar** ou a tarefa **exigir**.',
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
          titulo: 'Roteiro: decidir o modo em 30 segundos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Classifique a tarefa',
                  texto: 'Simples, de várias etapas ou dependente de fato atual?',
                },
                { titulo: 'Escolha o modo inicial', texto: 'Rápido, raciocínio ou busca.' },
                {
                  titulo: 'Formule o pedido com critérios',
                  texto: 'Formato, público, restrições.',
                },
                {
                  titulo: 'Leia a resposta com desconfiança',
                  texto: 'Há contas? Datas? Números? Fontes?',
                },
                { titulo: 'Troque de modo se necessário', texto: 'Veja os sinais abaixo.' },
                { titulo: 'Confira as fontes', texto: 'Abra os links e verifique.' },
                { titulo: 'Registre o que funcionou', texto: 'Crie seu guia pessoal.' },
                { titulo: 'Revise periodicamente', texto: 'Os modos e os modelos evoluem.' },
              ],
            },
          ],
        },
        {
          titulo: 'Sinais para trocar de modo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sinal', 'Ação'],
              linhas: [
                [
                  'erro repetido em conta ou lógica',
                  'tentar o modo de **raciocínio** ou pedir para **executar código**',
                ],
                ['resposta sem fonte sobre algo recente', 'usar **busca**'],
                ['resposta lenta para algo simples', 'voltar ao **modo rápido**'],
                ['documento longo', '**anexar** e pedir **trechos citados**'],
                ['resposta genérica', 'adicionar **contexto** e **exemplos**'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Comparando custo aproximado (números FICTÍCIOS, só para raciocinar)\ntokens_resposta_rapida = 400\ntokens_raciocinio = 400 + 3000      # "pensamento" interno extra\npreco_por_mil = 0.01                # preço fictício\n\nfor nome, tokens in (("rápido", tokens_resposta_rapida), ("raciocínio", tokens_raciocinio)):\n    print(f"{nome:11s} ~{tokens} tokens ~ R$ {tokens / 1000 * preco_por_mil:.3f}")',
              legenda:
                'O modo de raciocínio pode custar **várias vezes mais**. Por isso a escolha importa quando o uso é **em escala** (milhares de chamadas).',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em automações e integrações, a **escolha do modelo** afeta **custo, velocidade e qualidade**. Times maduros usam **modelos pequenos** para tarefas de **alto volume e baixa complexidade**, e **modelos maiores** para os **casos difíceis**.',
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
              texto: '**Perguntar fatos recentes sem busca** e confiar na resposta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Usar o raciocínio para tudo**: lento e caro.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Aceitar fontes sem abrir os links.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Achar que raciocínio elimina alucinação**: reduz, mas não elimina.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Pedir contas longas "de cabeça"** ao modelo em vez de executar código.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não reparar na data** das páginas citadas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Fontes citadas nem sempre dizem o que a resposta afirma.** Abra o link e confirme que o trecho **realmente sustenta** a afirmação, principalmente em temas de **saúde, direito e finanças**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Alguém perguntou o **valor de um imposto** e recebeu uma alíquota **antiga** sem aviso. Ao repetir a pergunta **com busca** e **abrir a página oficial**, viu que havia **mudança recente**. Passou a incluir no prompt: "**use fontes oficiais e informe a data da informação**".',
            },
          ],
        },
        {
          titulo: 'Por dentro: raciocínio, contexto e amostragem',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os modelos de **raciocínio** são treinados para produzir **cadeias de pensamento internas** (tokens que não aparecem integralmente ao usuário) e **explorar caminhos** antes da resposta final, o que melhora o desempenho em problemas que exigem **planejamento e verificação**. Muitos serviços permitem ajustar **o esforço de raciocínio**. O **custo** é proporcional aos **tokens de entrada e de saída**, inclusive os de raciocínio. A **busca** funciona como **RAG**: a consulta gera **resultados**, que são **filtrados, resumidos e inseridos no contexto**; a resposta **herda a qualidade** dessas fontes. Sobre **contas**, modelos **não calculam**: **preveem tokens** que se parecem com contas; por isso, ferramentas de **execução de código** (calculadora, Python) são **mais confiáveis**. **Documentos longos** ocupam a janela de contexto e podem sofrer com o efeito de "**perdido no meio**" (informações do meio têm menos atenção): peça **trechos citados**, divida em partes e **confira**. Em **produção**, use **avaliações automatizadas** (conjuntos de teste) para comparar modelos e modos em **suas** tarefas, e não só em *benchmarks* públicos.',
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
                ['Rápido', 'tarefas simples'],
                ['Raciocínio', 'várias etapas, lógica, código difícil; mais lento e caro'],
                ['Busca', 'fatos recentes, com fontes'],
                ['Data de corte', 'o modelo não conhece o que veio depois'],
                ['Contas', 'use execução de código'],
                ['Sempre', 'confira as fontes e a data'],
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
                ['Quando usar a busca na web?', 'quando a informação é recente ou pode ter mudado'],
                ['Qual o custo do modo de raciocínio?', 'mais tokens, mais tempo e mais custo'],
                ['O que é a data de corte?', 'a data até a qual o modelo foi treinado'],
                [
                  'Por que abrir os links citados?',
                  'para confirmar que a fonte realmente sustenta a afirmação',
                ],
                [
                  'Como obter contas confiáveis?',
                  'pedindo ao assistente que execute código ou usando uma calculadora',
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
                'Próxima aula: **Arquivos, imagens e dados: use com cuidado**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
