import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'matematica.m01.a02',
  resumo:
    'Como medir a incerteza: probabilidade simples, eventos independentes, eventos que se excluem e o teorema de Bayes para atualizar crenças com novas evidências.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A linguagem da incerteza',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quase nada em computação e em IA é certo: um e-mail pode ser spam, um exame pode errar, um modelo pode se enganar. A **probabilidade** é a linguagem para quantificar a incerteza com números entre **0** (impossível) e **1** (certo), ou entre 0% e 100%.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Para eventos igualmente prováveis: **P(evento) = casos favoráveis ÷ casos possíveis**. Tirar um número par em um dado: 3 casos favoráveis (2, 4, 6) em 6 possíveis = 3/6 = 0,5.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Espaço amostral', texto: 'O conjunto de todos os resultados possíveis.' },
                { termo: 'Evento', texto: 'Um subconjunto de resultados que nos interessa.' },
                { termo: 'Independentes', texto: 'Um evento não altera a probabilidade do outro.' },
                {
                  termo: 'Probabilidade condicional',
                  texto: 'P(A|B): a chance de A, sabendo que B aconteceu.',
                },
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
          titulo: 'Regras básicas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Regra', 'Fórmula', 'Exemplo'],
              linhas: [
                [
                  'Complemento',
                  'P(não A) = 1 - P(A)',
                  'chance de não tirar 6 no dado: 1 - 1/6 = 5/6',
                ],
                [
                  'E (independentes)',
                  'P(A e B) = P(A) × P(B)',
                  'dois 6 em dois dados: 1/6 × 1/6 = 1/36',
                ],
                ['OU (excludentes)', 'P(A ou B) = P(A) + P(B)', '1 ou 2 no dado: 1/6 + 1/6 = 1/3'],
                [
                  'OU (geral)',
                  'P(A ou B) = P(A) + P(B) - P(A e B)',
                  'evita contar duas vezes a interseção',
                ],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                '"Pelo menos um" quase sempre se resolve com o **complemento**: P(pelo menos um 6 em dois dados) = 1 - P(nenhum 6) = 1 - (5/6)² = 1 - 25/36 = **11/36**.',
            },
          ],
        },
        {
          titulo: 'Probabilidade condicional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'P(A|B) lê-se "probabilidade de A dado B". Ela restringe o universo ao que já sabemos que aconteceu. Fórmula: **P(A|B) = P(A e B) ÷ P(B)**.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Em uma caixa há 3 bolas vermelhas e 2 azuis. Retirando duas sem repor, a chance de a segunda ser vermelha dado que a primeira foi vermelha é 2/4 = 0,5, porque restam 2 vermelhas entre 4 bolas.',
            },
          ],
        },
        {
          titulo: 'Teorema de Bayes',
          blocos: [
            {
              tipo: 'texto',
              texto: 'Bayes inverte a pergunta: conhecemos P(B|A) mas queremos P(A|B).',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'P(A|B) = P(B|A) * P(A) / P(B)\n\nonde P(B) = P(B|A) * P(A) + P(B|não A) * P(não A)',
              legenda:
                'A priori P(A) é a crença antes da evidência; P(A|B) é a crença atualizada depois.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**O exame que assusta.** Uma doença atinge 1% da população. O exame acerta 99% dos doentes (sensibilidade) e erra em 5% dos saudáveis (falso positivo). Se o resultado deu positivo, qual a chance de estar doente? Numerador: 0,99 × 0,01 = 0,0099. Denominador: 0,0099 + 0,05 × 0,99 = 0,0594. Resultado: 0,0099 ÷ 0,0594 ≈ **16,7%**, e não 99%. Como a doença é rara, a maioria dos positivos são falsos positivos.',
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
          titulo: 'Bayes em JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function bayes(pA, pBdadoA, pBdadoNaoA) {\n  const pB = pBdadoA * pA + pBdadoNaoA * (1 - pA);\n  return (pBdadoA * pA) / pB;\n}\nconsole.log(bayes(0.01, 0.99, 0.05)); // ~0.1667',
              legenda: 'Troque a prevalência (primeiro argumento) e veja como o resultado muda.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Experimente prevalência 10%: o resultado sobe para cerca de 69%. A mesma evidência vale muito mais em uma população onde a doença é comum. A **probabilidade a priori** importa.',
            },
          ],
        },
        {
          titulo: 'Filtro de spam: o uso clássico',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Probabilidade a priori',
                  texto: 'Digamos que 40% dos e-mails são spam.',
                },
                {
                  titulo: 'Evidências',
                  texto:
                    'A palavra "promoção" aparece em 30% dos spams e em 2% dos e-mails normais.',
                },
                {
                  titulo: 'Aplicar Bayes',
                  texto:
                    'P(spam | "promoção") = (0,30 × 0,40) ÷ (0,30 × 0,40 + 0,02 × 0,60) = 0,12 ÷ 0,132 ≈ 90,9%.',
                },
                {
                  titulo: 'Combinar palavras',
                  texto:
                    'Classificadores "ingênuos de Bayes" multiplicam as probabilidades de várias palavras, supondo (de forma simplificada) que são independentes.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Simulando para conferir',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'let hits = 0;\nconst N = 100000;\nfor (let i = 0; i < N; i++) {\n  const a = Math.ceil(Math.random() * 6);\n  const b = Math.ceil(Math.random() * 6);\n  if (a === 6 || b === 6) hits++;\n}\nconsole.log(hits / N); // perto de 11/36 ≈ 0.3056',
              legenda:
                'A simulação (método de Monte Carlo) aproxima a probabilidade teórica: quanto mais repetições, mais perto.',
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
          titulo: 'Armadilhas clássicas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Falácia da taxa base.** Ignorar a prevalência (a priori) e achar que um exame 99% preciso significa 99% de chance de doença. O exemplo de Bayes mostra o contrário.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Falácia do jogador.** Depois de cinco caras seguidas, a próxima jogada de uma moeda justa continua 50/50. Eventos independentes não têm memória.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Multiplicar quando não são independentes.** P(A e B) = P(A) × P(B) só vale se A não influencia B. Senão, use P(A) × P(B|A).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir P(A|B) com P(B|A).** "A maioria dos criminosos usou pão" não significa que quem come pão é criminoso. As duas probabilidades são diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Probabilidades de eventos raros e muito frequentes se acumulam: 1% de risco por ano é cerca de 26% em 30 anos (1 - 0,99³⁰). Pequenos riscos repetidos somam.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Desenhe a árvore de possibilidades ou uma tabela de frequências antes de aplicar fórmulas.',
                'Pense em números absolutos: "em 10.000 pessoas, 100 têm a doença...".',
                'Quando duvidar, simule.',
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
                ['P(A)', 'favoráveis ÷ possíveis'],
                ['Complemento', '1 - P(A)'],
                ['Independentes', 'multiplicam'],
                ['Condicional', 'P(A|B) = P(A e B) / P(B)'],
                ['Bayes', 'atualiza a crença com a evidência'],
                ['Taxa base', 'sem ela, Bayes engana'],
                ['Monte Carlo', 'simular para estimar'],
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
                ['Chance de três caras seguidas em moeda justa?', '1/8 = 12,5%'],
                ['P(pelo menos uma cara em 2 jogadas)?', '1 - 1/4 = 3/4'],
                [
                  'Por que o exame positivo valia só 16,7%?',
                  'a doença é rara, muitos falsos positivos',
                ],
                ['Eventos independentes: P(A e B)?', 'P(A) × P(B)'],
                [
                  'A moeda "está devendo" coroa após 5 caras?',
                  'não, cada lançamento é independente',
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
                'Faça os exercícios e o laboratório de probabilidade.',
                'Próxima aula: **vetores e similaridade do cosseno**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
