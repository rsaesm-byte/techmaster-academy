import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fastapi-api.m01.a04',
  resumo:
    'Códigos de status HTTP em APIs: famílias 2xx, 3xx, 4xx e 5xx, 200, 201, 204, 400, 401, 403, 404, 409, 422, 429, 500, HTTPException, status_code, cabeçalho Location, respostas de erro padronizadas, tratadores de exceção e idempotência.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O status é a primeira coisa que o cliente lê',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Toda resposta HTTP traz um **código de status** de três dígitos que resume o resultado **antes mesmo de o cliente olhar o corpo**. Escolher o código certo permite que programas e pessoas **reajam corretamente**: tentar de novo, corrigir o pedido, pedir login, avisar o usuário. A primeira regra: o **primeiro dígito** conta a história geral.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É o **semáforo e a placa do atendimento**: verde (2xx) "pode seguir"; amarelo (3xx) "vá para outro lugar"; vermelho do cliente (4xx) "o pedido está errado"; vermelho do servidor (5xx) "o problema é aqui dentro, tente depois".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Família', 'Significado', 'Quem errou?'],
              linhas: [
                ['1xx', 'informativo', '-'],
                ['2xx', 'sucesso', 'ninguém'],
                ['3xx', 'redirecionamento', '-'],
                ['4xx', 'erro do **cliente**', 'quem pediu'],
                ['5xx', 'erro do **servidor**', 'quem atende'],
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
          titulo: 'Os códigos mais usados em APIs',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Código', 'Nome', 'Quando usar'],
              linhas: [
                ['200', 'OK', 'leitura ou atualização bem-sucedida, com corpo'],
                [
                  '201',
                  'Created',
                  'recurso **criado** (POST); inclua o cabeçalho `Location` com o novo endereço',
                ],
                ['204', 'No Content', 'sucesso **sem corpo** (comum em DELETE)'],
                ['400', 'Bad Request', 'pedido malformado ou regra de negócio violada'],
                ['401', 'Unauthorized', '**não autenticado** (falta ou é inválida a credencial)'],
                ['403', 'Forbidden', 'autenticado, mas **sem permissão**'],
                ['404', 'Not Found', 'recurso (ou rota) inexistente'],
                ['405', 'Method Not Allowed', 'método não aceito nessa rota'],
                ['409', 'Conflict', 'conflito com o estado atual (ex.: e-mail já cadastrado)'],
                ['422', 'Unprocessable Entity', 'formato correto, mas dados inválidos (validação)'],
                ['429', 'Too Many Requests', 'limite de uso excedido'],
                ['500', 'Internal Server Error', 'falha inesperada no servidor'],
                ['503', 'Service Unavailable', 'servidor indisponível ou em manutenção'],
              ],
              legenda:
                'Nem todas as equipes seguem exatamente as mesmas convenções (por exemplo, 400 x 422 para regras de negócio). O importante é **documentar e ser consistente**.',
            },
          ],
        },
        {
          titulo: 'Declarando status e erros no FastAPI',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import FastAPI, HTTPException, status, Response\n\napp = FastAPI()\nitens: dict[int, dict] = {}\nproximo_id = 1\n\n@app.post("/itens", status_code=status.HTTP_201_CREATED)\ndef criar(item: dict, resposta: Response):\n    global proximo_id\n    if any(i["nome"] == item.get("nome") for i in itens.values()):\n        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Item já cadastrado")\n    novo = {"id": proximo_id, **item}\n    itens[proximo_id] = novo\n    resposta.headers["Location"] = f"/itens/{proximo_id}"\n    proximo_id += 1\n    return novo\n\n@app.get("/itens/{item_id}")\ndef obter(item_id: int):\n    if item_id not in itens:\n        raise HTTPException(status_code=404, detail="Item não encontrado")\n    return itens[item_id]\n\n@app.delete("/itens/{item_id}", status_code=status.HTTP_204_NO_CONTENT)\ndef apagar(item_id: int):\n    if itens.pop(item_id, None) is None:\n        raise HTTPException(status_code=404, detail="Item não encontrado")\n    # 204: não retorne corpo',
              legenda:
                '`status_code=` define o código **de sucesso** da rota; `raise HTTPException(...)` interrompe e devolve um erro com `{"detail": "..."}`. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Escolhendo entre códigos parecidos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Código', 'Raciocínio'],
              linhas: [
                ['Buscar chamado 999 que não existe', '404', 'o recurso não existe'],
                ['Enviar JSON sem o campo obrigatório', '422', 'dados inválidos (validação)'],
                ['Criar usuário com e-mail já usado', '409', 'conflito com o estado atual'],
                ['Chamar rota sem token', '401', 'falta autenticação'],
                [
                  'Usuário comum tentando apagar chamado de outro',
                  '403',
                  'autenticado, sem permissão',
                ],
                [
                  'Banco de dados caiu',
                  '503 (ou 500)',
                  'falha do servidor; cliente pode tentar mais tarde',
                ],
                [
                  'Excedeu 100 pedidos por minuto',
                  '429',
                  'limite de uso; pode incluir `Retry-After`',
                ],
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
          titulo: 'Padronizando a resposta de erro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import Request\nfrom fastapi.responses import JSONResponse\n\nclass ErroNegocio(Exception):\n    def __init__(self, codigo: str, mensagem: str, status_http: int = 400):\n        self.codigo, self.mensagem, self.status_http = codigo, mensagem, status_http\n\n@app.exception_handler(ErroNegocio)\nasync def tratar_erro_negocio(request: Request, erro: ErroNegocio):\n    return JSONResponse(\n        status_code=erro.status_http,\n        content={"erro": {"codigo": erro.codigo, "mensagem": erro.mensagem}},\n    )\n\n# uso numa rota:\n#   raise ErroNegocio("SALDO_INSUFICIENTE", "Saldo insuficiente para a operação", 409)\n# resposta: 409 {"erro": {"codigo": "SALDO_INSUFICIENTE", "mensagem": "..."}}',
              legenda:
                'Um **formato único** de erro (código estável + mensagem legível) facilita a vida de quem consome a API: o **código** é para programas; a **mensagem** é para pessoas.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Mensagens de erro devem ser **úteis sem revelar demais**: diga o que o cliente pode corrigir, e registre os detalhes técnicos apenas nos **logs** do servidor.',
            },
          ],
        },
        {
          titulo: 'Decidindo o status em Python puro',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'def decidir_status(metodo: str, existe: bool, valido: bool, duplicado: bool) -> int:\n    if metodo == "POST":\n        if not valido:\n            return 422\n        if duplicado:\n            return 409\n        return 201\n    if metodo == "GET":\n        return 200 if existe else 404\n    if metodo == "DELETE":\n        return 204 if existe else 404\n    return 405\n\nprint(decidir_status("POST", False, True, False))   # 201\nprint(decidir_status("POST", False, True, True))    # 409\nprint(decidir_status("GET", False, True, False))    # 404\nprint(decidir_status("DELETE", True, True, False))  # 204\nprint(decidir_status("PUT", True, True, False))     # 405 (neste exemplo, PUT não é aceito)',
              legenda:
                'Mapeia situação → código. Pensar assim ajuda a desenhar a API antes de escrever as rotas. Exemplo didático, não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Roteiro para decidir o código',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'O pedido deu certo?', texto: '2xx: 200, 201 (criou), 204 (sem corpo).' },
                { titulo: 'O erro é de quem pediu?', texto: '4xx: escolha o mais específico.' },
                {
                  titulo: 'É falta de login ou de permissão?',
                  texto: '401 (quem é você?) ou 403 (você não pode).',
                },
                {
                  titulo: 'É problema de formato ou de estado?',
                  texto: '422 (dados) ou 409 (conflito).',
                },
                { titulo: 'O problema é nosso?', texto: '500 ou 503; registre nos logs.' },
                {
                  titulo: 'Documente',
                  texto: 'Liste os códigos possíveis de cada rota em `responses`.',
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
                'Status corretos fazem **ferramentas de monitoramento** funcionarem: painéis mostram a taxa de erros 5xx; alertas disparam quando 4xx dispara (um possível ataque ou uma mudança que quebrou clientes). Ao **consumir** APIs, trate os códigos: **repetir com espera** em 429 e 503, **renovar credenciais** em 401, **não repetir** 400 e 422 sem corrigir o pedido.',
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
                '**Devolver 200 com mensagem de erro no corpo** ("sucesso": false): clientes, caches e monitores acreditam que deu certo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar 500 para qualquer erro:** esconde os problemas do cliente e infla os alertas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Confundir 401 e 403.** 401: "não sei quem é você"; 403: "sei, mas você não pode".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Revelar a existência de recursos** a quem não tem permissão (403 em vez de 404) quando isso for sensível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Detalhes internos na mensagem** (stack trace, SQL, caminhos).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**204 com corpo:** a resposta 204 não deve ter conteúdo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Repetir POST sem idempotência** após erro de rede: cria duplicatas. Use uma chave de idempotência quando o pagamento ou a criação é crítica.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Erros não tratados viram 500.** Capture exceções esperadas (banco indisponível, regra de negócio) e traduza para o código adequado, registrando o evento.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma API devolvia **200** com `{"sucesso": false, "erro": "token expirado"}`. O aplicativo móvel só olhava o status e **continuava tentando** sem renovar o token, ficando em branco. Quando a API passou a responder **401**, o aplicativo teve um lugar claro para **renovar o login automaticamente**. O código certo ensina o cliente a reagir sozinho.',
            },
          ],
        },
        {
          titulo: 'Por dentro: HTTP, cabeçalhos e idempotência',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Alguns cabeçalhos complementam o status: `Location` (endereço do recurso criado), `Retry-After` (quando tentar de novo), `WWW-Authenticate` (como autenticar, junto com 401), `Cache-Control` e `ETag` (cache e controle de concorrência otimista, com respostas **304 Not Modified** e **412 Precondition Failed**). O padrão **RFC 9457** (*Problem Details*) define um formato JSON padrão para erros (`type`, `title`, `status`, `detail`). Para operações sensíveis a repetição (pagamentos, criação), usa-se o cabeçalho `Idempotency-Key`: o servidor guarda o resultado da primeira chamada com aquela chave e **devolve o mesmo resultado** nas repetições. Em sistemas distribuídos, combinam-se **tentativas com espera exponencial** (*backoff*) e **disjuntores** (*circuit breakers*) para não sobrecarregar um serviço já em dificuldade.',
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
                ['Famílias', '2xx sucesso; 4xx cliente; 5xx servidor'],
                ['Criação', '201 + Location'],
                ['Sem corpo', '204'],
                ['401 x 403', 'sem login x sem permissão'],
                ['409 x 422', 'conflito de estado x dados inválidos'],
                ['Nunca', '200 com erro no corpo'],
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
                ['Que código indica recurso criado?', '201 Created'],
                [
                  'Qual a diferença entre 401 e 403?',
                  '401: não autenticado; 403: autenticado, mas sem permissão',
                ],
                [
                  'Quando usar 409?',
                  'quando o pedido conflita com o estado atual, como um cadastro duplicado',
                ],
                ['O que significa a família 5xx?', 'erro no servidor'],
                [
                  'Por que não devolver 200 com erro no corpo?',
                  'porque clientes e monitores entenderão como sucesso',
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
                'Próxima aula: **Testando a API**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
