import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const sd2 = montar({
  id: 'sociedade.m01.a02',
  titulo: 'Desenvolvimento sustentável, ODS e ESG',
  objetivo:
    'Explicar o tripé da sustentabilidade, a Agenda 2030 com os ODS e o significado de ESG nas empresas.',
  pre: ['sociedade.m01.a01'],
  min: 30,
  simples: {
    titulo: 'Atender o presente sem comprometer o futuro',
    texto:
      '**Desenvolvimento sustentável** é atender às necessidades de hoje **sem comprometer** as gerações futuras. Costuma ser descrito por um **tripé**: **ambiental** (recursos naturais), **social** (pessoas e direitos) e **econômico** (viabilidade financeira).\n\nA ONU reuniu metas globais na **Agenda 2030**, com **17 Objetivos de Desenvolvimento Sustentável (ODS)**, como educação de qualidade, energia limpa, redução das desigualdades e ação contra a mudança do clima.\n\nNas empresas, a sigla **ESG** (ambiental, social e governança) mede como o negócio cuida desses três pontos.',
    essencial:
      'Sustentabilidade = ambiental + social + econômico. A ONU tem 17 ODS; ESG aplica a ideia às empresas.',
    guiado:
      'Para avaliar uma iniciativa: 1) qual dimensão ela afeta? 2) qual ODS ela apoia? 3) como medir o resultado? 4) há efeito negativo em outra dimensão?',
    tecnico:
      'Os ODS formam uma agenda **integrada**: avanços em um podem afetar outros. **Greenwashing** é divulgar práticas sustentáveis que não existem ou são exageradas. Bons programas definem **metas mensuráveis**, **indicadores** e **prestação de contas** (relatórios). A **governança** do ESG trata de transparência, ética, combate à corrupção e gestão de riscos. Em TI, a sustentabilidade aparece em **consumo de energia**, **descarte de equipamentos**, **inclusão** e **uso responsável de dados**.',
  },
  analogia: {
    titulo: 'O banco de três pés',
    texto:
      'Um banquinho de três pés só fica em pé se os três estiverem firmes. Sem a parte ambiental, o negócio esgota seus recursos; sem a social, perde a confiança das pessoas; sem a econômica, não se sustenta no tempo.',
    limites:
      'Na prática os pés nem sempre têm o mesmo tamanho, e decisões exigem equilíbrio entre eles.',
  },
  demo: {
    titulo: 'Classificando iniciativas',
    instrucoes: 'Execute e inclua novas iniciativas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const iniciativas = [\n  { nome: "Reciclar equipamentos", dimensao: "ambiental" },\n  { nome: "Curso gratuito de informatica", dimensao: "social" },\n  { nome: "Reduzir custo de energia", dimensao: "economica" },\n  { nome: "Plantar arvores", dimensao: "ambiental" },\n];\nconst contagem = {};\nfor (const i of iniciativas) {\n  contagem[i.dimensao] = (contagem[i.dimensao] || 0) + 1;\n}\nconsole.log(JSON.stringify(contagem));',
    },
  },
  tecnica: {
    titulo: 'Ligando uma ideia aos ODS',
    texto:
      '1. Descreva a **ideia** em uma frase.\n2. Identifique a **dimensão** principal.\n3. Escolha o **ODS** mais relacionado.\n4. Defina um **indicador** mensurável.\n5. Verifique **efeitos colaterais** em outras dimensões.',
  },
  diagrama: {
    titulo: 'Da ideia à meta',
    nos: [
      { forma: 'inicio', texto: 'Ideia de iniciativa sustentável' },
      { forma: 'passo', texto: 'Escolher dimensão e ODS' },
      { forma: 'passo', texto: 'Definir meta e indicador' },
      { forma: 'fim', texto: 'Medir, relatar e melhorar' },
    ],
    descricao: 'Sem indicador, a iniciativa vira promessa.',
  },
  exemplo: {
    titulo: 'Ficha de iniciativa (fictícia)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Iniciativa: programa de reciclagem de equipamentos (FICTÍCIO)\nDimensão: ambiental\nODS relacionado: consumo e produção responsáveis\nIndicador: % de equipamentos encaminhados à reciclagem\nMeta: 80% em 12 meses\nRisco: custo de transporte (dimensão econômica)',
    },
    comentarios: [
      { linha: 2, texto: 'Classifica no tripé.' },
      { linha: 4, texto: 'Indicador mensurável.' },
      { linha: 6, texto: 'Efeito em outra dimensão.' },
    ],
  },
  explique: {
    enunciado:
      'Explique o tripé da sustentabilidade e por que as três dimensões precisam de equilíbrio.',
    modelo:
      'O tripé reúne as dimensões ambiental, social e econômica. Se uma delas é ignorada, as outras sofrem: sem cuidado ambiental os recursos acabam, sem cuidado social há conflito e perda de confiança, e sem viabilidade econômica a iniciativa não se mantém.',
    rubrica: ['Citou as três dimensões', 'Explicou a interdependência', 'Deu um exemplo'],
  },
  resumo: [
    'Sustentabilidade atende o presente sem comprometer o futuro.',
    'Tripé: ambiental, social e econômico.',
    'Agenda 2030: 17 ODS.',
    'ESG: ambiental, social e governança nas empresas.',
  ],
  cards: [
    ['ODS?', 'Objetivos de Desenvolvimento Sustentável da ONU.'],
    ['ESG?', 'Ambiental, social e governança.'],
    ['Greenwashing?', 'Sustentabilidade só na propaganda.'],
    ['Indicador?', 'Medida para acompanhar um resultado.'],
  ],
  conexoes: {
    disciplinas: [
      'Governança de TI: prestação de contas e riscos.',
      'Economia: custos e eficiência.',
      'Carreira: responsabilidade profissional.',
    ],
    profissional:
      'Empresas grandes publicam relatórios ESG, e profissionais de TI fornecem dados e sistemas para medi-los.',
  },
  diag: mc(
    'Quais são as três dimensões clássicas da sustentabilidade?',
    'Ambiental, social e econômica',
    [
      ['Política, jurídica e militar', 'Não são as dimensões do tripé.'],
      ['Técnica, estética e comercial', 'Não são as dimensões do tripé.'],
    ],
    'Pessoas, planeta e prosperidade.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const l = ["ambiental", "social", "ambiental"];\nconsole.log(l.filter((d) => d === "ambiental").length);',
      ['2'],
      'Duas entradas são ambientais.',
      [{ resposta: '3', feedback: 'Uma delas é social.' }],
      [],
      'javascript',
    ),
    mc(
      'O que é greenwashing?',
      'Divulgar práticas sustentáveis que não existem ou são exageradas',
      [
        ['Lavar equipamentos com produtos ecológicos', 'Não é o significado.'],
        [
          'Uma certificação oficial de sustentabilidade',
          'Greenwashing é o oposto de prática real.',
        ],
      ],
      'É maquiagem verde.',
      1,
    ),
  ],
  indep: [
    mc(
      'O que significa o G de ESG?',
      'Governança: transparência, ética e gestão de riscos',
      [
        ['Gás natural', 'Não é o significado.'],
        ['Globalização', 'Não é o significado.'],
      ],
      'É a parte da gestão.',
      1,
    ),
    mc(
      'Quantos são os ODS da Agenda 2030?',
      '17',
      [
        ['10', 'São 17.'],
        ['25', 'São 17.'],
      ],
      'Decore: dezessete objetivos.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva contarDimensao(iniciativas, dimensao). Receba uma lista de objetos com nome e dimensao e devolva quantas têm a dimensão informada.',
    'function contarDimensao(iniciativas, dimensao) {\n  // seu código aqui\n}',
    'function contarDimensao(iniciativas, dimensao) {\n  return iniciativas.filter((i) => i.dimensao === dimensao).length;\n}',
    'contarDimensao',
    [
      {
        argumentos: [
          [
            { nome: 'a', dimensao: 'social' },
            { nome: 'b', dimensao: 'ambiental' },
            { nome: 'c', dimensao: 'social' },
          ],
          'social',
        ],
        esperado: 2,
      },
      { argumentos: [[], 'social'], esperado: 0 },
      { argumentos: [[{ nome: 'a', dimensao: 'economica' }], 'ambiental'], esperado: 0 },
    ],
    ['Use filter comparando a dimensão.', 'Devolva o tamanho da lista filtrada.'],
    'Contar iniciativas por dimensão mostra desequilíbrios.',
  ),
  rec: [
    associar(
      'Associe a dimensão ao exemplo.',
      [
        ['Ambiental', 'Reduzir o consumo de energia'],
        ['Social', 'Oferecer capacitação gratuita'],
        ['Econômica', 'Manter o negócio financeiramente viável'],
        ['Governança', 'Publicar relatórios transparentes'],
      ],
      'Cada dimensão tem seu foco.',
    ),
    ordenar(
      'Ordene o caminho de uma iniciativa sustentável.',
      [
        'Descrever a ideia',
        'Escolher dimensão e ODS',
        'Definir meta e indicador',
        'Medir e relatar',
      ],
      'Sem meta e indicador não há como avaliar.',
    ),
  ],
});
