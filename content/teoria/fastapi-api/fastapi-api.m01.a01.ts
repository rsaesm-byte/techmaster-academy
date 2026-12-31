import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'fastapi-api.m01.a01',
  resumo:
    'APIs e FastAPI: cliente e servidor, HTTP, rota como método mais caminho, GET POST PUT PATCH DELETE, JSON, decoradores, uvicorn, documentação automática em /docs, OpenAPI, códigos 200, 404 e 405, funções síncronas e assíncronas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Uma API é um cardápio de serviços',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **API** (interface de programação de aplicações) é a forma de **um programa pedir algo a outro** por regras combinadas. Em **APIs web**, o pedido viaja por **HTTP**: o **cliente** (navegador, aplicativo, outro sistema) envia uma **requisição**, e o **servidor** devolve uma **resposta**, normalmente em **JSON**. Cada serviço oferecido é uma **rota**: a combinação de um **método HTTP** (o verbo: o que fazer) com um **caminho** (onde: qual recurso). O **FastAPI** é um framework Python moderno para construir essas APIs com pouco código, **validação automática** e **documentação interativa** gerada sozinha.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **restaurante**: o cardápio (a documentação) lista os pratos (rotas). O cliente faz o pedido ao garçom (requisição); a cozinha (seu código) prepara e devolve o prato (resposta). Se o cliente pede algo que não existe, recebe "não temos" (404); se pede de um jeito errado, ouve "assim não dá" (405 ou 422).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte do pedido HTTP', 'Função', 'Exemplo'],
              linhas: [
                ['Método', 'o que fazer', 'GET'],
                ['Caminho (path)', 'qual recurso', '/itens/42'],
                ['Parâmetros de consulta', 'filtros e opções', '?limite=10'],
                ['Cabeçalhos (headers)', 'metadados', 'Content-Type: application/json'],
                ['Corpo (body)', 'dados enviados', '{"nome": "Mouse"}'],
                ['Resposta: status', 'resultado', '200, 404...'],
                ['Resposta: corpo', 'dados devolvidos', '{"id": 42, "nome": "Mouse"}'],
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
          titulo: 'Métodos HTTP e seus significados',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Intenção', 'Idempotente?', 'Exemplo'],
              linhas: [
                ['GET', 'ler (não altera nada)', 'sim', 'GET /itens → lista'],
                ['POST', 'criar', 'não', 'POST /itens → cria um item'],
                ['PUT', 'substituir por inteiro', 'sim', 'PUT /itens/3 → troca o item todo'],
                [
                  'PATCH',
                  'alterar em parte',
                  'em geral não garantido',
                  'PATCH /itens/3 → só o preço',
                ],
                ['DELETE', 'remover', 'sim', 'DELETE /itens/3'],
              ],
              legenda:
                '**Idempotente** significa que repetir a chamada várias vezes produz o mesmo efeito que uma vez só (apagar o item 3 duas vezes deixa o sistema no mesmo estado).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**GET nunca deve alterar dados.** Navegadores, caches e *crawlers* fazem GETs livremente, e um GET que apaga algo vira acidente à espera de acontecer.',
            },
          ],
        },
        {
          titulo: 'A primeira API',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# main.py\nfrom fastapi import FastAPI\n\napp = FastAPI(title="API de Chamados (exemplo)")\n\n@app.get("/")\ndef raiz():\n    return {"mensagem": "API no ar"}\n\n@app.get("/saude")\ndef saude():\n    return {"status": "ok"}\n\n# rodar:   uvicorn main:app --reload\n# abrir:   http://127.0.0.1:8000/        → {"mensagem":"API no ar"}\n#          http://127.0.0.1:8000/docs    → documentação interativa (Swagger UI)',
              legenda:
                'O **decorador** `@app.get("/")` registra a função como rota **GET /**. O dicionário retornado é convertido em JSON automaticamente. `--reload` reinicia o servidor ao salvar (apenas para desenvolvimento). Exemplo não executado neste ambiente.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Endereço', 'O que é'],
              linhas: [
                ['/docs', 'documentação interativa (Swagger UI): permite testar as rotas'],
                ['/redoc', 'documentação alternativa (ReDoc)'],
                [
                  '/openapi.json',
                  'descrição formal da API (OpenAPI), usada por ferramentas e geradores de código',
                ],
              ],
              legenda:
                'A documentação é **gerada do próprio código**: sempre em dia com o que foi implementado.',
            },
          ],
        },
        {
          titulo: 'Prevendo a resposta: 200, 404 e 405',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pedido', 'Resposta', 'Por quê'],
              linhas: [
                ['GET /saude', '200 OK + JSON', 'rota existe e método está correto'],
                ['GET /nao-existe', '404 Not Found', 'nenhuma rota com esse caminho'],
                ['POST /saude', '405 Method Not Allowed', 'o caminho existe, mas não aceita POST'],
                [
                  'GET /itens/abc (quando item_id é int)',
                  '422 Unprocessable Entity',
                  'a entrada não passou na validação',
                ],
              ],
              legenda:
                'Diferença-chave: **404** = o caminho não existe; **405** = o caminho existe, mas o **método** não é aceito.',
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
          titulo: 'Um CRUD mínimo em memória',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'from fastapi import FastAPI\n\napp = FastAPI()\n\nitens = {}          # "banco de dados" provisório: {id: {...}}\nproximo_id = 1\n\n@app.get("/itens")\ndef listar():\n    return list(itens.values())\n\n@app.post("/itens")\ndef criar(item: dict):\n    global proximo_id\n    novo = {"id": proximo_id, **item}\n    itens[proximo_id] = novo\n    proximo_id += 1\n    return novo\n\n@app.get("/itens/{item_id}")\ndef obter(item_id: int):\n    return itens.get(item_id, {"erro": "não encontrado"})   # melhorado nas próximas aulas\n\n@app.delete("/itens/{item_id}")\ndef apagar(item_id: int):\n    itens.pop(item_id, None)\n    return {"apagado": item_id}',
              legenda:
                'Exemplo didático: guarda dados na **memória** (perdidos ao reiniciar). Nas aulas seguintes entram validação com Pydantic, status corretos e testes. Em produção, use um banco de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Teste pelo `/docs`: o botão **Try it out** monta o pedido, envia e mostra a resposta, sem precisar de outro programa. Também funciona com `curl` e com clientes como Postman e Insomnia.',
            },
          ],
        },
        {
          titulo: 'Roteiro para criar a primeira rota',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Crie o ambiente virtual', texto: '`python -m venv .venv` e ative.' },
                {
                  titulo: 'Instale',
                  texto: '`pip install "fastapi[standard]"` (inclui o servidor e utilitários).',
                },
                { titulo: 'Escreva `main.py`', texto: 'Crie `app` e uma rota simples.' },
                {
                  titulo: 'Rode o servidor',
                  texto:
                    '`uvicorn main:app --reload` (ou `fastapi dev main.py`, nas versões recentes).',
                },
                { titulo: 'Abra `/docs`', texto: 'Teste a rota na interface.' },
                { titulo: 'Evolua aos poucos', texto: 'Uma rota de cada vez, testando.' },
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
                'APIs são **a cola** dos sistemas modernos: apps móveis, sites, painéis, integrações entre sistemas internos e automações conversam por APIs. No TI, é comum **consumir** APIs (de ferramentas de chamados, nuvem, identidade) e **criar** pequenas APIs que expõem scripts e dados de forma segura para outras equipes. O FastAPI é muito usado em **ciência de dados e IA** (servindo modelos) e em **microsserviços**.',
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
              texto: '**GET que altera dados:** use POST, PUT, PATCH ou DELETE.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer `return`:** a resposta fica `null`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Rotas dinâmicas declaradas antes das fixas:** `/itens/{id}` antes de `/itens/resumo` captura "resumo" como id. Declare as fixas primeiro.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Estado global em memória em vários processos:** com vários *workers*, cada processo tem seu próprio dicionário. Use banco de dados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Expor a API sem autenticação** em redes abertas.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Usar `--reload` em produção.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Misturar nomes de rotas** (`/getItens`, `/criar_item`): prefira **substantivos no plural** e deixe o verbo ao método HTTP (`GET /itens`, `POST /itens`).',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança desde o início:** HTTPS, autenticação, limites de uso e validação de toda entrada. A documentação em `/docs` pode ser restringida ou desligada em produção, conforme o caso.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma equipe criou uma rota `GET /limpar-cache` que apagava um cache de dados. Um **monitor de disponibilidade** que "visitava" todos os endereços da API passou a chamá-la a cada minuto, e o sistema ficou lento. O problema não era o monitor, e sim a rota que **mudava estado num GET**. Trocar por `POST /cache/limpeza` (com autenticação) resolveu.',
            },
          ],
        },
        {
          titulo: 'Por dentro: ASGI, assíncrono e OpenAPI',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O FastAPI roda sobre o padrão **ASGI** (sucessor assíncrono do WSGI), com **Starlette** cuidando da web e **Pydantic** da validação. Um servidor como o **Uvicorn** recebe as conexões e chama sua aplicação. Rotas podem ser `def` (executadas num conjunto de *threads*, bom para código bloqueante) ou `async def` (executadas no laço de eventos, ideal com bibliotecas assíncronas e muito I/O concorrente). Usar `async def` e chamar código **bloqueante** dentro dele trava todo o servidor. A documentação é construída a partir de **anotações de tipo** e gera um contrato **OpenAPI**, que permite criar **clientes automáticos**, **testes de contrato** e documentação para outros times.',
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
                ['API', 'contrato de comunicação entre programas'],
                ['Rota', 'método HTTP + caminho'],
                ['GET/POST/PUT/PATCH/DELETE', 'ler, criar, substituir, alterar, remover'],
                ['404 x 405', 'caminho inexistente x método não aceito'],
                ['/docs', 'documentação gerada do código'],
                ['GET', 'nunca altera dados'],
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
                ['O que é uma rota?', 'a combinação de um método HTTP com um caminho'],
                [
                  'Qual a diferença entre 404 e 405?',
                  '404: o caminho não existe; 405: o caminho existe mas não aceita aquele método',
                ],
                ['O que é idempotência?', 'repetir a chamada tem o mesmo efeito que fazer uma vez'],
                ['Para que serve o /docs?', 'documentar e testar a API de forma interativa'],
                [
                  'Por que não alterar dados num GET?',
                  'porque GETs são chamados livremente por navegadores, caches e monitores',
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
                'Próxima aula: **Parâmetros de caminho e de consulta**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
