import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const dv2 = montar({
  id: 'devops.m01.a02',
  titulo: 'Integração contínua (CI)',
  objetivo:
    'Entender o que é integração contínua, montar um pipeline com etapas e saber por que ele deve falhar cedo.',
  pre: ['devops.m01.a01'],
  min: 30,
  simples: {
    titulo: 'Juntar cedo, testar sempre',
    texto:
      '**Integração contínua (CI)** é a prática de **juntar o código de todas as pessoas várias vezes ao dia** e verificar automaticamente se tudo continua funcionando.\n\nA cada mudança enviada ao repositório, um **pipeline** executa etapas em ordem:\n- **Obter** o código.\n- **Construir** (build) o sistema.\n- **Testar** (unitários e, depois, de integração).\n- **Analisar** qualidade e segurança.\n- **Gerar** o pacote (artefato).\n\nSe uma etapa **falha**, o pipeline **para** e avisa quem enviou a mudança. Quanto mais cedo o erro aparece, mais barato é corrigir.',
    essencial: 'CI = juntar cedo + pipeline automático que constrói e testa. Falhou? Pare e avise.',
    guiado:
      'Boas práticas: 1) mudanças pequenas; 2) build sempre verde; 3) testes rápidos primeiro; 4) corrigir o build quebrado antes de qualquer outra coisa.',
    tecnico:
      'Um pipeline é **código versionado** (por exemplo, um arquivo de configuração no repositório), o que o torna revisável e reproduzível. Conceitos importantes: **gatilho** (push, pull request, horário), **agente/executor** que roda as etapas, **cache** de dependências, **artefato** versionado, **paralelismo** de etapas independentes e **portões de qualidade** (cobertura mínima, análise estática). Estratégias de ramificação como **trunk-based development** favorecem integrações frequentes e curtas.',
  },
  analogia: {
    titulo: 'A linha de montagem com inspeção',
    texto:
      'Numa fábrica, cada peça passa por postos de inspeção. Se a peça sai errada no primeiro posto, a esteira **para** e o problema é corrigido ali, em vez de aparecer só no produto final. O pipeline é a esteira do software.',
    limites:
      'Diferente da fábrica, o pipeline pode rodar em paralelo e recomeçar do zero em minutos.',
  },
  demo: {
    titulo: 'Um pipeline que para na primeira falha',
    instrucoes: 'Execute e troque um "ok" para false.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const etapas = [\n  { nome: "obter codigo", ok: true },\n  { nome: "construir", ok: true },\n  { nome: "testes unitarios", ok: false },\n  { nome: "gerar pacote", ok: true },\n];\nlet falhou = null;\nfor (const e of etapas) {\n  if (!e.ok) { falhou = e.nome; break; }\n  console.log("OK: " + e.nome);\n}\nconsole.log(falhou ? "PAROU em: " + falhou : "Pipeline verde");',
    },
  },
  tecnica: {
    titulo: 'Montando o primeiro pipeline',
    texto:
      '1. Defina o **gatilho** (a cada envio de código).\n2. Adicione **construir**.\n3. Adicione **testes rápidos**.\n4. Adicione **análise** de qualidade.\n5. Publique o **artefato** só se tudo passar.\n6. Configure o **aviso** a quem enviou a mudança.',
  },
  diagrama: {
    titulo: 'Pipeline de CI',
    nos: [
      { forma: 'inicio', texto: 'Pessoa envia uma mudança' },
      { forma: 'passo', texto: 'Construir o sistema' },
      { forma: 'decisao', texto: 'Os testes passaram?' },
      { forma: 'fim', texto: 'Sim: gerar artefato. Não: parar e avisar' },
    ],
    descricao: 'Falhar cedo e avisar rápido é o valor do CI.',
  },
  exemplo: {
    titulo: 'Descrição de pipeline (conceitual)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Pipeline: loja-virtual (FICTÍCIO)\nGatilho: a cada envio de código\n1. obter-codigo\n2. construir\n3. testes-unitarios  (se falhar: parar e avisar)\n4. analise-de-qualidade\n5. gerar-pacote  (somente se 1 a 4 passaram)',
    },
    comentarios: [
      { linha: 2, texto: 'O gatilho dispara o pipeline sozinho.' },
      { linha: 5, texto: 'Falha aqui interrompe o restante.' },
      { linha: 7, texto: 'O pacote só nasce de um build verde.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que a integração contínua reduz o custo de corrigir erros.',
    modelo:
      'Porque cada mudança é construída e testada logo depois de enviada. O erro aparece com poucas alterações em jogo, quando a causa é fácil de achar, em vez de surgir semanas depois misturado com muitas outras mudanças.',
    rubrica: ['Citou feedback rápido', 'Citou mudanças pequenas', 'Relacionou custo e tempo'],
  },
  resumo: [
    'CI junta e testa o código várias vezes ao dia.',
    'O pipeline roda etapas em ordem e para ao falhar.',
    'Build verde é prioridade da equipe.',
    'Pipeline é código versionado.',
  ],
  cards: [
    ['CI?', 'Integração contínua: construir e testar a cada mudança.'],
    ['Pipeline?', 'Sequência automática de etapas.'],
    ['Artefato?', 'Pacote versionado produzido pelo build.'],
    ['Trunk-based?', 'Integrar em um ramo principal com mudanças curtas.'],
  ],
  conexoes: {
    disciplinas: [
      'GitHub: pull requests e Actions como exemplo de CI.',
      'Testes: a base do pipeline são os testes automáticos.',
      'Engenharia de Software: qualidade contínua.',
    ],
    profissional:
      'Azure DevOps, GitHub Actions e Jenkins são ferramentas comuns de CI nas empresas.',
  },
  diag: mc(
    'O que a integração contínua faz a cada mudança enviada?',
    'Constrói o sistema e roda os testes automaticamente',
    [
      ['Implanta a mudança direto na produção sem testes', 'Isso não é integração contínua.'],
      ['Apaga as versões anteriores do código', 'O histórico é preservado.'],
    ],
    'CI verifica cada mudança assim que ela chega.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const e = [true, false, true];\nconst i = e.findIndex((x) => !x);\nconsole.log(i);',
      ['1'],
      'A primeira falha está na posição 1.',
      [{ resposta: '0', feedback: 'A posição 0 é true.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que colocar testes rápidos antes dos lentos?',
      'Para descobrir erros simples logo, gastando menos tempo',
      [
        ['Porque testes lentos não são importantes', 'Eles são importantes, só vêm depois.'],
        [
          'Porque a ordem não muda nada no tempo de resposta',
          'A ordem muda o tempo até o primeiro aviso.',
        ],
      ],
      'Feedback rápido é o objetivo.',
      1,
    ),
  ],
  indep: [
    mc(
      'O que significa "build quebrado"?',
      'A construção ou os testes falharam e a mudança não pode seguir',
      [
        ['O servidor de produção está desligado', 'Isso é um incidente, não um build.'],
        ['O código foi apagado do repositório', 'O código continua lá.'],
      ],
      'Corrigir o build é prioridade.',
      2,
    ),
    mc(
      'Por que o pipeline deve ser versionado junto do código?',
      'Para ser revisado e reproduzido como qualquer outro arquivo',
      [
        ['Para que ninguém precise conhecê-lo', 'Ele deve ser conhecido pela equipe.'],
        ['Para impedir que ele seja alterado', 'Mudanças são feitas por revisão.'],
      ],
      'Pipeline como código.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva primeiraFalha(etapas). Receba uma lista de objetos com nome e ok e devolva o nome da primeira etapa com ok igual a false. Se todas passaram, devolva "nenhuma".',
    'function primeiraFalha(etapas) {\n  // seu código aqui\n}',
    'function primeiraFalha(etapas) {\n  const falha = etapas.find((e) => !e.ok);\n  return falha ? falha.nome : "nenhuma";\n}',
    'primeiraFalha',
    [
      {
        argumentos: [
          [
            { nome: 'build', ok: true },
            { nome: 'testes', ok: false },
            { nome: 'pacote', ok: false },
          ],
        ],
        esperado: 'testes',
      },
      { argumentos: [[{ nome: 'build', ok: true }]], esperado: 'nenhuma' },
      { argumentos: [[]], esperado: 'nenhuma' },
      { argumentos: [[{ nome: 'build', ok: false }]], esperado: 'build' },
    ],
    ['Use find para achar o primeiro com ok falso.', 'Trate o caso em que find devolve undefined.'],
    'Pipelines param na primeira falha e apontam a etapa.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Gatilho', 'O que inicia o pipeline'],
        ['Artefato', 'Pacote gerado pelo build'],
        ['Build verde', 'Todas as etapas passaram'],
        ['Portão de qualidade', 'Regra mínima para avançar'],
      ],
      'Vocabulário básico de pipelines.',
    ),
    ordenar(
      'Ordene as etapas típicas de um pipeline de CI.',
      ['Obter o código', 'Construir', 'Rodar os testes', 'Gerar o artefato'],
      'O artefato só existe depois do build e dos testes.',
    ),
  ],
});
