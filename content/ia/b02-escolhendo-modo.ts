import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia07 = montar({
  id: 'ia.m02.a02',
  titulo: 'Escolhendo o modelo e o modo certos',
  objetivo: 'Decidir entre respostas rápidas, raciocínio e busca na web conforme a tarefa.',
  pre: ['ia.m02.a01'],
  min: 25,
  diag: mc(
    'Você precisa de uma notícia de hoje com fontes. Qual recurso é o mais indicado?',
    'A busca na web, com fontes citadas',
    [
      [
        'O modelo rápido sem busca, pois ele sabe tudo o que aconteceu hoje',
        'Modelos têm data de corte e não conhecem fatos recentes sem busca.',
      ],
      [
        'O modo de raciocínio sem busca, pois ele pensa mais tempo',
        'Raciocinar mais não traz informação nova do mundo.',
      ],
    ],
    'Para fatos recentes, use busca e confira as fontes.',
    0,
  ),
  simples: {
    titulo: 'Cada tarefa, um modo',
    texto:
      'Os assistentes oferecem **modos** diferentes (os nomes variam):\n\n- **Rápido:** bom para tarefas simples, como reescrever, traduzir, resumir e tirar dúvidas.\n- **Raciocínio:** melhor em problemas de várias etapas, como cálculos, lógica, planejamento e código difícil. É mais lento e custa mais.\n- **Busca na web:** para fatos recentes, preços, leis e notícias. Peça as **fontes** e confira.\n- **Análise de arquivos:** para ler documentos, planilhas e imagens que você anexa.\n\n**Regra prática:** comece pelo modo mais simples. Suba para raciocínio quando a resposta errar em tarefas de várias etapas. Use busca quando o fato **pode ter mudado**.',
    essencial:
      'Rápido para o simples, raciocínio para problemas de várias etapas, busca para fatos recentes. Confira as fontes.',
    guiado:
      'Decida assim:\n1. O fato pode ter mudado? Use busca.\n2. Há várias etapas de lógica? Use raciocínio.\n3. É simples? Use o modo rápido.\n4. Anexou arquivos? Peça análise do material.',
    tecnico:
      'Modelos têm **data de corte**: não conhecem o que aconteceu depois. A busca recupera páginas e as coloca no contexto (um tipo de RAG). Modelos de raciocínio gastam **tokens extras** em etapas internas, o que aumenta custo e tempo. Para tarefas simples, eles podem ser exagero. Sempre **verifique** as fontes citadas: a busca pode trazer páginas ruins.',
  },
  analogia: {
    titulo: 'Ferramentas de uma caixa',
    texto:
      'Para pendurar um quadro você usa uma furadeira pequena, não uma britadeira. Para quebrar um piso, o contrário. Cada modo é uma ferramenta, e o resultado depende de escolher a certa.',
    limites:
      'Diferente de ferramentas, os modos podem se sobrepor: um mais forte nem sempre é melhor.',
  },
  demo: {
    titulo: 'Escolhendo o modo',
    instrucoes:
      'Execute: uma função simples escolhe o modo com base em duas perguntas. Mude os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function escolherModo(tarefa) {\n  if (tarefa.precisaWeb) return "busca";\n  if (tarefa.passos >= 3) return "raciocinio";\n  return "rapido";\n}\nconsole.log(escolherModo({ passos: 1, precisaWeb: false }));\nconsole.log(escolherModo({ passos: 5, precisaWeb: false }));\nconsole.log(escolherModo({ passos: 2, precisaWeb: true }));',
    },
  },
  tecnica: {
    titulo: 'Sinais para trocar de modo',
    texto:
      '- Erro repetido em conta ou lógica: tente raciocínio.\n- Resposta sem fonte sobre algo recente: use busca.\n- Resposta lenta para algo simples: volte ao modo rápido.\n- Documento longo: anexe e peça trechos citados.',
  },
  diagrama: {
    titulo: 'Árvore de decisão',
    nos: [
      { forma: 'inicio', texto: 'Qual é a tarefa?' },
      { forma: 'decisao', texto: 'O fato pode ter mudado?' },
      { forma: 'passo', texto: 'Sim: busca com fontes' },
      { forma: 'fim', texto: 'Não: rápido, ou raciocínio se tiver muitas etapas' },
    ],
    descricao: 'Do mais simples para o mais caro.',
  },
  exemplo: {
    titulo: 'Três pedidos, três modos',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '1. "Traduza este parágrafo para o inglês" -> rápido\n2. "Planeje um cronograma com 5 dependências" -> raciocínio\n3. "Qual é o preço atual do dólar?" -> busca, com fonte',
    },
    comentarios: [
      { linha: 1, texto: 'Tarefa simples: modo rápido.' },
      { linha: 2, texto: 'Várias etapas: raciocínio.' },
      { linha: 3, texto: 'Fato que muda: busca e fonte.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'const regras = { simples: "rapido", logica: "raciocinio" };\nconsole.log(regras["logica"]);',
      ['raciocinio'],
      'A chave "logica" aponta para "raciocinio".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que a busca na web é importante para notícias do dia?',
      'Porque o modelo tem data de corte e não conhece fatos mais recentes',
      [
        [
          'Porque o modelo esquece tudo o que aprendeu a cada nova conversa',
          'O conhecimento do treino permanece; o que falta é o recente.',
        ],
        [
          'Porque a busca deixa o modelo mais criativo nas respostas',
          'A busca traz informação, não criatividade.',
        ],
      ],
      'Fatos recentes exigem fontes atuais.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const t = "analise";\nconsole.log(["analise", "calculo"].includes(t) ? "raciocinio" : "rapido");',
      ['raciocinio'],
      '"analise" está na lista, então vale "raciocinio".',
      [],
      [],
      'javascript',
    ),
    mc(
      'Quando o modo de raciocínio costuma ser exagero?',
      'Em tarefas simples, como traduzir um parágrafo',
      [
        ['Em problemas de lógica com muitas etapas dependentes', 'Aqui o raciocínio ajuda.'],
        ['Em planejamentos com várias restrições combinadas', 'Aqui também ajuda.'],
      ],
      'Modelo mais caro e lento nem sempre é melhor.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva escolherModo(tarefa): receba {passos, precisaWeb}. Se precisaWeb for verdadeiro, devolva "busca". Senão, se passos for 3 ou mais, devolva "raciocinio". Caso contrário, "rapido".',
    'function escolherModo(tarefa) {\n  // seu código aqui\n}',
    'function escolherModo(tarefa) {\n  if (tarefa.precisaWeb) return "busca";\n  if (tarefa.passos >= 3) return "raciocinio";\n  return "rapido";\n}',
    'escolherModo',
    [
      { argumentos: [{ passos: 1, precisaWeb: false }], esperado: 'rapido' },
      { argumentos: [{ passos: 5, precisaWeb: false }], esperado: 'raciocinio' },
      { argumentos: [{ passos: 5, precisaWeb: true }], esperado: 'busca' },
    ],
    ['Teste primeiro a busca.', 'Depois compare passos com 3.'],
    'Regras simples já ajudam a escolher o modo com critério.',
  ),
  rec: [
    associar(
      'Associe o modo à melhor tarefa.',
      [
        ['Rápido', 'Reescrever e traduzir textos'],
        ['Raciocínio', 'Problemas de várias etapas'],
        ['Busca na web', 'Fatos recentes, com fontes'],
        ['Análise de arquivos', 'Ler documentos anexados'],
      ],
      'Cada modo tem seu uso.',
    ),
    completar(
      'Complete: modelos têm uma data de ___ e não conhecem o que veio depois.',
      'Modelos têm uma data de ___ e, sem busca, não conhecem fatos posteriores.',
      [{ aceitas: ['corte'], feedback: 'O limite do conhecimento do treino.' }],
      'Por isso a busca é útil.',
    ),
  ],
  explique: {
    enunciado: 'Explique como escolher entre modo rápido, raciocínio e busca.',
    modelo:
      'Começo pelo modo rápido em tarefas simples. Uso raciocínio quando o problema tem várias etapas, como lógica, cálculo ou planejamento. Uso busca quando o fato pode ter mudado e peço as fontes, que eu confiro.',
    rubrica: [
      'Associou rápido a tarefas simples',
      'Associou raciocínio a várias etapas',
      'Associou busca a fatos recentes e a conferência das fontes',
    ],
  },
  resumo: [
    'Rápido para o simples; raciocínio para várias etapas.',
    'Busca para fatos recentes, com fontes conferidas.',
    'Modelos têm data de corte.',
    'Comece pelo mais simples e suba se precisar.',
  ],
  cards: [
    ['Quando usar raciocínio?', 'Problemas de várias etapas.'],
    ['Quando usar busca?', 'Fatos que podem ter mudado.'],
    ['O que é data de corte?', 'Limite do conhecimento do treino.'],
    ['O que fazer com fontes?', 'Conferir.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Prompt: raciocínio em etapas e parâmetros.',
      'Redes de Computadores: a busca depende de acesso à internet.',
      'Lógica de Programação: decisões com condicionais.',
    ],
    profissional: 'Escolher o modo certo economiza tempo e dinheiro no uso diário de IA.',
  },
  extra: {
    contexto:
      'Nem todo pedido precisa do modelo mais forte ou do modo mais demorado. Escolher bem **modelo e modo** economiza tempo e custo e melhora o resultado.',
    fundamentos:
      '**Compromissos**\n- **Qualidade x velocidade x custo:** modelos maiores raciocinam melhor, mas são mais lentos e caros.\n- Modelos menores: rápidos para tarefas simples (reescrever, classificar, resumir curto).\n- Modelos maiores: raciocínio complexo, código difícil, análise longa.\n\n**Modos comuns**\n- **Resposta rápida:** perguntas simples.\n- **Raciocínio estendido/"pensar":** problemas de lógica, matemática, planejamento, depuração.\n- **Pesquisa na web:** informação atual com fontes.\n- **Pesquisa profunda:** relatórios longos com vários passos (mais demorado).\n\n**Como escolher**\n1. Tarefa **simples e repetitiva** → modelo rápido.\n2. Tarefa que exige **etapas ou precisão** → modelo mais forte ou modo de raciocínio.\n3. Informação **recente** → ative busca.\n4. **Teste e compare** com o mesmo prompt.\n\n**Dica de custo:** em API, o preço depende de tokens de entrada e saída; prompts enxutos e modelo adequado reduzem custo.\n\n**Sempre:** confirme o que importa, qualquer que seja o modo.',
    casos:
      '**Caso 1 — corrigir ortografia.**\nModelo pequeno basta.\n\n**Caso 2 — depurar código difícil.**\nModelo forte com raciocínio ativado encontra a causa mais confiavelmente.\n\n**Caso 3 — notícia de hoje.**\nSem busca ativada, a resposta tende a ser desatualizada.',
  },
});
