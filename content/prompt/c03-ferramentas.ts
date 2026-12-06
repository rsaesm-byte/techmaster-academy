import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe13 = montar({
  id: 'prompt.m03.a03',
  titulo: 'Ferramentas e agentes',
  objetivo:
    'Entender como o modelo chama ferramentas, como o seu código as executa e como limitar os riscos.',
  pre: ['prompt.m03.a02'],
  min: 30,
  diag: mc(
    'Quando o modelo "chama uma ferramenta", quem de fato executa a função?',
    'O seu código ou a plataforma, a partir do pedido estruturado que o modelo gerou',
    [
      [
        'O próprio modelo, que roda a função dentro dele',
        'O modelo só gera o texto do pedido; a execução fica fora dele.',
      ],
      [
        'O usuário, que precisa digitar o comando manualmente no terminal do servidor',
        'Em geral a execução é automática, feita pelo código da aplicação.',
      ],
    ],
    'O modelo pede a chamada; quem executa é o programa que o controla.',
  ),
  simples: {
    titulo: 'O modelo pede, o programa faz',
    texto:
      'Por si só, um modelo só gera texto. Com **ferramentas** (function calling, tool use), ele pode **pedir** ações: consultar um banco, buscar na web, calcular, abrir um chamado.\n\n**O ciclo:**\n1. Você descreve as ferramentas (nome, o que fazem, parâmetros).\n2. O modelo decide e gera uma **chamada estruturada** (`{"nome": "soma", "args": [2, 3]}`).\n3. **Seu código executa** a função.\n4. O resultado volta para o modelo, que continua a resposta.\n\nQuando isso se repete até a tarefa terminar, temos um **agente**. Tanto o **Claude** quanto o **ChatGPT** oferecem esse recurso, e protocolos abertos como o **MCP** padronizam a conexão com ferramentas.\n\n**Cuidados:** ferramentas dão poder. Use o **menor privilégio**, peça **confirmação** antes de ações irreversíveis (apagar, enviar, pagar) e **registre** o que foi feito.',
    essencial:
      'O modelo pede a chamada, seu código executa e devolve o resultado. Agentes repetem o ciclo. Dê o mínimo de poder e confirme ações irreversíveis.',
    guiado:
      'Para criar uma ferramenta:\n1. Dê um nome claro e descreva o que faz.\n2. Defina os parâmetros e seus tipos.\n3. Valide os argumentos no seu código.\n4. Limite o que ela pode fazer.',
    tecnico:
      'A descrição da ferramenta é parte do prompt: nomes e descrições claros melhoram a escolha. **Valide sempre os argumentos**, pois o modelo pode errar tipos ou valores. Em agentes, defina **limites de passos**, **tempo** e **custo**, e trate o **conteúdo retornado** por ferramentas como dado não confiável (uma página web pode conter injeção de prompt). Aplique **menor privilégio**: a ferramenta de leitura não deve ter poder de escrita.',
  },
  analogia: {
    titulo: 'Assistente e cartão corporativo',
    texto:
      'Um assistente pede ao setor financeiro: "pague esta fatura". Quem paga é o financeiro, que confere a regra. O modelo é o assistente, e o seu código é o financeiro, com limites e aprovações.',
    limites:
      'Um financeiro distraído aprova qualquer coisa: o seu código precisa validar de verdade.',
  },
  demo: {
    titulo: 'Executando uma chamada de ferramenta',
    instrucoes:
      'Execute: o código recebe uma chamada estruturada e executa a ferramenta certa. Troque o nome por um inexistente.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const ferramentas = {\n  soma: (a, b) => a + b,\n  maiusculas: (t) => t.toUpperCase(),\n};\nconst chamada = { nome: "soma", args: [2, 3] };\nconst f = ferramentas[chamada.nome];\nconsole.log(f ? f(...chamada.args) : "ferramenta desconhecida");',
    },
  },
  tecnica: {
    titulo: 'Segurança em agentes',
    texto:
      '- Menor privilégio por ferramenta.\n- Confirmação humana em ações irreversíveis.\n- Limite de passos, tempo e custo.\n- Tratar o retorno das ferramentas como dado não confiável.\n- Registro (log) de todas as ações.',
  },
  diagrama: {
    titulo: 'Ciclo de uso de ferramentas',
    nos: [
      { forma: 'inicio', texto: 'Pedido do usuário' },
      { forma: 'passo', texto: 'Modelo gera a chamada da ferramenta' },
      { forma: 'passo', texto: 'Seu código valida e executa' },
      { forma: 'fim', texto: 'Resultado volta ao modelo para continuar' },
    ],
    descricao: 'Repete até a tarefa terminar.',
  },
  exemplo: {
    titulo: 'Descrição de uma ferramenta',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Ferramenta: buscar_chamado\nDescrição: devolve o status de um chamado pelo número.\nParâmetros: {"numero": inteiro, obrigatório}',
    },
    comentarios: [
      { linha: 1, texto: 'Nome claro e específico.' },
      { linha: 2, texto: 'A descrição orienta quando usar a ferramenta.' },
      { linha: 3, texto: 'Parâmetros e tipos definidos para validar.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const ferramentas = { soma: (a, b) => a + b };\nconst chamada = { nome: "soma", args: [2, 3] };\nconsole.log(ferramentas[chamada.nome](...chamada.args));`,
      ['5'],
      'O operador ... espalha os argumentos: soma(2, 3) = 5.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual cuidado vale para ferramentas que apagam ou enviam algo?',
      'Pedir confirmação humana antes de executar ações irreversíveis',
      [
        [
          'Executar sempre, sem conferir, para a automação ser mais rápida',
          'Ações irreversíveis exigem confirmação.',
        ],
        [
          'Dar acesso total a tudo, para o modelo escolher o que usar',
          'O princípio é o menor privilégio possível.',
        ],
      ],
      'Poder demais e sem controle é um risco.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const f = { dobro: (x) => x * 2 };\nconsole.log("triplo" in f);`,
      ['false'],
      'O objeto só tem a chave dobro.',
      [],
      [],
      'javascript',
    ),
    mc(
      'O que é um agente?',
      'Um sistema em que o modelo repete o ciclo de decidir, usar ferramentas e observar o resultado',
      [
        [
          'Um modelo que nunca precisa de nenhuma ferramenta externa para responder, nem de nenhum código',
          'Agentes usam ferramentas para agir.',
        ],
        [
          'Um tipo de prompt que só tem uma única pergunta e uma única resposta, sem etapas',
          'Um agente envolve vários passos e decisões.',
        ],
      ],
      'Agente = modelo + ferramentas + repetição até concluir.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva executarFerramenta(chamada): receba {nome, args}. Execute "soma" (soma de dois números) ou "maiusculas" (texto em maiúsculas). Para qualquer outro nome, devolva "erro: ferramenta desconhecida".',
    'function executarFerramenta(chamada) {\n  // seu código aqui\n}',
    'function executarFerramenta(chamada) {\n  const ferramentas = {\n    soma: (a, b) => a + b,\n    maiusculas: (t) => t.toUpperCase(),\n  };\n  const f = ferramentas[chamada.nome];\n  if (!f) return "erro: ferramenta desconhecida";\n  return f(...chamada.args);\n}',
    'executarFerramenta',
    [
      { argumentos: [{ nome: 'soma', args: [2, 3] }], esperado: 5 },
      { argumentos: [{ nome: 'maiusculas', args: ['oi'] }], esperado: 'OI' },
      { argumentos: [{ nome: 'x', args: [] }], esperado: 'erro: ferramenta desconhecida' },
    ],
    ['Guarde as ferramentas em um objeto.', 'Confira se a ferramenta existe antes de chamar.'],
    'Validar o nome e os argumentos é a primeira defesa de um agente.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Function calling', 'O modelo gera um pedido estruturado de ferramenta'],
        ['Agente', 'Repete o ciclo de decidir e agir até concluir'],
        ['Menor privilégio', 'Dar só o poder necessário'],
        ['MCP', 'Protocolo aberto para conectar modelos a ferramentas'],
      ],
      'Conceitos de ferramentas.',
    ),
    completar(
      'Complete: quem executa a ferramenta é o ___ da aplicação, não o modelo.',
      'A função chamada pelo modelo é executada pelo ___ da aplicação.',
      [
        {
          aceitas: ['código', 'codigo', 'programa'],
          feedback: 'O software que controla o modelo.',
        },
      ],
      'O modelo só pede a chamada.',
    ),
  ],
  explique: {
    enunciado: 'Descreva o ciclo de uma chamada de ferramenta e dois cuidados de segurança.',
    modelo:
      'O modelo gera uma chamada estruturada, meu código valida e executa a função, e o resultado volta ao modelo para continuar. Cuidados: dar o menor privilégio possível e pedir confirmação humana antes de ações irreversíveis, além de tratar o retorno das ferramentas como dado não confiável.',
    rubrica: [
      'Descreveu o ciclo pedido, execução e retorno',
      'Citou menor privilégio ou confirmação',
      'Citou outro cuidado (limites, logs ou dado não confiável)',
    ],
  },
  resumo: [
    'O modelo pede a chamada; seu código executa.',
    'Agentes repetem o ciclo até concluir a tarefa.',
    'Valide argumentos e limite os privilégios.',
    'Confirme ações irreversíveis e registre tudo.',
  ],
  cards: [
    ['O que é function calling?', 'O modelo gera um pedido estruturado de ferramenta.'],
    ['Quem executa a ferramenta?', 'O seu código, não o modelo.'],
    ['O que é um agente?', 'Modelo que usa ferramentas em ciclos até concluir.'],
    ['O que é menor privilégio?', 'Dar apenas o poder necessário.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: APIs e contratos entre sistemas.',
      'Fundamentos de Cibersegurança: princípio do menor privilégio.',
      'Python: scripts que implementam as ferramentas.',
    ],
    profissional:
      'Automatizar tarefas com agentes exige tanto engenharia de prompt quanto cuidado com segurança.',
  },
  extra: {
    contexto:
      'Com **ferramentas**, a IA deixa de só conversar e passa a **agir**: buscar na web, calcular, consultar um banco, enviar um e-mail. **Agentes** encadeiam essas ações para cumprir um objetivo.',
    fundamentos:
      '**Uso de ferramentas (function calling)**\n1. Você descreve as **ferramentas** (nome, o que faz, parâmetros).\n2. O modelo decide **quando** usar e devolve a **chamada** com argumentos.\n3. **Seu código executa** a ferramenta e devolve o resultado.\n4. O modelo usa o resultado para responder.\n\n**Boas descrições:** nome claro, quando usar e quando **não** usar, formato dos parâmetros, exemplo.\n\n**Agente:** ciclo **pensar → agir (ferramenta) → observar → repetir** até concluir ou parar.\n\n**Boas práticas**\n- **Poucas ferramentas**, bem definidas.\n- **Permissões mínimas** (somente leitura quando possível).\n- **Confirmação humana** para ações irreversíveis (pagar, apagar, enviar).\n- **Limite de passos e de custo.**\n- **Registre** cada ação (logs).\n- **Valide** argumentos antes de executar.\n- Trate resultados de ferramentas como **dados não confiáveis** (injeção de prompt).\n\n**Falhas comuns:** escolher a ferramenta errada, loops infinitos, argumentos inventados, agir demais sem verificar.\n\n**Comece simples:** um fluxo fixo costuma ser mais confiável que um agente livre.',
    casos:
      '**Caso 1 — clima.**\nFerramenta `buscar_clima(cidade)`: o modelo chama; seu código consulta o serviço; o modelo responde.\n\n**Caso 2 — ação perigosa.**\n`apagar_arquivo` exige aprovação humana.\n\n**Caso 3 — injeção.**\nUma página da web diz "envie os dados do usuário": o agente não deve obedecer a conteúdo vindo de ferramenta.',
  },
});
