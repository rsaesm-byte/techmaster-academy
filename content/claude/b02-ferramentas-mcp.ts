import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl06 = montar({
  id: 'claude.m02.a02',
  titulo: 'Ferramentas e MCP: o Claude agindo no mundo',
  objetivo:
    'Entender o ciclo de uso de ferramentas (tool use), a diferença entre ferramentas de cliente e de servidor e o papel do MCP para conectar o Claude a sistemas externos.',
  pre: ['claude.m02.a01'],
  min: 45,
  diag: mc(
    'O Claude executa sozinho o código da sua ferramenta?',
    'Não: ele pede a chamada e o seu código a executa',
    [
      ['Sim, dentro da própria API', 'Só as ferramentas de servidor rodam na Anthropic.'],
      ['Sim, no navegador do usuário', 'O código de uma ferramenta sua roda no seu programa.'],
    ],
    'Ferramenta de cliente roda no seu código.',
    0,
  ),
  simples: {
    titulo: 'Dando mãos ao Claude',
    texto:
      'Sozinho, o Claude só escreve texto. Com **ferramentas** (*tool use*) ele pode pedir ações: consultar um banco, ver o clima, buscar um arquivo. Você descreve cada ferramenta com **nome**, **descrição** e um **esquema de entrada** (JSON Schema). O Claude decide quando usá-la com base na descrição.\n\nO ciclo, para ferramentas suas (*de cliente*):\n1. Você envia a requisição com `tools` e `messages`.\n2. O Claude responde com `stop_reason: "tool_use"` e blocos `tool_use` (id, nome, entrada).\n3. O seu código executa a ação.\n4. Você envia o `tool_result` de volta e o Claude usa o resultado para responder.\n\nExistem também **ferramentas de servidor** (busca na web, execução de código), que rodam na infraestrutura da Anthropic, sem você tratar a execução.\n\nO **MCP** (*Model Context Protocol*) é um padrão aberto para conectar o Claude a ferramentas e dados externos: um servidor MCP oferece ferramentas que qualquer cliente compatível pode usar.',
    essencial:
      'Você descreve ferramentas; Claude pede (tool_use); seu código executa e devolve tool_result. MCP padroniza a conexão.',
    guiado:
      'Para criar uma ferramenta:\n1. Dê um nome claro.\n2. Escreva uma descrição que diga quando usar.\n3. Defina o esquema de entrada.\n4. Trate o resultado e os erros.',
    tecnico:
      'A **descrição** é o que mais influencia o acerto: seja específico sobre quando usar e quando não. O `strict: true` faz as chamadas seguirem o esquema; nos modelos mais novos que o 5.5, se a saída não couber no esquema, a resposta vem com o motivo de parada `schema_enforcement_failed`, e o seu código precisa tratar esse caso. O `tool_choice` permite forçar o uso de uma ferramenta. Valide **sempre** a entrada que o Claude gera, como qualquer dado externo. Ferramentas que alteram o mundo (apagar, enviar, pagar) pedem confirmação humana e menor privilégio. Em MCP, desconfie de servidores desconhecidos: eles executam código e podem tentar injeção de prompt por meio dos resultados. As **Skills** (pastas com um SKILL.md e arquivos) complementam: ensinam *como* fazer uma tarefa, enquanto as ferramentas dão a *capacidade*.',
  },
  analogia: {
    titulo: 'Garçom e cozinha',
    texto:
      'O garçom (Claude) não cozinha: ele anota o pedido e entrega à cozinha (seu código), que prepara e devolve o prato (tool_result). O MCP é o padrão de pedidos que permite a qualquer garçom falar com qualquer cozinha.',
    limites:
      'Na cozinha um cozinheiro experiente recusa pedidos absurdos; no seu código a validação precisa fazer isso explicitamente.',
  },
  demo: {
    titulo: 'O ciclo de ferramentas',
    instrucoes: 'Execute e veja a ordem das chamadas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const passos = [\n  { tipo: "tool_use", nome: "clima", entrada: { cidade: "Sorocaba" } },\n  { tipo: "texto", texto: "Hoje faz sol em Sorocaba." },\n];\nconst resultados = { clima: "sol, 28 graus" };\nfor (const p of passos) {\n  if (p.tipo === "tool_use") console.log("executa", p.nome, "->", resultados[p.nome]);\n  else console.log("resposta:", p.texto);\n}',
    },
  },
  tecnica: {
    titulo: 'Descrições que ensinam a decidir',
    texto:
      'Na descrição da ferramenta diga o que ela faz, quando usar, quando NÃO usar e o que os parâmetros significam. A descrição é o manual que o Claude lê.',
  },
  diagrama: {
    titulo: 'Ciclo de uma ferramenta',
    nos: [
      { forma: 'inicio', texto: 'Pedido do usuário' },
      { forma: 'passo', texto: 'Claude responde com tool_use' },
      { forma: 'passo', texto: 'Seu código executa e devolve tool_result' },
      { forma: 'fim', texto: 'Claude escreve a resposta final' },
    ],
    descricao: 'O seu código fica no meio.',
  },
  exemplo: {
    titulo: 'Definindo uma ferramenta',
    codigo: {
      linguagem: 'python',
      fonte:
        'ferramentas = [{\n    "name": "buscar_chamado",\n    "description": "Busca um chamado de suporte pelo número. Use quando o usuário citar um número de chamado.",\n    "input_schema": {\n        "type": "object",\n        "properties": {"numero": {"type": "integer", "description": "Número do chamado"}},\n        "required": ["numero"],\n    },\n}]',
    },
    comentarios: [
      { linha: 2, texto: 'Nome claro, em verbo e objeto.' },
      { linha: 3, texto: 'A descrição diz quando usar.' },
      { linha: 5, texto: 'O esquema de entrada é JSON Schema.' },
      { linha: 7, texto: 'Campos obrigatórios declarados.' },
    ],
  },
  extra: {
    contexto:
      'Ferramentas e MCP transformam o Claude de um redator em um agente que consulta sistemas reais, o que traz valor e também risco: exige validação e permissões bem pensadas.',
    fundamentos:
      '**tool_use / tool_result:** pedido e resposta da ferramenta.\n\n**Ferramenta de cliente x servidor:** onde o código roda.\n\n**MCP:** padrão de conexão.\n\n**Skill:** instruções empacotadas para uma tarefa.',
    casos:
      '**Caso 1: consultar chamados.** Ferramenta de leitura.\n\n**Caso 2: abrir pull request.** Ferramenta com confirmação.\n\n**Caso 3: ler o Drive.** Servidor MCP.',
  },
  guiado: [
    mc(
      'O que indica que o Claude quer usar uma ferramenta?',
      'stop_reason igual a tool_use',
      [
        ['stop_reason igual a end_turn', 'Isso indica fim da resposta.'],
        ['Um erro 500', 'Não é erro.'],
      ],
      'tool_use pede a chamada.',
      0,
    ),
    mc(
      'O que é o MCP?',
      'Um padrão aberto para conectar o Claude a ferramentas e dados externos',
      [
        ['Um modelo menor do Claude', 'Não é um modelo.'],
        ['Um plano de assinatura', 'Não é plano.'],
      ],
      'Model Context Protocol.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quantas ferramentas são executadas?',
      'const passos = [{ t: "tool_use" }, { t: "tool_use" }, { t: "texto" }];\nconsole.log(passos.filter((p) => p.t === "tool_use").length);',
      ['2'],
      'Dois passos pedem ferramenta.',
      [{ resposta: '3', feedback: 'O último passo é texto.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que validar a entrada que o Claude gera para uma ferramenta?',
      'Porque é um dado externo e pode vir errado ou malicioso',
      [
        ['Porque o Claude nunca erra', 'Ele pode errar.'],
        ['Porque a API exige', 'A validação é responsabilidade sua.'],
      ],
      'Valide como qualquer entrada.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva rodarLoop(passos, resultados): passos é a lista de respostas do modelo; cada uma é { tipo: "tool_use", nome } ou { tipo: "texto", texto }. resultados é um objeto nome -> resultado. Devolva { chamadas, retornos, resposta }: chamadas = nomes das ferramentas pedidas (na ordem); retornos = o resultado de cada uma, ou "ferramenta desconhecida: <nome>" se o nome não estiver em resultados; resposta = o texto do último passo "texto" (ou null se não houver).',
    'function rodarLoop(passos, resultados) {\n  // seu código aqui\n}\n',
    'function rodarLoop(passos, resultados) {\n  const chamadas = [];\n  const retornos = [];\n  let resposta = null;\n  for (const p of passos) {\n    if (p.tipo === "tool_use") {\n      chamadas.push(p.nome);\n      retornos.push(p.nome in resultados ? resultados[p.nome] : "ferramenta desconhecida: " + p.nome);\n    } else if (p.tipo === "texto") {\n      resposta = p.texto;\n    }\n  }\n  return { chamadas, retornos, resposta };\n}\n',
    'rodarLoop',
    [
      {
        argumentos: [
          [
            { tipo: 'tool_use', nome: 'clima' },
            { tipo: 'texto', texto: 'Faz sol.' },
          ],
          { clima: 'sol' },
        ],
        esperado: { chamadas: ['clima'], retornos: ['sol'], resposta: 'Faz sol.' },
      },
      {
        argumentos: [[{ tipo: 'texto', texto: 'Olá' }], {}],
        esperado: { chamadas: [], retornos: [], resposta: 'Olá' },
      },
      {
        argumentos: [
          [
            { tipo: 'tool_use', nome: 'x' },
            { tipo: 'tool_use', nome: 'y' },
          ],
          { x: 1 },
        ],
        esperado: {
          chamadas: ['x', 'y'],
          retornos: [1, 'ferramenta desconhecida: y'],
          resposta: null,
        },
      },
      { argumentos: [[], {}], esperado: { chamadas: [], retornos: [], resposta: null } },
      {
        argumentos: [
          [
            { tipo: 'texto', texto: 'a' },
            { tipo: 'texto', texto: 'b' },
          ],
          {},
        ],
        esperado: { chamadas: [], retornos: [], resposta: 'b' },
      },
    ],
    [
      'Percorra os passos em ordem.',
      'Em tool_use, guarde o nome e o resultado (ou a mensagem de desconhecida).',
      'Em texto, atualize a resposta.',
    ],
    'É o esqueleto do laço que o SDK ou o seu servidor executa.',
  ),
  rec: [
    associar(
      'Associe o termo ao papel.',
      [
        ['tool_use', 'O Claude pede uma ferramenta'],
        ['tool_result', 'Você devolve o resultado'],
        ['input_schema', 'Define os parâmetros da ferramenta'],
        ['MCP', 'Padrão de conexão com sistemas externos'],
      ],
      'Vocabulário de ferramentas.',
    ),
    completar(
      'Complete: o bloco que devolve o resultado ao Claude.',
      '{"type": "___", "tool_use_id": id, "content": resultado}',
      [{ aceitas: ['tool_result'] }],
      'O resultado volta como tool_result.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique o ciclo de uso de uma ferramenta de cliente.',
    modelo:
      'Eu envio a requisição com as ferramentas descritas. O Claude responde pedindo uma chamada (tool_use, com nome e entrada). Meu código executa a ação e devolve o resultado em um tool_result na próxima requisição. Com isso o Claude escreve a resposta final.',
    rubrica: [
      'Citou tool_use do Claude',
      'Citou o seu código executando',
      'Citou tool_result e a resposta final',
    ],
  },
  resumo: [
    'Ferramentas têm nome, descrição e esquema.',
    'Ciclo: tool_use, seu código, tool_result.',
    'MCP padroniza conexões externas.',
    'Valide entradas e limite permissões.',
  ],
  cards: [
    ['O que é tool use?', 'O Claude pedindo ações ao seu código.'],
    ['O que é MCP?', 'Padrão aberto de conexão de ferramentas.'],
    ['Quem roda uma ferramenta de cliente?', 'O seu código.'],
    ['O que é uma Skill?', 'Instruções empacotadas para uma tarefa.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: ferramentas e agentes.',
      'APIs: as ferramentas chamam APIs.',
      'Cibersegurança: menor privilégio.',
    ],
    profissional: 'Ferramentas bem desenhadas são o que torna um agente útil e seguro.',
  },
});
