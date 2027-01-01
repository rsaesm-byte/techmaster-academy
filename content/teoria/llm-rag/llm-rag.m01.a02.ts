import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'llm-rag.m01.a02',
  resumo:
    'Embeddings e similaridade: vetor, dimensão, espaço semântico, produto escalar, norma, similaridade de cosseno, busca semântica, busca por palavras-chave, normalização, banco vetorial',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Significado virando números',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Computadores comparam números com facilidade, mas textos não. Um **embedding** converte um texto em uma **lista de números**, chamada **vetor**, de modo que textos com **significado parecido** fiquem com vetores **parecidos**. É um "endereço" do significado em um espaço com muitas dimensões, tipicamente centenas ou milhares.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **mapa**: cidades próximas têm coordenadas parecidas. Em um "mapa de significados", "carro" e "automóvel" ficam perto; "carro" e "banana" ficam longe.',
            },
            {
              tipo: 'texto',
              texto:
                'Isso permite a **busca semântica**: em vez de procurar as mesmas letras, procura-se o texto de **sentido mais próximo**. Uma pessoa que pergunta "como redefinir minha senha?" encontra um artigo chamado "Recuperação de acesso", mesmo sem palavras em comum.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de busca', 'Como encontra', 'Ponto forte', 'Ponto fraco'],
              linhas: [
                [
                  'Por palavras-chave',
                  'letras e termos iguais',
                  'precisa e rápida para termos exatos',
                  'não entende sinônimos',
                ],
                [
                  'Semântica (embeddings)',
                  'proximidade de significado',
                  'acha sentido parecido',
                  'pode trazer resultados vagos',
                ],
              ],
              legenda: 'Sistemas reais costumam **combinar** as duas (busca híbrida).',
            },
          ],
        },
        {
          titulo: 'Quem produz embeddings',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Os vetores são gerados por um **modelo de embeddings**, treinado especialmente para isso. É um modelo diferente do que escreve respostas. Você envia um texto e recebe o vetor. Para comparar dois textos, **use o mesmo modelo** para ambos, pois vetores de modelos diferentes não são comparáveis.',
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
          titulo: 'Medindo a semelhança: cosseno',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A medida mais usada é a **similaridade de cosseno**: mede o **ângulo** entre dois vetores, ignorando o comprimento. O resultado fica entre **-1 e 1**: perto de **1** é muito parecido, perto de **0** é sem relação e valores negativos indicam sentidos opostos. A fórmula é o **produto escalar** dividido pelo produto das **normas** (comprimentos).',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import math\n\ndef produto(a, b):\n    return sum(x * y for x, y in zip(a, b))\n\ndef norma(a):\n    return math.sqrt(produto(a, a))\n\ndef cosseno(a, b):\n    return produto(a, b) / (norma(a) * norma(b))\n\nprint(round(cosseno([1, 0], [1, 1]), 3))   # 0.707\nprint(round(cosseno([1, 2], [3, 4]), 3))   # 0.984',
              legenda:
                'Dois vetores na **mesma direção** dão 1; vetores **perpendiculares** dão 0.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Vetor A', 'Vetor B', 'Cosseno', 'Leitura'],
              linhas: [
                ['[1, 0]', '[1, 0]', '1,0', 'idênticos'],
                ['[1, 0]', '[1, 1]', '0,707', 'parecidos'],
                ['[1, 0]', '[0, 1]', '0,0', 'sem relação'],
                ['[1, 0]', '[-1, 0]', '-1,0', 'opostos'],
              ],
              legenda: 'Em embeddings de texto reais, a maioria dos valores fica entre 0 e 1.',
            },
          ],
        },
        {
          titulo: 'Armazenar e buscar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Com poucos textos, basta calcular o cosseno entre a pergunta e cada texto. Com milhões, usa-se um **banco de dados vetorial** ou um índice especializado, que encontra os vizinhos mais próximos de forma **aproximada**, trocando um pouco de precisão por muita velocidade. O processo é sempre o mesmo: **indexar** (gerar e guardar os vetores dos documentos) e **consultar** (gerar o vetor da pergunta e buscar os mais próximos).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '**Normalizar** os vetores (deixá-los com comprimento 1) faz o produto escalar coincidir com o cosseno e simplifica os cálculos.',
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
          titulo: 'Busca semântica em miniatura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Gere os vetores dos textos',
                  texto: 'Cada documento ou trecho recebe um embedding.',
                },
                { titulo: 'Guarde os vetores', texto: 'Em uma lista, arquivo ou banco vetorial.' },
                { titulo: 'Gere o vetor da pergunta', texto: 'Com o mesmo modelo de embeddings.' },
                {
                  titulo: 'Calcule as similaridades',
                  texto: 'Cosseno entre a pergunta e cada texto.',
                },
                { titulo: 'Ordene', texto: 'Devolva os mais parecidos primeiro.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import math\n\ndef cosseno(a, b):\n    p = sum(x * y for x, y in zip(a, b))\n    return p / (math.sqrt(sum(x * x for x in a)) * math.sqrt(sum(y * y for y in b)))\n\nbase = {"senha": [0.9, 0.1], "fatura": [0.1, 0.9]}\npergunta = [0.8, 0.2]\nmelhor = max(base, key=lambda k: cosseno(base[k], pergunta))\nprint(melhor)   # senha',
              legenda:
                'Vetores de duas dimensões servem só para **ilustrar**; os reais têm centenas.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Calcule **à mão** o cosseno entre [1, 1] e [2, 2] e explique o resultado.',
                'Dê **dois exemplos** em que a busca por palavras-chave falha e a semântica acerta.',
                'Dê **um exemplo** em que a busca por palavras-chave é melhor que a semântica.',
                'Explique por que é preciso usar o **mesmo modelo** de embeddings para documentos e perguntas.',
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
                '**Misturar modelos de embeddings** entre indexação e consulta: as comparações perdem o sentido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar cegamente na nota de similaridade**: um valor alto não prova que o texto responde à pergunta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer de reindexar** quando os documentos mudam.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Dividir por zero** ao calcular o cosseno de um vetor nulo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Embeddings podem refletir **vieses** e erros dos dados de treino. Teste com exemplos reais do seu domínio, inclusive os difíceis.',
            },
          ],
        },
        {
          titulo: 'Por dentro: distância e dimensões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Além do cosseno, existem outras medidas, como a **distância euclidiana** e o **produto escalar**. A escolha deve seguir a recomendação do modelo de embeddings. Em altas dimensões, a intuição geométrica falha: todos os pontos tendem a ficar "igualmente distantes", o que é um desafio para os índices. Por isso a busca aproximada usa estruturas como **grafos de vizinhança** e **quantização**, sacrificando uma pequena parte da exatidão por uma grande melhora na velocidade.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**O que é um embedding?** Um vetor numérico que representa o significado de um texto.',
                '**O que é similaridade de cosseno?** O cosseno do ângulo entre dois vetores.',
                '**Busca semântica x por palavras-chave?** Significado x termos exatos.',
                '**O que é um banco vetorial?** Um armazenamento feito para buscar vetores próximos.',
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
                'Ao montar uma busca interna de documentos, é comum começar com uma **amostra pequena e real** de perguntas e verificar se os resultados esperados aparecem entre os primeiros. Muitas equipes acrescentam **filtros** (por data, área ou permissão de acesso) antes ou depois da busca semântica. **Controle de acesso** é crucial: a busca não deve devolver trechos que a pessoa não teria permissão de ver no sistema original.',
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
                ['Embedding', 'vetor que representa o significado do texto'],
                ['Cosseno', 'mede o ângulo; perto de 1 = parecido'],
                ['Fórmula', 'produto escalar ÷ (norma A × norma B)'],
                ['Busca semântica', 'acha sentido parecido, não só letras iguais'],
                ['Banco vetorial', 'busca vizinhos próximos em grande escala'],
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
                ['Vetores de modelos diferentes podem ser comparados?', 'não'],
                ['Cosseno 0 significa?', 'sem relação'],
                [
                  'Indexar x consultar?',
                  'gerar e guardar vetores x buscar com o vetor da pergunta',
                ],
                ['Por que filtros de permissão?', 'para não expor trechos restritos'],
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
                'Próxima aula: **Chunking: dividir documentos em pedaços úteis**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
