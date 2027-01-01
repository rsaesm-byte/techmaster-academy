import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const rq3 = montar({
  id: 'requisitos.m01.a03',
  titulo: 'Escrevendo bons requisitos',
  objetivo: 'Escrever requisitos claros, verificáveis e sem ambiguidade, com critérios de aceite.',
  pre: ['requisitos.m01.a02'],
  min: 30,
  simples: {
    titulo: 'Claro, único e testável',
    texto:
      'Um bom requisito é:\n- **Claro:** uma única interpretação.\n- **Verificável:** dá para testar se foi atendido.\n- **Atômico:** uma ideia por requisito.\n- **Consistente:** não contradiz outros.\n- **Rastreável:** tem identificador e origem.\n\n**Evite** palavras vagas: *rápido, fácil, amigável, adequado, etc., flexível, moderno*. Troque por **números e condições**.\n\nModelo simples: **"O sistema deve [ação] [objeto] [condição/medida]."**\n\n**Critérios de aceite** dizem quando o requisito está pronto. Um formato popular é **Dado / Quando / Então**:\n- **Dado** que o usuário está logado,\n- **Quando** ele encerra um chamado,\n- **Então** o sistema registra a data e o horário.',
    essencial:
      'Requisito bom: claro, verificável, atômico. Troque palavras vagas por números e escreva critérios de aceite.',
    guiado:
      'Revise cada frase: 1) tem palavra vaga? 2) mistura duas ideias? 3) dá para testar? 4) tem um critério de aceite?',
    tecnico:
      'Ambiguidades comuns: **quantificadores** (alguns, vários), **pronomes** sem referência, **"e/ou"**, **listas abertas** ("etc."), **voz passiva** sem ator e **comparativos** sem base ("mais rápido"). Requisitos devem ter **identificador**, **prioridade**, **origem** e **estado**. Em projetos ágeis os critérios de aceite acompanham cada história; em projetos formais, uma **especificação de requisitos** (SRS) reúne tudo.',
  },
  analogia: {
    titulo: 'A receita e o "tempero a gosto"',
    texto:
      'Uma receita diz **200 g de farinha, 30 minutos no forno**; "tempero a gosto" dá margem a resultados diferentes. Requisito vago é "tempero a gosto": cada pessoa entrega um prato.',
    limites: 'Números demais também engessam: o ideal é medir o que importa para o negócio.',
  },
  demo: {
    titulo: 'Caçando ambiguidade',
    instrucoes: 'Execute e teste novas frases.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const vagas = ["rapido", "facil", "amigavel", "adequado", "flexivel", "etc"];\nfunction temAmbiguidade(texto) {\n  const t = texto.toLowerCase();\n  return vagas.some((p) => t.includes(p));\n}\nconsole.log(temAmbiguidade("O sistema deve ser rapido"));\nconsole.log(temAmbiguidade("O sistema deve responder em ate 2 segundos"));',
    },
  },
  tecnica: {
    titulo: 'Reescrevendo um requisito',
    texto:
      '1. Achar a palavra **vaga**.\n2. Perguntar **quanto, quando, para quem**.\n3. Trocar por **número ou condição**.\n4. Separar se tiver **duas ideias**.\n5. Escrever o **critério de aceite**.',
  },
  diagrama: {
    titulo: 'Do vago ao verificável',
    nos: [
      { forma: 'inicio', texto: 'Frase inicial: "O sistema deve ser rápido"' },
      { forma: 'decisao', texto: 'Tem palavra vaga ou não mensurável?' },
      { forma: 'passo', texto: 'Sim: perguntar quanto, quando e para quem' },
      { forma: 'fim', texto: 'Reescrever com medida e escrever o critério de aceite' },
    ],
    descricao: 'Requisito bom é o que pode virar teste.',
  },
  exemplo: {
    titulo: 'Antes e depois',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Antes:  O sistema deve gerar relatórios rapidamente.   (FICTÍCIO)\nDepois: RNF05 O sistema deve gerar o relatório mensal\n        de vendas em até 5 segundos para até 10 mil registros.\nAceite: Dado um mês com 10 mil vendas,\n        Quando o usuário pede o relatório,\n        Então ele é exibido em até 5 segundos.',
    },
    comentarios: [
      { linha: 1, texto: 'Vago: não dá para testar.' },
      { linha: 2, texto: 'Com medida e condição.' },
      { linha: 4, texto: 'Dado/Quando/Então descreve o teste.' },
    ],
  },
  explique: {
    enunciado:
      'Reescreva "o sistema deve ser rápido" como um bom requisito e explique o que mudou.',
    modelo:
      'O sistema deve exibir a tela de consulta de pedidos em até 2 segundos para até 1000 pedidos. Mudou porque a palavra vaga foi trocada por uma medida e uma condição, permitindo testar.',
    rubrica: ['Usou medida', 'Usou condição', 'Explicou a verificabilidade'],
  },
  resumo: [
    'Requisito bom: claro, verificável, atômico, consistente, rastreável.',
    'Evite palavras vagas e listas abertas.',
    'Escreva critérios de aceite.',
    'Um requisito por ideia.',
  ],
  cards: [
    ['Modelo de frase?', 'O sistema deve [ação] [objeto] [medida].'],
    ['Dado/Quando/Então?', 'Formato de critério de aceite.'],
    ['Palavras vagas?', 'Rápido, fácil, adequado, etc.'],
    ['Atômico?', 'Uma ideia só.'],
  ],
  conexoes: {
    disciplinas: [
      'Testes: critérios viram casos de teste.',
      'Português técnico: precisão na escrita.',
      'Contratos: requisitos vagos geram disputas.',
    ],
    profissional: 'Requisitos bem escritos reduzem discussões entre a área de negócio e a de TI.',
  },
  diag: mc(
    'Qual requisito é mais verificável?',
    'O sistema deve gerar o relatório em até 5 segundos para 10 mil registros',
    [
      ['O sistema deve gerar relatórios rapidamente', '"Rapidamente" não é mensurável.'],
      ['O sistema deve ser moderno e agradável', 'Subjetivo, não se testa.'],
    ],
    'Números e condições claras permitem testar.',
    0,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const vagas = ["rapido", "facil"];\nconst t = "deve ser facil de usar";\nconsole.log(vagas.some((p) => t.includes(p)));',
      ['true'],
      'A frase contém "facil".',
      [{ resposta: 'false', feedback: 'A palavra "facil" aparece na frase.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual frase mistura duas ideias e deveria ser separada?',
      'O sistema deve cadastrar clientes e enviar e-mail de boas-vindas',
      [
        ['O sistema deve cadastrar clientes com CPF válido', 'É uma ideia só.'],
        ['O sistema deve exibir o total do pedido', 'Também é uma ideia só.'],
      ],
      'Um requisito por ideia facilita testes.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual termo deve ser evitado em um requisito?',
      '"etc.", por deixar a lista aberta',
      [
        ['Uma medida em segundos', 'Medidas ajudam.'],
        ['Um identificador como RF12', 'Identificadores ajudam.'],
      ],
      'Listas abertas geram dúvidas.',
      2,
    ),
    mc(
      'O que descreve um critério de aceite?',
      'Quando o requisito pode ser considerado atendido',
      [
        ['Quem pagou pelo requisito', 'Isso é origem.'],
        ['Quanto tempo a equipe levará', 'Isso é estimativa.'],
      ],
      'Serve de base para o teste.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva temAmbiguidade(texto). Devolva true se o texto (em minúsculas) contiver "rapido", "facil", "amigavel", "adequado", "flexivel" ou "etc"; senão, false.',
    'function temAmbiguidade(texto) {\n  // seu código aqui\n}',
    'function temAmbiguidade(texto) {\n  const vagas = ["rapido", "facil", "amigavel", "adequado", "flexivel", "etc"];\n  const t = texto.toLowerCase();\n  return vagas.some((p) => t.includes(p));\n}',
    'temAmbiguidade',
    [
      { argumentos: ['O sistema deve ser RAPIDO'], esperado: true },
      { argumentos: ['Resposta em ate 2 segundos'], esperado: false },
      { argumentos: ['Relatorios, graficos etc'], esperado: true },
      { argumentos: [''], esperado: false },
    ],
    ['Converta o texto para minúsculas.', 'Use some e includes.'],
    'Detectores simples ajudam revisões em lote.',
  ),
  rec: [
    associar(
      'Associe o problema ao exemplo.',
      [
        ['Palavra vaga', 'Fácil de usar'],
        ['Lista aberta', 'Relatórios, gráficos etc.'],
        ['Duas ideias', 'Cadastrar e enviar e-mail'],
        ['Bom critério', 'Dado, Quando, Então'],
      ],
      'Reconhecer problemas ajuda a corrigi-los.',
    ),
    ordenar(
      'Ordene a melhoria de um requisito.',
      [
        'Achar a palavra vaga',
        'Perguntar quanto e para quem',
        'Reescrever com medida',
        'Escrever o critério de aceite',
      ],
      'Do vago ao verificável.',
    ),
  ],
});
