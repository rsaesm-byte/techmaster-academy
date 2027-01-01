import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'llm-rag.m01.a03',
  resumo:
    'Chunking: divisão de documentos, chunk, tamanho, sobreposição, por parágrafo, por seção, metadados, qualidade da recuperação, trade-off entre contexto e precisão, texto estruturado, tabelas',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que dividir',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um manual de 200 páginas **não cabe** na janela de contexto e, mesmo que coubesse, mandar tudo **dilui** a resposta: o trecho que importa fica perdido no meio de muita informação. A solução do RAG é dividir os documentos em **pedaços** (**chunks**). Cada chunk vira um **embedding** e pode ser recuperado **sozinho**, trazendo só o que a pergunta precisa.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como indexar um livro por **capítulos e seções**: quem quer saber sobre um assunto vai direto à parte certa, sem ler o livro inteiro.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tamanho do chunk', 'Vantagem', 'Desvantagem'],
              linhas: [
                [
                  'Muito pequeno',
                  'busca precisa',
                  'perde contexto; o trecho pode não fazer sentido sozinho',
                ],
                ['Médio', 'equilíbrio entre precisão e contexto', 'exige testes para ajustar'],
                ['Muito grande', 'traz bastante contexto', 'mistura assuntos e dilui a relevância'],
              ],
              legenda:
                'Não existe tamanho perfeito: ele depende do **tipo de documento** e das **perguntas** esperadas.',
            },
          ],
        },
        {
          titulo: 'O problema do corte seco',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Se o texto é cortado exatamente a cada N palavras, uma ideia pode ser **dividida no meio**: o fim da explicação cai em um chunk e o começo em outro, e nenhum dos dois responde à pergunta. Para reduzir isso, usa-se a **sobreposição (overlap)**: o final de um chunk se repete no começo do próximo.',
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
          titulo: 'Tamanho e sobreposição',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com chunks de **tamanho T** e sobreposição **S**, cada novo chunk começa **T - S** posições depois do anterior (o "passo"). Com 10 palavras, T = 4 e S = 1, o passo é 3 e os chunks começam nas posições 0, 3 e 6.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def dividir(palavras, tamanho, sobreposicao):\n    passo = tamanho - sobreposicao\n    chunks = []\n    for i in range(0, len(palavras), passo):\n        chunks.append(palavras[i:i + tamanho])\n        if i + tamanho >= len(palavras):\n            break\n    return chunks\n\np = "a b c d e f g h i j".split()\nfor c in dividir(p, 4, 1):\n    print(c)',
              legenda:
                'Saída: `[a b c d]`, `[d e f g]` e `[g h i j]`. Note as palavras **d** e **g** repetidas nas emendas.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Chunk', 'Posições', 'Palavras'],
              linhas: [
                ['1', '0 a 3', 'a b c d'],
                ['2', '3 a 6', 'd e f g'],
                ['3', '6 a 9', 'g h i j'],
              ],
              legenda:
                'A sobreposição garante que frases nas emendas apareçam **inteiras** em pelo menos um chunk.',
            },
          ],
        },
        {
          titulo: 'Respeitar a estrutura',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de cortar por número fixo de palavras, muitos sistemas dividem por **estrutura**: **parágrafos**, **títulos e seções**, **itens de lista**. Isso mantém cada ideia junta. Em documentos com **tabelas** ou **código**, vale tratá-los como unidades, sem quebrar linhas no meio. Também é útil guardar **metadados** com cada chunk: título do documento, seção, data, página e autor.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Acrescentar o **título da seção** ao texto do chunk melhora a busca, porque o embedding passa a "saber" de que assunto se trata.',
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
          titulo: 'Preparando uma base de conhecimento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Colete os documentos',
                  texto: 'Versões atuais e oficiais, sem duplicatas.',
                },
                {
                  titulo: 'Limpe o texto',
                  texto: 'Remova cabeçalhos repetidos, rodapés e lixo de formatação.',
                },
                {
                  titulo: 'Divida em chunks',
                  texto: 'Por estrutura; use tamanho e sobreposição como apoio.',
                },
                {
                  titulo: 'Adicione metadados',
                  texto: 'Título, seção, data, permissão de acesso.',
                },
                {
                  titulo: 'Gere os embeddings',
                  texto: 'E guarde junto com o texto e os metadados.',
                },
                {
                  titulo: 'Teste com perguntas reais',
                  texto: 'Verifique se o chunk certo aparece entre os primeiros.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'texto = "Titulo A\\n\\nPrimeiro paragrafo.\\n\\nSegundo paragrafo."\nchunks = [p.strip() for p in texto.split("\\n\\n") if p.strip()]\nprint(len(chunks))   # 3\nprint(chunks[1])',
              legenda:
                'Dividir por **linha em branco** é uma forma simples de respeitar parágrafos.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Divida 12 palavras em chunks de tamanho **5** com sobreposição **2**: onde começa cada um?',
                'Explique por que chunks **muito pequenos** podem dar respostas ruins.',
                'Dê **três metadados** úteis para uma base de políticas internas.',
                'Proponha uma forma de dividir uma **tabela de preços** sem perder o sentido.',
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
              texto: '**Cortar no meio de frases e tabelas**: o pedaço deixa de fazer sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Chunks enormes**: a busca traz muito texto irrelevante junto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chunks sem identificação**: sem título e fonte, fica difícil citar e conferir.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Indexar documentos desatualizados ou duplicados**: o sistema pode responder com uma regra antiga.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Documentos confidenciais exigem **controle de acesso** também no nível do chunk, ou pessoas sem permissão poderão receber trechos restritos.',
            },
          ],
        },
        {
          titulo: 'Por dentro: estratégias avançadas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Algumas técnicas refinam o chunking: **janelas pai-filho** (busca em chunks pequenos, mas entrega o trecho maior ao redor), **resumos por documento** usados como primeira etapa da busca e **chunking semântico**, que corta onde o assunto muda, medindo a distância entre embeddings de frases vizinhas. Todas trocam mais complexidade por melhor qualidade. O caminho prudente é começar simples, **medir** com perguntas reais e só complicar se os resultados justificarem.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é chunk?** Um pedaço de documento indexado e recuperado separadamente.',
                '**Para que serve a sobreposição?** Evitar que ideias sejam cortadas ao meio.',
                '**Como escolher o tamanho?** Testando com perguntas reais; depende do tipo de documento.',
                '**Para que servem os metadados?** Filtrar, citar a fonte e controlar acesso.',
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
                'A qualidade de um sistema RAG depende muito da **preparação dos documentos**, uma etapa pouco glamourosa. Equipes experientes dedicam tempo a **limpar e estruturar** o conteúdo e a montar um conjunto de **perguntas de teste** com as respostas esperadas. Toda vez que mudam o tamanho ou a estratégia de divisão, rodam esse conjunto e comparam os resultados, em vez de confiar em impressões.',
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
                ['Chunk', 'pedaço de documento com embedding próprio'],
                ['Sobreposição', 'repete o fim do chunk no início do próximo'],
                ['Passo', 'tamanho menos sobreposição'],
                ['Estrutura', 'dividir por parágrafos e seções'],
                ['Metadados', 'título, seção, data, permissões'],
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
                  'Por que não indexar o documento inteiro?',
                  'dilui a relevância e não cabe no contexto',
                ],
                ['Chunk pequeno demais?', 'perde contexto'],
                ['Chunk grande demais?', 'mistura assuntos'],
                ['Como validar a estratégia?', 'com perguntas de teste reais'],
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
                'Próxima aula: **Recuperação: achar os trechos certos para a pergunta**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
