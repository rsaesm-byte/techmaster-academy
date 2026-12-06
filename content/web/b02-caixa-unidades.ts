import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs02 = montar({
  id: 'web.m02.a02',
  titulo: 'CSS: modelo de caixa, unidades e box-sizing',
  objetivo:
    'Calcular o tamanho real de caixas e escolher unidades (px, rem, em, %, vw, vh) com consciência.',
  pre: ['web.m02.a01'],
  min: 30,
  diag: mc(
    'O que o box-sizing: border-box faz?',
    'Inclui padding e borda dentro da largura definida',
    [
      ['Remove a borda de todos os elementos da página', 'Não remove a borda.'],
      [
        'Faz o elemento ocupar sempre a largura inteira da tela',
        'A largura continua a que você definiu.',
      ],
    ],
    'Fica mais fácil prever o tamanho.',
    0,
  ),
  simples: {
    titulo: 'A caixa e suas medidas',
    texto:
      'Todo elemento é uma caixa: **conteúdo + padding + borda + margem**.\n\nPor padrão (`content-box`), `width` mede só o conteúdo: padding e borda se **somam**. Com **`box-sizing: border-box`**, `width` inclui padding e borda: previsível. A maioria dos projetos começa com:\n\n```\n*, *::before, *::after { box-sizing: border-box; }\n```\n\n**Unidades:**\n- `px`: fixa.\n- `rem`: relativa ao tamanho da fonte da raiz (ótima para texto e espaços).\n- `em`: relativa à fonte do elemento.\n- `%`: relativa ao pai.\n- `vw`/`vh`: porcentagem da largura/altura da janela.\n- `ch`: largura de um "0" (bom para limitar linhas).\n\n**Margens** verticais vizinhas podem **colapsar** (a maior vence).',
    essencial:
      'Caixa = conteúdo + padding + borda + margem. Use border-box, rem para texto e espaços e % ou vw/vh para fluidez.',
    guiado:
      'Para dimensionar:\n1. Aplique border-box em tudo.\n2. Texto e espaços em rem.\n3. Larguras com % ou max-width.\n4. Limite linhas com ch.',
    tecnico:
      'Margens colapsam apenas na vertical entre blocos adjacentes. `min()`, `max()` e `clamp()` combinam unidades. Usar `rem` respeita a preferência de fonte do usuário (acessibilidade). `vh` em celulares varia com a barra do navegador: prefira `dvh`. `outline` não ocupa espaço e `gap` evita margens em contêineres flex e grid.',
  },
  analogia: {
    titulo: 'Caixa dentro de caixa',
    texto:
      'Um quadro tem a pintura (conteúdo), uma moldura interna (padding), a moldura (borda) e o espaço até o quadro vizinho (margem). Com border-box, o tamanho informado já inclui a moldura.',
    limites:
      'Quadros reais têm medidas físicas; em CSS as unidades relativas mudam com o contexto.',
  },
  demo: {
    titulo: 'Content-box x border-box',
    instrucoes:
      'Compare as duas caixas, ambas com width: 200px e padding de 20px. Troque o box-sizing e veja a largura mudar.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="a">content-box</div>\n<div class="b">border-box</div>',
      css: 'div { width: 200px; padding: 20px; border: 4px solid #1d4ed8; margin: 10px 0; background: #dbeafe; font: 16px system-ui; }\n.a { box-sizing: content-box; }\n.b { box-sizing: border-box; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Escolhendo unidades',
    texto:
      '- Texto e espaços: rem.\n- Largura de leitura: ch ou max-width.\n- Fluidez: %, vw, clamp().\n- Bordas finas: px.',
  },
  diagrama: {
    titulo: 'Do width à largura real',
    nos: [
      { forma: 'inicio', texto: 'width: 200px' },
      { forma: 'decisao', texto: 'box-sizing?' },
      { forma: 'passo', texto: 'content-box: soma padding e borda' },
      { forma: 'fim', texto: 'border-box: o total fica em 200px' },
    ],
    descricao: 'O tamanho total depende do box-sizing.',
  },
  exemplo: {
    titulo: 'Reset de caixa',
    codigo: {
      linguagem: 'css',
      fonte:
        '*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n.cartao {\n  width: 20rem;\n  padding: 1rem;\n  max-width: 100%;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Aplica border-box a todos os elementos.' },
      { linha: 6, texto: 'Padding em rem acompanha a fonte do usuário.' },
      { linha: 7, texto: 'max-width evita estourar telas pequenas.' },
    ],
  },
  guiado: [
    prever(
      'Qual é a largura TOTAL (px) com content-box?',
      'div {\n  width: 100px;\n  padding: 10px;\n  border: 5px solid;\n}',
      ['130'],
      '100 + 2×10 + 2×5 = 130 px.',
      [{ resposta: '100', feedback: 'Em content-box padding e borda se somam.' }],
      [],
      'css',
    ),
    mc(
      'Quando usar rem em vez de px?',
      'Para texto e espaços que respeitam a preferência do usuário',
      [
        [
          'Para linhas finas de borda de 1 pixel em qualquer tela de celular',
          'Bordas finas podem ficar em px.',
        ],
        ['Para o tamanho exato de uma imagem em pixels reais', 'Para isso, px é mais direto.'],
      ],
      'rem melhora a acessibilidade.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a largura TOTAL (px) com border-box?',
      'div {\n  box-sizing: border-box;\n  width: 100px;\n  padding: 10px;\n  border: 5px solid;\n}',
      ['100'],
      'O width já inclui padding e borda.',
      [],
      [],
      'css',
    ),
    mc(
      'O que é o colapso de margens?',
      'Margens verticais vizinhas se fundem e vale a maior delas',
      [
        ['As margens somem e o espaço entre os elementos vira zero', 'Não somem: vale a maior.'],
        ['As margens horizontais se somam e dobram o espaçamento', 'O colapso é vertical.'],
      ],
      'Só acontece na vertical.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva larguraTotal(largura, padding, borda, borderBox): se borderBox for verdadeiro, devolva a largura; senão, largura + 2*padding + 2*borda.',
    'function larguraTotal(largura, padding, borda, borderBox) {\n  // seu código aqui\n}',
    'function larguraTotal(largura, padding, borda, borderBox) {\n  return borderBox ? largura : largura + 2 * padding + 2 * borda;\n}',
    'larguraTotal',
    [
      { argumentos: [100, 10, 5, false], esperado: 130 },
      { argumentos: [100, 10, 5, true], esperado: 100 },
      { argumentos: [0, 0, 0, false], esperado: 0 },
    ],
    ['Padding e borda existem dos dois lados.', 'Em border-box, o total é a própria largura.'],
    'É a conta que o navegador faz para cada caixa.',
  ),
  rec: [
    associar(
      'Associe a unidade ao uso.',
      [
        ['rem', 'Texto e espaços acessíveis'],
        ['%', 'Relativa ao tamanho do pai'],
        ['vw', 'Porcentagem da largura da janela'],
        ['ch', 'Limitar a largura de uma linha de texto'],
      ],
      'Unidades CSS.',
    ),
    completar(
      'Complete para incluir padding e borda na largura.',
      '* {\n  box-sizing: ___;\n}',
      [{ aceitas: ['border-box'], feedback: 'Valor que inclui padding e borda.' }],
      'Facilita prever tamanhos.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique content-box e border-box e uma boa regra de unidades.',
    modelo:
      'Em content-box, width mede só o conteúdo e padding e borda se somam; em border-box, eles ficam dentro da largura. Uso border-box em tudo, rem para texto e espaços, e % ou max-width para larguras fluidas.',
    rubrica: [
      'Diferenciou content-box e border-box',
      'Citou rem para texto/espaços',
      'Citou larguras fluidas',
    ],
  },
  resumo: [
    'Caixa: conteúdo, padding, borda, margem.',
    'border-box torna os tamanhos previsíveis.',
    'rem para texto; % e vw para fluidez.',
    'Margens verticais podem colapsar.',
  ],
  cards: [
    ['O que é border-box?', 'Width inclui padding e borda.'],
    ['Unidade para a raiz?', 'rem.'],
    ['Unidade para a janela?', 'vw e vh.'],
    ['Margens colapsam?', 'Na vertical, sim.'],
  ],
  conexoes: {
    disciplinas: [
      'Matemática: proporções e unidades relativas.',
      'UX/UI Design: espaçamentos consistentes.',
      'Acessibilidade: respeitar a fonte do usuário.',
    ],
    profissional: 'Quem domina a caixa e as unidades reduz muito o vai e vem de ajustes de layout.',
  },
  extra: {
    contexto:
      'Espaçamentos, larguras e tamanhos estranhos vêm de não entender o modelo de caixa e as unidades. Conhecê-los permite criar layouts previsíveis e escaláveis para qualquer tela e para usuários que aumentam a fonte.',
    fundamentos:
      '**Modelo de caixa:** conteúdo + **padding** + **border** + **margin**.\n- **`box-sizing: border-box`** faz `width` incluir padding e borda (use em tudo: `*, *::before, *::after { box-sizing: border-box; }`).\n- **Colapso de margens:** margens verticais de blocos vizinhos **se fundem** (vale a maior).\n- Margem horizontal `auto` centraliza um bloco com largura definida: `margin-inline: auto`.\n\n**Unidades**\n- **Absoluta:** `px`.\n- **Relativas à fonte:** `em` (do elemento pai) e **`rem`** (da raiz, normalmente 16 px): ótimas para tipografia e espaçamento, respeitando o zoom do usuário.\n- **Relativas à tela:** `%`, `vw`, `vh`, `dvh` (altura dinâmica em celulares).\n- **`ch`** (largura do "0"): `max-width: 65ch` para linhas legíveis.\n- `fr` no Grid.\n\n**Funções:** `calc(100% - 2rem)`, `min()`, `max()`, `clamp(1rem, 2.5vw, 2rem)` (tamanho fluido com limites).\n\n**Overflow:** `overflow: hidden | auto`; conteúdo que estoura geralmente é largura fixa em px.\n\n**Propriedades lógicas:** `margin-inline`, `padding-block` funcionam bem em vários idiomas.\n\n**Regra:** prefira unidades relativas a pixels para tamanhos de texto.',
    casos:
      '**Caso 1 — título "colado".**\nDuas margens de 20 px e 30 px entre blocos viram 30 px (colapso), não 50.\n\n**Caso 2 — texto fluido.**\n`font-size: clamp(1.25rem, 2vw + 1rem, 2rem)` cresce com a tela, dentro de limites.\n\n**Caso 3 — usuário aumentou a fonte.**\nCom `px` o texto não acompanha; com `rem`, o layout respeita a preferência.',
  },
});
