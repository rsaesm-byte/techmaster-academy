import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl16 = montar({
  id: 'claude.m03.a08',
  titulo: 'Cor, gradientes, modo escuro e atmosfera: paletas que dão clima',
  objetivo:
    'Construir paletas com intenção (HSL, tons e contraste), gradientes e malhas de cor, modo claro e escuro, grão e brilho, e pedir tudo isso ao Claude garantindo o contraste mínimo.',
  pre: ['claude.m03.a07'],
  min: 50,
  diag: mc(
    'Qual é o contraste mínimo recomendado pela WCAG para texto normal?',
    '4,5 para 1',
    [
      ['2 para 1', 'É baixo demais para texto normal.'],
      ['21 para 1', 'É o contraste máximo, preto sobre branco.'],
    ],
    'WCAG AA: 4,5:1 para texto normal.',
    0,
  ),
  simples: {
    titulo: 'Cor é clima',
    texto:
      'A cor cria a atmosfera. Para dominar, pense em **HSL**: matiz (a cor), saturação (intensidade) e luminosidade (claro ou escuro). Uma paleta boa nasce de **um matiz principal** e variações de luminosidade.\n\nIdeias para pedir:\n- **Paleta com papéis:** principal, apoio, neutros, sucesso, alerta, erro; cada uma com 5 a 9 tons.\n- **Gradientes:** lineares, radiais, cônicos e **malhas** (vários pontos de cor sobrepostos e desfocados).\n- **Modo escuro premium:** fundo quase preto com tom, não preto puro; textos em cinza claro; brilho sutil nas bordas.\n- **Atmosfera:** grão (ruído), vinheta, luz que segue o mouse.\n- **Estilos de cor:** neon, pastel, terroso, monocromático, alto contraste.\n\nNunca dependa só da cor para passar informação, e confira o contraste de cada par texto/fundo.',
    essencial:
      'Um matiz principal, tons por luminosidade, papéis claros, contraste conferido e modo escuro com cuidado.',
    guiado:
      'Para pedir uma paleta:\n1. Diga a sensação e o público.\n2. Peça os papéis e os tons em HSL.\n3. Exija contraste mínimo 4,5:1.\n4. Peça o modo claro e o escuro.\n5. Peça os tokens em CSS.',
    tecnico:
      'O contraste é calculado com a **luminância relativa** de cada cor: cada canal vai de 0 a 1, passa por uma correção (canais baixos dividem por 12,92; os altos usam uma potência) e entra em 0,2126 R + 0,7152 G + 0,0722 B. A razão é (claro + 0,05) / (escuro + 0,05). A WCAG pede 4,5:1 para texto normal e 3:1 para texto grande (nível AA). O desafio desta aula implementa esse cálculo. Para tema escuro, `color-scheme` e `prefers-color-scheme` deixam o sistema respeitar a preferência do usuário. Fontes de tendências (conferidas em 30/12/2026): Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio; são análises de mercado, use como inspiração.',
  },
  analogia: {
    titulo: 'Iluminação de um cenário',
    texto:
      'Num teatro, a mesma cena muda com a luz: quente é acolhedora, azulada é fria e tensa. A paleta é a iluminação do sistema.',
    limites: 'No teatro a luz é fixa; na tela ela também precisa servir a quem tem baixa visão.',
  },
  demo: {
    titulo: 'Paleta por luminosidade',
    instrucoes: 'Execute: gera 5 tons de um matiz.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const matiz = 24;\nfor (let i = 0; i < 5; i++) {\n  const l = 20 + i * 15;\n  console.log("hsl(" + matiz + ", 80%, " + l + "%)");\n}',
    },
  },
  tecnica: {
    titulo: 'Peça a paleta com os números',
    texto:
      '"Gere uma paleta em HSL com matiz principal 24, 7 tons por papel, e uma tabela de contraste dos pares texto/fundo usados. Exija 4,5:1."',
  },
  diagrama: {
    titulo: 'Construindo a paleta',
    nos: [
      { forma: 'inicio', texto: 'Sensação e público' },
      { forma: 'passo', texto: 'Matiz principal e tons' },
      { forma: 'passo', texto: 'Papéis e neutros' },
      { forma: 'decisao', texto: 'Contraste 4,5:1?' },
      { forma: 'fim', texto: 'Tokens claro e escuro' },
    ],
    descricao: 'Contraste decide o que fica.',
  },
  exemplo: {
    titulo: 'Malha de cor com grão e modo escuro',
    codigo: {
      linguagem: 'css',
      fonte:
        ':root {\n  color-scheme: light dark;\n  --fundo: hsl(24 40% 97%);\n  --texto: hsl(24 20% 14%);\n}\n@media (prefers-color-scheme: dark) {\n  :root { --fundo: hsl(24 25% 8%); --texto: hsl(24 15% 90%); }\n}\nbody {\n  background:\n    radial-gradient(60% 50% at 20% 10%, hsl(24 90% 55% / .35), transparent),\n    radial-gradient(50% 50% at 85% 20%, hsl(190 70% 45% / .30), transparent),\n    var(--fundo);\n  color: var(--texto);\n}',
    },
    comentarios: [
      { linha: 2, texto: 'color-scheme avisa que há tema claro e escuro.' },
      { linha: 5, texto: 'Escuro com tom, não preto puro.' },
      { linha: 11, texto: 'Dois pontos de cor sobrepostos formam a malha.' },
      { linha: 13, texto: 'O fundo base sustenta o contraste.' },
    ],
  },
  extra: {
    contexto: 'Paletas pensadas com contraste conferido dão clima sem excluir ninguém.',
    fundamentos:
      '**HSL:** matiz, saturação e luminosidade.\n\n**Malha de cor:** pontos de cor suaves sobrepostos.\n\n**Luminância relativa:** brilho percebido.\n\n**Razão de contraste:** diferença entre duas luminâncias.',
    casos:
      '**Caso 1: tema escuro de um painel.**\n\n**Caso 2: página com fundo de malha.**\n\n**Caso 3: auditoria de contraste.**',
  },
  guiado: [
    mc(
      'Por que usar HSL ao montar paletas?',
      'Porque variar só a luminosidade gera tons coerentes',
      [
        ['Porque HSL é mais rápido para o navegador', 'O ganho é de controle, não de velocidade.'],
        ['Porque HSL dispensa conferir contraste', 'Contraste continua obrigatório.'],
      ],
      'Um matiz, vários tons.',
      0,
    ),
    mc(
      'O que evitar no modo escuro?',
      'Preto puro com branco puro, que cansa a vista',
      [
        ['Usar qualquer cor escura', 'Cores escuras com tom funcionam bem.'],
        ['Oferecer a opção ao usuário', 'Respeitar a preferência é uma boa prática.'],
      ],
      'Tons suaves.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a razão de contraste de luminâncias 1 e 0?',
      'const claro = 1, escuro = 0;\nconsole.log((claro + 0.05) / (escuro + 0.05));',
      ['21'],
      '1,05 / 0,05 = 21 (branco sobre preto).',
      [{ resposta: '1', feedback: 'Faltou dividir pelo escuro mais 0,05.' }],
      [],
      'javascript',
    ),
    mc(
      'O que mostrar além da cor para indicar um erro?',
      'Um texto ou ícone, além da cor',
      [
        ['Nada: a cor basta', 'Quem não distingue cores não perceberá.'],
        ['Apenas animação', 'Quem pede menos movimento não verá.'],
      ],
      'Mais de um sinal.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva contrasteWcag(a, b): a e b são cores "#rrggbb". Para cada cor, calcule a luminância relativa: cada canal c vira c/255 e depois (c <= 0,03928 ? c/12,92 : ((c + 0,055)/1,055)^2,4); luminância = 0,2126*R + 0,7152*G + 0,0722*B. A razão é (maior + 0,05) / (menor + 0,05), arredondada para 2 casas decimais.',
    'function contrasteWcag(a, b) {\n  // seu código aqui\n}\n',
    'function contrasteWcag(a, b) {\n  const lum = (hex) => {\n    const [r, g, bl] = [0, 1, 2].map((i) => {\n      const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;\n      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);\n    });\n    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;\n  };\n  const la = lum(a);\n  const lb = lum(b);\n  const razao = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);\n  return Math.round(razao * 100) / 100;\n}\n',
    'contrasteWcag',
    [
      { argumentos: ['#000000', '#ffffff'], esperado: 21 },
      { argumentos: ['#ffffff', '#ffffff'], esperado: 1 },
      { argumentos: ['#c2410c', '#fff7ed'], esperado: 4.88 },
      { argumentos: ['#777777', '#ffffff'], esperado: 4.48 },
      { argumentos: ['#1e293b', '#f8fafc'], esperado: 13.98 },
    ],
    [
      'Converta cada canal para 0 a 1 e aplique a correção.',
      'Some com os pesos 0,2126, 0,7152 e 0,0722.',
      'Divida (maior + 0,05) por (menor + 0,05).',
    ],
    'É o cálculo oficial da WCAG, o mesmo que as ferramentas de acessibilidade usam.',
  ),
  rec: [
    associar(
      'Associe o termo ao seu significado.',
      [
        ['Matiz', 'A cor em si'],
        ['Saturação', 'Intensidade da cor'],
        ['Luminosidade', 'Claro ou escuro'],
        ['Razão de contraste', 'Diferença de luminância entre texto e fundo'],
      ],
      'Vocabulário de cor.',
    ),
    completar(
      'Complete o tema claro e escuro.',
      'color-scheme: light ___;',
      [{ aceitas: ['dark'] }],
      'Declara que a página tem os dois temas.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria uma paleta com clima, sem perder acessibilidade.',
    modelo:
      'Diria a sensação e o público, pediria um matiz principal com tons por luminosidade, papéis (principal, apoio, neutros e estados) e uma tabela de contraste dos pares usados, exigindo 4,5:1. Pediria o modo claro e o escuro como tokens e não deixaria a cor como único sinal.',
    rubrica: [
      'Citou sensação ou matiz e tons',
      'Citou contraste 4,5:1',
      'Citou modo escuro ou tokens',
    ],
  },
  resumo: [
    'Um matiz, vários tons.',
    'Gradientes e malhas criam atmosfera.',
    'Contraste mínimo 4,5:1 para texto normal.',
    'Modo escuro com tom e cor nunca como único sinal.',
  ],
  cards: [
    ['O que é HSL?', 'Matiz, saturação e luminosidade.'],
    ['Qual é o contraste mínimo AA?', '4,5:1 para texto normal.'],
    ['O que é malha de cor?', 'Pontos de cor suaves sobrepostos.'],
    ['Preto puro no modo escuro?', 'Prefira um escuro com tom.'],
  ],
  conexoes: {
    disciplinas: ['Teoria das cores.', 'Acessibilidade (WCAG).', 'CSS: variáveis e gradientes.'],
    profissional: 'Cor bem pensada cria clima e inclui todos.',
  },
});
