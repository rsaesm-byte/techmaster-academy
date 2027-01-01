import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'ia.m04.a01',
  resumo:
    'LLMs por dentro: tokens e tokenização, embeddings, similaridade por cosseno, busca semântica, transformer, auto-atenção, janela de contexto, pré-treino e alinhamento, amostragem e temperatura, custo por token, alucinação, por que o modelo prevê e não consulta fatos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do texto aos números e de volta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um LLM não "lê" palavras: ele trabalha com **números**. O texto é dividido em **tokens** (pedaços de palavras); cada token vira um **vetor** (um **embedding**, uma lista de números que representa seu **significado em contexto**); a **atenção** pondera **quais partes do contexto importam** para cada posição; e o modelo **prevê o próximo token**, repetidamente, até completar a resposta. Entender essa cadeia explica **custos, limites e erros** dos assistentes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Imagine um **mapa de significados**: cada palavra é um ponto, e **palavras parecidas ficam perto**. A **atenção** é como um **marca-texto inteligente**, que destaca, para cada palavra, **quais outras** ajudam a entendê-la ("banco" perto de "dinheiro" ou de "praça"?). O modelo então **escolhe a continuação mais provável**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que acontece'],
              linhas: [
                ['Tokenização', 'o texto vira tokens (pedaços de palavras)'],
                ['Embeddings', 'cada token vira um vetor de números'],
                ['Atenção', 'o modelo relaciona todos os tokens do contexto'],
                ['Camadas', 'repetem o processo, refinando o significado'],
                ['Previsão', 'sai uma distribuição de probabilidade do próximo token'],
                ['Amostragem', 'escolhe-se um token (temperatura, top-p) e repete-se'],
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
          titulo: 'Embeddings e similaridade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Embeddings permitem medir **similaridade**: vetores de textos com **significados próximos** ficam **próximos**. A medida mais comum é o **cosseno** do ângulo entre os vetores. É a base da **busca semântica** e do **RAG**: em vez de procurar **palavras iguais**, busca-se **significado parecido**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Similaridade por cosseno com vetores FICTÍCIOS de 3 dimensões\nfrom math import sqrt\n\ndef cosseno(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (sqrt(sum(x*x for x in a)) * sqrt(sum(y*y for y in b)))\n\nemb = {\n    "esqueci minha senha":        (0.9, 0.1, 0.0),\n    "redefinir acesso à conta":   (0.8, 0.2, 0.1),\n    "impressora sem papel":       (0.0, 0.1, 0.9),\n}\npergunta = emb["esqueci minha senha"]\nfor texto, v in emb.items():\n    print(f"{cosseno(pergunta, v):.2f}  {texto}")',
              legenda:
                'Frases **diferentes com o mesmo sentido** ficam próximas. Embeddings reais têm **centenas ou milhares de dimensões**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Ideia'],
              linhas: [
                ['**Token**', 'unidade de texto; contam custo e limite de contexto'],
                ['**Janela de contexto**', 'máximo de tokens que o modelo considera de uma vez'],
                ['**Temperatura**', 'baixa: respostas mais estáveis; alta: mais variadas'],
                ['**Pré-treino**', 'prever o próximo token em muito texto'],
                ['**Alinhamento**', 'ajuste com exemplos e feedback para seguir instruções'],
                ['**Transformer**', 'arquitetura baseada em auto-atenção'],
              ],
            },
          ],
        },
        {
          titulo: 'Por que o modelo prevê e não consulta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo **não tem uma base de fatos**: tem **pesos** que codificam padrões. Ao responder, ele **gera** o que é **provável**, o que explica ao mesmo tempo sua **fluência** e suas **alucinações**. Para respostas **baseadas em fontes**, é preciso **fornecer os documentos** (RAG) ou usar **ferramentas** (busca, calculadora).',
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
          titulo: 'Roteiro: usar o que você sabe sobre tokens e contexto',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Estime o tamanho do texto',
                  texto: 'Em português, 1 token ≈ 3 a 4 caracteres (varia).',
                },
                {
                  titulo: 'Confira a janela de contexto',
                  texto: 'Prompt + anexos + resposta precisam caber.',
                },
                {
                  titulo: 'Coloque o essencial no início e no fim',
                  texto: 'O meio do contexto recebe menos atenção.',
                },
                {
                  titulo: 'Reduza o que não precisa',
                  texto: 'Corte texto repetido ou irrelevante.',
                },
                {
                  titulo: 'Ajuste a temperatura',
                  texto: 'Baixa para tarefas factuais; maior para ideias.',
                },
                { titulo: 'Peça trechos citados', texto: 'Reduz invenções.' },
                { titulo: 'Meça custo e tempo', texto: 'Tokens de entrada + saída.' },
                { titulo: 'Teste novamente após mudar o modelo', texto: 'Comportamentos variam.' },
              ],
            },
          ],
        },
        {
          titulo: 'Estimando custo por tokens (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Estimativa de tokens e custo (valores FICTÍCIOS; use os números reais do seu fornecedor)\ntexto = "Olá! Preciso redefinir o acesso da minha conta." * 200\ntokens_aprox = len(texto) / 3.5\npreco_entrada_por_mil = 0.003\npreco_saida_por_mil = 0.015\nsaida_tokens = 500\n\ncusto = tokens_aprox / 1000 * preco_entrada_por_mil + saida_tokens / 1000 * preco_saida_por_mil\nprint(f"~{tokens_aprox:.0f} tokens de entrada; custo estimado: R$ {custo:.4f} por chamada")\nprint(f"Para 10.000 chamadas: R$ {custo * 10000:.2f}")',
              legenda:
                '**Escala** muda tudo: um custo pequeno por chamada vira um valor relevante em milhares. **Tamanho do prompt** e **modelo escolhido** pesam.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Entender **tokens, contexto e embeddings** ajuda a **projetar soluções** (RAG, busca semântica, classificação), **estimar custos** e **explicar limites** a colegas e gestores. É a base para **engenharia de IA**.',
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
              texto: '**Achar que o modelo "pesquisa" ou "lembra" fatos** como um banco de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Estourar a janela de contexto** e perder partes do conteúdo sem perceber.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar o custo dos tokens** em escala.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar embeddings de um modelo para consultar índice de outro** (incompatíveis).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Assumir que "contexto maior" resolve tudo**: qualidade e custo variam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tratar a saída como determinística** (varia entre execuções).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Embeddings carregam significado dos dados**: textos com dados pessoais gerados para embeddings ainda são **dados pessoais** e merecem proteção (acesso, retenção, exclusão).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um time colocava **todos os manuais** no prompt e estourava o limite. Passaram a usar **busca semântica com embeddings**, enviando ao modelo **apenas os 3 trechos mais relevantes**. O **custo caiu** e a **qualidade subiu**, porque o modelo recebia **contexto focado**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: atenção, posição e treino',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Na **auto-atenção**, cada token gera **consulta (Q)**, **chave (K)** e **valor (V)**; os **pesos de atenção** vêm de **softmax(QKᵀ/√d)** e misturam os valores. Várias **cabeças de atenção** capturam relações diferentes (sintaxe, referência, tema). **Codificações de posição** informam a ordem. O custo da atenção cresce **quadraticamente** com o tamanho do contexto, por isso existem **otimizações** (atenção eficiente, cache de chaves e valores, janelas deslizantes). A **tokenização** (BPE, SentencePiece) quebra palavras raras em pedaços, e idiomas menos representados podem gastar **mais tokens**. O **treino** tem fases: **pré-treino** (autossupervisionado, prever o próximo token), **ajuste por instruções** e **alinhamento** (RLHF, DPO e similares). Na **inferência**, a amostragem usa **temperatura**, **top-k** e **top-p** (núcleo); temperatura 0 tende a ser **quase determinística**, mas **não há garantia absoluta** em todos os sistemas. **Modelos de embeddings** são treinados para que **significados próximos** fiquem próximos (aprendizado contrastivo). **Bancos vetoriais** usam **índices aproximados** (HNSW, IVF) para buscar rápido. **Limitações**: conhecimento com **data de corte**, **alucinações**, **sensibilidade ao prompt**, **vieses** e **raciocínio inconsistente** em problemas novos.',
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
                ['Cadeia', 'tokens → embeddings → atenção → próximo token'],
                ['Embeddings', 'vetores que medem similaridade de significado'],
                ['Contexto', 'limite de tokens; custo cresce com o tamanho'],
                ['Temperatura', 'baixa = estável; alta = variada'],
                ['Modelo', 'prevê, não consulta uma base de fatos'],
                ['RAG', 'traz os trechos certos para o contexto'],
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
                ['O que é um token?', 'um pedaço de texto, unidade que o modelo processa'],
                [
                  'O que é um embedding?',
                  'um vetor de números que representa o significado de um texto',
                ],
                [
                  'Para que serve a atenção?',
                  'para ponderar quais partes do contexto importam para cada posição',
                ],
                [
                  'Por que o modelo alucina?',
                  'porque gera o que é provável, sem consultar uma base de fatos',
                ],
                [
                  'Como a busca semântica difere da busca por palavras?',
                  'ela procura significado parecido, não palavras idênticas',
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
                'Próxima aula: **Prompt, RAG, fine-tuning ou agentes?**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
