import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const py19 = montar({
  id: 'python.m04.a04',
  titulo: 'Python: dados com pandas e APIs com FastAPI',
  objetivo:
    'Analisar tabelas com pandas e expor dados por uma API REST com FastAPI e validação Pydantic.',
  pre: ['python.m04.a03'],
  min: 30,
  diag: mc(
    'Qual é o objeto central do pandas para dados em tabela?',
    'DataFrame, a tabela com linhas e colunas rotuladas',
    [
      ['Tuple, uma coleção imutável de valores comuns', 'Tuplas são do Python puro.'],
      ['Counter, um dicionário especializado em contagens', 'Está na biblioteca padrão.'],
    ],
    'DataFrame é a tabela do pandas.',
    0,
  ),
  simples: {
    titulo: 'De planilha a serviço',
    texto:
      '**pandas** manipula tabelas (DataFrame):\n\n```\nimport pandas as pd\n\ndf = pd.read_csv("vendas.csv")\nprint(df.groupby("regiao")["valor"].sum())\n```\n\nOperações comuns: filtrar (`df[df.valor > 100]`), agrupar (`groupby`), juntar (`merge`), tratar ausentes (`fillna`, `dropna`) e exportar (`to_csv`).\n\n**FastAPI** cria APIs rápidas com validação automática:\n\n```\nfrom fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\nclass Item(BaseModel):\n    nome: str\n    preco: float\n\n@app.post("/itens")\ndef criar(item: Item):\n    return {"ok": True, "nome": item.nome}\n```\n\nA documentação interativa aparece em `/docs`. Instale com pip em um ambiente virtual e rode com `uvicorn`.',
    essencial:
      'pandas analisa tabelas; FastAPI expõe dados e ações em endpoints, com validação por Pydantic.',
    guiado:
      'Fluxo:\n1. Leia e limpe os dados com pandas.\n2. Calcule os resultados.\n3. Exponha em um endpoint FastAPI.\n4. Teste em /docs.',
    tecnico:
      'Pandas usa operações **vetorizadas** (rápidas) em vez de laços; evite `iterrows` em dados grandes. O **groupby** segue "dividir, aplicar e combinar". Em APIs, o **Pydantic** valida tipos e gera mensagens de erro; `async def` permite concorrência. Boas práticas: **versionar** rotas, devolver **códigos HTTP** corretos, tratar **erros** e **proteger** com autenticação.',
  },
  analogia: {
    titulo: 'Planilha e balcão de atendimento',
    texto:
      'O pandas é a planilha onde você organiza e calcula. A API é o balcão de atendimento: recebe pedidos em formato combinado e entrega respostas.',
    limites: 'Uma planilha é manual; a API atende vários clientes ao mesmo tempo.',
  },
  demo: {
    titulo: 'Agrupando em JavaScript',
    instrucoes:
      'O código reproduz em JavaScript o groupby ... sum() do pandas, usando reduce. Execute e mude os dados.',
    simulacao: {
      tipo: 'js',
      codigo:
        '// pandas: df.groupby("regiao")["valor"].sum()\nconst vendas = [\n  { regiao: "N", valor: 10 }, { regiao: "S", valor: 5 }, { regiao: "N", valor: 7 },\n];\nconst soma = vendas.reduce((acc, v) => ({ ...acc, [v.regiao]: (acc[v.regiao] || 0) + v.valor }), {});\nconsole.log(soma);',
    },
  },
  tecnica: {
    titulo: 'Códigos HTTP úteis',
    texto:
      '- 200: deu certo.\n- 201: criado.\n- 400/422: dados inválidos.\n- 401/403: sem autenticação/permissão.\n- 404: não encontrado.\n- 500: erro no servidor.',
  },
  diagrama: {
    titulo: 'Pipeline de dados',
    nos: [
      { forma: 'inicio', texto: 'Ler CSV com pandas' },
      { forma: 'passo', texto: 'Limpar e agrupar' },
      { forma: 'passo', texto: 'Expor em um endpoint FastAPI' },
      { forma: 'fim', texto: 'Cliente consome JSON em /docs' },
    ],
    descricao: 'Dados viram serviço.',
  },
  exemplo: {
    titulo: 'API mínima',
    codigo: {
      linguagem: 'python',
      fonte:
        'from fastapi import FastAPI\n\napp = FastAPI()\n\n@app.get("/ola/{nome}")\ndef ola(nome: str):\n    return {"mensagem": f"Olá, {nome}!"}',
    },
    comentarios: [
      { linha: 3, texto: 'Cria a aplicação.' },
      { linha: 5, texto: 'Decorador registra a rota GET.' },
      { linha: 7, texto: 'Devolve um dicionário, convertido em JSON.' },
    ],
  },
  guiado: [
    prever(
      'O que o código mostra?',
      'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2, 3]})\nprint(df["a"].sum())',
      ['6'],
      '1 + 2 + 3 = 6.',
      [],
      [],
      'python',
    ),
    mc(
      'Para que serve o Pydantic em uma API?',
      'Validar os dados recebidos e converter tipos automaticamente',
      [
        [
          'Compactar as respostas para economizar largura de banda',
          'Isso é feito por outra camada.',
        ],
        ['Criar o banco de dados e as tabelas do sistema', 'Não cria banco de dados.'],
      ],
      'Validação declarativa.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código mostra?',
      'import pandas as pd\ndf = pd.DataFrame({"v": [1, 5, 9]})\nprint(len(df[df.v > 3]))',
      ['2'],
      'Só 5 e 9 passam do filtro.',
      [],
      [],
      'python',
    ),
    mc(
      'Qual código HTTP indica recurso criado com sucesso?',
      '201, que indica recurso criado com sucesso',
      [
        ['404, que indica recurso não encontrado', 'É erro de rota ou dado.'],
        ['500, que indica erro interno do servidor', 'É erro, não sucesso.'],
      ],
      '201 Created.',
      2,
    ),
  ],
  desafio: programaPy(
    'Escreva a função total_por_categoria(vendas) que recebe uma lista de pares [categoria, valor] e devolve um dicionário com o total de cada categoria (a lógica por trás de um groupby).',
    'def total_por_categoria(vendas):\n    totais = {}\n    # percorra as vendas\n    return totais\n',
    'def total_por_categoria(vendas):\n    totais = {}\n    for categoria, valor in vendas:\n        totais[categoria] = totais.get(categoria, 0) + valor\n    return totais\n',
    'total_por_categoria',
    [
      {
        argumentos: [
          [
            ['a', 10],
            ['b', 5],
            ['a', 7],
          ],
        ],
        esperado: { a: 17, b: 5 },
      },
      { argumentos: [[]], esperado: {} },
      { argumentos: [[['x', 1]]], esperado: { x: 1 } },
    ],
    [
      'for categoria, valor in vendas desempacota cada par.',
      'Acumule com totais.get(categoria, 0) + valor.',
    ],
    'É o que groupby + sum faz em pandas: agrupar por chave e acumular, aqui feito à mão com um dicionário.',
  ),
  rec: [
    associar(
      'Associe o termo à descrição.',
      [
        ['DataFrame', 'Tabela do pandas'],
        ['groupby', 'Dividir, aplicar e combinar'],
        ['Pydantic', 'Validação de dados por tipos'],
        ['uvicorn', 'Servidor que roda o FastAPI'],
      ],
      'Peças do pipeline.',
    ),
    completar(
      'Complete: o método HTTP usado para criar um recurso é ___.',
      '@app.___("/itens")',
      [{ aceitas: ['post'], feedback: 'POST envia dados para criar.' }],
      'GET lê; POST cria.',
    ),
  ],
  explique: {
    enunciado: 'Descreva como transformar um CSV em uma API de resumo.',
    modelo:
      'Leio o CSV com pandas, limpo os dados e agrupo com groupby para somar. Depois crio um endpoint FastAPI que devolve o resultado em JSON, valido entradas com Pydantic e testo em /docs.',
    rubrica: [
      'Citou pandas para ler e agrupar',
      'Citou endpoint FastAPI',
      'Citou validação ou teste',
    ],
  },
  resumo: [
    'pandas: DataFrame, filtro, groupby, merge.',
    'FastAPI: rotas e validação com Pydantic.',
    'Códigos HTTP comunicam o resultado.',
    'Evite laços em linhas; use operações vetorizadas.',
  ],
  cards: [
    ['Objeto central do pandas?', 'DataFrame.'],
    ['Doc automática do FastAPI?', '/docs.'],
    ['Código para criado?', '201.'],
    ['Servidor?', 'uvicorn.'],
  ],
  conexoes: {
    disciplinas: [
      'SQL: group by e joins.',
      'Redes de Computadores: HTTP e REST.',
      'Engenharia de Software: contratos de API e testes.',
    ],
    profissional: 'Engenharia de dados une limpeza de dados e serviços que os entregam.',
  },
  extra: {
    contexto:
      'Duas tarefas muito frequentes: **analisar tabelas** (vendas, logs, cadastros) e **expor dados por uma API** para outros sistemas. pandas e FastAPI são as ferramentas mais usadas para isso e levam você direto ao mundo de dados e back-end.',
    fundamentos:
      '**pandas**\n- **DataFrame:** tabela com linhas e colunas. **Series:** uma coluna.\n- Ler/gravar: `pd.read_csv("vendas.csv")`, `df.to_csv(...)`, `read_excel`.\n- Explorar: `df.head()`, `df.info()`, `df.describe()`.\n- Selecionar: `df["preco"]`, `df[["nome","preco"]]`; filtrar: `df[df["preco"] > 100]`.\n- Criar coluna: `df["total"] = df["preco"] * df["qtd"]`.\n- Agrupar: `df.groupby("cidade")["total"].sum()`.\n- Limpar: `dropna()`, `fillna(0)`, `drop_duplicates()`, `astype(...)`.\n\n**API REST com FastAPI**\n- Rotas com decoradores: `@app.get("/clientes/{id}")`.\n- **Pydantic** valida automaticamente: `class Cliente(BaseModel):` com `nome: str` e `idade: int`. Entrada inválida gera erro 422 claro.\n- **Documentação automática** em `/docs` (Swagger).\n- Rode com `uvicorn main:app --reload`.\n\n**Códigos HTTP:** 200 OK, 201 criado, 404 não encontrado, 422 dados inválidos.\n\n**Boas práticas:** validar entradas, não expor dados sensíveis, separar lógica (funções) das rotas e testar com `TestClient`.',
    casos:
      '**Caso 1 — vendas por cidade.**\n`df.groupby("cidade")["total"].sum().sort_values(ascending=False)` mostra o ranking.\n\n**Caso 2 — limpar dados.**\n`df.dropna(subset=["cpf"])` remove linhas sem CPF; `drop_duplicates()` remove repetidas.\n\n**Caso 3 — endpoint com validação.**\nPOST em `/clientes` com `idade="abc"` recebe 422 automaticamente, sem escrever código de validação.',
  },
});
