import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fundamentos.m03.a01',
  resumo:
    'KB, MB, GB, KiB, MiB: por que o disco de "1 TB" mostra menos no computador, como estimar tamanhos de arquivos e como converter entre unidades sem erro.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Medir dados é medir bytes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Tudo que o computador guarda é medido em **bytes** (8 bits). Como os números ficam enormes, usamos prefixos: quilo, mega, giga, tera. O problema é que existem **duas escalas** convivendo, e isso causa a confusão clássica entre o tamanho anunciado e o tamanho exibido.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Fabricantes de discos usam potências de **10** (1 GB = 1.000.000.000 bytes). Sistemas operacionais costumam contar em potências de **2** (1 GiB = 1.073.741.824 bytes). Os números são parecidos, mas não iguais, e a diferença cresce a cada prefixo.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'Bit', texto: 'A menor unidade: 0 ou 1. Simbolizado por "b" minúsculo.' },
                { termo: 'Byte', texto: '8 bits. Simbolizado por "B" maiúsculo.' },
                { termo: 'Prefixo decimal', texto: 'kilo, mega, giga... com base 1.000.' },
                { termo: 'Prefixo binário', texto: 'kibi, mebi, gibi... com base 1.024.' },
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
          titulo: 'As duas escalas lado a lado',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Decimal (SI)', 'Valor em bytes', 'Binário (IEC)', 'Valor em bytes'],
              linhas: [
                ['1 KB (quilobyte)', '1.000', '1 KiB (kibibyte)', '1.024'],
                ['1 MB (megabyte)', '1.000.000', '1 MiB (mebibyte)', '1.048.576'],
                ['1 GB (gigabyte)', '1.000.000.000', '1 GiB (gibibyte)', '1.073.741.824'],
                ['1 TB (terabyte)', '10^12', '1 TiB (tebibyte)', '1.099.511.627.776'],
              ],
              legenda:
                'A diferença é de 2,4% em KB/KiB, cerca de 4,9% em MB/MiB, 7,4% em GB/GiB e 10% em TB/TiB.',
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**O disco de 1 TB que "perdeu espaço".** 1 TB = 10^12 bytes. Dividindo por 2^40 (o TiB), dá cerca de 0,909 TiB, que o sistema que conta em potências de 2 exibe como "931 GB". Nada foi roubado: são duas réguas diferentes.',
            },
          ],
        },
        {
          titulo: 'Bit versus byte',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Velocidades de rede costumam ser anunciadas em **bits** por segundo (Mbps), e tamanhos de arquivo em **bytes**. Para ter a velocidade de download em bytes, divida por 8.',
            },
            {
              tipo: 'tabela',
              cabecalho: [
                'Velocidade anunciada',
                'Em bytes por segundo',
                'Baixar 1 GB (decimal) leva, em teoria',
              ],
              linhas: [
                ['100 Mbps', '12,5 MB/s', 'cerca de 80 s'],
                ['500 Mbps', '62,5 MB/s', 'cerca de 16 s'],
                ['1 Gbps', '125 MB/s', 'cerca de 8 s'],
              ],
              legenda:
                'Na prática, há perdas de protocolo e oscilações; os números são o teto teórico.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Regra rápida: **Mb** (megabit) ÷ 8 = **MB** (megabyte). A letra minúscula ou maiúscula faz toda a diferença.',
            },
          ],
        },
        {
          titulo: 'Tamanhos de referência',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Ordem de grandeza'],
              linhas: [
                ['Um e-mail de texto', 'alguns KB'],
                ['Uma foto de celular', '2 a 8 MB'],
                ['Uma música em MP3', '3 a 10 MB'],
                ['Um filme em HD', '1 a 5 GB'],
                ['Um jogo moderno', '50 a 150 GB'],
                ['Um banco de dados de empresa média', 'centenas de GB a TB'],
              ],
              legenda: 'Valores aproximados, apenas para ter noção.',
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
          titulo: 'Convertendo passo a passo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique a escala',
                  texto: 'O número está em potências de 10 (KB, MB, GB) ou de 2 (KiB, MiB, GiB)?',
                },
                {
                  titulo: 'Leve tudo para bytes',
                  texto:
                    'Multiplique pelo valor da unidade: 3 MB = 3 × 1.000.000 = 3.000.000 bytes.',
                },
                {
                  titulo: 'Converta para a unidade desejada',
                  texto:
                    'Divida pelo valor da unidade de destino: 3.000.000 ÷ 1.024 ÷ 1.024 ≈ 2,86 MiB.',
                },
                {
                  titulo: 'Confira a ordem de grandeza',
                  texto:
                    'O resultado em MiB deve ser um pouco menor que em MB. Se saiu maior, você inverteu algo.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'exemplo',
              texto:
                '**Quantas fotos de 4 MB cabem em 64 GB?** 64 GB = 64.000 MB; 64.000 ÷ 4 = 16.000 fotos (no máximo; o sistema também usa espaço).',
            },
          ],
        },
        {
          titulo: 'Fazendo no código',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function formatarTamanho(bytes) {\n  const unidades = ["B", "KB", "MB", "GB", "TB"];\n  let valor = bytes;\n  let i = 0;\n  while (valor >= 1000 && i < unidades.length - 1) {\n    valor /= 1000;\n    i++;\n  }\n  return `${valor.toFixed(1)} ${unidades[i]}`;\n}\nconsole.log(formatarTamanho(3_500_000));   // "3.5 MB"\nconsole.log(formatarTamanho(1_200_000_000)); // "1.2 GB"',
              legenda:
                'Este exemplo usa a escala decimal (divide por 1000). Para a binária, use 1024 e os nomes KiB, MiB, GiB.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Escolha uma escala e **mantenha o padrão** na mesma tela ou relatório. Misturar KB decimal com KiB binário no mesmo gráfico é fonte de erros e de reclamações de usuários.',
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
          titulo: 'Erros comuns',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir Mb com MB.** Um plano de 200 Mbps baixa no máximo 25 MB por segundo, não 200.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a sobra do sistema.** O espaço útil de um disco ou cartão é menor que o anunciado: parte vira estrutura do sistema de arquivos, partições de recuperação e arredondamentos de escala.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Somar tamanhos de unidades diferentes sem converter.** 2 GB + 500 MB é 2,5 GB (na mesma escala), e não 502.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Ao dimensionar armazenamento (backups, servidores), **deixe folga**. Trabalhar com discos acima de 85% a 90% de ocupação costuma piorar o desempenho e deixa pouco espaço para crescer.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Prefira escrever **a unidade completa** (MB, MiB) e nunca só "mega".',
                'Para estimar crescimento, calcule: tamanho médio × quantidade por mês × meses × margem de segurança.',
                'Em documentação técnica, informe a escala usada (decimal ou binária).',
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
                ['Bit e byte', '1 byte = 8 bits; b minúsculo é bit, B maiúsculo é byte'],
                ['Decimal', 'kilo = 1.000; mega = 10^6; giga = 10^9; tera = 10^12'],
                ['Binário', 'kibi = 1.024; mebi = 2^20; gibi = 2^30; tebi = 2^40'],
                [
                  'Por que o disco "perde" espaço',
                  'fabricante usa decimal; sistema exibe em binário',
                ],
                ['Mbps para MB/s', 'dividir por 8'],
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
                ['Quantos bytes tem 1 MiB?', '1.048.576'],
                ['Um link de 400 Mbps baixa quantos MB/s?', '400 ÷ 8 = 50 MB/s'],
                ['Um SSD de 500 GB tem quantos bytes?', '500 × 10^9 (decimal)'],
                [
                  'Por que sobram menos GB no sistema?',
                  'a escala é diferente e há espaço reservado',
                ],
                ['Qual a diferença entre KB e KiB?', '1.000 contra 1.024 bytes'],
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
                'Faça os exercícios de conversão de unidades.',
                'Próxima aula: **hierarquia de memória e cache**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
