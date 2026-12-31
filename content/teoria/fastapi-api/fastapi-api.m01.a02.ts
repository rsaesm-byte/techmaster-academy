import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fastapi-api.m01.a02',
  resumo:
    'Parâmetros em FastAPI: parâmetros de caminho, parâmetros de consulta, tipos e conversão automática, valores padrão, opcionais, Query e Path com restrições, paginação com limite e deslocamento, ordem das rotas, enums, cabeçalhos, URL e codificação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Ler informações do endereço',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O endereço de uma requisição carrega dados. Há dois tipos principais: o **parâmetro de caminho** identifica **qual recurso** (`/itens/42`: o item de número 42) e o **parâmetro de consulta** (*query string*) ajusta **como** obter (`/itens?limite=10&busca=mouse`: no máximo 10 itens, que contenham "mouse"). O FastAPI os lê pelos **nomes dos argumentos da função** e **converte e valida** pelo tipo declarado (`int`, `float`, `bool`, `str`...).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **endereço de uma casa**: o caminho diz **qual casa** (rua e número, o recurso exato), enquanto a consulta é o recado ao carteiro: "entregue **só** de manhã, **no máximo** 3 caixas". Um identifica; o outro ajusta.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Característica', 'Caminho', 'Consulta'],
              linhas: [
                ['Onde fica', 'antes do `?`', 'depois do `?`, separados por `&`'],
                ['Obrigatório?', 'sempre', 'opcional (se tiver valor padrão)'],
                ['Serve para', 'identificar o recurso', 'filtrar, ordenar, paginar'],
                ['Exemplo', '/itens/42', '/itens?limite=10&pagina=2'],
                ['Declaração', '`{item_id}` na rota', 'argumento com valor padrão na função'],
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
          titulo: 'Parâmetros de caminho',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '@app.get("/itens/{item_id}")\ndef obter(item_id: int):\n    return {"item_id": item_id, "tipo": type(item_id).__name__}\n\n# GET /itens/42     → 200 {"item_id": 42, "tipo": "int"}\n# GET /itens/abc    → 422 (não é um inteiro; erro de validação automático)',
              legenda:
                'O nome em `{chaves}` deve ser **igual** ao do argumento. O tipo `int` faz o FastAPI **converter** "42" (texto da URL) em número e **recusar** "abc".',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '@app.get("/itens/resumo")        # rota FIXA: declare ANTES da dinâmica\ndef resumo():\n    return {"total": 0}\n\n@app.get("/itens/{item_id}")     # rota DINÂMICA\ndef obter(item_id: int):\n    ...',
              legenda:
                'O FastAPI testa as rotas **na ordem de declaração**. Se a dinâmica vier primeiro, `/itens/resumo` seria tratado como `item_id="resumo"` (e daria erro 422).',
            },
          ],
        },
        {
          titulo: 'Parâmetros de consulta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '@app.get("/itens")\ndef listar(limite: int = 10, pagina: int = 1, busca: str | None = None):\n    return {"limite": limite, "pagina": pagina, "busca": busca}\n\n# GET /itens                         → {"limite":10,"pagina":1,"busca":null}\n# GET /itens?limite=5&busca=mouse    → {"limite":5,"pagina":1,"busca":"mouse"}\n# GET /itens?limite=muitos           → 422 (não é inteiro)',
              legenda:
                'Argumentos **com valor padrão** são opcionais; **sem padrão**, obrigatórios. `str | None = None` (Python 3.10 ou superior) marca opcional sem valor. Em versões anteriores, `Optional[str] = None`.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Declaração', 'Significado'],
              linhas: [
                ['q: str', 'obrigatório'],
                ['q: str = "x"', 'opcional, padrão "x"'],
                ['q: str | None = None', 'opcional, ausente = None'],
                ['ativo: bool = True', 'aceita true/false, 1/0, yes/no, on/off'],
                ['ids: list[int] = Query([])', 'repete o parâmetro: ?ids=1&ids=2'],
              ],
            },
          ],
        },
        {
          titulo: 'Restrições com Query e Path',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from typing import Annotated\nfrom fastapi import FastAPI, Path, Query\n\n@app.get("/itens")\ndef listar(\n    limite: Annotated[int, Query(ge=1, le=100, description="Itens por página")] = 10,\n    pagina: Annotated[int, Query(ge=1)] = 1,\n    busca: Annotated[str | None, Query(min_length=2, max_length=50)] = None,\n):\n    deslocamento = (pagina - 1) * limite\n    return {"limite": limite, "deslocamento": deslocamento, "busca": busca}\n\n@app.get("/itens/{item_id}")\ndef obter(item_id: Annotated[int, Path(ge=1)]):\n    return {"item_id": item_id}',
              legenda:
                '`ge` = maior ou igual; `gt` = maior que; `le` = menor ou igual; `lt` = menor que. Com isso, `?limite=100000` é **recusado** antes de chegar ao banco.',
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
          titulo: 'Extraindo parâmetros de um caminho (a ideia por trás)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def extrair_parametros(modelo: str, caminho: str):\n    """Compara \'/itens/{item_id}\' com \'/itens/42\' → {\'item_id\': \'42\'} (ou None)."""\n    partes_modelo = modelo.strip("/").split("/")\n    partes_caminho = caminho.strip("/").split("/")\n    if len(partes_modelo) != len(partes_caminho):\n        return None\n    params = {}\n    for m, c in zip(partes_modelo, partes_caminho):\n        if m.startswith("{") and m.endswith("}"):\n            params[m[1:-1]] = c\n        elif m != c:\n            return None\n    return params\n\nprint(extrair_parametros("/itens/{item_id}", "/itens/42"))      # {\'item_id\': \'42\'}\nprint(extrair_parametros("/itens/{item_id}", "/usuarios/42"))   # None\nprint(extrair_parametros("/u/{uid}/itens/{iid}", "/u/7/itens/3"))  # {\'uid\': \'7\', \'iid\': \'3\'}',
              legenda:
                'Mostra, de forma simplificada, o que o FastAPI faz: comparar o modelo da rota com o caminho e **extrair as partes variáveis** (sempre como texto, depois convertido pelo tipo). Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Paginação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'DADOS = [{"id": i, "nome": f"Item {i}"} for i in range(1, 36)]    # 35 itens de exemplo\n\n@app.get("/itens")\ndef listar(limite: int = 10, pagina: int = 1):\n    inicio = (pagina - 1) * limite\n    fim = inicio + limite\n    return {\n        "total": len(DADOS),\n        "pagina": pagina,\n        "itens": DADOS[inicio:fim],\n    }\n# /itens?limite=10&pagina=4  → itens 31 a 35 (os 5 restantes); total 35',
              legenda:
                'Conferindo: página 4 com 10 por página começa no índice 30 (item 31) e vai até o 35. Em bancos de dados, a paginação usa `LIMIT` e `OFFSET` (ou paginação por cursor, mais eficiente em grandes volumes).',
            },
          ],
        },
        {
          titulo: 'Roteiro para desenhar boas rotas',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Liste os recursos', texto: 'Substantivos: chamados, usuários, ativos.' },
                { titulo: 'Defina o identificador', texto: '`/chamados/{chamado_id}`.' },
                { titulo: 'Defina os filtros', texto: 'Status, prioridade, período: consulta.' },
                { titulo: 'Defina os limites', texto: '`limite` máximo, `pagina` mínima.' },
                {
                  titulo: 'Declare as fixas antes das dinâmicas',
                  texto: 'Evite capturas indevidas.',
                },
                {
                  titulo: 'Teste os extremos',
                  texto: 'Valores vazios, negativos, enormes, textos.',
                },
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
                'Boas rotas são **previsíveis**: quem usa a API adivinha o endereço de um recurso sem consultar o manual. Quem consome APIs de terceiros precisa **ler e montar URLs** com parâmetros de consulta (filtros, páginas, tokens). Saber paginar corretamente evita **relatórios incompletos** (ler só a primeira página) e **sobrecarga** (pedir tudo de uma vez).',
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
                '**Sem limite máximo de página:** alguém pede `limite=1000000` e derruba o servidor. Restrinja com `le`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Dados sensíveis na URL** (senhas, tokens, CPF): URLs ficam em logs, histórico e caches. Use cabeçalhos ou corpo, sob HTTPS.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Rota dinâmica antes da fixa.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confiar no parâmetro sem validar:** `?ordenar_por=nome; DROP TABLE...` usado em consulta SQL montada por texto é **injeção de SQL**. Use parâmetros do driver e uma lista de valores permitidos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer a codificação de URL** (espaços, acentos, `&`): use `%20`, `%C3%A9` etc., ou deixe a biblioteca cliente codificar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Booleanos ambíguos:** `?ativo=sim` não é aceito como verdadeiro; o FastAPI aceita `true`, `1`, `yes`, `on`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Paginar sem ordenação estável:** itens repetidos ou perdidos entre páginas. Sempre ordene por uma coluna única (como o id).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Parâmetros em registros de acesso (logs):** URLs completas costumam ser gravadas. Não coloque nelas informações pessoais ou segredos (LGPD).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma integração lia a lista de chamados com `GET /chamados` e **só processava os primeiros 10**, porque a API paginava e o cliente ignorou o campo `total`. O painel parecia funcionar, mas **faltavam 90% dos dados**. A correção foi percorrer as páginas **até** `pagina * limite >= total`. Em integrações, sempre leia a documentação de **paginação** e confira se `itens recebidos` bate com `total`.',
            },
          ],
        },
        {
          titulo: 'Por dentro: como o FastAPI lê os parâmetros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O FastAPI inspeciona a **assinatura da função** e as **anotações de tipo**. Se o nome do argumento aparece no caminho entre chaves, é **parâmetro de caminho**; se for um tipo simples (`int`, `str`, `bool`...) fora do caminho, é **de consulta**; se for um modelo Pydantic, é **corpo** (próxima aula). Também reconhece `Header`, `Cookie`, `Form` e `File`. As restrições (`ge`, `max_length`) viram **regras de validação** e aparecem no **OpenAPI**, de modo que a documentação e o código nunca divergem. Para listas grandes, prefira **paginação por cursor** (retornar um marcador do último item): ela não se perde quando novos itens são inseridos durante a leitura, ao contrário do deslocamento numérico.',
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
                ['Caminho', 'identifica o recurso: /itens/42'],
                ['Consulta', 'filtra e ajusta: ?limite=10'],
                ['Tipos', 'conversão e erro 422 automáticos'],
                ['Padrão', 'com valor padrão = opcional'],
                ['Query/Path', 'ge, le, min_length, max_length'],
                ['Ordem', 'rotas fixas antes das dinâmicas'],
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
                  'Qual a diferença entre parâmetro de caminho e de consulta?',
                  'o caminho identifica o recurso; a consulta filtra ou ajusta a resposta',
                ],
                ['O que acontece com /itens/abc se item_id é int?', 'erro 422 de validação'],
                ['Como tornar um parâmetro opcional?', 'dando um valor padrão (por exemplo, None)'],
                ['Por que limitar o tamanho da página?', 'para evitar sobrecarga e abusos'],
                [
                  'Por que não colocar segredos na URL?',
                  'porque URLs ficam em logs, histórico e caches',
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
                'Próxima aula: **Validação de entrada (Pydantic)**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
