import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'engenharia-dados.m01.a03',
  resumo:
    'Formatos e particionamento: CSV, JSON, formato colunar, Parquet, compressão, leitura seletiva, partição por data, estrutura de pastas, poda de partições, tamanho dos arquivos, esquema',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Como guardar dados importa',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Quando os dados são pequenos, qualquer formato serve. Quando chegam a **milhões ou bilhões de linhas**, a forma de guardar define **quanto custa** e **quanto demora** cada análise. Duas decisões têm grande impacto: o **formato do arquivo** e a **organização em partições**.',
            },
            {
              tipo: 'texto',
              texto:
                'Formatos como **CSV** guardam os dados **linha por linha**: simples, legíveis e universais. Formatos **colunares**, como o **Parquet**, guardam **coluna por coluna**: comprimem muito melhor e permitem ler **somente as colunas** necessárias em uma análise.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Uma **planilha impressa**: para somar a coluna "valor", o formato por linhas obriga a ler **cada linha inteira**; o formato colunar entrega direto a coluna de valores.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Formato', 'Organização', 'Pontos fortes', 'Pontos fracos'],
              linhas: [
                [
                  'CSV',
                  'por linha, texto',
                  'simples, aberto em qualquer lugar',
                  'sem tipos, grande, lento para análises',
                ],
                [
                  'JSON',
                  'por registro, texto aninhado',
                  'flexível, bom para APIs',
                  'verboso, lento para análises',
                ],
                [
                  'Parquet',
                  'por coluna, binário',
                  'compacto, rápido para análises, guarda tipos',
                  'não é legível como texto',
                ],
              ],
              legenda:
                'Use formatos de **texto** para trocar dados e formatos **colunares** para analisar.',
            },
          ],
        },
        {
          titulo: 'Particionar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**Particionar** é separar os dados em pastas por uma **chave**, geralmente a **data**. Uma consulta sobre um mês lê **apenas a pasta daquele mês**, ignorando o resto. Isso reduz muito o volume lido e, portanto, o tempo e o custo.',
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
          titulo: 'Estrutura de partições',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'vendas/\n  ano=2027/\n    mes=01/\n      dados-0001.parquet\n      dados-0002.parquet\n    mes=02/\n      dados-0001.parquet\n  ano=2026/\n    mes=12/\n      dados-0001.parquet',
              legenda:
                'A consulta "vendas de janeiro de 2027" lê **somente** a pasta `ano=2027/mes=01`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Consulta', 'Pastas lidas', 'Observação'],
              linhas: [
                ['Janeiro de 2027', '1 pasta', 'partição exata (poda ideal)'],
                ['Todo o ano de 2027', '12 pastas no máximo', 'só o ano solicitado'],
                ['Todos os clientes, sem filtro de data', 'todas', 'sem vantagem da partição'],
              ],
              legenda: 'O ganho só aparece quando a consulta **filtra pela chave** da partição.',
            },
          ],
        },
        {
          titulo: 'Escolhendo a chave',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma boa chave de partição tem **poucos valores distintos** (dezenas ou centenas, não milhões) e é **usada nos filtros** das consultas. A **data** é a mais comum, pois os dados chegam ao longo do tempo e as análises costumam olhar períodos. Particionar por uma coluna com milhões de valores (como o id do cliente) cria **milhões de pastas minúsculas**, o que piora o desempenho.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Evite **arquivos minúsculos**: milhares de arquivos de poucos kilobytes deixam a leitura lenta. Prefira arquivos de **dezenas a centenas de megabytes** e junte os pequenos periodicamente.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'vendas = [("2027-01-05", 10), ("2027-01-20", 5), ("2027-02-03", 7)]\nparticoes = {}\nfor data, valor in vendas:\n    mes = data[:7]\n    particoes.setdefault(mes, []).append(valor)\nprint(particoes)   # {\'2027-01\': [10, 5], \'2027-02\': [7]}',
              legenda:
                'O método **setdefault** cria a lista da partição na primeira vez que a chave aparece.',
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
          titulo: 'Planejando o armazenamento',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Conheça as consultas',
                  texto: 'Quais filtros e colunas são mais usados?',
                },
                {
                  titulo: 'Escolha o formato',
                  texto: 'Colunar para análise; texto para troca com outros sistemas.',
                },
                {
                  titulo: 'Defina a partição',
                  texto: 'Normalmente data, com granularidade adequada (dia, mês).',
                },
                {
                  titulo: 'Controle o tamanho dos arquivos',
                  texto: 'Evite muito pequenos ou enormes.',
                },
                { titulo: 'Documente o esquema', texto: 'Nomes, tipos e significado das colunas.' },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def soma_mes(particoes, mes):\n    return sum(particoes.get(mes, []))\n\np = {"2027-01": [10, 5], "2027-02": [7]}\nprint(soma_mes(p, "2027-01"))   # 15\nprint(soma_mes(p, "2027-03"))   # 0',
              legenda:
                'Acessar **uma única partição** é o equivalente em código da poda de partições.',
            },
          ],
        },
        {
          titulo: 'Exercícios para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Explique por que somar uma coluna é mais rápido em um formato **colunar**.',
                'Proponha uma **estrutura de pastas** para logs de acesso de um ano, particionados por dia.',
                'Diga o que há de errado em particionar por **id do cliente**.',
                'Agrupe as vendas de uma lista por **ano e mês** em um dicionário.',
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
              texto: '**Particionar demais**: muitas pastas pequenas prejudicam o desempenho.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Consultar sem o filtro da partição** e ler tudo sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar tudo em CSV** para análises pesadas: arquivos grandes e lentos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mudar o esquema sem aviso**: renomear ou trocar o tipo de uma coluna quebra quem a usa.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Fuso horário importa: a "data" de um evento perto da meia-noite pode cair em **dias diferentes** conforme o fuso. Defina e documente o padrão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: por que o colunar comprime melhor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma coluna, os valores são **do mesmo tipo e parecidos** (muitas repetições, números próximos), o que permite técnicas como **codificação por dicionário** e **por repetição**, que reduzem bastante o tamanho. Além disso, o formato guarda **estatísticas por bloco** (mínimo e máximo), permitindo **pular blocos inteiros** que não atendem ao filtro. Em troca, escrever linha por linha é menos eficiente: por isso esses formatos são usados em **cargas em lote** e análises, e não como banco de transações.',
            },
          ],
        },
        {
          titulo: 'Para entrevistas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                '**CSV x Parquet?** Linhas em texto x colunas compactadas em binário.',
                '**O que é particionar?** Separar dados em pastas por uma chave, como a data.',
                '**Como escolher a chave?** Poucos valores e usada nos filtros.',
                '**O que é poda de partições?** Ler apenas as pastas necessárias.',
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
                'As decisões de armazenamento afetam a **conta de infraestrutura** e a **experiência** de quem consulta os dados. Um relatório que demora minutos pode cair para segundos só com uma **partição bem escolhida**. Profissionais experientes medem antes e depois, registram o motivo da escolha e revisam quando os padrões de consulta mudam.',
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
                ['CSV', 'por linha, texto, simples'],
                ['Parquet', 'por coluna, compacto, rápido para análise'],
                ['Partição', 'separar por chave, como data'],
                ['Poda', 'ler só as partições necessárias'],
                ['Arquivos', 'evitar muito pequenos'],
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
                ['Quando usar formato colunar?', 'em análises sobre muitos dados'],
                ['Boa chave de partição?', 'poucos valores e usada nos filtros'],
                ['Problema de milhões de pastas?', 'desempenho ruim'],
                ['O que documentar?', 'o esquema das colunas'],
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
                'Próxima aula: **Carga incremental e idempotência**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
