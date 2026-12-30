import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'python.m04.a04',
  resumo:
    'Analisar tabelas com pandas (DataFrame, filtros, agrupamentos, leitura de CSV) e expor dados por uma API REST com FastAPI, com validação automática pelo Pydantic.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dois superpoderes do Python',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Python é a linguagem dos dados e das APIs. O **pandas** transforma tabelas (CSV, Excel, bancos) em objetos que você filtra, agrupa e resume com poucas linhas. O **FastAPI** permite publicar funções Python como uma **API REST**: outros sistemas (sites, apps, outros servidores) chamam endereços HTTP e recebem dados em JSON. Juntos, formam o caminho "ler, tratar e servir dados".',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Em pandas, o objeto central é o **DataFrame** (uma tabela com linhas e colunas nomeadas), e a regra de ouro é pensar em **colunas inteiras** de uma vez, sem escrever laços linha a linha. Em FastAPI, as **anotações de tipo** das suas funções viram validação, conversão e documentação automática.',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'DataFrame', texto: 'Tabela bidimensional com índice e colunas.' },
                { termo: 'Series', texto: 'Uma coluna do DataFrame.' },
                {
                  termo: 'API REST',
                  texto: 'Serviço web que expõe recursos por URLs e métodos HTTP.',
                },
                {
                  termo: 'Pydantic',
                  texto: 'Biblioteca de modelos com validação, usada pelo FastAPI.',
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
          titulo: 'pandas: o essencial',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pandas as pd\n\ndf = pd.read_csv("vendas.csv", encoding="utf-8")   # colunas: produto, regiao, qtd, preco\ndf["total"] = df["qtd"] * df["preco"]               # nova coluna (operação vetorizada)\n\nprint(df.head())                                     # primeiras linhas\nprint(df.describe())                                 # estatísticas\ngrandes = df[df["total"] > 1000]                     # filtro\npor_regiao = df.groupby("regiao")["total"].sum().sort_values(ascending=False)\nprint(por_regiao)',
              legenda:
                'Seleciona, calcula e agrupa sem nenhum `for`. `groupby` é o equivalente do GROUP BY do SQL.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'pandas', 'SQL equivalente'],
              linhas: [
                ['Filtrar', 'df[df["qtd"] > 5]', 'WHERE qtd > 5'],
                ['Selecionar colunas', 'df[["produto", "total"]]', 'SELECT produto, total'],
                ['Agrupar e somar', 'df.groupby("regiao")["total"].sum()', 'GROUP BY regiao'],
                ['Juntar tabelas', 'df.merge(outro, on="id")', 'JOIN'],
                ['Ordenar', 'df.sort_values("total")', 'ORDER BY'],
                ['Valores ausentes', 'df.dropna() / df.fillna(0)', 'tratamento de NULL'],
              ],
            },
          ],
        },
        {
          titulo: 'FastAPI: sua primeira API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import FastAPI, HTTPException\nfrom pydantic import BaseModel, Field\n\napp = FastAPI(title="Loja")\n\nclass Produto(BaseModel):\n    nome: str = Field(min_length=2)\n    preco: float = Field(gt=0)\n\nbanco: dict[int, Produto] = {}\n\n@app.post("/produtos", status_code=201)\ndef criar(id: int, produto: Produto):\n    if id in banco:\n        raise HTTPException(status_code=409, detail="id já existe")\n    banco[id] = produto\n    return produto\n\n@app.get("/produtos/{id}")\ndef obter(id: int):\n    if id not in banco:\n        raise HTTPException(status_code=404, detail="não encontrado")\n    return banco[id]',
              legenda:
                'Rode com `fastapi dev arquivo.py` (ou `uvicorn arquivo:app --reload`) e abra `/docs` no navegador: a documentação interativa já existe.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'O FastAPI lê as anotações: `id: int` vira parâmetro de caminho validado; `produto: Produto` vira o corpo JSON validado. Dados inválidos recebem automaticamente a resposta **422** com a explicação do erro.',
            },
          ],
        },
        {
          titulo: 'Métodos HTTP e códigos de status',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Ação', 'Método', 'Rota', 'Sucesso'],
              linhas: [
                ['Listar', 'GET', '/produtos', '200'],
                ['Obter um', 'GET', '/produtos/{id}', '200 (ou 404)'],
                ['Criar', 'POST', '/produtos', '201'],
                ['Substituir', 'PUT', '/produtos/{id}', '200'],
                ['Remover', 'DELETE', '/produtos/{id}', '204'],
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
          titulo: 'De CSV para API',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ler e limpar',
                  texto: '`df = pd.read_csv(...)`; trate nulos, converta tipos e padronize nomes.',
                },
                { titulo: 'Agregar', texto: 'Calcule os resumos (`groupby`, `pivot_table`).' },
                {
                  titulo: 'Modelar a resposta',
                  texto: 'Crie um modelo Pydantic com os campos que a API devolve.',
                },
                {
                  titulo: 'Expor',
                  texto:
                    'Uma rota GET devolve o resumo como lista de dicionários (`df.to_dict("records")`).',
                },
                {
                  titulo: 'Testar',
                  texto:
                    'Use o `TestClient` do FastAPI com pytest para chamar as rotas sem subir servidor.',
                },
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import pandas as pd\nfrom fastapi import FastAPI\n\napp = FastAPI()\ndf = pd.read_csv("vendas.csv")\n\n@app.get("/vendas/por-regiao")\ndef por_regiao():\n    resumo = df.groupby("regiao", as_index=False)["total"].sum()\n    return resumo.to_dict("records")\n# [{"regiao": "Sul", "total": 5400.0}, ...]',
              legenda:
                'O DataFrame é carregado uma vez ao iniciar; as requisições apenas consultam.',
            },
          ],
        },
        {
          titulo: 'Testando a API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi.testclient import TestClient\nfrom main import app\n\nclient = TestClient(app)\n\ndef test_criar_e_obter():\n    r = client.post("/produtos?id=1", json={"nome": "Caneta", "preco": 2.5})\n    assert r.status_code == 201\n    assert client.get("/produtos/1").json()["nome"] == "Caneta"\n\ndef test_preco_invalido():\n    r = client.post("/produtos?id=2", json={"nome": "X", "preco": -1})\n    assert r.status_code == 422',
              legenda: 'O teste cobre o caminho feliz e a validação de dados inválidos.',
            },
          ],
        },
        {
          titulo: 'Funções assíncronas e banco de dados',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Rotas podem ser `async def` quando usam bibliotecas assíncronas (banco com `asyncpg` ou SQLAlchemy async, clientes HTTP como `httpx`). Com `def` comum, o FastAPI roda a função em uma pool de threads, então chamadas bloqueantes não travam o servidor. Em produção, os dados vêm de um banco (PostgreSQL, SQLite) e não de um dicionário em memória, e a conexão é entregue às rotas por **injeção de dependência** (`Depends`).',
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
                '**Laços linha a linha em pandas.** `for i, linha in df.iterrows()` é ordens de grandeza mais lento que operações vetorizadas. Pense em colunas inteiras.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**SettingWithCopyWarning.** Alterar uma "fatia" do DataFrame pode não alterar o original. Use `.loc` e `.copy()` com clareza.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar tipos na coluna.** Uma coluna de números com um "N/A" vira texto. Converta com `pd.to_numeric(col, errors="coerce")` e trate os nulos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dados em memória como "banco".** O dicionário do exemplo some ao reiniciar a API e não é compartilhado entre vários processos. Use um banco de dados real.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança de API:** exija autenticação (tokens/OAuth2), valide **tudo** o que chega (Pydantic), limite o tamanho e a taxa de requisições, não devolva campos sensíveis (senhas, tokens, dados pessoais desnecessários), configure o CORS só para origens conhecidas e nunca coloque segredos no código.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Separe camadas: rotas (HTTP), serviços (regras de negócio) e acesso a dados.',
                'Versione a API (`/v1/...`) e documente os erros possíveis.',
                'Use modelos distintos para **entrada** e **saída** (por exemplo, `ProdutoCriar` e `ProdutoResposta`), para nunca vazar campos internos.',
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
                ['DataFrame', 'tabela com colunas nomeadas'],
                ['Vetorizar', 'operar em colunas, sem for'],
                ['groupby', 'agrupa e resume (como GROUP BY)'],
                ['FastAPI', 'rotas com decoradores; tipos viram validação'],
                ['Pydantic', 'modelos com validação automática'],
                ['Status', '200, 201, 204, 404, 409, 422'],
                ['/docs', 'documentação interativa automática'],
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
                ['Como filtrar linhas com total acima de 1000?', 'df[df["total"] > 1000]'],
                ['Qual o equivalente de GROUP BY em pandas?', 'groupby'],
                ['Que status o FastAPI devolve para dados inválidos?', '422'],
                ['Para que serve o BaseModel?', 'definir e validar a estrutura dos dados'],
                [
                  'Por que não guardar dados só em um dicionário na API?',
                  'somem ao reiniciar e não escalam',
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
                'Faça os exercícios e os desafios.',
                'Última aula: **projeto final de automação em Python**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
