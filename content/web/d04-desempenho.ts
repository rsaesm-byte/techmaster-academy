import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs14 = montar({
  id: 'web.m04.a04',
  titulo: 'CSS e desempenho: renderização e Core Web Vitals',
  objetivo:
    'Entender como o navegador renderiza, evitar layout thrashing e otimizar CSS, fontes e imagens para métricas como LCP, CLS e INP.',
  pre: ['web.m04.a03'],
  min: 30,
  diag: mc(
    'Qual propriedade é a mais barata de animar?',
    'Transform, que só aciona a etapa de composição',
    [
      [
        'Width, que muda a largura do elemento e força novo layout',
        'Width é caro: exige recalcular o layout.',
      ],
      ['Margin, que muda o espaço ao redor e desloca vizinhos', 'Margin também força layout.'],
    ],
    'Transform e opacity usam a composição.',
    0,
  ),
  simples: {
    titulo: 'Rápido de carregar e de usar',
    texto:
      '**Pipeline de renderização:** HTML e CSS → árvore de renderização → **layout** → **pintura** → **composição**. Mudar `width` refaz o layout; mudar `transform` só a composição.\n\n**Core Web Vitals:**\n- **LCP** (maior conteúdo visível): até 2,5 s.\n- **CLS** (mudanças de layout): até 0,1. Reserve espaço com `width`/`height` ou `aspect-ratio` em imagens e anúncios.\n- **INP** (responsividade a interações): até 200 ms.\n\n**Boas práticas de CSS:**\n- CSS no `<head>`, **minificado** e sem regras mortas.\n- **CSS crítico** inline para o que aparece primeiro; o restante carregado depois.\n- Evite `@import` (bloqueia em série); prefira `<link>`.\n- Fontes: `font-display: swap`, subconjuntos, `preload` das principais.\n- Imagens: formatos modernos (WebP, AVIF), `loading="lazy"`, tamanhos corretos.\n- `content-visibility: auto` pula a renderização do que está fora da tela.\n\n**Meça** com Lighthouse, PageSpeed Insights e o painel Performance do navegador.',
    essencial:
      'Anime transform e opacity, reserve espaço contra CLS, minifique e priorize CSS crítico, otimize fontes e imagens e meça sempre.',
    guiado: 'Rotina:\n1. Meça (Lighthouse).\n2. Corrija o maior gargalo.\n3. Meça de novo.',
    tecnico:
      '**Layout thrashing** ocorre ao alternar leituras e escritas de layout em JS. Seletores simples custam pouco; o gargalo costuma estar em **recursos que bloqueiam a renderização**. `will-change` cria camadas, mas consome memória. **HTTP/2 e cache** reduzem custos. Métricas de laboratório (Lighthouse) e de campo (CrUX) diferem: use ambas. Otimize para dispositivos modestos e redes lentas.',
  },
  analogia: {
    titulo: 'Fila no caixa',
    texto:
      'Reorganizar a loja inteira a cada cliente (layout) é lento; só trocar a placa de preço (composição) é rápido. Otimizar é evitar refazer o que não precisa.',
    limites:
      'Uma loja física muda pouco; páginas mudam a cada interação e precisam de medições constantes.',
  },
  demo: {
    titulo: 'Animação barata',
    instrucoes:
      'Passe o mouse sobre cada caixa. A primeira usa transform (barata) e a segunda usa margin-left (cara, refaz o layout). No painel Performance você veria a diferença.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="a">transform</div>\n<div class="b">margin-left</div>',
      css: 'body { font-family: system-ui; padding: 20px; }\ndiv { background: #1d4ed8; color: white; padding: 12px; margin: 10px 0; width: 160px; border-radius: 8px; }\n.a { transition: transform 300ms; }\n.a:hover { transform: translateX(60px); }\n.b { transition: margin-left 300ms; }\n.b:hover { margin-left: 60px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Metas das métricas',
    texto: '- LCP: ≤ 2,5 s.\n- CLS: ≤ 0,1.\n- INP: ≤ 200 ms.\n- Meça com Lighthouse e CrUX.',
  },
  diagrama: {
    titulo: 'Pipeline de renderização',
    nos: [
      { forma: 'inicio', texto: 'HTML e CSS carregados' },
      { forma: 'passo', texto: 'Layout: tamanhos e posições' },
      { forma: 'passo', texto: 'Pintura: pixels' },
      { forma: 'fim', texto: 'Composição: camadas na tela' },
    ],
    descricao: 'Quanto mais cedo a etapa muda, mais cara.',
  },
  exemplo: {
    titulo: 'Evitando saltos de layout',
    codigo: {
      linguagem: 'css',
      fonte:
        'img {\n  max-width: 100%;\n  height: auto;\n  aspect-ratio: 16 / 9;\n}\n@font-face {\n  font-family: "Fonte";\n  src: url("fonte.woff2");\n  font-display: swap;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Reserva proporção: menos CLS.' },
      { linha: 6, texto: 'Fonte com swap: texto aparece logo.' },
    ],
  },
  guiado: [
    prever(
      'Qual animação é mais barata?',
      '.a { transition: transform 200ms; }\n.b { transition: width 200ms; }',
      ['.a', 'a', 'transform'],
      'transform usa a composição; width exige layout.',
      [{ resposta: '.b', feedback: 'width refaz o layout.' }],
      [],
      'css',
    ),
    mc(
      'O que mede o CLS?',
      'O quanto o conteúdo muda de lugar de forma inesperada',
      [
        ['O tempo total de carregamento da página inteira', 'Isso é outra métrica.'],
        ['A quantidade de arquivos CSS usados na página', 'Não mede quantidade de arquivos.'],
      ],
      'Saltos de layout irritam o usuário.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual atributo evita carregar imagens fora da tela cedo demais?',
      '<img src="a.jpg" ___="lazy">',
      ['loading'],
      'loading="lazy" adia as imagens fora da tela.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual é o primeiro passo para otimizar o desempenho?',
      'Medir para achar o maior gargalo',
      [
        ['Minificar tudo sem medir o que pesa na página', 'Sem medir, o esforço pode ser inútil.'],
        ['Remover todo o CSS da página e refazê-lo do zero', 'Exagero sem evidência.'],
      ],
      'Meça antes de otimizar.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva custoDeAnimacao(propriedade): devolva "barato" para transform e opacity; "caro" para width, height, top, left e margin; "medio" para as demais.',
    'function custoDeAnimacao(propriedade) {\n  // seu código aqui\n}',
    'function custoDeAnimacao(propriedade) {\n  if (["transform", "opacity"].includes(propriedade)) return "barato";\n  if (["width", "height", "top", "left", "margin"].includes(propriedade)) return "caro";\n  return "medio";\n}',
    'custoDeAnimacao',
    [
      { argumentos: ['transform'], esperado: 'barato' },
      { argumentos: ['width'], esperado: 'caro' },
      { argumentos: ['color'], esperado: 'medio' },
    ],
    ['Use includes em listas de propriedades.', 'Teste as baratas e as caras antes do padrão.'],
    'Saber o custo orienta o que animar.',
  ),
  rec: [
    associar(
      'Associe a métrica ao que mede.',
      [
        ['LCP', 'Quando o maior conteúdo aparece'],
        ['CLS', 'Mudanças inesperadas de layout'],
        ['INP', 'Resposta às interações do usuário'],
        ['Lighthouse', 'Auditoria de desempenho e boas práticas'],
      ],
      'Core Web Vitals.',
    ),
    completar(
      'Complete para as imagens carregarem sob demanda.',
      '<img src="a.jpg" loading="___">',
      [{ aceitas: ['lazy'], feedback: 'lazy adia as imagens fora da tela.' }],
      'Economiza dados.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como melhorar o desempenho de uma página em CSS.',
    modelo:
      'Meço com o Lighthouse e corrijo o maior gargalo. Animo apenas transform e opacity, reservo espaço para imagens e fontes para evitar saltos de layout, minifico o CSS, priorizo o CSS crítico e carrego imagens com lazy loading.',
    rubrica: [
      'Citou medir primeiro',
      'Citou transform e opacity ou CLS',
      'Citou CSS crítico, imagens ou fontes',
    ],
  },
  resumo: [
    'Layout, pintura e composição têm custos diferentes.',
    'Core Web Vitals: LCP, CLS e INP.',
    'Reserve espaço para evitar CLS.',
    'Meça antes e depois de otimizar.',
  ],
  cards: [
    ['Animar barato?', 'transform e opacity.'],
    ['O que é CLS?', 'Mudanças de layout.'],
    ['Imagens tardias?', 'loading="lazy".'],
    ['Ferramenta?', 'Lighthouse.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes de Computadores: HTTP, cache e latência.',
      'JavaScript: layout thrashing e desempenho.',
      'UX/UI Design: percepção de velocidade.',
    ],
    profissional: 'Páginas rápidas convertem mais e se destacam em buscas.',
  },
  extra: {
    contexto:
      'Um site bonito e lento perde visitantes e posições em buscas. O desempenho depende de como o navegador renderiza a página, e o CSS influencia muito. Core Web Vitals são as métricas que o Google usa para medir a experiência.',
    fundamentos:
      '**Como o navegador renderiza:** HTML → DOM; CSS → CSSOM; juntos formam a **árvore de renderização** → **layout** (tamanho/posição) → **pintura** → **composição**.\n- **CSS bloqueia a renderização:** a página só aparece após baixar o CSS crítico.\n\n**Core Web Vitals**\n- **LCP (Largest Contentful Paint):** tempo até o maior conteúdo visível. Bom: **≤ 2,5 s**.\n- **INP (Interaction to Next Paint):** resposta às interações. Bom: **≤ 200 ms**.\n- **CLS (Cumulative Layout Shift):** saltos de layout. Bom: **≤ 0,1**.\n\n**Boas práticas de CSS**\n1. **Reduza e minifique** o CSS; remova o não usado.\n2. **CSS crítico** inline (acima da dobra) e o restante carregado depois.\n3. **Evite `@import`** (cascata de downloads); use `<link>`.\n4. **Fontes:** `font-display: swap`, poucos pesos, `preload` da principal.\n5. **Animações com `transform`/`opacity`.**\n6. **`content-visibility: auto`** pula renderização de blocos fora da tela; `contain` limita o impacto.\n7. **Seletores** simples (o custo raramente importa, mas evite exageros).\n\n**Evitar CLS:** defina **`width/height`** (ou `aspect-ratio`) em imagens, vídeos e anúncios, e reserve espaço para conteúdo dinâmico.\n\n**Ferramentas:** Lighthouse, PageSpeed Insights, aba *Performance* do DevTools, dados reais (CrUX).',
    casos:
      '**Caso 1 — LCP alto.**\nA imagem principal tem 3 MB. Comprima, use formato moderno (WebP/AVIF) e `fetchpriority="high"`.\n\n**Caso 2 — página "pula".**\nImagens sem dimensão empurram o texto ao carregar (CLS). `aspect-ratio: 16/9` reserva o espaço.\n\n**Caso 3 — fonte atrasa o texto.**\nSem `font-display: swap` o texto fica invisível. Com ele, aparece com a fonte padrão e troca depois.',
  },
});
