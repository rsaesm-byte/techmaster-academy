import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const ct1 = montar({
  id: 'ctfl.m01.a01',
  titulo: 'Fundamentos do teste: objetivos, erro, defeito, falha e os 7 princípios',
  objetivo:
    'Explicar os objetivos do teste, diferenciar teste de depuração, erro, defeito e falha, e aplicar os sete princípios em situações da prova do CTFL.',
  pre: ['testes.m01.a01'],
  min: 40,
  simples: {
    titulo: 'O teste reduz risco e dá informação, mas não dá garantia',
    texto:
      'Na prova, o **teste** é um conjunto de atividades para **descobrir defeitos** e **avaliar a qualidade** de um produto. Seus objetivos típicos: **evitar defeitos**, **verificar requisitos**, **validar** se atende às necessidades, **criar confiança**, **reduzir riscos** e **fornecer informação** para decisões.\n\n**Teste x depuração:** testar **revela falhas**; **depurar** é achar e corrigir a **causa** (o defeito). São atividades diferentes e de papéis diferentes.\n\n**Erro, defeito, falha:** uma pessoa comete um **erro**; ele gera um **defeito** (bug) em um artefato (requisito, código); ao executar, o defeito pode causar uma **falha**. Investigar a origem é a **análise de causa-raiz**.\n\n**Os 7 princípios:**\n1. O teste mostra **presença** de defeitos, não ausência.\n2. Teste **exaustivo** é impossível.\n3. Teste **antecipado** economiza tempo e dinheiro.\n4. Defeitos **se agrupam**.\n5. Testes **se desgastam** (paradoxo do pesticida): precisam ser revisados.\n6. Teste **depende do contexto**.\n7. **Falácia da ausência de defeitos**: sem defeitos conhecidos não significa sistema útil.',
    essencial:
      'Erro leva a defeito, que pode causar falha. Teste encontra falhas; depuração corrige o defeito. Memorize os 7 princípios.',
    guiado:
      'Para cada questão de princípio: 1) identifique o cenário (poucos defeitos, testes repetidos, módulo problemático, sistema diferente) 2) associe ao princípio 3) descarte opções com "garante", "prova" e "sempre".',
    tecnico:
      'O CTFL 4.0 também distingue **garantia da qualidade (QA)**, voltada a **processos** e prevenção, de **controle da qualidade**, voltado a produtos. O teste é uma forma de **controle de qualidade** que contribui para a QA. Em questões sobre "por que testar", lembre que o teste **contribui** para o sucesso, mas **não o garante**. Palavras absolutas como "garante", "elimina" e "prova" quase sempre indicam alternativa errada.',
  },
  analogia: {
    titulo: 'O pedido trocado no restaurante',
    texto:
      'O cliente pediu sem cebola, o garçom anotou **errado** (erro). A comanda ficou com o item incorreto (defeito). O prato chegou com cebola (falha). Conferir a comanda antes de ir à cozinha é testar cedo; achar quem errou e corrigir a comanda é depurar.',
    limites:
      'Em software, o erro pode estar em um requisito ou em uma decisão de projeto, não apenas no código, e o defeito pode nunca virar falha se aquele trecho não for executado.',
  },
  demo: {
    titulo: 'Achando concentração de defeitos',
    instrucoes:
      'Execute, altere os números e veja qual módulo concentra os defeitos (princípio 4).',
    simulacao: {
      tipo: 'js',
      codigo:
        'const modulos = [\n  { nome: "Login", defeitos: 3 },\n  { nome: "Pedidos", defeitos: 21 },\n  { nome: "Relatorios", defeitos: 4 },\n  { nome: "Cadastro", defeitos: 2 },\n];\nconst total = modulos.reduce((s, m) => s + m.defeitos, 0);\nfor (const m of modulos) {\n  console.log(m.nome + ": " + Math.round((m.defeitos / total) * 100) + "%");\n}',
    },
  },
  tecnica: {
    titulo: 'Como resolver questões de princípios',
    texto:
      '1. Leia o **cenário** e marque a pista (poucos módulos com muitos defeitos, testes iguais há meses, sistema sem falhas mas ruim de usar).\n2. Ligue a pista ao **princípio** correspondente.\n3. Descarte alternativas com **absolutos**.\n4. Confira se a opção escolhida não confunde **teste** com **depuração** nem **QA** com **teste**.',
  },
  diagrama: {
    titulo: 'Da causa à falha',
    nos: [
      { forma: 'inicio', texto: 'Uma pessoa comete um erro' },
      { forma: 'passo', texto: 'O erro cria um defeito em um artefato' },
      { forma: 'decisao', texto: 'O defeito é executado em condições que o ativam?' },
      { forma: 'fim', texto: 'Sim: ocorre a falha que o usuário percebe' },
    ],
    descricao: 'Análise de causa-raiz percorre o caminho inverso.',
  },
  exemplo: {
    titulo: 'Classificando um relato (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Relato: o relatório mostra total errado (FICTÍCIO).\nFalha: total exibido R$ 90, esperado R$ 100.\nDefeito: a função de soma ignora o último item.\nErro: o programador usou "<" em vez de "<=".\nCausa-raiz: falta de revisão e de teste de limite.',
    },
    comentarios: [
      { linha: 2, texto: 'O que o usuário percebeu.' },
      { linha: 3, texto: 'Onde está o problema no código.' },
      { linha: 4, texto: 'A ação humana que o originou.' },
      { linha: 5, texto: 'Por que o problema passou despercebido.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre erro, defeito e falha com um exemplo.',
    modelo:
      'Erro é a ação humana equivocada (programador usa "<" no lugar de "<="). Defeito é o problema no código ou requisito criado por esse erro (a soma ignora o último item). Falha é o comportamento incorreto quando o defeito é executado (o relatório mostra total menor).',
    rubrica: [
      'Definiu erro como ação humana',
      'Definiu defeito como problema no artefato',
      'Definiu falha como comportamento observado',
      'Deu um exemplo coerente',
    ],
  },
  resumo: [
    'Objetivos: achar defeitos, avaliar qualidade, reduzir risco, dar confiança e informação.',
    'Teste revela falhas; depuração corrige defeitos.',
    'Erro, defeito, falha e causa-raiz.',
    'Sete princípios: presença, exaustivo, antecipado, agrupamento, pesticida, contexto, falácia.',
  ],
  cards: [
    [
      'Erro x defeito x falha?',
      'Ação humana; problema no artefato; comportamento incorreto visto.',
    ],
    ['Princípio 5?', 'Paradoxo do pesticida: testes se desgastam.'],
    ['Princípio 7?', 'Falácia da ausência de defeitos.'],
    ['Teste x depuração?', 'Teste revela falhas; depuração corrige a causa.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: qualidade e ciclo de vida.',
      'Testes de Software: casos e técnicas.',
      'Lógica: condições e limites.',
    ],
    profissional:
      'A vaga cita o CTFL: dominar vocabulário e princípios é a base para as perguntas K1 e K2 do capítulo 1 (8 questões).',
  },
  diag: mc(
    'Qual afirmação sobre os sete princípios do teste está correta?',
    'O teste mostra a presença de defeitos, mas não prova que não existem defeitos',
    [
      [
        'Com tempo suficiente, o teste exaustivo é viável em sistemas pequenos e grandes',
        'Teste exaustivo é impraticável, salvo casos triviais.',
      ],
      [
        'Se nenhum defeito for encontrado, o sistema está correto e atende ao usuário',
        'Falácia da ausência de defeitos: também é preciso atender às necessidades.',
      ],
    ],
    'É o primeiro princípio.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const defeitos = [3, 21, 4, 2];\nconst total = defeitos.reduce((a, b) => a + b, 0);\nconsole.log(Math.round((21 / total) * 100));',
      ['70'],
      '21 de 30 defeitos é 70%.',
      [{ resposta: '21', feedback: 'É a quantidade, não o percentual.' }],
      [],
      'javascript',
    ),
    mc(
      'Uma equipe executa há um ano os mesmos testes e já não acha defeitos novos. Qual princípio explica o risco?',
      'Os testes se desgastam (paradoxo do pesticida): é preciso revisá-los e criar novos',
      [
        [
          'O teste exaustivo é impossível e por isso nenhum teste serve',
          'Não é o princípio em questão.',
        ],
        [
          'Defeitos se agrupam, então basta testar um módulo',
          'Agrupamento trata da concentração, não de repetição dos mesmos testes.',
        ],
      ],
      'Testes iguais perdem eficácia.',
      1,
    ),
  ],
  indep: [
    mc(
      'Qual é a diferença entre teste e depuração?',
      'Teste revela falhas; depuração encontra e corrige a causa',
      [
        ['Teste corrige defeitos; depuração apenas executa casos', 'Está invertido.'],
        ['São sinônimos e o mesmo papel faz as duas', 'Têm objetivos e responsáveis diferentes.'],
      ],
      'Testar mostra o sintoma, depurar trata a causa.',
      2,
    ),
    mc(
      'O sistema passou em todos os testes, mas os usuários não conseguem cumprir sua tarefa. Qual princípio se aplica?',
      'Falácia da ausência de defeitos',
      [
        ['Teste antecipado economiza dinheiro', 'Não tem relação com a utilidade do produto.'],
        ['Teste depende do contexto', 'O foco é que ausência de defeitos não garante utilidade.'],
      ],
      'Sem defeitos conhecidos não significa sistema útil.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva moduloMaisDefeituoso(modulos). Cada item é { nome, defeitos }. Devolva o nome do módulo com mais defeitos.',
    'function moduloMaisDefeituoso(modulos) {\n  // seu código aqui\n}',
    'function moduloMaisDefeituoso(modulos) {\n  let melhor = modulos[0];\n  for (const m of modulos) {\n    if (m.defeitos > melhor.defeitos) melhor = m;\n  }\n  return melhor.nome;\n}',
    'moduloMaisDefeituoso',
    [
      {
        argumentos: [
          [
            { nome: 'A', defeitos: 3 },
            { nome: 'B', defeitos: 9 },
          ],
        ],
        esperado: 'B',
      },
      { argumentos: [[{ nome: 'X', defeitos: 5 }]], esperado: 'X' },
      {
        argumentos: [
          [
            { nome: 'P', defeitos: 1 },
            { nome: 'Q', defeitos: 7 },
            { nome: 'R', defeitos: 2 },
          ],
        ],
        esperado: 'Q',
      },
    ],
    ['Guarde o melhor item visto até agora.', 'Compare defeitos e devolva o nome.'],
    'É o princípio do agrupamento de defeitos na prática.',
  ),
  rec: [
    associar(
      'Associe o princípio ao cenário.',
      [
        ['Agrupamento de defeitos', 'A maioria dos defeitos está em um único módulo'],
        ['Paradoxo do pesticida', 'Os mesmos testes deixam de achar defeitos novos'],
        ['Teste antecipado', 'Revisar requisitos antes de programar'],
        ['Falácia da ausência de defeitos', 'Zero defeitos, mas o produto não atende ao usuário'],
      ],
      'Cada princípio tem um cenário típico.',
    ),
    ordenar(
      'Ordene a cadeia de um problema.',
      [
        'Pessoa comete um erro',
        'Defeito surge no artefato',
        'Defeito é executado',
        'Falha é percebida',
      ],
      'Erro, defeito, execução e falha.',
    ),
  ],
});
