import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const api2 = montar({
  id: 'apis-micro.m01.a02',
  titulo: 'Projetando uma API: rotas, validação e paginação',
  objetivo:
    'Desenhar rotas previsíveis, validar entradas, devolver erros úteis e paginar listas longas.',
  pre: ['apis-micro.m01.a01'],
  min: 30,
  simples: {
    titulo: 'Uma API previsível é fácil de usar',
    texto:
      'Uma boa API segue **convenções**:\n- **Rotas** no plural e aninhadas com bom senso: `/clientes/42/pedidos`.\n- **Filtros** e **ordenação** por parâmetros: `/pedidos?status=pago&ordem=-data`.\n- **Paginação**: `?pagina=2&tamanho=20`.\n- **Validação**: conferir tipo, tamanho e formato antes de gravar.\n- **Erros** padronizados, com status certo e uma mensagem clara.\n- **Versão** na rota ou no cabeçalho: `/v1/clientes`.\n\nValide **sempre no servidor**: nunca confie só no formulário do cliente.',
    essencial:
      'Rotas no plural, filtros e paginação por parâmetros, validação no servidor e erros padronizados.',
    guiado:
      'Para cada endpoint: 1) defina a rota; 2) liste os parâmetros; 3) escreva as regras de validação; 4) padronize a resposta de erro; 5) documente com exemplos.',
    tecnico:
      'Paginação por **deslocamento** (página e tamanho) é simples; por **cursor** é mais estável quando os dados mudam. Respostas de erro úteis trazem **código**, **mensagem** e **campo** com problema (status 400 ou 422). **Versionar** protege quem já usa a API quando há mudança incompatível. Documentação no padrão **OpenAPI** permite gerar telas de teste e clientes.',
  },
  analogia: {
    titulo: 'A biblioteca e as estantes',
    texto:
      'Ninguém leva todos os livros para casa de uma vez: o atendente entrega **alguns por página**. Quem pede um livro inexistente recebe uma **mensagem clara**, e quem preenche a ficha errada volta para **corrigir o campo**.',
    limites:
      'Se o acervo muda enquanto você pagina, itens podem repetir ou sumir; por isso existe paginação por cursor.',
  },
  demo: {
    titulo: 'Paginando e validando',
    instrucoes: 'Execute e mude a página e o tamanho.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function paginar(lista, pagina, tamanho) {\n  const inicio = (pagina - 1) * tamanho;\n  return lista.slice(inicio, inicio + tamanho);\n}\nfunction validar(cliente) {\n  const erros = [];\n  if (!cliente.nome) erros.push("nome obrigatorio");\n  if (!cliente.email.includes("@")) erros.push("email invalido");\n  return erros;\n}\nconsole.log(paginar([1,2,3,4,5,6,7], 2, 3));\nconsole.log(validar({ nome: "", email: "sem-arroba" }));',
    },
  },
  tecnica: {
    titulo: 'Padrão de erro',
    texto:
      'Responda sempre no mesmo formato, por exemplo:\n`{"erro": "validacao", "campos": ["email invalido"]}` com status **400** ou **422**.\nAssim o cliente trata todos os erros da mesma forma.',
  },
  diagrama: {
    titulo: 'Tratando uma criação',
    nos: [
      { forma: 'inicio', texto: 'Chega POST /clientes com JSON' },
      { forma: 'decisao', texto: 'Os campos são válidos?' },
      { forma: 'passo', texto: 'Não: responde 400 com a lista de campos com problema' },
      { forma: 'fim', texto: 'Sim: grava e responde 201 com o recurso criado' },
    ],
    descricao: 'Validar antes de gravar protege os dados.',
  },
  exemplo: {
    titulo: 'Lista paginada',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'GET /pedidos?pagina=2&tamanho=3   (FICTÍCIO)\n-> 200\n{ "pagina": 2, "tamanho": 3, "total": 7,\n  "itens": [ {"id": 4}, {"id": 5}, {"id": 6} ] }',
    },
    comentarios: [
      { linha: 1, texto: 'A página e o tamanho vão na URL.' },
      { linha: 3, texto: 'Metadados: página, tamanho e total.' },
      { linha: 4, texto: 'Só os itens da página.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que validar no servidor e como devolver um erro útil.',
    modelo:
      'O cliente pode ser contornado ou enviar dados errados, por isso o servidor valida tipo, tamanho e formato antes de gravar. O erro útil usa o status 4xx correto e um corpo padronizado com o campo problemático e uma mensagem clara.',
    rubrica: [
      'Explicou o risco de confiar no cliente',
      'Citou status 4xx',
      'Citou corpo padronizado com campo e mensagem',
    ],
  },
  resumo: [
    'Rotas no plural; filtros e paginação por parâmetros.',
    'Validar sempre no servidor.',
    'Erros padronizados com status 4xx.',
    'Versionar a API protege quem já a usa.',
  ],
  cards: [
    ['Paginação?', 'Devolver poucos itens por vez.'],
    ['Onde validar?', 'No servidor.'],
    ['Formato de erro?', 'Padronizado, com campos e mensagem.'],
    ['OpenAPI?', 'Padrão para documentar APIs.'],
  ],
  conexoes: {
    disciplinas: [
      'Bancos de Dados: filtros viram consultas.',
      'Web: formulários enviam dados à API.',
      'Engenharia de Requisitos: regras de validação vêm dos requisitos.',
    ],
    profissional:
      'Projetar APIs previsíveis reduz chamados de suporte de quem integra com o seu sistema.',
  },
  diag: mc(
    'Por que paginar uma lista grande em uma API?',
    'Para não devolver milhares de itens de uma vez e sobrecarregar cliente e servidor',
    [
      ['Para esconder parte dos dados dos usuários comuns', 'Paginação não é controle de acesso.'],
      ['Para que o JSON seja mais bonito de ler', 'O objetivo é desempenho.'],
    ],
    'Páginas reduzem tamanho de resposta e tempo.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const l = [1,2,3,4,5,6,7];\nconsole.log(l.slice(3, 6).join(","));',
      ['4,5,6'],
      'slice(3, 6) pega os índices 3 a 5.',
      [{ resposta: '3,4,5', feedback: 'O índice 3 é o valor 4.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual status é adequado quando o JSON enviado é inválido?',
      '400 ou 422, com os campos com problema',
      [
        ['200, com o erro descrito no corpo da resposta', '200 indica sucesso.'],
        ['500, porque o servidor não entendeu', 'O problema foi do pedido.'],
      ],
      'Erros do cliente usam 4xx.',
      2,
    ),
  ],
  indep: [
    mc(
      'Onde a validação deve sempre acontecer?',
      'No servidor',
      [
        ['Apenas no formulário do navegador', 'O cliente pode ser contornado.'],
        ['Apenas no banco de dados', 'Ela deve acontecer antes, com erro claro.'],
      ],
      'Nunca confie só no cliente.',
      1,
    ),
    mc(
      'Para que serve versionar a API (/v1)?',
      'Para mudar de forma incompatível sem quebrar quem já usa a versão antiga',
      [
        ['Para acelerar as respostas do servidor', 'Versão não muda desempenho.'],
        ['Para esconder endpoints do público', 'Não é controle de acesso.'],
      ],
      'Versões mantêm compatibilidade.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva paginar(lista, pagina, tamanho). As páginas começam em 1. Devolva os itens da página pedida (lista vazia se passar do fim).',
    'function paginar(lista, pagina, tamanho) {\n  // seu código aqui\n}',
    'function paginar(lista, pagina, tamanho) {\n  const inicio = (pagina - 1) * tamanho;\n  return lista.slice(inicio, inicio + tamanho);\n}',
    'paginar',
    [
      { argumentos: [[1, 2, 3, 4, 5, 6, 7], 1, 3], esperado: [1, 2, 3] },
      { argumentos: [[1, 2, 3, 4, 5, 6, 7], 3, 3], esperado: [7] },
      { argumentos: [[1, 2, 3], 5, 2], esperado: [] },
      { argumentos: [[], 1, 10], esperado: [] },
    ],
    ['O índice inicial é (pagina - 1) * tamanho.', 'slice(inicio, inicio + tamanho).'],
    'Paginação por deslocamento é só essa conta.',
  ),
  rec: [
    associar(
      'Associe o elemento ao uso.',
      [
        ['Query string', 'Filtros e paginação'],
        ['Corpo JSON', 'Dados enviados em POST'],
        ['Status 422', 'Dados inválidos'],
        ['/v1', 'Versão da API'],
      ],
      'Cada parte tem um papel.',
    ),
    ordenar(
      'Ordene o tratamento de um POST.',
      ['Receber o JSON', 'Validar os campos', 'Gravar os dados', 'Responder 201 com o recurso'],
      'Validar antes de gravar.',
    ),
  ],
});
