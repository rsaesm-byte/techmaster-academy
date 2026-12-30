import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m03.a04',
  resumo:
    'Como um arquivo pode ficar menor: compressão sem perda (ZIP, PNG) contra com perda (JPEG, MP3), a ideia da repetição e da codificação de Huffman.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Guardar o mesmo com menos bytes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Compressão** é representar a mesma informação (ou quase) usando menos bits. Ela economiza espaço de armazenamento e **tempo de transmissão**: uma página web comprimida chega bem mais rápido. Existem dois grandes tipos, com objetivos diferentes.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Compressão só funciona porque os dados têm **padrões e redundância**: repetições, letras mais comuns que outras, imagens com áreas parecidas. Dados realmente aleatórios não comprimem.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'O que acontece', 'Exemplos', 'Quando usar'],
              linhas: [
                [
                  'Sem perda (lossless)',
                  'o original é recuperado exatamente, bit a bit',
                  'ZIP, GZIP, PNG, FLAC',
                  'textos, código, planilhas, backups',
                ],
                [
                  'Com perda (lossy)',
                  'descarta detalhes pouco perceptíveis; não volta ao original',
                  'JPEG, MP3, AAC, H.264, WebP com perda',
                  'fotos, música e vídeo para consumo',
                ],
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
          titulo: 'Técnica 1: trocar repetições por contagens (RLE)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **codificação por repetição** (*run-length encoding*) substitui sequências repetidas por "símbolo + quantidade".',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '"AAAAAABBBCC" vira "6A3B2C": de 11 para 6 caracteres. Funciona muito bem para imagens com grandes áreas de uma só cor, mas **piora** textos sem repetição (por exemplo, "ABC" viraria "1A1B1C").',
            },
          ],
        },
        {
          titulo: 'Técnica 2: códigos curtos para o que é frequente (Huffman)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em vez de gastar 8 bits para cada letra, a **codificação de Huffman** dá códigos **curtos** para símbolos comuns e **longos** para os raros. Em português, "a" e "e" aparecem muito; "w" e "k" quase nunca.',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Símbolo',
                'Frequência no exemplo',
                'Código fixo (3 bits)',
                'Código de Huffman',
              ],
              linhas: [
                ['A', '5', '000', '0'],
                ['B', '2', '001', '10'],
                ['C', '1', '010', '110'],
                ['D', '1', '011', '111'],
              ],
              legenda:
                'Texto "AAAAABBCD": fixo = 9 × 3 = 27 bits; Huffman = 5×1 + 2×2 + 1×3 + 1×3 = 15 bits.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os códigos de Huffman são **livres de prefixo**: nenhum código é o começo de outro. Assim, dá para decodificar sem separadores, lendo bit a bit.',
            },
          ],
        },
        {
          titulo: 'Técnica 3: dicionário (a base do ZIP)',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O algoritmo DEFLATE (usado em ZIP, GZIP e PNG) combina duas ideias: localizar trechos que já apareceram e substituí-los por uma referência ("volte 30 posições e copie 12 caracteres"), e depois aplicar Huffman ao resultado.',
            },
          ],
        },
        {
          titulo: 'Com perda: o que se pode jogar fora',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**JPEG**: separa a imagem em blocos e descarta variações finas de cor e brilho, às quais o olho é menos sensível.',
                '**MP3 e AAC**: removem sons que o ouvido humano mal percebe (mascarados por sons mais fortes).',
                '**Vídeo**: guarda só as diferenças entre quadros próximos.',
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Cada vez que uma imagem JPEG é salva de novo, perde-se um pouco mais de qualidade (**perda geracional**). Guarde o original sem perda e exporte as cópias comprimidas.',
            },
          ],
        },
        {
          titulo: 'Qual formato escolher',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conteúdo', 'Formato indicado', 'Por quê'],
              linhas: [
                [
                  'Captura de tela, logotipo, gráfico com texto',
                  'PNG (sem perda)',
                  'bordas nítidas e cores chapadas comprimem muito bem sem perder nada',
                ],
                [
                  'Foto de pessoas e paisagens',
                  'JPEG ou WebP/AVIF',
                  'gradientes suaves aceitam descarte de detalhe',
                ],
                ['Música para ouvir', 'AAC, MP3 ou Opus', 'boa qualidade com arquivos pequenos'],
                [
                  'Música para editar ou arquivar',
                  'FLAC ou WAV',
                  'sem perda, permite reeditar sem degradar',
                ],
                [
                  'Pasta de documentos para enviar',
                  'ZIP ou 7z',
                  'junta vários arquivos e reduz os que comprimem bem',
                ],
                [
                  'Texto de site (HTML, CSS, JS)',
                  'gzip ou brotli no servidor',
                  'textos têm muita redundância; ganhos de 70% ou mais são comuns',
                ],
              ],
              legenda: 'A escolha depende do conteúdo e do que você pretende fazer depois com ele.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Antes de comprimir, pergunte: **vou precisar editar de novo?** Se sim, guarde sem perda. Se é só para entregar ou visualizar, com perda costuma bastar.',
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
          titulo: 'Comprimindo e medindo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'echo "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa" > repetido.txt\ngzip -k repetido.txt         # cria repetido.txt.gz e mantém o original\nls -l repetido.txt*          # compare os tamanhos\ngunzip -c repetido.txt.gz    # mostra o conteúdo recuperado',
              legenda:
                'Um texto muito repetitivo encolhe muito; um arquivo já comprimido quase não encolhe.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                'Taxa de compressão = tamanho comprimido ÷ tamanho original. Um arquivo de 10 MB que vira 2,5 MB tem taxa de 0,25 (economia de 75%).',
            },
          ],
        },
        {
          titulo: 'RLE em poucas linhas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function rle(texto) {\n  let saida = "";\n  for (let i = 0; i < texto.length; ) {\n    let j = i;\n    while (j < texto.length && texto[j] === texto[i]) j++;\n    saida += (j - i) + texto[i];\n    i = j;\n  }\n  return saida;\n}\nconsole.log(rle("AAAAAABBBCC")); // "6A3B2C"',
              legenda: 'O laço agrupa símbolos iguais consecutivos e registra a quantidade.',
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
                '**Comprimir de novo o que já está comprimido.** Zipar um JPEG, MP3 ou vídeo quase não reduz nada, e às vezes aumenta um pouco.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar compressão com perda onde não pode.** Textos, planilhas, programas e arquivos médicos exigem compressão **sem perda**.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Arquivos comprimidos podem ser usados em ataques ("bombas de descompressão": um ZIP minúsculo que se expande para terabytes). Sistemas que recebem uploads devem limitar o tamanho depois de descomprimir.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha o formato pelo conteúdo: PNG para gráficos e capturas de tela, JPEG/WebP para fotos.',
                'Em servidores web, ative compressão (gzip ou brotli) para textos como HTML, CSS e JavaScript.',
                'Guarde a versão original sem perda e gere as versões leves a partir dela.',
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
                ['Sem perda', 'original recuperável: ZIP, PNG, FLAC'],
                ['Com perda', 'descarta detalhes: JPEG, MP3, vídeo'],
                ['RLE', 'troca repetições por contagem'],
                ['Huffman', 'códigos curtos para o frequente'],
                ['DEFLATE', 'dicionário + Huffman (ZIP, GZIP, PNG)'],
                ['Limite', 'dados aleatórios ou já comprimidos não encolhem'],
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
                ['RLE de "AAAABB"?', '4A2B'],
                ['Por que Huffman economiza bits?', 'símbolos frequentes ganham códigos curtos'],
                ['Posso zipar código-fonte sem medo?', 'sim, a compressão é sem perda'],
                ['O que é perda geracional?', 'qualidade que cai a cada nova gravação com perda'],
                ['Por que zipar um MP3 não ajuda?', 'já está comprimido'],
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
                'Faça os exercícios e o laboratório de compressão.',
                'Próxima aula: **criptografia**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
