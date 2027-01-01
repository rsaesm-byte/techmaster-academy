import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const sd3 = montar({
  id: 'sociedade.m01.a03',
  titulo: 'TI verde e descarte de equipamentos',
  objetivo:
    'Estimar o consumo de energia de equipamentos, entender o ciclo de vida do hardware e o descarte responsável do lixo eletrônico.',
  pre: ['sociedade.m01.a02'],
  min: 30,
  simples: {
    titulo: 'Tecnologia também gasta recursos',
    texto:
      'A **TI verde** busca reduzir o impacto ambiental da tecnologia. Equipamentos consomem **energia** e, para serem fabricados, exigem **metais, água e energia**. O impacto ocorre em todo o **ciclo de vida**: fabricação, transporte, uso e descarte.\n\nO consumo de um equipamento em kWh é: **potência (W) × horas de uso ÷ 1000**.\n\nBoas práticas: **usar por mais tempo**, **consertar**, **reaproveitar**, ligar o **modo economia**, desligar o que não está em uso e **encaminhar o descarte** a locais de reciclagem e **logística reversa**.',
    essencial: 'TI verde reduz o impacto em todo o ciclo de vida. kWh = potência × horas ÷ 1000.',
    guiado:
      'Para reduzir o impacto: 1) use o equipamento por mais tempo; 2) ative a economia de energia; 3) conserte antes de trocar; 4) descarte em local adequado.',
    tecnico:
      'A maior parte do impacto de um notebook ou celular costuma estar na **fabricação**, por isso **estender a vida útil** vale mais que comprar um modelo "eficiente" todo ano. **Data centers** consomem muita energia para processar e para **refrigerar**; indicadores como o **PUE** (energia total ÷ energia dos equipamentos de TI) mostram a eficiência. A **computação em nuvem** pode reduzir o desperdício ao compartilhar recursos, mas depende de como é usada. No Brasil, a **logística reversa** obriga fabricantes e comerciantes a receber eletroeletrônicos descartados.',
  },
  analogia: {
    titulo: 'O celular que vira sucata',
    texto:
      'Um celular usado por dois anos e trocado vira resíduo com metais valiosos. Se for usado por cinco, consertado e depois reciclado, o impacto por ano de uso cai. Prolongar o uso é a forma mais simples de gastar menos recursos.',
    limites:
      'Nem toda troca é ruim: equipamentos muito antigos podem consumir mais energia e ter falhas de segurança.',
  },
  demo: {
    titulo: 'Calculando o consumo',
    instrucoes: 'Execute e mude potência e horas.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const equipamentos = [\n  { nome: "Desktop", watts: 150, horasPorDia: 8 },\n  { nome: "Notebook", watts: 45, horasPorDia: 8 },\n];\nconst dias = 22;\nfor (const e of equipamentos) {\n  const kwh = (e.watts * e.horasPorDia * dias) / 1000;\n  console.log(e.nome + ": " + kwh.toFixed(1) + " kWh por mes");\n}',
    },
  },
  tecnica: {
    titulo: 'Plano de descarte responsável',
    texto:
      '1. **Levante** o que está sem uso.\n2. **Apague** os dados com segurança.\n3. Avalie **reuso ou doação**.\n4. Encaminhe o resto à **reciclagem** certificada.\n5. **Registre** o destino de cada item.',
  },
  diagrama: {
    titulo: 'Fim da vida útil',
    nos: [
      { forma: 'inicio', texto: 'Equipamento sem uso ou com defeito' },
      { forma: 'decisao', texto: 'Ainda pode ser consertado ou reaproveitado?' },
      { forma: 'passo', texto: 'Sim: consertar ou doar após apagar os dados' },
      { forma: 'fim', texto: 'Não: descartar em reciclagem com registro' },
    ],
    descricao: 'Apague os dados antes de qualquer destino.',
  },
  exemplo: {
    titulo: 'Registro de descarte (fictício)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Lote de descarte: 12 computadores (FICTÍCIO)\nPasso 1: verificar se há dados (apagamento seguro)\nPasso 2: separar os que podem ser doados (5)\nPasso 3: encaminhar 7 à reciclagem com certificado\nRegistro: quantidade, data, responsável, destino',
    },
    comentarios: [
      { linha: 2, texto: 'Segurança dos dados vem primeiro.' },
      { linha: 3, texto: 'Reaproveitar antes de reciclar.' },
      { linha: 5, texto: 'Registro comprova o destino.' },
    ],
  },
  explique: {
    enunciado: 'Explique por que prolongar a vida útil dos equipamentos reduz o impacto ambiental.',
    modelo:
      'Porque grande parte do impacto está na fabricação, que usa metais, água e energia. Usando o equipamento por mais tempo, esse impacto é dividido por mais anos e menos resíduos são gerados.',
    rubrica: ['Citou fabricação', 'Citou resíduos', 'Concluiu sobre a vida útil'],
  },
  resumo: [
    'TI verde considera todo o ciclo de vida.',
    'kWh = potência × horas ÷ 1000.',
    'Conserte, reaproveite e recicle.',
    'Apague os dados antes do descarte.',
  ],
  cards: [
    ['TI verde?', 'Tecnologia com menor impacto ambiental.'],
    ['PUE?', 'Energia total ÷ energia de TI no data center.'],
    ['Logística reversa?', 'Retorno de eletroeletrônicos usados.'],
    ['Apagamento seguro?', 'Eliminar dados sem possibilidade de recuperação.'],
  ],
  conexoes: {
    disciplinas: [
      'Infraestrutura: data centers e energia.',
      'Cibersegurança: descarte seguro de dados.',
      'Suporte: inventário e ciclo de vida de ativos.',
    ],
    profissional:
      'Equipes de suporte e infraestrutura cuidam do inventário, da renovação e do descarte de milhares de equipamentos.',
  },
  diag: mc(
    'O que é lixo eletrônico?',
    'Equipamentos eletrônicos descartados ou sem uso, como computadores e celulares',
    [
      ['Mensagens de e-mail não lidas', 'Isso é outro conceito.'],
      ['Arquivos apagados do computador', 'Não é lixo eletrônico.'],
    ],
    'Hardware que chegou ao fim da vida útil.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'console.log((100 * 8 * 30) / 1000);',
      ['24'],
      '100 W por 8 horas durante 30 dias dão 24 kWh.',
      [{ resposta: '24000', feedback: 'Falta dividir por 1000.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que apagar os dados antes do descarte?',
      'Para evitar que informações pessoais ou da empresa sejam recuperadas',
      [
        ['Para o equipamento ficar mais leve', 'Não é o motivo.'],
        ['Para aumentar o valor da reciclagem', 'Não é o motivo.'],
      ],
      'Segurança da informação também vale no descarte.',
      1,
    ),
  ],
  indep: [
    mc(
      'O que é logística reversa?',
      'Retorno de produtos usados aos fabricantes ou comerciantes para destino adequado',
      [
        ['Entregar produtos mais rápido ao cliente', 'Não é o significado.'],
        ['Vender equipamentos usados pela internet', 'Não é o significado.'],
      ],
      'Caminho de volta do produto.',
      1,
    ),
    mc(
      'Qual prática reduz mais o impacto ambiental de um notebook?',
      'Usá-lo por mais tempo e consertá-lo quando possível',
      [
        ['Trocá-lo todo ano por um modelo novo', 'Aumenta a fabricação e o descarte.'],
        ['Deixá-lo ligado o dia inteiro', 'Aumenta o consumo.'],
      ],
      'A fabricação pesa muito.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva consumoKwh(watts, horasPorDia, dias). Devolva o consumo em kWh arredondado para uma casa decimal: watts x horasPorDia x dias / 1000.',
    'function consumoKwh(watts, horasPorDia, dias) {\n  // seu código aqui\n}',
    'function consumoKwh(watts, horasPorDia, dias) {\n  return Math.round((watts * horasPorDia * dias) / 100) / 10;\n}',
    'consumoKwh',
    [
      { argumentos: [100, 8, 30], esperado: 24 },
      { argumentos: [65, 10, 22], esperado: 14.3 },
      { argumentos: [0, 5, 5], esperado: 0 },
      { argumentos: [250, 24, 30], esperado: 180 },
    ],
    [
      'Multiplique os três valores e divida por 1000.',
      'Para uma casa decimal: arredonde após multiplicar por 10.',
    ],
    'Estimativas simples ajudam a comparar equipamentos.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Ciclo de vida', 'Da fabricação ao descarte'],
        ['Logística reversa', 'Retorno do produto usado'],
        ['PUE', 'Eficiência energética do data center'],
        ['kWh', 'Unidade de energia consumida'],
      ],
      'Vocabulário da TI verde.',
    ),
    ordenar(
      'Ordene o descarte responsável.',
      [
        'Levantar os equipamentos sem uso',
        'Apagar os dados com segurança',
        'Avaliar reuso ou doação',
        'Enviar à reciclagem e registrar',
      ],
      'Dados primeiro, reciclagem por último.',
    ),
  ],
});
