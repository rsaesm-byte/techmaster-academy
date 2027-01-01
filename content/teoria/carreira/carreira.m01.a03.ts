import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'carreira.m01.a03',
  resumo:
    'MVP e validação de hipóteses: produto mínimo viável, ciclo construir medir aprender, métricas, conversão, critérios de decisão, pivotar, persistir ou abandonar, testes baratos, página de interesse',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Testar antes de construir tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **MVP** (produto mínimo viável) é a **versão mais simples** que permite testar uma hipótese com pessoas reais. Em vez de passar meses construindo um sistema completo, você cria o **mínimo** para aprender se o problema existe e se as pessoas querem a solução.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Antes de abrir um restaurante, um cozinheiro vende **marmitas** para vizinhos. Se gostarem e repetirem o pedido, vale investir em um ponto; se não, ele perdeu pouco.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de MVP', 'Como é', 'Exemplo'],
              linhas: [
                [
                  'Página de interesse',
                  'descreve a ideia e coleta e-mails',
                  'formulário "quero testar"',
                ],
                [
                  'Protótipo',
                  'telas navegáveis sem programar tudo',
                  'desenhos no papel ou em ferramenta de design',
                ],
                [
                  'Manual por trás',
                  'o serviço existe, mas feito à mão',
                  'responder pedidos pelo WhatsApp',
                ],
                ['Versão enxuta', 'uma só função funcionando', 'só o aviso de estoque baixo'],
              ],
              legenda: 'Escolha o teste **mais barato** que responde à sua pergunta.',
            },
          ],
        },
        {
          titulo: 'Construir, medir, aprender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O MVP faz parte de um **ciclo**: construir algo pequeno, **medir** o comportamento das pessoas e **aprender** com os números para decidir o próximo passo.',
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
          titulo: 'Métricas e critérios de decisão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Antes do teste, escreva **o que vai medir** e **qual resultado significa sucesso**. Assim você evita interpretar os números de acordo com o desejo. Um exemplo: "se pelo menos 10% dos visitantes deixarem o e-mail, a hipótese está confirmada".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Métrica', 'Cálculo', 'Exemplo'],
              linhas: [
                ['Taxa de conversão', 'ações ÷ visitantes', '12 ÷ 100 = 12%'],
                ['Retenção', 'quem volta ÷ quem começou', '8 ÷ 20 = 40%'],
                [
                  'Custo por cliente',
                  'gasto em divulgação ÷ novos clientes',
                  'R$ 200 ÷ 10 = R$ 20',
                ],
              ],
              legenda: 'Um número só tem sentido **comparado a uma meta** definida antes.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const visitantes = 120;\nconst cadastros = 15;\nconst meta = 0.10; // 10% (definida antes do teste)\nconst conversao = cadastros / visitantes;\nconsole.log("Conversao: " + (conversao * 100).toFixed(1) + "%");\nconsole.log(conversao >= meta ? "Persistir" : "Ajustar ou abandonar");',
              legenda: 'Comparar com a **meta definida antes** reduz o viés de interpretação.',
            },
          ],
        },
        {
          titulo: 'Persistir, pivotar ou abandonar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com os resultados, há três caminhos: **persistir** (a hipótese foi confirmada), **pivotar** (mudar o cliente, o problema ou a solução mantendo o aprendizado) ou **abandonar** (não há demanda suficiente). Abandonar cedo é uma **vitória de aprendizado**, pois economiza tempo e recursos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Poucas pessoas no teste geram resultados frágeis. Use os números como **indício**, e não como prova definitiva.',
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
          titulo: 'Planejando um teste de MVP',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha a hipótese mais arriscada',
                  texto: 'A que, se falsa, derruba o projeto.',
                },
                {
                  titulo: 'Defina o teste mais barato',
                  texto: 'Página, protótipo ou atendimento manual.',
                },
                { titulo: 'Defina a métrica e a meta', texto: 'Antes de começar.' },
                {
                  titulo: 'Execute com um grupo pequeno',
                  texto: 'Registre os números e comentários.',
                },
                { titulo: 'Decida', texto: 'Persistir, pivotar ou abandonar, com base na meta.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Plano de teste (fictício)\nHipótese: donos de lojas querem aviso de estoque baixo.\nTeste: página de interesse + 2 semanas de divulgação em grupos locais.\nMétrica: cadastros ÷ visitantes.\nMeta: pelo menos 10%.\nResultado: 12,5% -> persistir e fazer um protótipo.',
              legenda: 'O plano cabe em poucas linhas e evita meses de trabalho sem evidência.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Proponha **dois tipos de MVP** para uma ideia sua e compare o custo de cada um.',
                'Defina **métrica e meta** para um teste de interesse.',
                'Calcule a conversão de **8 cadastros em 90 visitas**.',
                'Explique a diferença entre **pivotar** e **abandonar**.',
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
              texto: '**MVP grande demais**: vira o produto completo disfarçado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem meta definida**: qualquer resultado parece bom.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar com amigos e familiares** que elogiam por simpatia.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Medir vaidade** (curtidas) em vez de ação (cadastros, pedidos).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ao coletar e-mails ou dados de pessoas, informe a **finalidade** e respeite a **LGPD**, pedindo apenas o necessário.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o aprendizado validado',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A ideia central é que o progresso de uma startup não se mede por linhas de código, mas por **aprendizado validado**: informações novas e verificadas sobre clientes e mercado. Um MVP bem planejado é um **experimento**: tem hipótese, procedimento, medida e critério de decisão. Em software, experimentos podem ser **testes A/B** (duas versões comparadas), **lançamentos graduais** para parte dos usuários e **entrevistas** após o uso. O cuidado estatístico é básico: amostras pequenas e grupos enviesados levam a conclusões erradas.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é MVP?** A versão mais simples que testa uma hipótese.',
                '**O que é pivotar?** Mudar de direção mantendo o aprendizado.',
                '**Por que definir meta antes?** Para evitar interpretar números a favor do desejo.',
                '**Melhor métrica?** Ações concretas, não elogios.',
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
                'Mesmo em empresas estabelecidas, novas funcionalidades passam por pilotos com grupos pequenos antes de serem liberadas a todos. Quem sabe desenhar um teste simples, medir e apresentar os resultados ajuda a empresa a evitar projetos caros sem demanda. Na carreira pessoal, a mesma lógica serve para testar áreas de interesse, como um curso curto ou um pequeno projeto, antes de mudar de rumo. Registre cada experimento em uma página curta: hipótese, teste, meta, resultado e decisão. Com o tempo, esse histórico mostra **o que já foi aprendido** e evita repetir testes. Também ajuda a explicar, em entrevistas, como você toma decisões com base em evidências.',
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
                ['MVP', 'versão mínima para testar hipótese'],
                ['Ciclo', 'construir, medir, aprender'],
                ['Meta', 'definida antes do teste'],
                ['Decisão', 'persistir, pivotar ou abandonar'],
                ['Métrica útil', 'ações concretas'],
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
                ['Abandonar cedo é falha?', 'não, é aprendizado'],
                ['Conversão de 12 em 100?', '12%'],
                ['Testar só com amigos?', 'evite'],
                ['Dados de pessoas?', 'LGPD e mínimo necessário'],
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
                'Próxima aula: **Ética profissional, licenças e uso responsável de dados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
