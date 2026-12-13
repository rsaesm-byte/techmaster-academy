import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const ap04 = montar({
  id: 'fastapi-api.m01.a04',
  titulo: 'Códigos de status e respostas',
  objetivo:
    'Escolher o código de status certo (200, 201, 404, 409, 422) e montar respostas previsíveis para o cliente.',
  pre: ['fastapi-api.m01.a03'],
  min: 35,
  diag: mc(
    'Qual código indica que um recurso foi criado com sucesso?',
    '201',
    [
      ['200', '200 é sucesso genérico.'],
      ['404', '404 é não encontrado.'],
    ],
    'Created.',
  ),
  simples: {
    titulo: 'O código conta o que aconteceu',
    texto:
      'O **código de status** resume o resultado antes mesmo de ler o corpo. **2xx**: deu certo (200 OK, 201 criado, 204 sem conteúdo). **4xx**: erro do cliente (400, 404 não achou, 409 conflito, 422 inválido). **5xx**: erro do servidor.\n\nEscolher o código certo permite que quem consome a API reaja sem adivinhar.',
    essencial: '2xx sucesso; 4xx erro do cliente; 5xx erro do servidor. Seja específico.',
    guiado:
      'Ao criar um recurso:\n1. Dados inválidos: 422.\n2. Já existe: 409.\n3. Criado: 201 e o identificador.\n4. Nunca devolva 200 para um erro.',
    tecnico:
      'No FastAPI, `status_code=201` no decorador define o sucesso e `raise HTTPException(status_code=404, detail="...")` interrompe com erro. 409 indica conflito de estado (duplicidade); 401, falta de autenticação; 403, falta de permissão; 429, excesso de pedidos. Erros 5xx não devem expor detalhes internos. Mantenha um formato de erro consistente (por exemplo {"detail": ...}).',
  },
  analogia: {
    titulo: 'Carimbos num protocolo',
    texto:
      'Cada carimbo diz o que houve: "recebido", "recusado por documento faltando", "já existe cadastro". O carimbo certo evita idas e vindas.',
    limites: 'Detalhes de erros internos não devem ser mostrados ao público.',
  },
  demo: {
    titulo: 'Escolher o código',
    instrucoes: 'Execute e repita um id.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const itens = [{ id: 1 }];\nfunction criar(novo) {\n  if (!novo.nome) return [422, "nome obrigatório"];\n  if (itens.some((i) => i.id === novo.id)) return [409, "id já existe"];\n  return [201, novo.id];\n}\nconsole.log(criar({ id: 1, nome: "a" }), criar({ id: 2, nome: "b" }), criar({ id: 3 }));',
    },
  },
  tecnica: {
    titulo: 'Códigos específicos',
    texto:
      'Prefira 404 a um 200 com "erro" no corpo. Os clientes, proxies e monitoramento entendem códigos, não mensagens.',
  },
  diagrama: {
    titulo: 'Decisão ao criar',
    nos: [
      { forma: 'inicio', texto: 'POST /itens' },
      { forma: 'decisao', texto: 'Corpo válido?' },
      { forma: 'decisao', texto: 'Id já existe?' },
      { forma: 'fim', texto: '422, 409 ou 201 com o id' },
    ],
    descricao: 'A ordem das verificações importa.',
  },
  exemplo: {
    titulo: 'Erro em FastAPI',
    codigo: {
      linguagem: 'python',
      fonte:
        'from fastapi import HTTPException\n\n@app.get("/itens/{item_id}")\ndef ler(item_id: int):\n    if item_id not in banco:\n        raise HTTPException(status_code=404, detail="Item não encontrado")\n    return banco[item_id]',
    },
    comentarios: [
      { linha: 5, texto: 'HTTPException interrompe e responde 404.' },
      { linha: 6, texto: 'O detail explica o problema ao cliente.' },
    ],
  },
  extra: {
    contexto:
      'Códigos consistentes tornam a API previsível, facilitam o monitoramento (taxa de 5xx) e reduzem o suporte.',
    fundamentos:
      '**2xx:** sucesso.\n\n**4xx:** erro do cliente.\n\n**5xx:** erro do servidor.\n\n**409:** conflito.\n\n**HTTPException:** como devolver erros no FastAPI.',
    casos:
      '**Caso 1: 200 com erro no corpo.** Esconde falhas do monitoramento.\n\n**Caso 2: 500 por validação.** Deveria ser 422.\n\n**Caso 3: detalhes internos no erro.** Vazamento de informação.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'print(404 // 100)',
      ['4'],
      'A centena indica a classe do erro.',
      [{ resposta: '404', feedback: 'Dividindo por 100, resta a classe.' }],
      [],
      'python',
    ),
    mc(
      'O que significa a classe 5xx?',
      'Erro no servidor',
      [
        ['Erro do cliente', 'Isso é 4xx.'],
        ['Sucesso', 'Isso é 2xx.'],
      ],
      'Falha do lado do servidor.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'codigo = 409\nprint(400 <= codigo < 500)',
      ['True'],
      '409 está na faixa de erros do cliente.',
      [{ resposta: 'False', feedback: 'A faixa 4xx vai de 400 a 499.' }],
      [],
      'python',
    ),
    mc(
      'Qual código usar quando o id já existe ao criar?',
      '409 (conflito)',
      [
        ['200', 'Não é sucesso.'],
        ['500', 'Não é falha do servidor.'],
      ],
      'Conflito de estado.',
    ),
  ],
  desafio: programaPy(
    'Escreva criar_item(itens, novo): itens é uma lista de dicionários com "id"; novo é um dicionário. Devolva [422, "nome obrigatório"] se novo não tiver "nome" ou ele for vazio; [409, "id já existe"] se algum item já tiver o mesmo id; senão [201, novo["id"]]. Verifique nessa ordem.',
    'def criar_item(itens, novo):\n    # seu código aqui\n    pass\n',
    'def criar_item(itens, novo):\n    if "nome" not in novo or novo["nome"] == "":\n        return [422, "nome obrigatório"]\n    for i in itens:\n        if i["id"] == novo["id"]:\n            return [409, "id já existe"]\n    return [201, novo["id"]]\n',
    'criar_item',
    [
      { argumentos: [[{ id: 1 }], { id: 2, nome: 'a' }], esperado: [201, 2] },
      { argumentos: [[{ id: 1 }], { id: 1, nome: 'a' }], esperado: [409, 'id já existe'] },
      { argumentos: [[], { id: 1 }], esperado: [422, 'nome obrigatório'] },
      { argumentos: [[], { id: 1, nome: '' }], esperado: [422, 'nome obrigatório'] },
      { argumentos: [[{ id: 1 }, { id: 2 }], { id: 3, nome: 'c' }], esperado: [201, 3] },
    ],
    [
      'A validação do nome vem primeiro.',
      'Percorra itens procurando o mesmo id.',
      'Só então devolva 201.',
    ],
    'A ordem 422, 409, 201 é a mesma de uma rota real: validar, checar conflitos, criar.',
  ),
  rec: [
    associar(
      'Associe o código ao significado.',
      [
        ['201', 'Recurso criado'],
        ['404', 'Recurso não encontrado'],
        ['409', 'Conflito com o estado atual'],
        ['500', 'Erro no servidor'],
      ],
      'Códigos de status.',
    ),
    completar(
      'Complete: erro 404 no FastAPI.',
      'raise HTTPException(status_code=___, detail="Não achei")',
      [{ aceitas: ['404'], feedback: '404 é não encontrado.' }],
      'Recurso inexistente.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que devolver 200 com uma mensagem de erro no corpo é uma má prática.',
    modelo:
      'Clientes, proxies e ferramentas de monitoramento dependem do código de status para saber se houve falha. Um 200 com erro no corpo esconde a falha, atrapalha tratamento automático e métricas. O código deve refletir o resultado (4xx ou 5xx) e o corpo detalha.',
    rubrica: [
      'Citou ferramentas que dependem do código',
      'Citou esconder falhas ou monitoramento',
      'Propôs usar código adequado e corpo para detalhe',
    ],
  },
  resumo: [
    '2xx sucesso, 4xx cliente, 5xx servidor.',
    '201 ao criar; 409 em conflito; 422 em entrada inválida.',
    'HTTPException devolve erros.',
    'Não esconda erros em 200.',
  ],
  cards: [
    ['O que é 201?', 'Criado.'],
    ['O que é 409?', 'Conflito.'],
    ['Como erro no FastAPI?', 'HTTPException.'],
    ['5xx expõe detalhes?', 'Não, evite.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: HTTP.',
      'Governança: monitoramento e SLAs.',
      'Suporte: diagnóstico por código de erro.',
    ],
    profissional: 'Quem opera sistemas lê códigos de status para localizar falhas rapidamente.',
  },
});
