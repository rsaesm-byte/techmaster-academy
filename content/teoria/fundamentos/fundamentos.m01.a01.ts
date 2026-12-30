import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m01.a01',
  resumo:
    'Tudo no computador, de um número a um vídeo, é feito de zeros e uns. Aqui você entende por quê, aprende a ler e escrever em binário e vê o que acontece quando os números não cabem.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que você vai aprender',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um computador é uma máquina elétrica. Por dentro, bilhões de minúsculos interruptores (os **transistores**) estão ligados ou desligados. Essa é a única "língua" que ele fala: dois estados. Esta aula mostra como, só com dois estados, ele consegue representar números, textos, fotos, músicas e programas.',
            },
            {
              tipo: 'lista',
              itens: [
                'o que é um **bit** e um **byte**;',
                'por que o sistema **binário** funciona e como ler um número binário;',
                'como converter entre binário e decimal nos dois sentidos;',
                'o que é **overflow** (estouro) e por que ele causa erros reais;',
                'por que "Mb" e "MB" não são a mesma coisa.',
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Dois estados são fáceis de construir e difíceis de confundir. Um fio com tensão alta ou baixa é muito mais confiável do que um fio que tentasse distinguir dez níveis de tensão (0 a 9). Por isso a eletrônica digital escolheu o binário.',
              titulo: 'Por que só dois estados?',
            },
          ],
        },
        {
          titulo: 'Por que isso importa para quem estuda tecnologia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Entender binário não é decoreba de matemática: é a base para compreender memória, endereços de rede, permissões de arquivo, cores, criptografia e limites de tipos de dados nas linguagens de programação. Quem tem essa base lê erros como "valor fora do intervalo" sem susto.',
            },
            {
              tipo: 'conceitos',
              itens: [
                {
                  termo: 'Bit',
                  texto: 'A menor unidade de informação: 0 ou 1. Vem de "binary digit".',
                },
                {
                  termo: 'Byte',
                  texto: 'Grupo de 8 bits. É a unidade usada para medir arquivos e memória.',
                },
                {
                  termo: 'Binário',
                  texto: 'Sistema de numeração de base 2: só usa os dígitos 0 e 1.',
                },
                {
                  termo: 'Overflow',
                  texto:
                    'Quando o resultado de uma conta não cabe na quantidade de bits disponível.',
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
          titulo: 'Bit e byte: contando possibilidades',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um bit tem 2 valores possíveis. Dois bits juntos têm 4 combinações (00, 01, 10, 11). Cada bit novo **dobra** a quantidade de combinações. Por isso, com **n** bits você tem 2 elevado a n valores diferentes.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Bits', 'Combinações', 'Exemplo de uso'],
              linhas: [
                ['1', '2', 'ligado ou desligado'],
                ['2', '4', 'os 4 pontos cardeais'],
                ['4', '16', 'um dígito hexadecimal (0 a F)'],
                ['8 (1 byte)', '256', 'um caractere simples; um canal de cor (0 a 255)'],
                ['16', '65.536', 'antigos jogos e sons de 16 bits'],
                ['32', '4.294.967.296', 'um endereço IPv4; inteiros de 32 bits'],
              ],
              legenda: 'Cada bit a mais dobra o total de combinações.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Para estimar rápido: 10 bits dão cerca de mil valores (1.024); 20 bits, cerca de um milhão; 30 bits, cerca de um bilhão. Cada 10 bits multiplicam por mais ou menos 1.000.',
            },
          ],
        },
        {
          titulo: 'Valor posicional: o segredo do binário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No decimal, o dígito 3 em **305** vale 300 porque está na casa das centenas. Cada casa vale 10 vezes a anterior. No binário a ideia é idêntica, só que cada casa vale **2 vezes** a anterior. Lendo da direita para a esquerda, os pesos são 1, 2, 4, 8, 16, 32, 64, 128...',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Posição', '7', '6', '5', '4', '3', '2', '1', '0'],
              linhas: [
                ['Peso', '128', '64', '32', '16', '8', '4', '2', '1'],
                ['Bit (exemplo)', '0', '0', '0', '0', '1', '1', '0', '1'],
              ],
              legenda: 'O byte 00001101: some os pesos onde há 1: 8 + 4 + 1 = 13.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Ler um número binário é somar os pesos das posições que têm 1. Ignore as posições com 0.',
            },
          ],
        },
        {
          titulo: 'Convertendo nos dois sentidos',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Binário para decimal',
                  texto:
                    'Escreva os pesos sob cada bit (da direita para a esquerda: 1, 2, 4, 8...). Some só os pesos que estão sobre um bit 1. Exemplo: 1101 vale 8 + 4 + 0 + 1 = 13.',
                },
                {
                  titulo: 'Decimal para binário (divisões)',
                  texto:
                    'Divida o número por 2 repetidamente e anote os restos. Leia os restos de baixo para cima. Exemplo com 13: 13 ÷ 2 = 6 resto 1; 6 ÷ 2 = 3 resto 0; 3 ÷ 2 = 1 resto 1; 1 ÷ 2 = 0 resto 1. Restos de baixo para cima: 1101.',
                },
                {
                  titulo: 'Decimal para binário (pesos)',
                  texto:
                    'Alternativa visual: percorra os pesos do maior para o menor. Se o peso cabe no que resta, escreva 1 e subtraia; senão escreva 0.',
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
          titulo: 'Exemplos resolvidos',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**10110 em decimal.** Pesos: 16, 8, 4, 2, 1. Bits: 1, 0, 1, 1, 0. Soma: 16 + 4 + 2 = **22**.',
              titulo: 'Binário para decimal',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**45 em binário (método dos pesos).** 32 cabe (sobram 13) → 1. 16 não cabe → 0. 8 cabe (sobram 5) → 1. 4 cabe (sobra 1) → 1. 2 não cabe → 0. 1 cabe → 1. Resultado: **101101**.',
              titulo: 'Decimal para binário',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Decimal', 'Binário (4 bits)', 'Decimal', 'Binário (4 bits)'],
              linhas: [
                ['0', '0000', '8', '1000'],
                ['1', '0001', '9', '1001'],
                ['2', '0010', '10', '1010'],
                ['3', '0011', '11', '1011'],
                ['4', '0100', '12', '1100'],
                ['5', '0101', '13', '1101'],
                ['6', '0110', '14', '1110'],
                ['7', '0111', '15', '1111'],
              ],
              legenda: 'Vale decorar de 0 a 15: aparece em tudo, inclusive no hexadecimal.',
            },
          ],
        },
        {
          titulo: 'Contas em binário',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Somar em binário segue as mesmas regras do papel e lápis, mas só existem 0 e 1: 0 + 0 = 0; 0 + 1 = 1; 1 + 1 = 10 (zero e "vai um"). Exemplo: 0101 (5) + 0011 (3) dá 1000 (8).',
            },
            {
              tipo: 'texto',
              texto:
                'Há um truque útil: **deslocar** todos os bits uma posição para a esquerda multiplica o número por 2. Exemplo: 0011 (3) deslocado vira 0110 (6). Para a direita, divide por 2 (descartando o resto).',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// Conversões no JavaScript\nconsole.log((13).toString(2));      // "1101"\nconsole.log(parseInt("1101", 2));   // 13\nconsole.log(parseInt("101101", 2)); // 45\nconsole.log(5 << 1);                // 10 (desloca 1 bit para a esquerda)',
              legenda: 'toString(2) escreve em binário e parseInt(texto, 2) lê binário.',
            },
          ],
        },
        {
          titulo: 'Quando o número não cabe: overflow',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um byte guarda no máximo 255 (11111111). Se você soma 1, o resultado correto seria 256 (100000000), que precisa de 9 bits. Com só 8 disponíveis, o bit extra se perde e sobra **00000000**, ou seja, 0. É como o odômetro de um carro que passa de 999.999 e volta a 000.000.',
            },
            {
              tipo: 'destaque',
              variante: 'curiosidade',
              texto:
                'Esse tipo de estouro já causou falhas famosas em sistemas reais, de contadores de jogos que "viravam a página" a relógios que deixam de funcionar quando o contador de segundos enche. Saber o limite de cada tipo de dado evita surpresas.',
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
          titulo: 'Erros comuns de quem está começando',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Contar os pesos da esquerda para a direita.** Os pesos crescem da direita para a esquerda: o bit mais à direita vale 1. Inverter faz 1101 virar 11 em vez de 13.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer os zeros à esquerda.** 0101 e 101 têm o mesmo valor, mas num campo de 8 bits o número precisa ser preenchido com zeros: 00000101. Em redes e hardware, o tamanho do campo importa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir bit com byte.** Velocidade de internet é anunciada em **bits** por segundo (Mb/s); arquivos são medidos em **bytes** (MB). Como 1 byte são 8 bits, uma conexão de 100 Mb/s baixa cerca de 12,5 MB por segundo.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Os números negativos também usam bits. A forma mais comum é o **complemento de dois**: em 8 bits, os valores vão de -128 a 127, e -1 é 11111111. Por isso o mesmo padrão de bits pode significar 255 ou -1, dependendo do tipo escolhido.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Ao converter, **confira de volta**: converta o resultado de novo e veja se retorna ao número original.',
                'Escreva os pesos por cima dos bits enquanto não tiver prática; depois de alguns exercícios, você os enxerga de memória.',
                'Memorize as potências de 2 até 1024 (1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024): elas aparecem o tempo todo em tecnologia.',
                'Ao programar, descubra o limite do tipo de dado antes de somar valores grandes.',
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
                ['Bit', '0 ou 1; a menor unidade'],
                ['Byte', '8 bits; 256 valores (0 a 255)'],
                ['n bits', '2 elevado a n combinações'],
                ['Pesos', '1, 2, 4, 8, 16, 32, 64, 128 (da direita para a esquerda)'],
                ['Binário para decimal', 'somar os pesos dos bits 1'],
                ['Decimal para binário', 'dividir por 2 e ler os restos de baixo para cima'],
                ['Deslocar à esquerda', 'multiplica por 2'],
                ['Overflow', 'resultado que não cabe nos bits disponíveis'],
              ],
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Se você guardar uma só ideia: **cada posição vale o dobro da anterior**. Todo o resto (conversão, soma, deslocamento, overflow) decorre disso.',
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            { tipo: 'texto', texto: 'Responda de cabeça antes de olhar a resposta ao lado.' },
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                ['Quantos valores cabem em 6 bits?', '64 (2 elevado a 6)'],
                ['Quanto vale 1010 em decimal?', '8 + 2 = 10'],
                ['Como escrever 20 em binário?', '10100 (16 + 4)'],
                ['O que acontece com 255 + 1 em 8 bits?', 'estoura e volta a 0'],
                ['Uma conexão de 80 Mb/s baixa quantos MB por segundo?', '10 MB/s (80 ÷ 8)'],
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
                'Faça os exercícios da aula: eles medem se você realmente dominou a conversão.',
                'Siga para **Texto e hexadecimal**: lá o binário vira letras e uma notação mais curta.',
                'Experimente o laboratório de binário, se disponível, para ver os bits mudarem em tempo real.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
