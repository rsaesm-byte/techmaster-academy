import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia15 = montar({
  id: 'ia.m03.a05',
  titulo: 'Criando assistentes personalizados',
  objetivo:
    'Montar um assistente especializado (GPT personalizado, projeto ou agente) com instruções, conhecimento e limites.',
  pre: ['ia.m03.a04'],
  min: 25,
  diag: mc(
    'O que define um assistente personalizado útil?',
    'Instruções claras, conhecimento de apoio e limites bem definidos',
    [
      [
        'Um nome criativo e uma foto, sem nenhuma instrução escrita',
        'Nome e foto não dão comportamento.',
      ],
      [
        'Instruções gigantescas e contraditórias que cobrem todos os assuntos',
        'Instruções confusas reduzem a obediência.',
      ],
    ],
    'Foco, conhecimento e limites formam um bom assistente.',
    0,
  ),
  simples: {
    titulo: 'Um especialista sob medida',
    texto:
      'Claude (com **projetos**) e ChatGPT (com **GPTs personalizados**) permitem criar **assistentes especializados** sem programar. Os nomes e os recursos mudam, então confira o que o seu plano oferece.\n\n**Receita:**\n1. **Papel e público:** "Você é o assistente de suporte de TI da empresa X".\n2. **Instruções:** tom, formato, passos e o que fazer quando não souber.\n3. **Conhecimento:** anexe manuais, FAQs e políticas.\n4. **Limites:** o que **não** fazer (por exemplo, não pedir senhas).\n5. **Testes:** perguntas reais, incluindo **casos difíceis e tentativas de burlar**.\n6. **Manutenção:** atualize o conhecimento e revise as respostas.\n\n**Cuidados:** não coloque segredos no conhecimento, e saiba que um assistente compartilhado pode revelar o que está nas instruções.',
    essencial:
      'Defina papel, instruções, conhecimento e limites. Teste com casos reais e difíceis. Não coloque segredos.',
    guiado:
      'Para criar um assistente:\n1. Escolha um papel específico.\n2. Escreva instruções curtas.\n3. Anexe fontes confiáveis.\n4. Teste e ajuste.',
    tecnico:
      'Um assistente personalizado é, em essência, **mensagem de sistema + conhecimento (RAG) + ferramentas**. Instruções **curtas e priorizadas** funcionam melhor. O conhecimento deve ser **atual e organizado**. **Limites** reduzem riscos, mas **não são garantias** contra injeção de prompt. Avalie com um **conjunto de testes** fixo antes de cada mudança, e defina **responsável** pela manutenção.',
  },
  analogia: {
    titulo: 'Funcionário novo bem treinado',
    texto:
      'Você contrata alguém, define o cargo, entrega manuais e diz o que não pode fazer. Depois acompanha os primeiros atendimentos. O assistente personalizado segue o mesmo caminho.',
    limites:
      'O funcionário aprende com a experiência; o assistente só muda quando você atualiza as instruções.',
  },
  demo: {
    titulo: 'Montando instruções',
    instrucoes:
      'Execute: o código monta o texto de instruções a partir de campos. Altere nome, público e regras.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function montarInstrucoes({ nome, publico, regras }) {\n  return "Você é " + nome + ", para " + publico + ".\\n" + regras.map((r) => "- " + r).join("\\n");\n}\nconsole.log(montarInstrucoes({ nome: "assistente de TI", publico: "colaboradores", regras: ["Seja direto", "Nunca peça senhas"] }));',
    },
  },
  tecnica: {
    titulo: 'Estrutura das instruções',
    texto:
      '- Papel e público.\n- Tom e formato.\n- Passos para tarefas comuns.\n- Limites e quando encaminhar a um humano.\n- Como citar o conhecimento.',
  },
  diagrama: {
    titulo: 'Do papel ao assistente',
    nos: [
      { forma: 'inicio', texto: 'Definir papel e público' },
      { forma: 'passo', texto: 'Escrever instruções e limites' },
      { forma: 'passo', texto: 'Anexar conhecimento' },
      { forma: 'fim', texto: 'Testar com casos reais e difíceis' },
    ],
    descricao: 'Teste antes de compartilhar.',
  },
  exemplo: {
    titulo: 'Instruções de um assistente',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '"Você é o assistente de suporte de TI para colaboradores.\n- Responda em passos curtos.\n- Nunca peça senhas.\n- Se a resposta não estiver nos manuais, diga que não sabe\n e sugira abrir um chamado."',
    },
    comentarios: [
      { linha: 1, texto: 'Papel e público definidos.' },
      { linha: 3, texto: 'Limite de segurança explícito.' },
      { linha: 4, texto: 'Comportamento seguro quando não souber.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(["a", "b"].map((r) => "- " + r).join("|"));',
      ['- a|- b'],
      'Cada regra ganha "- " e as partes são unidas por "|".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que testar o assistente com tentativas de burlar as regras?',
      'Para descobrir falhas antes de os usuários encontrarem',
      [
        ['Para deixar o assistente mais lento durante as respostas', 'Não é esse o objetivo.'],
        [
          'Para provar que as instruções funcionam sempre e sem exceção',
          'Testes mostram falhas, mas não provam perfeição.',
        ],
      ],
      'Teste adversarial reduz surpresas.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(["x"].map((r) => "* " + r).join(""));',
      ['* x'],
      'Uma regra, com "* " na frente.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Onde NÃO colocar uma senha de administrador?',
      'Nas instruções ou no conhecimento do assistente',
      [
        ['Em um cofre de senhas aprovado pela empresa', 'É o lugar adequado.'],
        ['Em um gerenciador de senhas pessoal seguro', 'Também é um lugar adequado.'],
      ],
      'Segredos fora do contexto.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva montarInstrucoes({nome, publico, regras}): devolva "Você é " + nome + ", para " + publico + ".\\n" e depois cada regra em uma linha começando com "- ", unidas por "\\n".',
    'function montarInstrucoes({ nome, publico, regras }) {\n  // seu código aqui\n}',
    'function montarInstrucoes({ nome, publico, regras }) {\n  return "Você é " + nome + ", para " + publico + ".\\n" + regras.map((r) => "- " + r).join("\\n");\n}',
    'montarInstrucoes',
    [
      {
        argumentos: [{ nome: 'bot', publico: 'todos', regras: ['a', 'b'] }],
        esperado: 'Você é bot, para todos.\n- a\n- b',
      },
      {
        argumentos: [{ nome: 'x', publico: 'y', regras: ['r'] }],
        esperado: 'Você é x, para y.\n- r',
      },
    ],
    ['map transforma cada regra em "- regra".', 'join une as linhas com "\\n".'],
    'Instruções bem estruturadas começam com papel, público e regras.',
  ),
  rec: [
    associar(
      'Associe o componente ao papel.',
      [
        ['Instruções', 'Definem comportamento e tom'],
        ['Conhecimento', 'Manuais e FAQs de apoio'],
        ['Limites', 'O que o assistente não deve fazer'],
        ['Casos de teste', 'Verificam respostas antes de compartilhar'],
      ],
      'Componentes de um assistente personalizado.',
    ),
    completar(
      'Complete: um assistente personalizado é mensagem de ___ mais conhecimento.',
      'Um assistente personalizado é a mensagem de ___ mais conhecimento e ferramentas.',
      [{ aceitas: ['sistema'], feedback: 'A mensagem de sistema define o comportamento.' }],
      'Já vista em Engenharia de Prompt.',
    ),
  ],
  explique: {
    enunciado: 'Explique como criar um assistente de suporte de TI com segurança.',
    modelo:
      'Defino papel e público, escrevo instruções curtas com limites como nunca pedir senhas, anexo manuais confiáveis, defino que diga que não sabe e abra um chamado, e testo com casos reais e tentativas de burlar antes de compartilhar.',
    rubrica: [
      'Definiu papel e instruções',
      'Incluiu limites ou conhecimento',
      'Citou testes antes de compartilhar',
    ],
  },
  resumo: [
    'Papel, instruções, conhecimento e limites.',
    'Instruções curtas e priorizadas.',
    'Teste com casos reais e adversariais.',
    'Sem segredos no contexto.',
  ],
  cards: [
    ['O que compõe o assistente?', 'Instruções, conhecimento e limites.'],
    ['Por que testar?', 'Achar falhas antes dos usuários.'],
    ['Limites são garantia?', 'Não: reduzem risco.'],
    ['O que não incluir?', 'Segredos.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: mensagem de sistema e papéis.',
      'Engenharia de Software: manutenção e testes de regressão.',
      'Fundamentos de Cibersegurança: injeção de prompt e vazamento.',
    ],
    profissional: 'Assistentes sob medida são uma habilidade de alto valor em equipes de TI.',
  },
  extra: {
    contexto:
      'Assistentes personalizados (GPTs, Projects, agentes) são IAs **configuradas para uma tarefa específica**: com instruções, conhecimento e, às vezes, ferramentas. Um bom assistente especializado vale mais que um prompt repetido.',
    fundamentos:
      '**Componentes**\n1. **Papel e objetivo:** quem ele é e para quem trabalha.\n2. **Instruções:** passos, tom, o que fazer e **o que não fazer**.\n3. **Conhecimento:** documentos de referência (manuais, FAQ, políticas).\n4. **Formato de saída:** padrão das respostas.\n5. **Ferramentas:** busca, cálculo, integrações (opcional).\n\n**Como construir**\n1. Defina **um único propósito** claro.\n2. Escreva as instruções com **exemplos de boas respostas**.\n3. Forneça conhecimento **curto, confiável e atualizado**.\n4. **Teste** com perguntas típicas e **difíceis**; ajuste.\n5. Defina **limites**: quando dizer "não sei" ou escalar para um humano.\n\n**Boas práticas**\n- Instruções **específicas** superam instruções longas e vagas.\n- Peça que cite a fonte do material.\n- Evite colocar **dados sensíveis** no conhecimento.\n- **Versione** e revise periodicamente.\n\n**Limites:** continua podendo errar; não substitui especialistas.',
    casos:
      '**Caso 1 — assistente de estudo.**\nRecebe sua matéria e responde com analogias, sem entregar o gabarito de exercícios.\n\n**Caso 2 — FAQ de suporte.**\nResponde com base no manual e, se não achar, orienta abrir chamado.\n\n**Caso 3 — resposta fora do escopo.**\nSem limites, ele "inventa" política da empresa. Instrua a admitir o que não sabe.',
  },
});
