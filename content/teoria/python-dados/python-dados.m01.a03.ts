import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python-dados.m01.a03',
  resumo:
    'pandas: Series e DataFrame, índice, leitura de arquivos com read_csv, head, info, describe, seleção de colunas e linhas com loc e iloc, filtros booleanos, combinação de condições, sort_values, novas colunas, value_counts e cópia versus visão.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A planilha programável',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **pandas** é a biblioteca principal de análise de dados em Python. Duas estruturas formam a base: a **Series** (uma coluna, com **índice**) e o **DataFrame** (uma tabela: um conjunto de Series que compartilham o mesmo índice). Diferentemente do NumPy, cada coluna pode ter um **tipo diferente** (números, textos, datas), como numa planilha, mas com **operações vetorizadas** e uma linguagem rica para filtrar, agrupar, juntar e limpar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O DataFrame é uma **planilha com superpoderes**: você refere-se às colunas pelo nome, filtra linhas com uma condição ("mostre só os chamados de VPN com mais de 2 horas") e repete a análise com um clique, quando os dados mudam.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pandas as pd\n\ndf = pd.DataFrame({\n    "id":        [1, 2, 3, 4, 5],\n    "categoria": ["Senha", "VPN", "Senha", "Impressora", "VPN"],\n    "horas":     [2.0, 5.0, 1.0, 3.0, 7.0],\n})\n\nprint(df)\n#    id   categoria  horas\n# 0   1       Senha    2.0\n# 1   2         VPN    5.0\n# 2   3       Senha    1.0\n# 3   4  Impressora    3.0\n# 4   5         VPN    7.0',
              legenda:
                'Dados fictícios. À esquerda, o **índice** (0 a 4), que acompanha cada linha. Código de exemplo, não executado neste ambiente.',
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
          titulo: 'Conhecendo um DataFrame',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Comando', 'O que mostra'],
              linhas: [
                ['df.head(n) / df.tail(n)', 'primeiras / últimas linhas'],
                ['df.shape', '(linhas, colunas)'],
                ['df.info()', 'colunas, tipos e contagem de não nulos'],
                ['df.dtypes', 'tipos de cada coluna'],
                ['df.describe()', 'contagem, média, desvio, mínimo, quartis, máximo'],
                ['df["col"].value_counts()', 'frequência de cada valor'],
                ['df["col"].unique() / nunique()', 'valores distintos / quantidade'],
                ['df.isna().sum()', 'faltas por coluna'],
              ],
              legenda: 'Esses seis comandos são a **primeira olhada** de qualquer análise.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'pd.read_csv("chamados.csv")                       # lê um CSV\npd.read_csv("chamados.csv", sep=";", decimal=",", encoding="utf-8")  # padrão brasileiro\npd.read_excel("chamados.xlsx", sheet_name="janeiro")  # exige a biblioteca openpyxl',
              legenda:
                'CSVs gerados no Brasil costumam usar **ponto e vírgula** e **vírgula decimal**: informe `sep=";"` e `decimal=","`.',
            },
          ],
        },
        {
          titulo: 'Selecionando colunas e linhas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'df["horas"]                 # uma coluna → Series\ndf[["id", "horas"]]         # várias colunas → DataFrame (colchetes duplos)\n\ndf.loc[0]                   # linha pelo RÓTULO do índice\ndf.loc[0, "categoria"]      # \'Senha\'\ndf.loc[1:3, "horas"]        # linhas de rótulo 1 a 3 (INCLUI o 3!), coluna horas\ndf.iloc[0]                  # linha pela POSIÇÃO\ndf.iloc[1:3, 0:2]           # posições 1 e 2; colunas 0 e 1 (NÃO inclui o fim)',
              legenda:
                '**loc** usa rótulos (e inclui o fim da fatia); **iloc** usa posições (e exclui o fim, como o Python).',
            },
          ],
        },
        {
          titulo: 'Filtros por condição',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'df[df["horas"] > 2]\n#    id   categoria  horas\n# 1   2         VPN    5.0\n# 3   4  Impressora    3.0\n# 4   5         VPN    7.0\n\ndf[(df["horas"] > 2) & (df["categoria"] == "VPN")]      # E: ids 2 e 5\ndf[(df["categoria"] == "Senha") | (df["horas"] >= 7)]   # OU: ids 1, 3 e 5\ndf[~(df["categoria"] == "VPN")]                         # NÃO\ndf[df["categoria"].isin(["Senha", "VPN"])]              # pertence à lista',
              legenda:
                'O filtro cria uma **máscara booleana** (como no NumPy) e seleciona as linhas `True`. Use `&`, `|`, `~` e **parênteses**.',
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
          titulo: 'Criar colunas, ordenar e resumir',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'df["longo"] = df["horas"] > 4                    # nova coluna booleana\ndf["minutos"] = df["horas"] * 60                 # nova coluna calculada\n\nprint(df["horas"].mean())                        # 3.6\nprint(df["horas"].median())                      # 3.0\nprint(df.sort_values("horas", ascending=False).head(2))   # 2 chamados mais demorados\nprint(df["categoria"].value_counts())\n# Senha 2 | VPN 2 | Impressora 1   (a ordem entre empates pode variar)',
              legenda:
                'As médias conferem com o cálculo manual: (2+5+1+3+7)/5 = 3,6; valor do meio = 3.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Use `df.query("horas > 2 and categoria == \'VPN\'")` para filtros com sintaxe mais legível, e `df["col"].str.contains("vpn", case=False)` para buscar em textos.',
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
                'chamados = df.to_dict("records")     # lista de dicionários\n\nfiltrados = [c for c in chamados if c["horas"] > 2 and c["categoria"] == "VPN"]\nprint([c["id"] for c in filtrados])   # [2, 5]',
              legenda:
                'Entender essa correspondência evita a sensação de "mágica" do pandas: o filtro é um laço com condição.',
            },
          ],
        },
        {
          titulo: 'Roteiro de exploração',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Carregue com os parâmetros certos',
                  texto: '`sep`, `decimal`, `encoding`, `parse_dates`.',
                },
                { titulo: 'Veja `head`, `info` e `describe`', texto: 'Tipos e faltas.' },
                { titulo: 'Conte categorias', texto: '`value_counts()`.' },
                {
                  titulo: 'Filtre os casos de interesse',
                  texto: 'Combine condições com `&` e `|`.',
                },
                { titulo: 'Crie colunas derivadas', texto: 'Faixas, indicadores, durações.' },
                { titulo: 'Salve o resultado', texto: '`df.to_csv("saida.csv", index=False)`.' },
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
                'Com pandas, tarefas que levariam horas numa planilha (consolidar exportações, filtrar, calcular indicadores) viram **scripts reutilizáveis**: rodam todo mês com um comando. É o caminho natural de quem trabalha com **relatórios de chamados, inventários, logs e finanças** e quer automatizar, além de ser base para **BI e machine learning**.',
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
              texto: '**`and`/`or` nos filtros:** use `&`/`|` com parênteses.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer colchetes duplos** para várias colunas: `df["a","b"]` falha; use `df[["a","b"]]`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confundir `loc` e `iloc`** (rótulo x posição; fim incluído x excluído).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`SettingWithCopyWarning`:** modificar uma "fatia" que pode ser cópia. Prefira `df.loc[condição, "col"] = valor`, ou trabalhe em `df2 = df[...].copy()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Índice bagunçado após filtros:** use `reset_index(drop=True)` se quiser renumerar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Número lido como texto** (vírgula decimal): confira `df.dtypes` e use `decimal=","`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Supor que o pandas modifica no lugar:** a maioria dos métodos **devolve um novo** DataFrame; atribua o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Memória:** `read_csv` carrega tudo na RAM. Para arquivos muito grandes, leia em partes (`chunksize`), selecione só as colunas necessárias (`usecols`) ou considere Parquet.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um script filtrava `df[df["horas"] > "10"]` (com o 10 **entre aspas**) e devolvia resultados estranhos, porque a coluna estava como **texto** e a comparação era alfabética. Depois de `df["horas"] = pd.to_numeric(df["horas"], errors="coerce")`, o filtro passou a funcionar. **Sempre confira `df.dtypes`** logo após carregar.',
            },
          ],
        },
        {
          titulo: 'Por dentro: índice, tipos e a construção do pandas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada coluna de um DataFrame é uma **Series**, apoiada num array NumPy (ou em tipos de extensão do pandas, como `Int64` com suporte a faltas, `string`, `category` e datas com fuso). O **índice** permite **alinhamento automático**: ao somar duas Series, o pandas casa os valores pelos **rótulos** do índice, e não pela posição, o que é poderoso, mas pode surpreender. O tipo **`category`** economiza memória em colunas com poucos valores repetidos. Versões recentes introduziram **Copy-on-Write**, para reduzir os problemas de cópia versus visão, e há alternativas de alto desempenho como **Polars** e **DuckDB**, com ideias parecidas (colunas, vetorização, consultas lazy).',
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
                ['Series e DataFrame', 'coluna e tabela, com índice'],
                ['Primeira olhada', 'head, info, describe, value_counts, isna'],
                ['loc e iloc', 'rótulo (inclui fim) e posição (exclui)'],
                ['Filtro', 'df[(cond1) & (cond2)]'],
                ['Novas colunas', 'df["x"] = expressão'],
                ['Conferir tipos', 'dtypes antes de comparar'],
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
                ['O que é uma Series?', 'uma coluna de dados com índice'],
                ['Qual a diferença entre loc e iloc?', 'loc usa rótulos; iloc usa posições'],
                ['Como combinar duas condições?', 'com & ou |, cada condição entre parênteses'],
                ['Para que serve df.info()?', 'mostrar tipos e quantidade de não nulos por coluna'],
                [
                  'Por que atribuir o resultado dos métodos?',
                  'porque a maioria devolve um novo DataFrame sem alterar o original',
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
                'Próxima aula: **pandas: groupby e merge**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
