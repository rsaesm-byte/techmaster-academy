import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python-dados.m01.a04',
  resumo:
    'pandas groupby e merge: agrupar e agregar com groupby, agg com funções nomeadas, reset_index, múltiplas chaves, transform, junção de tabelas com merge, tipos inner left right outer, chaves duplicadas, validate, concat e verificação de totais.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir, aplicar e combinar; e juntar tabelas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **groupby** do pandas segue o padrão **dividir–aplicar–combinar** (*split–apply–combine*): divide a tabela em grupos pela(s) chave(s), aplica uma função (soma, média, contagem) a cada grupo e combina os resultados numa nova tabela. É o equivalente do `GROUP BY` do SQL. Já o **merge** junta duas tabelas por uma **chave em comum**, como o `JOIN` do SQL, para enriquecer os dados (por exemplo, trazer o setor do usuário para cada chamado).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Groupby é **separar as notas fiscais em pilhas por vendedor e somar cada pilha**. Merge é **anexar à nota fiscal os dados cadastrais do vendedor**, procurando pelo código dele em outra lista.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pandas as pd\n\nvendas = pd.DataFrame({\n    "regiao": ["Norte", "Sul", "Norte", "Sul", "Leste"],\n    "valor":  [100, 150, 200, 50, 300],\n})\n\nresumo = vendas.groupby("regiao")["valor"].agg(["count", "sum", "mean"]).reset_index()\nprint(resumo)\n#   regiao  count  sum   mean\n# 0  Leste      1  300  300.0\n# 1  Norte      2  300  150.0\n# 2    Sul      2  200  100.0',
              legenda:
                'Mesmo resultado do exemplo em SQL. As chaves aparecem **ordenadas** por padrão. Código de exemplo, não executado neste ambiente.',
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
          titulo: 'groupby em detalhes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# agregações nomeadas (resultado com nomes claros)\nresumo = vendas.groupby("regiao").agg(\n    qtd=("valor", "count"),\n    total=("valor", "sum"),\n    media=("valor", "mean"),\n).reset_index()\n\n# várias chaves\nvendas.groupby(["regiao", "mes"])["valor"].sum()\n\n# filtrar grupos (equivale ao HAVING)\nresumo[resumo["total"] > 250]\n\n# transform: devolve valor do grupo para CADA linha (mesmo tamanho do original)\nvendas["pct_regiao"] = vendas["valor"] / vendas.groupby("regiao")["valor"].transform("sum")',
              legenda:
                '`agg` **reduz** (uma linha por grupo); `transform` **mantém o tamanho** (útil para percentuais e desvios em relação ao grupo).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['SQL', 'pandas'],
              linhas: [
                ['GROUP BY regiao', 'df.groupby("regiao")'],
                ['COUNT(*)', '.size() ou .agg(("col","count"))'],
                ['SUM(valor)', '["valor"].sum()'],
                ['HAVING SUM(valor) > 250', 'filtrar o resultado: resumo[resumo["total"] > 250]'],
                ['ORDER BY total DESC', '.sort_values("total", ascending=False)'],
                ['LIMIT 3', '.head(3)'],
              ],
            },
          ],
        },
        {
          titulo: 'merge: tipos de junção',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'chamados = pd.DataFrame({"id": [1, 2, 3, 4], "usuario_id": [10, 11, 10, 12]})\nusuarios = pd.DataFrame({"usuario_id": [10, 11], "nome": ["Ana", "Bruno"], "setor": ["TI", "RH"]})\n\npd.merge(chamados, usuarios, on="usuario_id", how="inner")   # só quem casa\n#    id  usuario_id   nome setor\n# 0   1          10    Ana    TI\n# 1   2          11  Bruno    RH\n# 2   3          10    Ana    TI          (o chamado 4 sumiu: usuário 12 não existe em usuarios)\n\npd.merge(chamados, usuarios, on="usuario_id", how="left")    # mantém todos os chamados\n#    id  usuario_id   nome setor\n# ...\n# 3   4          12    NaN   NaN           (sem correspondência → NaN)',
              legenda:
                'Dados fictícios. A ordem das colunas e das linhas segue a tabela da esquerda.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['how', 'Mantém', 'Quando usar'],
              linhas: [
                ['inner', 'só linhas com chave nos dois lados', 'ficar só com o que casa'],
                [
                  'left',
                  'todas da esquerda + correspondências',
                  'enriquecer a tabela principal (o mais comum)',
                ],
                [
                  'right',
                  'todas da direita + correspondências',
                  'raro (equivale a left invertido)',
                ],
                ['outer', 'todas dos dois lados', 'auditoria: ver tudo que não casa'],
              ],
              legenda:
                'Para auditar uma junção, use `indicator=True`: cria a coluna `_merge` (both, left_only, right_only).',
            },
          ],
        },
        {
          titulo: 'concat: empilhar tabelas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'janeiro = pd.read_csv("jan.csv")\nfevereiro = pd.read_csv("fev.csv")\ntodos = pd.concat([janeiro, fevereiro], ignore_index=True)   # empilha linhas',
              legenda:
                '`concat` **empilha** tabelas com as mesmas colunas; `merge` **junta lado a lado** por chave.',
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
          titulo: 'Chamados por setor: merge + groupby',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'base = pd.merge(chamados, usuarios, on="usuario_id", how="left", validate="m:1")\nbase["setor"] = base["setor"].fillna("Não identificado")\n\npor_setor = (\n    base.groupby("setor")\n        .agg(qtd=("id", "count"))\n        .sort_values("qtd", ascending=False)\n        .reset_index()\n)\nprint(por_setor)\n#             setor  qtd\n# 0              TI    2\n# 1  Não identificado    1\n# 2              RH    1',
              legenda:
                '`validate="m:1"` (muitos para um) garante que a chave é **única** em `usuarios`: se houver duplicatas, o pandas dá erro em vez de multiplicar linhas silenciosamente. Em empates, a ordem pode variar.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O padrão `df.groupby(...).agg(...).sort_values(...).reset_index()` encadeado com parênteses é legível e muito comum.',
            },
          ],
        },
        {
          titulo: 'O mesmo em Python puro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'usuarios_por_id = {u["usuario_id"]: u for u in usuarios_lista}      # dicionário para busca rápida\n\ntotal_por_setor = {}\nfor c in chamados_lista:\n    u = usuarios_por_id.get(c["usuario_id"])            # left join: pode ser None\n    setor = u["setor"] if u else "Não identificado"\n    total_por_setor[setor] = total_por_setor.get(setor, 0) + 1',
              legenda:
                'O `merge` é um **dicionário de busca** + um laço; o `groupby` é um **dicionário de acumuladores**. Entender isso ajuda a depurar.',
            },
          ],
        },
        {
          titulo: 'Roteiro de uma análise por grupo',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme a chave',
                  texto:
                    'É única numa das tabelas? Tem o mesmo tipo e a mesma formatação nas duas?',
                },
                {
                  titulo: 'Junte e confira o tamanho',
                  texto: 'Número de linhas antes e depois; `validate` e `indicator`.',
                },
                {
                  titulo: 'Trate o que não casou',
                  texto: 'Decida: manter, preencher, investigar.',
                },
                { titulo: 'Agrupe e agregue', texto: '`agg` com nomes claros.' },
                { titulo: 'Confira totais', texto: 'A soma dos grupos deve bater com o total.' },
                { titulo: 'Ordene e apresente', texto: '`sort_values`, `head`, gráfico.' },
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Relatórios reais cruzam **várias fontes**: chamados com cadastro de usuários, ativos com contratos, vendas com clientes. A competência de **juntar corretamente e conferir** é o que dá confiança. Um `merge` com chave duplicada pode inflar números sem nenhum erro aparente, e essa é a causa mais comum de relatórios com totais "estranhos".',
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
                '**Chave duplicada na junção:** produz o produto cartesiano das duplicatas e infla totais. Use `validate`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Tipos diferentes na chave** (`10` número x `"10"` texto): nada casa. Converta antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Espaços ou caixa diferentes** ("ana " x "Ana"): padronize antes de juntar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer que `inner` descarta linhas** sem avisar: compare as contagens.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`groupby` ignora chaves nulas por padrão:** use `dropna=False` para mantê-las.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `reset_index()`** e depois tentar usar a chave como coluna.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Média das médias:** agrupe pelos dados originais ou use média ponderada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Sempre reconcilie:** `len` antes e depois, e a soma dos grupos contra o total. Se não bate, algo (nulos, duplicatas, filtros) mudou o conjunto.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um relatório de **licenças por departamento** mostrava 1.200 licenças, quando o inventário tinha 1.000. O cadastro de departamentos tinha **dois registros para o mesmo código** (um antigo, outro novo), e cada licença apareceu **duas vezes** na junção. Com `validate="m:1"`, o pandas teria falhado imediatamente e apontado o problema. Depois de remover a duplicata do cadastro, o total voltou a 1.000.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como funcionam as junções',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O pandas implementa o `merge` com **tabelas hash** (ou ordenação, no caso de índices ordenados): constrói um mapa da chave da menor tabela e consulta cada linha da outra, com custo próximo ao **linear**. Chaves duplicadas geram o **produto cartesiano** por chave (2 × 3 = 6 linhas). O `groupby` também usa hash (ou fatoração das chaves) e é uma das operações mais otimizadas. Em dados enormes, vale **filtrar e reduzir antes de juntar**, converter chaves de texto para `category` e usar bancos analíticos ou **DuckDB**, que executam essas operações com planos de consulta otimizados (e aceitam SQL diretamente sobre DataFrames).',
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
                ['groupby', 'dividir, aplicar, combinar'],
                ['agg x transform', 'reduz x mantém o tamanho'],
                ['merge', 'inner, left, right, outer'],
                ['validate', 'm:1, 1:1, 1:m'],
                ['indicator', 'auditar o que não casou'],
                ['Reconciliar', 'contagens e totais antes e depois'],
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
                  'O que faz o groupby?',
                  'divide em grupos, aplica uma função e combina os resultados',
                ],
                [
                  'Qual a diferença entre inner e left?',
                  'inner mantém só o que casa; left mantém todas as linhas da esquerda',
                ],
                [
                  'Para que serve validate no merge?',
                  'para garantir que a relação entre as chaves é a esperada',
                ],
                [
                  'O que é transform?',
                  'uma agregação que devolve um valor por linha, mantendo o tamanho',
                ],
                [
                  'Como saber se a junção inflou os dados?',
                  'comparando o número de linhas e os totais antes e depois',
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
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **pandas: limpeza e valores ausentes**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
