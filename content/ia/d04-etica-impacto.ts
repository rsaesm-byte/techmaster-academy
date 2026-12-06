import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ia19 = montar({
  id: 'ia.m04.a04',
  titulo: 'Ética, viés, direitos autorais e impacto no trabalho',
  objetivo:
    'Reconhecer riscos éticos da IA, medir desigualdade entre grupos e discutir direitos autorais e mudanças no trabalho.',
  pre: ['ia.m04.a03'],
  min: 30,
  diag: mc(
    'Um modelo de seleção aprova 80% de um grupo e 40% de outro. O que isso sugere?',
    'Possível viés, que merece investigação dos dados e do processo',
    [
      [
        'O modelo está certo, pois todo resultado de modelo é neutro',
        'Modelos refletem dados e escolhas humanas.',
      ],
      [
        'Os grupos diferem por natureza e a diferença dispensa análise',
        'Essa conclusão precipitada ignora causas possíveis.',
      ],
    ],
    'Disparidades pedem investigação, não explicações automáticas.',
    0,
  ),
  simples: {
    titulo: 'Poder com responsabilidade',
    texto:
      'A IA aprende com dados criados por pessoas e carrega seus **vieses**. Pontos de atenção:\n\n- **Viés e justiça:** compare resultados entre grupos; dados desbalanceados e proxies (como CEP) geram discriminação.\n- **Transparência e explicabilidade:** as pessoas afetadas devem entender e poder **contestar** decisões importantes.\n- **Alucinação e desinformação:** conteúdo falso convincente, inclusive imagens e vozes sintéticas (**deepfakes**).\n- **Direitos autorais:** o treino com obras protegidas e o uso do conteúdo gerado são temas em discussão; siga as **regras da instituição** e **cite** as fontes. O cenário legal está evoluindo.\n- **Impacto no trabalho:** muitas tarefas mudam; novas funções surgem. **Requalificação** e uso responsável pesam mais que medo.\n- **Meio ambiente:** treinar e rodar modelos consome energia.\n\n**Princípio prático:** a IA **apoia**; decisões de alto impacto têm **responsável humano**.',
    essencial:
      'IA herda vieses dos dados. Meça diferenças entre grupos, exija transparência, cite fontes e mantenha responsável humano.',
    guiado:
      'Perguntas éticas:\n1. Quem pode ser prejudicado?\n2. Como medir diferenças entre grupos?\n3. Alguém pode contestar?\n4. Há responsável humano?',
    tecnico:
      'Uma métrica simples é a **razão de impacto desproporcional**: a taxa de aprovação de um grupo dividida pela do outro. Valores muito distantes de 1 pedem análise (regras como "4/5" são só referência). **Equilíbrio entre métricas de justiça** é complexo, e auditorias exigem dados adequados. Em regulação, o **PL 2338/2023** propõe regras para IA no Brasil, e a **UE** adotou o AI Act; verifique o estágio atual. Direitos autorais variam por país e caso.',
  },
  analogia: {
    titulo: 'Espelho do mundo',
    texto:
      'Um espelho mostra o que está na frente dele. Se os dados refletem desigualdades, o modelo as reproduz, às vezes com mais força. Para melhorar a imagem, é preciso mudar o que está na frente.',
    limites: 'O espelho não decide nada; o modelo pode decidir, por isso o cuidado é maior.',
  },
  demo: {
    titulo: 'Razão entre taxas de aprovação',
    instrucoes: 'Execute: o código compara as taxas de aprovação de dois grupos.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function razao(aprA, totA, aprB, totB) {\n  return Math.round(((aprA / totA) / (aprB / totB)) * 100) / 100;\n}\nconsole.log(razao(8, 10, 4, 10));\nconsole.log(razao(3, 10, 6, 10));',
    },
  },
  tecnica: {
    titulo: 'Boas práticas',
    texto:
      '- Medir resultados por grupo.\n- Documentar dados e limites do modelo.\n- Canal para contestação.\n- Responsável humano em decisões de alto impacto.\n- Citar fontes e declarar o uso de IA quando exigido.',
  },
  diagrama: {
    titulo: 'Ciclo de uso responsável',
    nos: [
      { forma: 'inicio', texto: 'Mapear quem é afetado' },
      { forma: 'passo', texto: 'Medir resultados por grupo' },
      { forma: 'passo', texto: 'Corrigir dados ou processo' },
      { forma: 'fim', texto: 'Documentar e revisar sempre' },
    ],
    descricao: 'Ética é processo contínuo.',
  },
  exemplo: {
    titulo: 'Auditoria simples',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Grupo A: 8 de 10 aprovados (80%)\nGrupo B: 4 de 10 aprovados (40%)\nRazão A/B = 2,0 -> investigar dados e critérios.',
    },
    comentarios: [
      { linha: 1, texto: 'Taxa do grupo A.' },
      { linha: 2, texto: 'Taxa do grupo B.' },
      { linha: 3, texto: 'Razão longe de 1: investigar.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log((8 / 10) / (4 / 10));',
      ['2'],
      '0,8 dividido por 0,4 dá 2.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Quem deve poder contestar uma decisão automatizada importante?',
      'A pessoa afetada, com acesso a uma revisão por um humano',
      [
        [
          'Ninguém, pois o sistema é objetivo e infalível por definição',
          'Sistemas erram e herdam vieses.',
        ],
        [
          'Somente o fornecedor do sistema, em seu próprio interesse',
          'A pessoa afetada deve ter voz.',
        ],
      ],
      'Transparência e contestação são essenciais.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log(Math.round((3 / 6) * 100) / 100);',
      ['0.5'],
      '3/6 = 0,5.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é uma atitude responsável sobre direitos autorais com IA?',
      'Seguir as regras da instituição, citar fontes e conferir a licença',
      [
        [
          'Copiar o conteúdo gerado sem citar nada, por ser "original"',
          'Isso pode violar regras e direitos.',
        ],
        [
          'Evitar toda e qualquer discussão, pois o tema está resolvido',
          'O tema está em evolução.',
        ],
      ],
      'Cite, confira e acompanhe a regulação.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva razaoDeImpacto(aprA, totA, aprB, totB): devolva (aprA/totA) dividido por (aprB/totB), arredondado para 2 casas decimais.',
    'function razaoDeImpacto(aprA, totA, aprB, totB) {\n  // seu código aqui\n}',
    'function razaoDeImpacto(aprA, totA, aprB, totB) {\n  return Math.round(((aprA / totA) / (aprB / totB)) * 100) / 100;\n}',
    'razaoDeImpacto',
    [
      { argumentos: [8, 10, 4, 10], esperado: 2 },
      { argumentos: [1, 2, 1, 2], esperado: 1 },
      { argumentos: [3, 10, 6, 10], esperado: 0.5 },
    ],
    ['Calcule cada taxa primeiro.', 'Math.round(x * 100) / 100 arredonda a 2 casas.'],
    'Medir é o primeiro passo para corrigir.',
  ),
  rec: [
    associar(
      'Associe o risco à medida.',
      [
        ['Viés nos dados', 'Medir resultados por grupo'],
        ['Decisão opaca', 'Explicabilidade e contestação'],
        ['Alucinação', 'Conferir fontes'],
        ['Uso de obras protegidas', 'Seguir regras e citar fontes'],
      ],
      'Riscos e medidas.',
    ),
    completar(
      'Complete: decisões de alto impacto precisam de responsável ___.',
      'Decisões de alto impacto precisam de um responsável ___.',
      [{ aceitas: ['humano'], feedback: 'A IA apoia; pessoas respondem.' }],
      'Responsabilidade não é delegável ao modelo.',
    ),
  ],
  explique: {
    enunciado: 'Explique como verificar se um modelo trata dois grupos de forma desigual.',
    modelo:
      'Calculo a taxa de aprovação de cada grupo e a razão entre elas. Se estiver muito distante de 1, investigo os dados e os critérios, documento e mantenho um canal para contestação e um responsável humano.',
    rubrica: [
      'Comparou taxas por grupo',
      'Citou investigação dos dados ou critérios',
      'Citou contestação ou responsável humano',
    ],
  },
  resumo: [
    'IA herda vieses dos dados.',
    'Meça resultados por grupo.',
    'Exija transparência e contestação.',
    'Direitos autorais e regulação estão em evolução.',
  ],
  cards: [
    ['Como medir viés simples?', 'Razão entre taxas por grupo.'],
    ['O que é deepfake?', 'Mídia sintética enganosa.'],
    ['Quem decide em alto impacto?', 'Responsável humano.'],
    ['Regulação?', 'Em evolução: verifique o estágio.'],
  ],
  conexoes: {
    disciplinas: [
      'Inteligência Artificial: avaliação de modelos e dados (módulo 1).',
      'UX/UI Design: acessibilidade e inclusão.',
      'Engenharia de Software: documentação e auditoria.',
    ],
    profissional: 'Profissionais que entendem riscos éticos são essenciais para adoção de IA.',
  },
  extra: {
    contexto:
      'IA afeta pessoas reais: pode discriminar, desinformar, substituir tarefas e levantar dúvidas sobre autoria. Um profissional bom **conhece e gerencia esses impactos**.',
    fundamentos:
      '**Viés e justiça:** modelos refletem os dados e a sociedade que os produziu; podem prejudicar grupos (seleção de candidatos, crédito, reconhecimento facial).\n- Mitigar: dados representativos, **testar por grupos**, revisão humana, transparência.\n\n**Transparência e explicabilidade:** as pessoas afetadas devem saber que há IA e, quando possível, **por que** a decisão foi tomada.\n\n**Direitos autorais:** modelos são treinados com muito conteúdo; há disputas legais. Cuidado ao reproduzir obras, estilos e marcas; verifique políticas e licenças.\n\n**Desinformação e deepfakes:** conteúdo falso convincente. Verifique a origem, desconfie de imagens/áudios fortes demais.\n\n**Trabalho:** automatização muda funções; trabalhar **com** IA e aprender continuamente protege a carreira.\n\n**Meio ambiente:** treino e uso consomem energia e água.\n\n**Responsabilidade:** quem usa a IA responde pelo resultado; **humano no circuito** em decisões que afetam pessoas.\n\n**Princípios de uso responsável:** benefício, justiça, transparência, privacidade, segurança, responsabilização, supervisão humana.\n\n**Perguntas antes de adotar:** quem pode ser prejudicado? como detectamos erros? quem responde?',
    casos:
      '**Caso 1 — triagem de currículos.**\nTreinado com histórico enviesado, o modelo repete o viés. Teste resultados por grupo.\n\n**Caso 2 — conteúdo gerado.**\nPublicar texto da IA sem revisar e com trecho parecido a uma obra existente gera risco.\n\n**Caso 3 — deepfake.**\nÁudio "do chefe" pedindo transferência: confirme por outro canal.',
  },
});
