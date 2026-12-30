import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'matematica.m01.a03',
  resumo:
    'Como transformar coisas (textos, imagens, usuários) em listas de números e medir o quanto se parecem: produto escalar, norma, distância e similaridade do cosseno.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Tudo vira lista de números',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **vetor** é uma lista ordenada de números. Em IA, praticamente tudo é representado como vetor: uma casa (área, quartos, idade), um usuário (notas dadas a filmes), uma palavra ou uma frase (os famosos *embeddings*). Quando "coisas" viram vetores, **comparar** coisas vira **fazer contas**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Geometricamente, um vetor de 2 números é uma seta no plano; de 3 números, uma seta no espaço; de 1.000 números, uma seta em um espaço que não conseguimos desenhar, mas com a **mesma matemática**.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Vetor', texto: 'Lista ordenada de números, por exemplo [3, 4].' },
                { termo: 'Dimensão', texto: 'A quantidade de números do vetor.' },
                { termo: 'Norma (comprimento)', texto: 'Tamanho do vetor: √(soma dos quadrados).' },
                { termo: 'Produto escalar', texto: 'Soma dos produtos elemento a elemento.' },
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
          titulo: 'Operações básicas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Operação', 'Como', 'Exemplo com a = [1, 2, 3] e b = [4, 5, 6]'],
              linhas: [
                ['Soma', 'elemento a elemento', '[5, 7, 9]'],
                ['Multiplicar por número', 'cada elemento', '2·a = [2, 4, 6]'],
                ['Produto escalar', 'soma dos produtos', '1·4 + 2·5 + 3·6 = 32'],
                ['Norma', 'raiz da soma dos quadrados', '|a| = √(1+4+9) = √14 ≈ 3,742'],
              ],
            },
          ],
        },
        {
          titulo: 'Distância e similaridade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há duas formas comuns de dizer que dois vetores são "parecidos": estar **perto** (distância euclidiana) ou apontar para a **mesma direção** (similaridade do cosseno).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Medida', 'Fórmula', 'Interpretação'],
              linhas: [
                [
                  'Distância euclidiana',
                  '√(soma dos (aᵢ - bᵢ)²)',
                  '0 = idênticos; cresce quanto mais diferentes',
                ],
                [
                  'Similaridade do cosseno',
                  '(a · b) ÷ (|a| × |b|)',
                  '1 = mesma direção; 0 = perpendiculares (sem relação); -1 = opostos',
                ],
              ],
              legenda:
                'Entre a = [1, 2, 3] e b = [4, 5, 6]: distância = √27 ≈ 5,196; cosseno = 32 ÷ (3,742 × 8,775) ≈ 0,975.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O cosseno **ignora o tamanho** e compara só a direção. Um texto longo e um curto sobre o mesmo assunto têm vetores de comprimentos muito diferentes, mas apontam para direções parecidas, e o cosseno os considera similares.',
            },
          ],
        },
        {
          titulo: 'Casos de referência para o cosseno',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Vetores', 'Cosseno', 'Leitura'],
              linhas: [
                ['[1, 0] e [2, 0]', '1', 'mesma direção (tamanhos diferentes)'],
                ['[1, 0] e [0, 1]', '0', 'perpendiculares: nada em comum'],
                ['[1, 0] e [-1, 0]', '-1', 'direções opostas'],
                ['[1, 1] e [1, 0]', '≈ 0,707', '45 graus entre eles'],
              ],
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
          titulo: 'Em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const escalar = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);\nconst norma = (a) => Math.sqrt(escalar(a, a));\nconst cosseno = (a, b) => escalar(a, b) / (norma(a) * norma(b));\nconst distancia = (a, b) =>\n  Math.sqrt(a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0));\n\nconsole.log(escalar([1, 2, 3], [4, 5, 6])); // 32\nconsole.log(cosseno([1, 2, 3], [4, 5, 6])); // ~0.9746\nconsole.log(distancia([1, 2, 3], [4, 5, 6])); // ~5.196',
              legenda:
                'Quatro funções pequenas cobrem a maior parte do uso de vetores em recomendação e busca.',
            },
          ],
        },
        {
          titulo: 'Exemplo: recomendar filmes',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Notas de 1 a 5 para três filmes: Ana = [5, 4, 1], Bruno = [4, 5, 1], Carla = [1, 2, 5]. cos(Ana, Bruno) = (20 + 20 + 1) ÷ (√42 × √42) = 41 ÷ 42 ≈ **0,976** (gostos parecidos). cos(Ana, Carla) = (5 + 8 + 5) ÷ (√42 × √30) = 18 ÷ 35,5 ≈ **0,507**. O sistema recomendaria a Ana os filmes que Bruno gostou.',
            },
          ],
        },
        {
          titulo: 'Busca semântica com embeddings',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Transformar em vetores',
                  texto:
                    'Um modelo converte cada documento e a pergunta em vetores de centenas de dimensões (embeddings).',
                },
                {
                  titulo: 'Medir a similaridade',
                  texto: 'Calcula o cosseno entre a pergunta e cada documento.',
                },
                {
                  titulo: 'Ordenar',
                  texto: 'Os documentos de maior cosseno são os mais relevantes.',
                },
                {
                  titulo: 'Entregar',
                  texto:
                    'Mostra os melhores resultados, ou os envia ao modelo de linguagem como contexto.',
                },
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
                '**Vetores de tamanhos diferentes.** Só se calcula produto escalar entre vetores com a mesma dimensão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dividir por zero.** Um vetor nulo [0, 0, 0] tem norma 0 e o cosseno fica indefinido. Trate esse caso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar escalas.** Se uma característica vai de 0 a 1.000.000 (renda) e outra de 0 a 5 (nota), a primeira domina a distância. **Normalize** os dados antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Achar que o cosseno 0,9 é "90% parecido".** Ele não é uma porcentagem: depende de como os vetores foram construídos. Use para **ranquear**, não como nota absoluta.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em dimensões muito altas, as distâncias entre pontos tendem a ficar parecidas ("maldição da dimensionalidade"). Por isso o cosseno e técnicas de busca aproximada são tão usados com embeddings.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Normalize vetores (comprimento 1) para que cosseno e produto escalar coincidam.',
                'Guarde os vetores já calculados; recalcular é caro.',
                'Valide a qualidade com exemplos reais antes de confiar na similaridade.',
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
                ['Vetor', 'lista ordenada de números'],
                ['Produto escalar', 'soma dos produtos'],
                ['Norma', 'raiz do produto escalar por si mesmo'],
                ['Cosseno', 'compara direção; vai de -1 a 1'],
                ['Distância', 'compara proximidade'],
                ['Embedding', 'vetor que representa o sentido de algo'],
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
                ['[2, 3] · [4, 1] = ?', '8 + 3 = 11'],
                ['Norma de [3, 4]?', '5'],
                ['Cosseno de vetores perpendiculares?', '0'],
                [
                  'Por que normalizar os dados?',
                  'evitar que uma característica de escala grande domine',
                ],
                [
                  'Para que serve o cosseno em busca de texto?',
                  'ranquear documentos por similaridade de direção',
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
                'Faça os exercícios e o laboratório de vetores.',
                'Próxima aula: **matrizes e multiplicação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
