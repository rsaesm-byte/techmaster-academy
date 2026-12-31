import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python-dados.m01.a05',
  resumo:
    'Limpeza com pandas: isna, dropna, fillna, valores ausentes, drop_duplicates, strip, lower, replace, to_numeric, to_datetime, astype, categorias, detecção de outliers, encadeamento, funções reutilizáveis e registro das transformações.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dados sujos, decisões conscientes',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em pandas, limpar dados é uma sequência de operações **vetorizadas**: detectar o problema, **decidir** como tratar e **registrar** o que foi feito. O que muda em relação à limpeza em Python puro (aula de Análise de Dados) é a **escala e a concisão**: uma linha trata uma coluna inteira de milhões de registros. Mas a **decisão** continua sendo sua: remover, preencher ou sinalizar depende do **significado** do dado, e não de qual método é mais fácil.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É a **triagem num pronto-socorro**: primeiro se mede o estado de cada paciente (diagnóstico: `isna`, `info`), depois se decide o tratamento (remover, preencher, corrigir) e se registra no prontuário (log). Tratar todos igual, sem olhar, faz mais mal do que bem.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Problema', 'Detectar', 'Tratar'],
              linhas: [
                ['Ausentes', 'df.isna().sum()', 'dropna, fillna, sinalizar'],
                ['Duplicatas', 'df.duplicated(subset="id").sum()', 'drop_duplicates'],
                ['Texto sujo', 'df["col"].str.strip().unique()', 'str.strip, str.lower, replace'],
                ['Tipo errado', 'df.dtypes', 'to_numeric, to_datetime, astype'],
                ['Valores impossíveis', 'df.describe()', 'filtrar, corrigir, sinalizar'],
                ['Variações do mesmo valor', 'value_counts()', 'replace / mapeamento'],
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
          titulo: 'Valores ausentes',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pandas as pd\nimport numpy as np\n\ndf = pd.DataFrame({\n    "id":        [1, 2, 3, 4],\n    "categoria": ["Senha", None, "VPN", "VPN"],\n    "horas":     [2.0, np.nan, 3.0, 7.0],\n})\n\ndf.isna()                  # máscara True onde falta\ndf.isna().sum()            # categoria 1 | horas 1  (faltas por coluna)\ndf.isna().mean() * 100     # % de faltas por coluna\n\ndf.dropna()                                  # remove linhas com QUALQUER falta\ndf.dropna(subset=["horas"])                  # só se faltar em \'horas\'\ndf["horas"].fillna(df["horas"].median())     # preenche com a mediana (3.0)\ndf.fillna({"categoria": "Não informado"})    # preenche por coluna',
              legenda:
                '`NaN` é o marcador padrão de ausente em colunas numéricas; `None` em texto também é tratado como ausente. Resultado de `dropna()` no exemplo: ficam as linhas 1, 3 e 4.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Estratégia', 'Quando', 'Cuidado'],
              linhas: [
                ['dropna', 'poucas faltas, aleatórias', 'perde dados; pode enviesar'],
                ['fillna(mediana)', 'numérica, assimétrica', 'reduz a variância'],
                ['fillna(média)', 'numérica, simétrica', 'sensível a outliers'],
                ['fillna("Não informado")', 'categórica', 'mantém a linha e a informação de falta'],
                ['ffill / bfill', 'séries temporais', 'só se fizer sentido temporal'],
                [
                  'Sinalizar (`df["horas_ausente"] = df["horas"].isna()`)',
                  'a falta é informativa',
                  'mais colunas',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Duplicatas, textos e tipos',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'df = df.drop_duplicates(subset="id", keep="last")      # mantém a última ocorrência de cada id\n\ndf["categoria"] = (\n    df["categoria"]\n      .str.strip()          # tira espaços das pontas\n      .str.lower()          # minúsculas\n      .replace({"senhas": "senha", "wi-fi": "wifi"})   # unifica variações conhecidas\n)\n\ndf["horas"] = pd.to_numeric(df["horas"].astype(str).str.replace(",", ".", regex=False),\n                            errors="coerce")           # texto → número; inválidos viram NaN\ndf["aberto_em"] = pd.to_datetime(df["aberto_em"], format="%d/%m/%Y", errors="coerce")',
              legenda:
                '`errors="coerce"` transforma o que não pôde ser convertido em `NaN`/`NaT`: depois, **conte** quantos viraram ausentes, pois são erros a investigar. Trecho ilustrativo, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Valores impossíveis e outliers',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'invalidos = df[(df["horas"] < 0) | (df["horas"] > 24 * 30)]    # negativo ou mais de 30 dias\nprint(len(invalidos))\n\nq1, q3 = df["horas"].quantile([0.25, 0.75])\niqr = q3 - q1\nfora = df[(df["horas"] < q1 - 1.5 * iqr) | (df["horas"] > q3 + 1.5 * iqr)]',
              legenda:
                'Separe o que é **impossível** (erro) do que é só **atípico** (pode ser real). `quantile` usa interpolação por padrão, e pode diferir levemente do cálculo manual por metades.',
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
          titulo: 'Função de limpeza reutilizável',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def limpar_chamados(bruto: pd.DataFrame) -> tuple[pd.DataFrame, dict]:\n    log = {"linhas_originais": len(bruto)}\n    df = bruto.copy()                                   # nunca altere o original\n\n    df["categoria"] = df["categoria"].str.strip().str.lower()\n    df["horas"] = pd.to_numeric(\n        df["horas"].astype(str).str.replace(",", ".", regex=False), errors="coerce"\n    )\n\n    antes = len(df)\n    df = df.drop_duplicates(subset="id", keep="last")\n    log["duplicatas_removidas"] = antes - len(df)\n\n    log["horas_ausentes"] = int(df["horas"].isna().sum())     # mantidas como NaN\n    df["categoria"] = df["categoria"].fillna("não informado")\n\n    log["linhas_finais"] = len(df)\n    return df, log\n\nlimpo, log = limpar_chamados(bruto)\nprint(log)',
              legenda:
                'A função devolve o DataFrame **e um log**, de modo que o processo é **reproduzível e auditável**. Código de exemplo, não executado neste ambiente.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Escreva a limpeza como **função** ou **script** e rode-a sempre sobre o dado bruto. Evite editar no console e esquecer o que fez.',
            },
          ],
        },
        {
          titulo: 'Roteiro de limpeza com pandas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Copie o bruto', texto: '`bruto.copy()`; nunca altere o original.' },
                {
                  titulo: 'Diagnostique',
                  texto: '`info`, `isna().sum()`, `describe`, `value_counts`.',
                },
                {
                  titulo: 'Corrija tipos',
                  texto: '`to_numeric`, `to_datetime`, `astype("category")`.',
                },
                { titulo: 'Padronize textos', texto: '`str.strip`, `str.lower`, `replace`.' },
                { titulo: 'Remova duplicatas', texto: 'Com chave explícita.' },
                { titulo: 'Trate ausentes com critério', texto: 'Documente a decisão.' },
                {
                  titulo: 'Valide',
                  texto: 'Faixas, regras, contagens; testes automáticos (`assert`).',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Validações automáticas simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'assert df["id"].is_unique, "ids duplicados"\nassert df["horas"].dropna().ge(0).all(), "horas negativas"\nassert df["categoria"].notna().all(), "categoria vazia"\nassert df["aberto_em"].dropna().le(pd.Timestamp.today()).all(), "data futura"',
              legenda:
                'Esses `assert` interrompem o processo quando os dados violam uma regra, antes que erros cheguem ao relatório.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em equipes de dados, a limpeza vira **pipeline**: um conjunto de funções testadas, versionadas (Git) e agendadas. Quando alguém questiona um número do relatório, o log e o código permitem **explicar de onde veio**. Essa disciplina é o que diferencia análise **confiável** de análise "feita no susto", e é base da **engenharia de dados**.',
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
                '**`dropna()` sem argumentos:** apaga linhas com qualquer falta, às vezes quase todo o conjunto.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Preencher com zero** quando ausência não é zero.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`errors="coerce"` sem contar o que virou ausente:** erros sistemáticos ficam escondidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer de atribuir o resultado:** `df.dropna()` não altera `df`; faça `df = df.dropna()`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`inplace=True`:** evite; dificulta o encadeamento e a leitura.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Duplicatas sem chave definida:** `drop_duplicates()` compara a linha inteira e pode deixar passar versões diferentes do mesmo registro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Limpar usando estatísticas do conjunto todo** antes de separar treino e teste, em machine learning: vaza informação.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Conte sempre:** antes e depois de cada passo (linhas, ausentes, únicos). Se algo mudou mais que o esperado, investigue antes de seguir.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma exportação de chamados trazia a coluna de horas como `"1,5"`, `"2"` e `"3h"`. Com `pd.to_numeric(..., errors="coerce")`, os valores como `"3h"` viraram `NaN` e **7% dos dados desapareceram** da média, sem aviso. Ao **contar as faltas** antes e depois, a equipe percebeu o salto, tratou o sufixo "h" com `str.replace` e recuperou os valores. O log de contagens salvou a análise.',
            },
          ],
        },
        {
          titulo: 'Por dentro: tipos anuláveis, categorias e pipelines',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `NaN` do NumPy só existe em **decimais**, então uma coluna de inteiros com falta vira `float64`. O pandas oferece **tipos anuláveis** (`Int64`, `boolean`, `string`) que usam `pd.NA` e preservam o tipo inteiro. O tipo **`category`** guarda valores repetidos como códigos inteiros, economizando memória e acelerando `groupby`. Para pipelines robustos, usam-se **`DataFrame.pipe`** (encadear funções), bibliotecas de validação (**pandera**, **Great Expectations**) e orquestradores (**Airflow**, **Prefect**). Em aprendizado de máquina, a limpeza fica dentro de **pipelines do scikit-learn** (imputadores e transformadores ajustados só nos dados de treino) para evitar **vazamento de dados**.',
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
                ['Diagnóstico', 'isna, dtypes, describe, value_counts'],
                ['Ausentes', 'dropna, fillna ou sinalizar, com critério'],
                ['Duplicatas', 'drop_duplicates(subset=chave)'],
                ['Tipos', 'to_numeric e to_datetime com coerce (e contar)'],
                ['Texto', 'str.strip, str.lower, replace'],
                ['Auditoria', 'função + log + asserts'],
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
                ['O que faz isna().sum()?', 'conta os valores ausentes por coluna'],
                ['O que faz errors="coerce"?', 'converte inválidos em NaN em vez de gerar erro'],
                [
                  'Por que df.dropna() sozinho não muda df?',
                  'porque devolve um novo DataFrame; é preciso atribuir',
                ],
                [
                  'Por que definir subset em drop_duplicates?',
                  'para duplicar pela chave e não pela linha inteira',
                ],
                [
                  'Para que servem os asserts de validação?',
                  'para barrar dados que violam as regras antes de chegarem aos relatórios',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Parabéns e próximos passos',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Você concluiu a teoria de **Python para Dados**.',
                'Pratique com uma exportação real (por exemplo, de chamados): carregue, limpe com uma função, agrupe por categoria e salve o resultado.',
                'Próximo passo natural: **FastAPI e APIs**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
