import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m01.a02',
  resumo:
    'Letras, emojis e cores são números com uma tabela de tradução. Veja como o texto vira bytes, por que o hexadecimal existe e como evitar os "acentos quebrados".',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A ideia central',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O computador só guarda números. Para guardar texto, a humanidade combinou **tabelas de tradução**: cada caractere recebe um número, e esse número é guardado em bits. Quando você digita "A", o sistema grava o número 65; quando exibe, consulta a mesma tabela e desenha a letra.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Texto não é um tipo "diferente" de dado: é número + tabela de codificação. Se quem escreve e quem lê usam tabelas diferentes, o texto sai errado (os famosos "Ã©" no lugar de "é").',
            },
            {
              tipo: 'lista',
              itens: [
                '**ASCII**: a tabela clássica, com 128 caracteres (letras sem acento, dígitos, pontuação);',
                '**Unicode**: o catálogo universal, com mais de 150 mil caracteres (acentos, alfabetos do mundo, emojis);',
                '**UTF-8**: a forma mais usada de guardar o Unicode em bytes;',
                '**Hexadecimal**: uma forma curta de escrever bytes, usada em cores, endereços e depuração.',
              ],
            },
          ],
        },
        {
          titulo: 'Por que o hexadecimal existe',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Binário é fiel ao hardware, mas cansa a vista: o byte 11111111 tem 8 dígitos. O hexadecimal (base 16) descreve o mesmo byte com **apenas 2 dígitos**: FF. Como 16 é potência de 2, cada dígito hex corresponde exatamente a 4 bits, e a conversão é imediata.',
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
          titulo: 'ASCII: o começo de tudo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ASCII (anos 1960) usa 7 bits e define 128 símbolos. Alguns valores valem decorar porque revelam padrões úteis:',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Caractere', 'Decimal', 'Hexadecimal', 'Observação'],
              linhas: [
                ['0', '48', '30', 'dígitos vão de 48 a 57'],
                ['A', '65', '41', 'maiúsculas vão de 65 a 90'],
                ['a', '97', '61', 'minúsculas vão de 97 a 122'],
                ['espaço', '32', '20', 'o primeiro caractere "visível" da tabela'],
                ['quebra de linha', '10', '0A', 'caractere de controle (não imprime)'],
              ],
              legenda: 'Maiúscula e minúscula da mesma letra diferem por 32: a - A = 97 - 65.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para transformar maiúscula em minúscula na tabela ASCII, basta somar 32 (ou ligar o bit de valor 32). É por isso que "A" e "a" são tão parecidos em binário: 01000001 e 01100001.',
            },
          ],
        },
        {
          titulo: 'Unicode e UTF-8',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O ASCII não tem "é", "ç", "日本語" nem emojis. O **Unicode** dá a cada símbolo do mundo um número chamado *ponto de código* (por exemplo, U+00E9 para "é"). O **UTF-8** decide como gravar esse número em bytes, usando de **1 a 4 bytes** por caractere.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Caractere', 'Ponto de código', 'Bytes em UTF-8', 'Quantidade'],
              linhas: [
                ['A', 'U+0041', '41', '1 byte'],
                ['é', 'U+00E9', 'C3 A9', '2 bytes'],
                ['€', 'U+20AC', 'E2 82 AC', '3 bytes'],
                ['😀', 'U+1F600', 'F0 9F 98 80', '4 bytes'],
              ],
              legenda:
                'O UTF-8 é compatível com o ASCII: os 128 primeiros caracteres ocupam 1 byte, idênticos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Por isso o tamanho de um texto em bytes pode ser maior do que o número de letras: "açúcar" tem 6 letras, mas 8 bytes em UTF-8 (ç e ú ocupam 2 bytes cada).',
            },
          ],
        },
        {
          titulo: 'Hexadecimal: base 16',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A base 16 precisa de 16 símbolos: os dígitos 0 a 9 e as letras **A a F**, que valem 10 a 15. Cada posição vale 16 vezes a anterior (1, 16, 256, 4096...).',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Hex',
                '0',
                '1',
                '2',
                '3',
                '4',
                '5',
                '6',
                '7',
                '8',
                '9',
                'A',
                'B',
                'C',
                'D',
                'E',
                'F',
              ],
              linhas: [
                [
                  'Decimal',
                  '0',
                  '1',
                  '2',
                  '3',
                  '4',
                  '5',
                  '6',
                  '7',
                  '8',
                  '9',
                  '10',
                  '11',
                  '12',
                  '13',
                  '14',
                  '15',
                ],
              ],
            },
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Hex para decimal',
                  texto:
                    'Multiplique cada dígito pelo peso da posição e some. 2A = 2 × 16 + 10 = 42. FF = 15 × 16 + 15 = 255.',
                },
                {
                  titulo: 'Decimal para hex',
                  texto:
                    'Divida por 16 e anote os restos, lendo de baixo para cima. 255 ÷ 16 = 15 resto 15 → F e F → FF.',
                },
                {
                  titulo: 'Binário para hex',
                  texto:
                    'Separe os bits em grupos de 4 (da direita) e troque cada grupo por um dígito. 1101 0110 → D e 6 → D6.',
                },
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
          titulo: 'Cores na web: #RRGGBB',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma cor da web é escrita como #RRGGBB: três bytes em hexadecimal para vermelho (Red), verde (Green) e azul (Blue), de 00 (nenhuma luz) a FF (luz máxima).',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**#FF8800** → R = FF = 255; G = 88 = 8 × 16 + 8 = 136; B = 00 = 0. Resultado: rgb(255, 136, 0), um laranja forte.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Cor', 'Hex', 'Significado'],
              linhas: [
                ['#000000', 'preto', 'nenhuma luz em nenhum canal'],
                ['#FFFFFF', 'branco', 'todos os canais no máximo'],
                ['#FF0000', 'vermelho puro', 'só o canal R aceso'],
                ['#808080', 'cinza médio', 'os três canais iguais (128)'],
              ],
              legenda: 'Cinzas têm sempre R = G = B.',
            },
          ],
        },
        {
          titulo: 'Experimentando no JavaScript',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'console.log("A".charCodeAt(0));          // 65\nconsole.log(String.fromCharCode(97));       // "a"\nconsole.log((255).toString(16));            // "ff"\nconsole.log(parseInt("ff", 16));            // 255\nconsole.log(new TextEncoder().encode("é")); // Uint8Array [195, 169]  (C3 A9)',
              legenda:
                'charCodeAt devolve o número do caractere; TextEncoder mostra os bytes reais em UTF-8.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '195 e 169 são os decimais de C3 e A9: 12 × 16 + 3 = 195 e 10 × 16 + 9 = 169. O "é" ocupa dois bytes em UTF-8.',
            },
          ],
        },
        {
          titulo: 'Lendo um "dump" hexadecimal',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Programadores inspecionam arquivos em hexadecimal. A palavra "Oi!" em ASCII/UTF-8 vira os bytes **4F 69 21**. Cada par é um caractere: 4F = 79 = "O"; 69 = 105 = "i"; 21 = 33 = "!".',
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
          titulo: 'Armadilhas frequentes',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Acentos quebrados (mojibake).** Se um arquivo foi salvo em UTF-8 mas aberto como ISO-8859-1 (Latin-1), "é" (C3 A9) aparece como "Ã©". A solução é combinar a mesma codificação nos dois lados, e hoje o padrão deve ser UTF-8.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir o caractere "5" com o número 5.** O texto "5" é o código 53; o número 5 é 00000101. Somar textos junta letras ("5" + "3" = "53"); somar números soma valores.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer o prefixo.** Em código, 0x1F indica hexadecimal; sem o 0x, "1F" é só texto. Em HTML e CSS, a cor começa com #.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Contar caracteres não é o mesmo que contar bytes. Campos com limite em bytes (bancos de dados, protocolos) podem rejeitar um texto com acentos ou emojis que "parece curto".',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Use **UTF-8** em arquivos, bancos e páginas web, e declare isso (por exemplo, <meta charset="utf-8"> no HTML).',
                'Ao depurar, peça o texto em hexadecimal: você vê os bytes reais, sem a interpretação do programa.',
                'Prefira funções prontas de conversão a fazer contas à mão em código de produção.',
                'Nunca assuma que "um caractere = um byte".',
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
                ['ASCII', '128 caracteres, 7 bits; A = 65, a = 97, 0 = 48'],
                ['Unicode', 'número para cada símbolo do mundo (ponto de código)'],
                ['UTF-8', 'grava o Unicode em 1 a 4 bytes; compatível com ASCII'],
                ['Hexadecimal', 'base 16; 0-9 e A-F; 1 dígito = 4 bits; 1 byte = 2 dígitos'],
                ['Cor web', '#RRGGBB, cada par de 00 a FF'],
                ['Mojibake', 'codificação diferente entre quem grava e quem lê'],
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
                ['Quanto vale 3C em decimal?', '3 × 16 + 12 = 60'],
                ['Como fica 200 em hexadecimal?', 'C8 (12 × 16 + 8)'],
                ['Qual a cor #00FF00?', 'verde puro'],
                ['Por que "é" vira "Ã©" às vezes?', 'leitura em Latin-1 de um arquivo UTF-8'],
                ['Qual o código ASCII de "B"?', '66'],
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
                'Faça os exercícios: conversão entre bases e leitura de texto em bytes.',
                'Próxima aula: **portas lógicas**, onde os bits passam a ser combinados por circuitos.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
