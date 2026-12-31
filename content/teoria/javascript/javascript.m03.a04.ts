import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'javascript.m03.a04',
  resumo:
    'Projeto do app de tarefas, parte 4: consumir uma API REST com fetch, métodos HTTP, status, cabeçalhos, tratar carregamento e erros, enviar dados, limites de uso, CORS e boas práticas de segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Conversando com o servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Apps raramente vivem sozinhos: buscam dados de outros sistemas. Uma **API** (interface de programação) define **endereços** e **regras** para pedir e enviar dados. A maioria das APIs da web segue o estilo **REST**: cada **recurso** (tarefas, usuários) tem uma URL, e o **método HTTP** diz a ação: `GET` lê, `POST` cria, `PUT`/`PATCH` altera, `DELETE` remove. As respostas vêm em JSON, com um **código de status** que indica o resultado.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Chamar uma API é como fazer um **pedido por escrito a um restaurante**: o método é o tipo de pedido, a URL é o item do cardápio, o corpo é o detalhe do prato, e o status é a resposta da cozinha ("pronto", "não temos", "pedido inválido").',
            },
            {
              tipo: 'conceitos',
              itens: [
                { termo: 'REST', texto: 'Estilo de API baseado em recursos, URLs e métodos HTTP.' },
                { termo: 'Status HTTP', texto: 'Código numérico do resultado: 200, 404, 500...' },
                {
                  termo: 'Header',
                  texto: 'Metadado da requisição ou resposta (tipo de conteúdo, autorização).',
                },
                {
                  termo: 'CORS',
                  texto: 'Regra do navegador sobre quais sites podem chamar qual API.',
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
          titulo: 'Métodos e status',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Ação', 'Sucesso típico'],
              linhas: [
                ['GET', 'ler', '200 OK'],
                ['POST', 'criar', '201 Created'],
                ['PUT / PATCH', 'substituir / alterar parte', '200 ou 204'],
                ['DELETE', 'remover', '204 No Content'],
              ],
            },
            {
              tipo: 'tabela',
              cabecalho: ['Faixa', 'Significado', 'Exemplos'],
              linhas: [
                ['2xx', 'sucesso', '200, 201, 204'],
                ['3xx', 'redirecionamento', '301, 304'],
                [
                  '4xx',
                  'erro de quem pediu',
                  '400 inválido, 401 sem login, 403 proibido, 404 não existe, 429 muitas requisições',
                ],
                ['5xx', 'erro do servidor', '500, 502, 503'],
              ],
            },
          ],
        },
        {
          titulo: 'fetch na prática',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                '// GET\nconst r = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");\nif (!r.ok) throw new Error(`Erro ${r.status}`);\nconst todos = await r.json();\nconsole.log(todos[0].title);\n\n// POST com JSON\nconst criada = await fetch("https://jsonplaceholder.typicode.com/todos", {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify({ title: "Estudar", completed: false, userId: 1 }),\n});\nconsole.log(criada.status, await criada.json());',
              legenda:
                '`fetch` só rejeita em falha de **rede**; respostas 404/500 chegam normalmente, por isso é preciso checar `r.ok`.',
            },
          ],
        },
        {
          titulo: 'Um módulo de API reutilizável',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const BASE = "https://jsonplaceholder.typicode.com";\n\nasync function pedir(caminho, opcoes = {}) {\n  const r = await fetch(BASE + caminho, {\n    headers: { "Content-Type": "application/json" },\n    signal: AbortSignal.timeout(8000),        // limite de tempo\n    ...opcoes,\n  });\n  if (!r.ok) throw new Error(`HTTP ${r.status} em ${caminho}`);\n  return r.status === 204 ? null : r.json();\n}\n\nexport const listarTarefas = (limite = 10) => pedir(`/todos?_limit=${limite}`);\nexport const criarTarefa = (dados) => pedir("/todos", { method: "POST", body: JSON.stringify(dados) });\nexport const removerTarefa = (id) => pedir(`/todos/${id}`, { method: "DELETE" });',
              legenda:
                'Concentrar a comunicação em um módulo evita repetição e deixa um lugar único para tratar erros, tempo limite e autenticação.',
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
          titulo: 'Importando tarefas de exemplo para o app',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'import { listarTarefas } from "./api.js";\n\nasync function importarExemplos() {\n  mostrarCarregando(true);\n  try {\n    const remotas = await listarTarefas(5);\n    let novo = estado;\n    for (const r of remotas) {\n      novo = adicionar(novo, r.title);\n    }\n    aplicar(novo);\n  } catch (erro) {\n    console.error(erro);\n    mostrarAviso("Não foi possível importar agora. Tente de novo mais tarde.");\n  } finally {\n    mostrarCarregando(false);\n  }\n}',
              legenda:
                'Repare nos **três estados de tela** que toda chamada de rede exige: **carregando**, **sucesso** e **erro** (e, nas listas, **vazio**).',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Nunca dependa de uma API externa para o app **funcionar**. Se ela cair, o app deve continuar útil com os dados locais e avisar de forma clara.',
            },
          ],
        },
        {
          titulo: 'Passos de uma integração segura',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Ler a documentação',
                  texto:
                    'URLs, parâmetros, formato de resposta, limites de uso e regras de autenticação.',
                },
                {
                  titulo: 'Testar à mão',
                  texto:
                    'Experimente a chamada no navegador ou em uma ferramenta de requisições antes de programar.',
                },
                {
                  titulo: 'Validar a resposta',
                  texto: 'Confira a **forma** dos dados recebidos; não confie cegamente.',
                },
                {
                  titulo: 'Tratar falhas',
                  texto: 'Tempo limite, erros 4xx/5xx, rede offline, resposta vazia.',
                },
                {
                  titulo: 'Respeitar limites',
                  texto: 'Cache, atraso entre chamadas (debounce) e respeito ao código 429.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Cache e debounce',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const cache = new Map();\nasync function buscarComCache(url) {\n  if (cache.has(url)) return cache.get(url);\n  const dados = await (await fetch(url)).json();\n  cache.set(url, dados);\n  return dados;\n}\n\nfunction debounce(funcao, ms) {\n  let id;\n  return (...args) => {\n    clearTimeout(id);\n    id = setTimeout(() => funcao(...args), ms);\n  };\n}\ncampoBusca.addEventListener("input", debounce((e) => buscar(e.target.value), 300));',
              legenda:
                'Cache evita pedir o mesmo dado de novo; `debounce` espera a pessoa parar de digitar antes de chamar a API.',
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
                '**Não checar `r.ok`.** Tentar `r.json()` de uma página de erro HTML causa `SyntaxError` confusa.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer `Content-Type` e `JSON.stringify`** ao enviar JSON: o servidor recebe `[object Object]`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Chamar a API a cada tecla digitada.** Gera sobrecarga e respostas fora de ordem. Use debounce e cancelamento.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Montar URLs com dados soltos.** `?q=${termo}` quebra com `&`, espaços e acentos. Use `encodeURIComponent` ou `new URLSearchParams`.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segredos no front-end.** Qualquer chave de API colocada no JavaScript do navegador **é pública**: basta abrir a aba Rede. Chaves privadas ficam em um **servidor** (seu back-end), que chama a API por você. Nunca coloque senhas ou tokens secretos no código do site.',
            },
          ],
        },
        {
          titulo: 'Por dentro: CORS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Por segurança, o navegador só deixa um site ler respostas de **outra origem** se o servidor dessa origem **permitir** (cabeçalho `Access-Control-Allow-Origin`). Se não permitir, você verá o erro **CORS** no console, mesmo que a API funcione no terminal. Isso **não** é um bug do seu código: é uma regra de proteção do navegador, e a solução está no servidor (liberar sua origem) ou em um **back-end intermediário** (proxy). Evite "soluções" que desligam a segurança do navegador: elas só funcionam na sua máquina e escondem o problema real.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Um módulo de API, com tempo limite e tratamento central de erros.',
                'Sempre trate carregando, erro e vazio na interface.',
                'Segredos só no servidor; no navegador, apenas o que pode ser público.',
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
                ['GET/POST/PUT/DELETE', 'ler, criar, alterar, remover'],
                ['2xx / 4xx / 5xx', 'sucesso / culpa de quem pediu / culpa do servidor'],
                ['fetch', 'só rejeita em falha de rede; cheque r.ok'],
                ['JSON no POST', 'Content-Type + JSON.stringify'],
                ['Estados de tela', 'carregando, sucesso, erro, vazio'],
                ['Segredos', 'nunca no front-end'],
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
                ['O fetch rejeita em 404?', 'não'],
                ['Que status significa "muitas requisições"?', '429'],
                ['Para que serve o debounce?', 'esperar a pessoa parar de digitar antes de chamar'],
                ['Onde guardar a chave secreta de uma API?', 'no servidor, nunca no navegador'],
                ['O que é o erro de CORS?', 'o servidor da API não autorizou a origem do seu site'],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: ['Faça os exercícios e os desafios.', 'Próxima aula: **testar e entregar**.'],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
