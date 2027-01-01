import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m01.a01',
  resumo:
    'Conhecendo o Claude: família de modelos, Haiku, Sonnet, Opus, janela de contexto, tokens, custo por milhão de tokens, latência, escolha do modelo, avaliações, aplicativos, Claude Code e API, diferença entre modelo e produto.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é o Claude',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Claude** é a **família de modelos de linguagem** da **Anthropic**. Um modelo de linguagem lê texto (e, em versões atuais, também imagens e arquivos) e **escreve texto** como resposta: explica, resume, traduz, programa, analisa, planeja. Você usa o Claude de **três jeitos**: nos **aplicativos** (claude.ai, celular e desktop), no **Claude Code** (um agente para programar) e pela **API** (dentro dos seus próprios sistemas). É importante separar o **modelo** (o "cérebro") do **produto** (o aplicativo, com projetos, artefatos, memória e conectores ao redor dele).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em uma **equipe de profissionais** de tamanhos diferentes: um estagiário muito rápido para tarefas simples e repetitivas (**Haiku**), um profissional completo para o dia a dia (**Sonnet**) e um especialista sênior para problemas longos e difíceis (**Opus**). Você não chama o especialista para separar e-mails, nem o estagiário para projetar a arquitetura de um sistema.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo (em linhas gerais)', 'Característica', 'Bom para'],
              linhas: [
                ['Haiku', 'rápido e barato', 'classificar, extrair, rotear, alto volume'],
                [
                  'Sonnet',
                  'equilíbrio entre velocidade e inteligência',
                  'uso diário, programação, análise, a maioria dos casos',
                ],
                [
                  'Opus',
                  'o mais capaz entre os três',
                  'trabalho longo, difícil e com muitas etapas',
                ],
                [
                  'Faixas acima do Opus',
                  'raciocínio muito exigente, acesso por vezes restrito',
                  'problemas de ponta; confira a disponibilidade',
                ],
              ],
              legenda:
                'Nomes, versões e preços **mudam a cada geração**. Consulte a tabela de modelos na documentação oficial e a aba **Atualizações** deste curso.',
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
          titulo: 'Tokens e janela de contexto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo não lê "letras" nem "palavras" exatamente: lê **tokens**, pedaços de texto (uma palavra curta, parte de uma palavra longa, um sinal). Em português, uma palavra costuma ocupar **mais de um token**, por causa de acentos e palavras compridas. A **janela de contexto** é o **máximo de tokens que cabem de uma vez**: tudo o que você envia (instruções, histórico, documentos) **mais** o que o modelo escreve. Os modelos atuais têm janelas grandes, de centenas de milhares até cerca de 1 milhão de tokens em alguns casos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Significado', 'Por que importa'],
              linhas: [
                ['Token', 'pedaço de texto', 'é a unidade de leitura, escrita e cobrança'],
                [
                  'Janela de contexto',
                  'limite de tokens por conversa/chamada',
                  'o que não cabe, não é visto',
                ],
                ['Entrada (input)', 'o que você envia', 'cobrada, geralmente mais barata'],
                ['Saída (output)', 'o que o modelo escreve', 'cobrada, geralmente mais cara'],
                [
                  '`max_tokens`',
                  'limite de tamanho da resposta',
                  'evita respostas gigantes e custo surpresa',
                ],
              ],
              legenda:
                'Regra de bolso (varia): em inglês, 1 token ≈ 4 caracteres; em português, costuma render menos. Use o contador de tokens da plataforma quando o número importar.',
            },
          ],
        },
        {
          titulo: 'Como o custo funciona',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O preço é cobrado **por milhão de tokens**, com valores **diferentes** para entrada e saída. A saída costuma custar **mais**. Então o custo de uma chamada é aproximadamente:',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Estimativa de custo (valores FICTÍCIOS, só para o cálculo)\nPRECO_ENTRADA_POR_MILHAO = 3.00      # US$ por 1 milhão de tokens de entrada\nPRECO_SAIDA_POR_MILHAO   = 15.00     # US$ por 1 milhão de tokens de saída\n\ndef custo(tokens_entrada, tokens_saida):\n    return (tokens_entrada / 1_000_000) * PRECO_ENTRADA_POR_MILHAO \\\n         + (tokens_saida   / 1_000_000) * PRECO_SAIDA_POR_MILHAO\n\n# 2.000 tokens de entrada e 500 de saída\nprint(f"{custo(2_000, 500):.4f}")            # 0.0135  → 0,006 + 0,0075\n# mesma chamada feita 100 000 vezes por mês\nprint(f"{custo(2_000, 500) * 100_000:.2f}")  # 1350.00',
              legenda:
                'Conferindo: 2000/1.000.000 × 3 = 0,006 e 500/1.000.000 × 15 = 0,0075, somando 0,0135. Os preços acima são **inventados** para ilustrar a conta; use os da documentação. Exemplo não executado aqui.',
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
          titulo: 'Como escolher o modelo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o que é "bom" nesta tarefa',
                  texto: 'Critérios de sucesso mensuráveis: acerto, formato, tom, tempo.',
                },
                {
                  titulo: 'Monte um conjunto de exemplos reais',
                  texto: '20 a 50 casos, incluindo os difíceis.',
                },
                {
                  titulo: 'Comece por um modelo intermediário',
                  texto: 'E meça o resultado nos exemplos.',
                },
                {
                  titulo: 'Tente o modelo menor',
                  texto: 'Se o resultado é igual, você economizou dinheiro e tempo.',
                },
                {
                  titulo: 'Tente o modelo maior só se faltar qualidade',
                  texto: 'Compare o ganho com o custo adicional.',
                },
                {
                  titulo: 'Reavalie a cada geração nova',
                  texto: 'Modelos mudam; o que era necessário ontem pode ser excesso hoje.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Muitas vezes **trocar de modelo** melhora custo e velocidade mais do que mexer no prompt, e **melhorar o prompt** melhora mais do que pagar por um modelo maior. Teste as duas coisas.',
            },
          ],
        },
        {
          titulo: 'Onde usar cada jeito',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Quero...', 'Melhor caminho'],
              linhas: [
                [
                  'conversar, escrever, estudar, analisar um arquivo',
                  'aplicativos (claude.ai, celular, desktop)',
                ],
                ['programar com ajuda, editar um repositório, rodar testes', 'Claude Code'],
                ['colocar IA dentro do meu sistema ou automatizar em escala', 'API com o SDK'],
                [
                  'trabalho com dados do meu Gmail, Drive, Notion',
                  'aplicativo com conectores ou MCP',
                ],
                [
                  'tarefa repetitiva em lote e barata',
                  'API com modelo menor (e recursos de lote, se houver)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Estimando tokens de um texto',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def estimar_tokens(texto, chars_por_token=3.5):\n    """Estimativa GROSSEIRA. Para valor exato use o contador da plataforma."""\n    return round(len(texto) / chars_por_token)\n\nrelatorio = "Resumo do mês: " + "chamado resolvido dentro do prazo; " * 200\nprint(len(relatorio), estimar_tokens(relatorio))\n# Se o texto for reenviado a cada turno de uma conversa, o custo de ENTRADA cresce com o histórico.',
              legenda:
                'Estimativas servem para **planejar**; a cobrança usa a contagem real informada pela API em cada resposta. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quem trabalha com IA precisa **falar de custo e limite** com clareza: "essa funcionalidade usa cerca de 3 mil tokens por pedido, e com 50 mil pedidos por mês custa tanto". Entender **qual modelo para qual tarefa** é habilidade de engenharia, do mesmo tipo que escolher entre uma consulta rápida no cache e uma pesquisa no banco.',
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
                '**Usar sempre o maior modelo** "por garantia": custo e lentidão sem ganho comprovado.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Decorar preços e nomes:** eles mudam. Guarde o **método** (medir nos seus casos), não os números.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que a janela grande é para encher:** contexto excessivo custa mais, diminui o foco e pode esconder o que importa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o custo da saída:** pedir textos longos sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir modelo e produto:** um recurso do aplicativo (memória, projetos) não existe automaticamente na API.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Comparar modelos por um único exemplo:** use um conjunto de casos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tratar a resposta como fato:** o modelo pode errar com confiança (alucinação).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Decisão por "moda" ou por benchmark:** ranking geral não garante o melhor resultado **na sua tarefa**. Meça nos seus dados.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe de suporte classificava chamados por categoria com o modelo maior, a um custo alto. Ao testar o modelo **menor** em 200 chamados reais, o acerto foi praticamente o mesmo (diferença dentro da variação de uma pessoa para outra), com **custo e tempo muito menores**. Eles mantiveram o modelo maior apenas para os casos marcados como "difíceis". Medir antes de decidir economizou dinheiro sem perder qualidade.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o modelo gera texto',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um modelo de linguagem gera a resposta **um token por vez**: a cada passo, calcula a probabilidade dos próximos tokens possíveis, escolhe um e repete. Por isso a **saída é mais lenta e mais cara** que a entrada (a entrada é processada em paralelo) e por isso o **streaming** é natural. O treinamento usa grandes volumes de texto e depois ajustes para que o modelo seja **útil, honesto e inofensivo**. Isso não o transforma em uma fonte de verdade: ele aprende padrões de linguagem e pode gerar algo plausível e falso. Os modelos têm **data de corte de conhecimento**: o que aconteceu depois não está "na cabeça" dele, a menos que você dê a informação no contexto ou habilite a **pesquisa na web**. Comportamentos como o limite de tokens, o raciocínio e o uso de ferramentas são **recursos do sistema ao redor** do modelo, e variam por versão e produto.',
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
                ['Claude', 'família de modelos da Anthropic'],
                ['Haiku/Sonnet/Opus', 'rápido, equilibrado, mais capaz'],
                ['Token', 'unidade de leitura, escrita e cobrança'],
                ['Janela de contexto', 'entrada + saída por chamada'],
                ['Custo', 'por milhão de tokens; saída mais cara'],
                ['Escolha', 'medir nos seus casos'],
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
                ['Quais as três formas de usar o Claude?', 'aplicativos, Claude Code e API'],
                ['O que é um token?', 'um pedaço de texto, unidade de leitura, escrita e cobrança'],
                [
                  'O que é a janela de contexto?',
                  'o limite de tokens que cabem de uma vez, somando entrada e saída',
                ],
                [
                  'Por que a saída costuma custar mais que a entrada?',
                  'porque é gerada token a token, com mais processamento',
                ],
                [
                  'Como escolher o modelo certo?',
                  'definindo critérios de sucesso e testando nos seus casos reais, do menor para o maior',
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
                'Próxima aula: **Prompts para o Claude**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
