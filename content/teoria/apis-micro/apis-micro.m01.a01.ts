import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'apis-micro.m01.a01',
  resumo:
    'REST, HTTP e JSON: API, recurso, URL, verbos GET POST PUT PATCH DELETE, status 2xx 4xx 5xx, JSON, cabeçalhos, Content-Type, sem estado, idempotência, 401 403 404',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O que é uma API',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**API** significa interface de programação de aplicações: uma **porta combinada** para que um programa peça algo a outro. Quando o aplicativo do banco mostra o seu saldo, ele pergunta a uma API do servidor; quando um site calcula o frete, ele consulta a API dos Correios ou da transportadora. Em vez de cada sistema acessar os dados do outro, todos **conversam por regras públicas**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Pense em um **restaurante**: o cardápio é a documentação da API, o garçom é a própria API e a cozinha é o sistema interno. Você não entra na cozinha; faz o pedido pelo garçom.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Parte', 'Papel', 'Exemplo'],
              linhas: [
                ['Recurso', 'o "substantivo" que a API expõe', 'clientes, pedidos, produtos'],
                ['URL', 'o endereço do recurso', '/clientes/42'],
                ['Verbo HTTP', 'a ação desejada', 'GET, POST, PUT, PATCH, DELETE'],
                ['Status', 'o resultado do pedido', '200, 201, 404, 500'],
                ['Corpo (JSON)', 'os dados enviados ou recebidos', '{"nome": "Ana"}'],
              ],
              legenda: 'Toda chamada a uma API REST combina esses cinco elementos.',
            },
          ],
        },
        {
          titulo: 'Por que REST virou padrão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O estilo **REST** aproveita o protocolo **HTTP** que a web já usa. Isso torna a API fácil de testar no navegador, em ferramentas como Postman ou curl, e em qualquer linguagem. As requisições são **sem estado**: cada uma traz tudo o que o servidor precisa, o que facilita **escalar** colocando vários servidores iguais lado a lado.',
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
          titulo: 'Verbos HTTP',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Verbo', 'Ação', 'Idempotente?', 'Status comum'],
              linhas: [
                ['GET', 'ler', 'sim', '200'],
                ['POST', 'criar', 'não', '201'],
                ['PUT', 'substituir por completo', 'sim', '200 ou 204'],
                ['PATCH', 'alterar em parte', 'depende', '200'],
                ['DELETE', 'remover', 'sim', '204'],
              ],
              legenda:
                '**Idempotente** significa que repetir a chamada produz o mesmo efeito: apagar duas vezes o mesmo pedido deixa o sistema igual.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Regra prática: **URL com substantivo no plural** e **ação no verbo**. Evite `/criarCliente`; prefira `POST /clientes`.',
            },
          ],
        },
        {
          titulo: 'Famílias de status',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Faixa', 'Significa', 'Exemplos'],
              linhas: [
                ['2xx', 'sucesso', '200 OK, 201 Criado, 204 Sem conteúdo'],
                ['3xx', 'redirecionamento', '301, 304'],
                [
                  '4xx',
                  'erro de quem pediu',
                  '400 pedido inválido, 401 sem identidade, 403 sem permissão, 404 não encontrado, 429 muitas requisições',
                ],
                ['5xx', 'erro do servidor', '500, 502, 503'],
              ],
              legenda: 'Se o erro é do **pedido**, use **4xx**; se é do **servidor**, use **5xx**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'function status(metodo, existe) {\n  if (metodo === "POST") return 201;\n  if (!existe) return 404;\n  if (metodo === "DELETE") return 204;\n  return 200;\n}\nconsole.log(status("GET", true));\nconsole.log(status("GET", false));\nconsole.log(status("POST", true));\nconsole.log(status("DELETE", true));',
              legenda: 'Uma função simples mostra a lógica por trás dos status mais comuns.',
            },
          ],
        },
        {
          titulo: 'JSON em poucas linhas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                '**JSON** é um texto com **pares chave e valor**, listas e objetos aninhados. Todas as linguagens sabem ler e gerar JSON. Em JavaScript, `JSON.parse` transforma texto em objeto e `JSON.stringify` faz o caminho inverso. O cabeçalho `Content-Type: application/json` avisa que o corpo está nesse formato.',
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
          titulo: 'Uma requisição e uma resposta',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'POST /clientes   (FICTÍCIO)\nContent-Type: application/json\n{ "nome": "Ana", "email": "ana@exemplo.com" }\n\n-> 201 Created\n{ "id": 42, "nome": "Ana", "email": "ana@exemplo.com" }',
              legenda:
                'O servidor cria o recurso e **devolve o que criou**, já com o identificador.',
            },
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Escolha o recurso', texto: 'Clientes, pedidos, produtos.' },
                { titulo: 'Escolha o verbo', texto: 'Criar, ler, alterar ou remover.' },
                { titulo: 'Defina o corpo', texto: 'Quais campos entram e saem.' },
                { titulo: 'Defina os status', texto: 'Sucesso e os principais erros.' },
                { titulo: 'Teste com uma ferramenta', texto: 'Postman, curl ou o navegador.' },
              ],
            },
          ],
        },
        {
          titulo: 'Como ler uma API desconhecida',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Procure a **documentação** e os **exemplos** de resposta.',
                'Confira a **autenticação** exigida.',
                'Comece por chamadas **GET**, que não alteram nada.',
                'Observe **status** e **cabeçalhos**, não só o corpo.',
                'Use dados de **teste**, nunca de produção.',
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
              texto: '**Verbos na URL**, como `/buscarClientes`, em vez de usar `GET /clientes`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Devolver 200 para tudo**, inclusive erros, escondendo o problema no corpo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar GET para alterar dados**: ele pode ser repetido por navegadores e robôs sem aviso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Colocar senhas ou tokens na URL**, pois eles aparecem em logs e históricos.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**401 x 403:** 401 é falta de identidade válida; 403 é identidade válida sem permissão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que significa "sem estado"',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em uma API **sem estado**, o servidor não guarda "memória" da conversa entre uma requisição e outra. Tudo o que importa (quem é você, qual página quer) vai **na própria requisição**, geralmente em um token. Isso permite que **qualquer servidor** do grupo atenda **qualquer pedido**, e é a base da escalabilidade horizontal. O estado necessário fica no **banco de dados** ou em um **cache compartilhado**, não na memória de um servidor específico.',
            },
          ],
        },
        {
          titulo: 'Exercício para fixar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Escolha um site que você usa e imagine a API dele: quais seriam os **recursos**, as **URLs** e os **verbos**?',
                'Para cada ação (ver, criar, alterar, apagar), anote o **status** de sucesso e dois **erros** possíveis.',
                'Desenhe o **JSON** de um pedido de compra com pelo menos cinco campos e uma lista de itens.',
                'Depois compare com uma API pública documentada e veja o que ela fez de diferente e por quê.',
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
                ['Recurso', 'o que a API expõe, com URL'],
                ['Verbos', 'GET lê, POST cria, PUT e PATCH alteram, DELETE remove'],
                ['Status', '2xx sucesso, 4xx erro do pedido, 5xx erro do servidor'],
                ['JSON', 'formato comum de dados'],
                ['Idempotente', 'repetir dá o mesmo efeito'],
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
                ['Qual verbo cria um recurso?', 'POST'],
                ['401 ou 403 para falta de permissão?', '403'],
                ['GET altera dados?', 'não, só lê'],
                [
                  'O que significa sem estado?',
                  'cada requisição traz tudo o que o servidor precisa',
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
                'Próxima aula: **Projetando uma API: rotas, validação e paginação**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
