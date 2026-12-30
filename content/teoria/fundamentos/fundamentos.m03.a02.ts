import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m03.a02',
  resumo:
    'Por que existem registradores, cache, RAM e disco ao mesmo tempo: rápido é caro e pequeno, grande é barato e lento. Entenda a pirâmide da memória e a ideia de localidade.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O dilema velocidade, tamanho e custo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Queremos uma memória **enorme**, **rápida** e **barata**, mas a física e a economia permitem escolher no máximo duas. A solução dos computadores é montar uma **hierarquia**: poucas memórias pequenas e muito rápidas perto do processador, e memórias progressivamente maiores e mais lentas à medida que nos afastamos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O truque funciona porque programas são previsíveis: tendem a reutilizar os mesmos dados (localidade temporal) e a acessar dados vizinhos (localidade espacial). Guardar perto da CPU o que "provavelmente será usado de novo" deixa a máquina rápida na maior parte do tempo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Registrador',
                  texto: 'Memória dentro da CPU; pouquíssimos bytes, velocidade máxima.',
                },
                {
                  termo: 'Cache (L1, L2, L3)',
                  texto:
                    'Memória rápida entre a CPU e a RAM; guarda cópias do que foi usado há pouco.',
                },
                {
                  termo: 'RAM',
                  texto: 'Memória principal, de alguns GB; perde o conteúdo sem energia.',
                },
                { termo: 'Armazenamento', texto: 'SSD ou HD; centenas de GB a TB; persistente.' },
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
          titulo: 'A pirâmide da memória',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: [
                'Nível',
                'Tamanho típico',
                'Tempo de acesso (ordem de grandeza)',
                'Persistente?',
              ],
              linhas: [
                ['Registradores', 'algumas centenas de bytes', 'menos de 1 ns', 'não'],
                ['Cache L1', 'dezenas de KB', 'cerca de 1 ns', 'não'],
                ['Cache L2/L3', 'centenas de KB a dezenas de MB', 'alguns a dezenas de ns', 'não'],
                ['RAM', '4 a 64 GB (uso comum)', 'cerca de 100 ns', 'não'],
                ['SSD', 'centenas de GB a TB', 'dezenas a centenas de µs', 'sim'],
                ['HD (disco magnético)', 'centenas de GB a vários TB', 'alguns ms', 'sim'],
              ],
              legenda:
                'ns = bilionésimo de segundo; µs = milionésimo; ms = milésimo. Valores aproximados e variam por modelo.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para dar escala: se um acesso a cache fosse 1 segundo, a RAM levaria uns 2 minutos, um SSD algumas horas e um HD vários dias. Evitar ir ao disco é o maior ganho de desempenho.',
            },
          ],
        },
        {
          titulo: 'Cache: acerto e erro',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando a CPU precisa de um dado, procura primeiro no cache. Se está lá, é um **acerto** (*cache hit*) e o acesso é rápido. Se não está, é um **erro** (*cache miss*): o dado é buscado no nível seguinte, copiado para o cache e só então entregue. A **taxa de acerto** define o desempenho médio.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Se um acesso a cache custa 1 ns, o acesso à RAM custa 100 ns e 95% dos acessos acertam o cache, o tempo médio é 0,95 × 1 + 0,05 × 100 = **5,95 ns**. Com 99% de acerto: 0,99 × 1 + 0,01 × 100 = **1,99 ns**. Cada ponto percentual de acerto vale muito.',
            },
          ],
        },
        {
          titulo: 'Localidade',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Ideia', 'Exemplo de código'],
              linhas: [
                [
                  'Temporal',
                  'o que usei agora, provavelmente usarei logo de novo',
                  'uma variável contadora dentro de um laço',
                ],
                [
                  'Espacial',
                  'se usei um endereço, provavelmente usarei os vizinhos',
                  'percorrer um vetor do início ao fim',
                ],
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
          titulo: 'Percorrer na ordem certa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma matriz guardada **linha por linha** na memória, percorrer linha por linha aproveita a localidade espacial: os elementos seguintes já vieram junto no mesmo bloco de cache. Percorrer coluna por coluna "pula" posições e provoca mais erros de cache.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const N = 2000;\nconst m = Array.from({ length: N }, () => new Array(N).fill(1));\n\n// Bom: linha por linha (acesso sequencial)\nlet a = 0;\nfor (let i = 0; i < N; i++) for (let j = 0; j < N; j++) a += m[i][j];\n\n// Pior: coluna por coluna (saltos na memória)\nlet b = 0;\nfor (let j = 0; j < N; j++) for (let i = 0; i < N; i++) b += m[i][j];',
              legenda:
                'Os dois fazem o mesmo número de somas; em linguagens como C e em matrizes grandes, o primeiro costuma ser bem mais rápido.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Em JavaScript, a diferença existe, mas varia com o motor e o tamanho dos dados. Meça com cronômetro antes de concluir qualquer coisa.',
            },
          ],
        },
        {
          titulo: 'Onde a hierarquia aparece no dia a dia',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**Navegador**: guarda imagens e arquivos recentes em cache para não baixar de novo.',
                '**Banco de dados**: mantém páginas quentes na RAM.',
                '**Sistema operacional**: usa RAM livre como cache de arquivos lidos do disco.',
                '**Aplicativos web**: CDN e cache HTTP seguem a mesma lógica em escala global.',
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
                '**"Mais RAM sempre deixa mais rápido."** Só ajuda se a RAM estava faltando. Com memória sobrando, adicionar mais não muda nada.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Medir só uma vez.** Na primeira execução, o dado ainda não está no cache; na segunda, está. Benchmarks sérios repetem e descartam a primeira rodada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Cache desatualizado é fonte clássica de bugs: o dado mudou na origem, mas você continua lendo a cópia antiga. Regra de ouro de engenharia: cache exige uma **estratégia de invalidação**.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Acesse dados sequencialmente quando possível.',
                'Mantenha estruturas de dados compactas (menos bytes = mais cabe no cache).',
                'Defina por quanto tempo um dado em cache pode ser considerado válido.',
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
                ['Hierarquia', 'registradores > cache > RAM > SSD/HD'],
                ['Acima', 'menor, mais rápido, mais caro'],
                ['Abaixo', 'maior, mais lento, mais barato'],
                ['Acerto e erro', 'hit é rápido; miss busca no nível abaixo'],
                ['Localidade', 'temporal e espacial'],
                ['Média', 'tempo = acerto × tc + erro × tm'],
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
                ['Por que não só RAM rápida e enorme?', 'seria caro demais'],
                ['O que é cache hit?', 'o dado estava no cache'],
                [
                  'Calcule a média: 90% de acerto, 2 ns cache, 100 ns RAM.',
                  '0,9 × 2 + 0,1 × 100 = 11,8 ns',
                ],
                ['Percorrer vetor em ordem usa qual localidade?', 'espacial'],
                ['Qual o maior perigo de cache?', 'dados desatualizados'],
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
                'Faça os exercícios e o laboratório de hierarquia de memória.',
                'Próxima aula: **armazenamento (SSD, HD, RAID e backup)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
