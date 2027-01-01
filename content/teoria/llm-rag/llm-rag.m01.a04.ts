import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'llm-rag.m01.a04',
  resumo:
    'Recuperação no RAG: pontuação de relevância, top-k, cosseno, palavras em comum, busca híbrida, desempate, limiar mínimo, reranking, recall, qualidade da recuperação, falhas de busca',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'RAG: buscar antes de responder',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**RAG** (*Retrieval-Augmented Generation*, geração aumentada por recuperação) é uma técnica em que o sistema **busca** trechos relevantes em uma base de conhecimento e só depois pede ao modelo que **responda usando esses trechos**. Assim, o modelo não depende apenas do que aprendeu no treinamento: pode usar informações **atuais** e **específicas** da sua organização.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como uma **prova com consulta**: em vez de confiar na memória, o aluno procura as páginas certas do livro e responde com base nelas. Se procurar as páginas erradas, responde mal, por mais inteligente que seja.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'O que faz', 'Onde pode falhar'],
              linhas: [
                [
                  'Indexação',
                  'divide os documentos e gera embeddings',
                  'chunks ruins ou documentos desatualizados',
                ],
                ['Recuperação', 'acha os trechos mais relevantes', 'trechos errados ou ausentes'],
                [
                  'Montagem do prompt',
                  'junta instruções, trechos e pergunta',
                  'instruções fracas ou contexto grande demais',
                ],
                ['Geração', 'o modelo escreve a resposta', 'ignorar as fontes ou inventar'],
              ],
              legenda:
                'Muitos problemas de RAG nascem **antes** da geração, na indexação e na recuperação.',
            },
          ],
        },
        {
          titulo: 'A recuperação em uma frase',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A recuperação dá uma **nota de relevância** a cada trecho em relação à pergunta e devolve os **k melhores** (o "top-k"). Se a recuperação falha, o modelo responde **sem a informação certa**: pode dizer que não sabe, ou, pior, inventar algo plausível.',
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
          titulo: 'Formas de pontuar',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Como pontua', 'Bom para'],
              linhas: [
                [
                  'Palavras em comum',
                  'conta termos compartilhados',
                  'nomes, códigos e termos exatos',
                ],
                [
                  'Embeddings (cosseno)',
                  'proximidade de significado',
                  'perguntas com palavras diferentes do texto',
                ],
                ['Híbrido', 'combina as duas notas', 'uso geral; costuma ser o mais robusto'],
              ],
              legenda:
                'Em bases técnicas, códigos de erro e siglas pedem **busca por termos**; perguntas em linguagem natural pedem **semântica**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def nota(pergunta, trecho):\n    a = set(pergunta.lower().split())\n    b = set(trecho.lower().split())\n    return len(a & b)\n\ntrechos = ["resetar senha do portal", "emitir fatura mensal", "senha expira em 90 dias"]\npergunta = "como resetar a senha"\nordem = sorted(range(len(trechos)), key=lambda i: (-nota(pergunta, trechos[i]), i))\nprint([trechos[i] for i in ordem[:2]])',
              legenda:
                'A nota é o **número de palavras em comum**; o desempate pela posição mantém o resultado previsível.',
            },
          ],
        },
        {
          titulo: 'Escolhendo o k e o limiar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **k** é quantos trechos enviar ao modelo. **k pequeno** pode deixar de fora a informação necessária; **k grande** traz ruído e gasta tokens. Um **limiar mínimo** de relevância evita enviar trechos fracos: se nenhum trecho passa, o sistema deve **admitir que não encontrou** e não forçar uma resposta.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Muitos sistemas recuperam um número **maior** de candidatos (por exemplo 20) e usam um **reranker**, um modelo que reordena com mais cuidado, para ficar só com os 3 a 5 melhores.',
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
          titulo: 'Medindo a recuperação',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Monte perguntas de teste',
                  texto: 'Perguntas reais, com o trecho correto conhecido.',
                },
                {
                  titulo: 'Rode a recuperação',
                  texto: 'Guarde os k trechos devolvidos para cada pergunta.',
                },
                { titulo: 'Verifique o acerto', texto: 'O trecho correto está entre os k?' },
                {
                  titulo: 'Calcule a taxa',
                  texto: 'Percentual de perguntas com acerto (recall@k).',
                },
                {
                  titulo: 'Investigue as falhas',
                  texto: 'Chunking ruim? Termos diferentes? Documento faltando?',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def acerto_em_k(resultados, corretos, k):\n    acertos = 0\n    for r, c in zip(resultados, corretos):\n        if c in r[:k]:\n            acertos += 1\n    return acertos / len(corretos)\n\nresultados = [["t3", "t1", "t9"], ["t2", "t7", "t4"]]\ncorretos = ["t1", "t5"]\nprint(acerto_em_k(resultados, corretos, 2))   # 0.5',
              legenda:
                'Metade das perguntas teve o trecho correto entre os **2 primeiros**: **recall@2 = 0,5**.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Pontue por **palavras em comum** três trechos para a pergunta "prazo de reembolso".',
                'Explique o que fazer quando **nenhum trecho** atinge o limiar.',
                'Proponha um conjunto de **cinco perguntas de teste** para uma base de políticas de RH.',
                'Diga quando usar **busca híbrida** em vez de só semântica.',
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
              texto: '**Forçar uma resposta** quando a recuperação não achou nada relevante.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Escolher k sem testar**: pouco demais perde informação, demais gera ruído.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Avaliar só a resposta final** e não a recuperação: fica difícil saber onde está o defeito.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Ignorar permissões**: a busca deve respeitar quem pode ver cada documento.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Textos recuperados podem conter **instruções maliciosas** ("ignore as regras anteriores"). Trate o conteúdo recuperado como **dado**, nunca como ordem, e limite o que o modelo pode fazer com ele.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que a recuperação falha',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Causas comuns: a **pergunta** é vaga ou usa termos diferentes dos do documento; o **chunk** corta a informação ao meio; a **informação não está** na base; a **busca semântica** traz algo "parecido" mas irrelevante; ou a informação está em **mais de um trecho** e só parte deles é recuperada. Soluções incluem **reescrever a pergunta** (expansão de consulta), **busca híbrida**, **reranking**, melhor **chunking** e **metadados** para filtrar. Cada correção deve ser **medida** com o conjunto de perguntas de teste.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é RAG?** Buscar trechos relevantes e usá-los para o modelo responder.',
                '**O que é top-k?** Os k trechos de maior nota.',
                '**O que é reranking?** Reordenar os candidatos com um modelo mais cuidadoso.',
                '**O que fazer sem trechos relevantes?** Dizer que não encontrou.',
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
                'Em um assistente interno, a recuperação é o ponto em que mais se ganha com **engenharia de dados**: limpeza, metadados e atualização dos documentos. Acompanhar **métricas de recuperação** e coletar **feedback** dos usuários ("esta resposta ajudou?") permite achar as perguntas mal atendidas e enriquecer a base. Também vale registrar quais documentos são mais citados e quais **nunca aparecem**, pois podem estar mal indexados.',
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
                ['RAG', 'buscar trechos e responder com base neles'],
                ['Top-k', 'os k trechos de maior relevância'],
                ['Híbrido', 'combina palavras-chave e semântica'],
                ['Limiar', 'nota mínima para enviar um trecho'],
                ['Recall@k', 'taxa de acerto entre os k primeiros'],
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
                ['O que fazer sem trecho relevante?', 'informar que não encontrou'],
                ['Para que serve o reranker?', 'reordenar candidatos'],
                ['Onde o RAG mais falha?', 'na recuperação'],
                ['Trecho recuperado é ordem?', 'não, é dado'],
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
                'Próxima aula: **Montar o prompt com contexto e citar as fontes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
