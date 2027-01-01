import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'testes.m01.a04',
  resumo:
    'Automação de testes e TestComplete: quando automatizar, pirâmide de testes, scripts C# e JavaScript, reconhecimento de objetos, checkpoints, teste orientado a dados, palavras-chave, esperas por condição, teste instável flaky, pipeline, manutenção',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Automatizar o que compensa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Automação de testes** significa escrever **scripts** que executam casos e comparam o resultado sozinhos. Ela brilha em **regressão** (repetida a cada entrega), em cenários com **muitos dados** e em execuções **noturnas**. Não substitui o **teste exploratório**, em que uma pessoa investiga o sistema com curiosidade.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Automação é como uma **máquina de conferir notas**: rápida e incansável no que é previsível, mas incapaz de estranhar algo que nunca viu.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Vale automatizar', 'Não vale automatizar'],
              linhas: [
                ['regressão executada muitas vezes', 'teste exploratório e de estética'],
                ['fluxos estáveis e críticos', 'telas que mudam toda semana'],
                ['muitos dados e combinações', 'caso rodado uma única vez'],
                ['verificação com resultado claro', 'julgamento subjetivo'],
              ],
              legenda:
                'Automatize **pouco e bem** primeiro; o custo de manutenção cresce com o número de scripts.',
            },
          ],
        },
        {
          titulo: 'O TestComplete',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **TestComplete** é uma ferramenta de **automação de interface** que cobre **desktop** (incluindo aplicações corporativas como ERPs), **web** e **mobile**. Os scripts podem ser escritos em linguagens como **C#** ou **JavaScript**, entre outras, ou criados por **palavras-chave** em uma interface visual. Detalhes de versão e recursos mudam: consulte sempre a documentação oficial.',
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
          titulo: 'Peças de um teste automatizado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Peça', 'Função', 'Cuidado'],
              linhas: [
                ['Script', 'passos automatizados', 'pequeno, com uma intenção'],
                [
                  'Reconhecimento de objetos',
                  'localiza botões e campos por propriedades',
                  'evite depender de posição na tela',
                ],
                [
                  'Checkpoint (verificação)',
                  'compara obtido com esperado',
                  'sempre verifique algo',
                ],
                [
                  'Dados externos',
                  'mesmo teste, várias entradas',
                  'arquivo ou planilha fora do código',
                ],
                ['Relatório', 'mostra o que passou e falhou', 'guarde evidências'],
              ],
              legenda:
                'Se um botão muda de lugar mas mantém o nome, um script por **propriedades** continua funcionando; um por **coordenadas** quebra.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Centralize os **localizadores** em um só lugar: quando a tela muda, você ajusta **uma vez**, não em cem scripts.',
            },
          ],
        },
        {
          titulo: 'A pirâmide de testes',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Quantidade ideal', 'Características'],
              linhas: [
                ['Componente (base)', 'muitos', 'rápidos, baratos, estáveis'],
                ['Integração (meio)', 'vários', 'custo médio'],
                ['Interface (topo)', 'poucos', 'lentos, frágeis, mais caros'],
              ],
              legenda:
                'Como o TestComplete automatiza a **interface**, use-o para os fluxos **mais importantes**, não para tudo.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const historico = {\n  "login": [true, true, true, true],\n  "busca de cliente": [true, false, true, true],\n  "emitir nota": [false, false, false, false],\n};\nfor (const nome in historico) {\n  const r = historico[nome];\n  const passou = r.filter(Boolean).length;\n  let situacao = "estavel";\n  if (passou === 0) situacao = "quebrado";\n  else if (passou < r.length) situacao = "INSTAVEL";\n  console.log(nome + ": " + situacao);\n}',
              legenda:
                'Acompanhar o **histórico** revela testes instáveis antes que a equipe perca a confiança na suíte.',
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
          titulo: 'Roteiro de um script',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Teste: emitir pedido (FICTÍCIO)\n  abrir aplicativo\n  entrar com usuario_de_teste\n  para cada linha em pedidos.csv:\n    preencher cliente e produto\n    confirmar\n    verificar que status == "Criado"\n  fechar aplicativo',
              legenda:
                'Preparação, repetição com dados externos, verificação e limpeza: a estrutura serve em qualquer ferramenta.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Escolha o caso', texto: 'Estável, repetitivo e de alto valor.' },
                { titulo: 'Grave ou escreva', texto: 'A gravação ajuda a começar, mas refatore.' },
                {
                  titulo: 'Troque esperas fixas',
                  texto: 'Aguarde o objeto aparecer, não uma pausa de segundos.',
                },
                { titulo: 'Separe dados', texto: 'Use arquivo com várias linhas.' },
                { titulo: 'Rode na pipeline', texto: 'Ex.: Azure DevOps, com relatório.' },
              ],
            },
          ],
        },
        {
          titulo: 'Relatando resultados',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Mostre **quantos casos** passaram, falharam e **por quê**.',
                'Anexe **capturas de tela** e logs das falhas.',
                'Diferencie **defeito do sistema** de **problema do script**.',
                'Separe testes **instáveis** e trate-os logo.',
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
              texto: '**Automatizar tudo**: o custo de manter vira maior que o benefício.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Pausas fixas** (espere 5 segundos): deixam lento e ainda falham quando o sistema demora mais.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Scripts gigantes** que verificam dez coisas e falham sem explicar o motivo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar testes instáveis**: a equipe passa a desconfiar de todas as falhas.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Linguagem do script não é a do sistema testado.** Um sistema em outra linguagem pode ser testado com scripts em C# ou JavaScript.',
            },
          ],
        },
        {
          titulo: 'Por dentro: idempotência e limpeza',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um bom teste pode rodar **de novo** sem efeito colateral. Se ele cria um pedido, deve **removê-lo** ao final ou usar dados que não conflitem. Testes que dependem da **ordem** de execução ou de **sobras** de testes anteriores falham de forma misteriosa. Criar e destruir dados no próprio teste (ou em um ambiente reiniciado) dá **previsibilidade**.',
            },
          ],
        },
        {
          titulo: 'Perguntas de entrevista sobre automação',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Quando você não automatizaria?** Quando o teste roda uma vez, a tela muda toda semana ou o resultado depende de julgamento humano.',
                '**Como lida com um teste instável?** Investiga sincronização, dados e ambiente; se não resolver logo, isola o teste para não contaminar os resultados.',
                '**C# ou JavaScript?** Escolha a que a equipe domina e que a ferramenta suporta; o importante é legibilidade e reaproveitamento.',
                '**Como medir o valor da automação?** Tempo economizado na regressão, defeitos encontrados cedo e confiança para entregar com frequência.',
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
                ['Quando automatizar', 'repetitivo, estável, resultado claro'],
                ['TestComplete', 'automação de interface: desktop, web e mobile'],
                [
                  'Boas práticas',
                  'dados externos, esperas por condição, localizadores centralizados',
                ],
                ['Teste instável', 'passa e falha sem mudança no sistema'],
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
                ['Por que evitar pausas fixas?', 'deixam lento e frágil'],
                ['O que é pirâmide de testes?', 'muitos testes baixos, poucos de interface'],
                ['Script por coordenadas ou propriedades?', 'propriedades'],
                ['Onde rodar testes a cada entrega?', 'na pipeline de integração'],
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
                'Próxima aula: **Defeitos, Azure DevOps e preparação para o CTFL**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
