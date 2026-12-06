import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs08 = montar({
  id: 'web.m03.a03',
  titulo: 'CSS: design responsivo (mobile-first)',
  objetivo:
    'Criar páginas que se adaptam a qualquer tela com viewport, media queries, unidades fluidas e clamp().',
  pre: ['web.m03.a02'],
  min: 30,
  diag: mc(
    'O que significa abordagem mobile-first?',
    'Escrever o CSS base para celular e ampliar para telas maiores',
    [
      [
        'Criar um site separado só para celulares e outro para computadores',
        'Mobile-first usa uma só base adaptável.',
      ],
      ['Esconder todo o conteúdo avançado em telas grandes', 'Não esconde conteúdo por padrão.'],
    ],
    'Do mais simples para o mais complexo.',
    0,
  ),
  simples: {
    titulo: 'Uma página, todas as telas',
    texto:
      '**Essencial:** no HTML, `<meta name="viewport" content="width=device-width, initial-scale=1">`.\n\n**Mobile-first:** escreva o estilo base para telas pequenas e use `@media (min-width: ...)` para telas maiores:\n\n```\n.grade { display: grid; gap: 16px; }\n@media (min-width: 768px) {\n  .grade { grid-template-columns: 1fr 1fr; }\n}\n```\n\n**Pontos de quebra (breakpoints):** onde o **conteúdo** pede, não nos modelos de aparelho. Valores comuns: 600, 768, 1024 px.\n\n**Fluidez:**\n- `max-width: 100%` e `height: auto` em imagens.\n- `clamp(1rem, 2.5vw, 1.5rem)` para tamanhos que crescem entre limites.\n- `flex-wrap` e `auto-fit` para adaptar sem media queries.\n- Alvos de toque de pelo menos **44 px**.\n\n**Preferências do usuário:** `prefers-color-scheme`, `prefers-reduced-motion`.',
    essencial:
      'Meta viewport, estilo base para celular e media queries min-width para ampliar. Use unidades fluidas e clamp().',
    guiado:
      'Fluxo responsivo:\n1. Meta viewport.\n2. Estilo para celular.\n3. min-width para ampliar.\n4. Teste redimensionando.',
    tecnico:
      'Media queries de **largura** podem ser substituídas por **container queries** em componentes. `clamp(min, preferido, max)` equivale a `max(min, min(preferido, max))`. Imagens responsivas usam `srcset` e `sizes` ou `<picture>`. Use `dvh` em vez de `vh` no celular. Teste em dispositivos reais, com zoom e em modo paisagem.',
  },
  analogia: {
    titulo: 'Água em recipientes',
    texto:
      'A água (conteúdo) toma o formato do recipiente. Um bom layout responsivo é líquido: se adapta ao espaço, e só muda de estrutura quando precisa.',
    limites: 'A água ocupa o recipiente sozinha; em CSS você define os pontos onde a forma muda.',
  },
  demo: {
    titulo: 'Estreite e alargue',
    instrucoes:
      'Mude a largura do painel de visualização: as colunas e o tamanho do título se ajustam.',
    simulacao: {
      tipo: 'editor',
      html: '<h1>Título fluido</h1>\n<div class="grade"><div>A</div><div>B</div><div>C</div></div>',
      css: 'body { font-family: system-ui; padding: 12px; }\nh1 { font-size: clamp(1.2rem, 4vw, 2.2rem); }\n.grade { display: grid; gap: 10px; }\n.grade div { background: #fef3c7; padding: 20px; border-radius: 8px; text-align: center; }\n@media (min-width: 500px) { .grade { grid-template-columns: repeat(3, 1fr); } }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Checklist',
    texto:
      '- Viewport no HTML.\n- Base mobile, ampliar com min-width.\n- Imagens com max-width: 100%.\n- Alvos de toque de 44 px.\n- Teste em telas reais.',
  },
  diagrama: {
    titulo: 'Mobile-first',
    nos: [
      { forma: 'inicio', texto: 'Estilo base para tela pequena' },
      { forma: 'passo', texto: 'Teste e ajuste no celular' },
      { forma: 'passo', texto: 'Adicionar @media (min-width) para telas maiores' },
      { forma: 'fim', texto: 'Refinar com clamp e grid fluido' },
    ],
    descricao: 'Do pequeno para o grande.',
  },
  exemplo: {
    titulo: 'Colunas que aparecem',
    codigo: {
      linguagem: 'css',
      fonte:
        '.grade {\n  display: grid;\n  gap: 16px;\n}\n@media (min-width: 768px) {\n  .grade {\n    grid-template-columns: 1fr 1fr;\n  }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Base: uma coluna.' },
      { linha: 5, texto: 'A partir de 768 px.' },
      { linha: 7, texto: 'Duas colunas.' },
    ],
  },
  guiado: [
    prever(
      'Em 500 px de largura, quantas colunas a grade tem?',
      '.g { display: grid; }\n@media (min-width: 768px) {\n  .g { grid-template-columns: 1fr 1fr; }\n}',
      ['1', 'uma'],
      'Abaixo de 768 px vale a regra base: uma coluna.',
      [{ resposta: '2', feedback: 'A media query só vale a partir de 768 px.' }],
      [],
      'css',
    ),
    mc(
      'Para que serve o meta viewport?',
      'Para a página usar a largura real do aparelho, e não de uma tela grande',
      [
        [
          'Para proibir o usuário de aumentar o zoom da página no celular',
          'Não é para bloquear zoom.',
        ],
        ['Para carregar as imagens da página em tamanho reduzido', 'Não altera as imagens.'],
      ],
      'Sem ele, o celular desenha como desktop.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que clamp(1rem, 5vw, 2rem) devolve em uma tela de 200 px (5vw = 10 px)?',
      'h1 {\n  font-size: clamp(1rem, 5vw, 2rem);\n}',
      ['1rem', '16px'],
      'O valor preferido (10 px) fica abaixo do mínimo e vale 1rem.',
      [],
      [],
      'css',
    ),
    mc(
      'Onde ficam os breakpoints idealmente?',
      'Onde o conteúdo "quebra", e não em modelos de aparelho',
      [
        ['Em cada modelo de celular que existe no mercado', 'Aparelhos mudam o tempo todo.'],
        ['Sempre em 1000 px, para qualquer tipo de layout', 'Não há um valor universal.'],
      ],
      'Defina pelo conteúdo.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva valorClamp(minimo, preferido, maximo): devolva o preferido limitado entre o mínimo e o máximo.',
    'function valorClamp(minimo, preferido, maximo) {\n  // seu código aqui\n}',
    'function valorClamp(minimo, preferido, maximo) {\n  return Math.min(Math.max(preferido, minimo), maximo);\n}',
    'valorClamp',
    [
      { argumentos: [16, 10, 24], esperado: 16 },
      { argumentos: [16, 30, 24], esperado: 24 },
      { argumentos: [16, 20, 24], esperado: 20 },
    ],
    ['Primeiro garanta o mínimo.', 'Depois limite pelo máximo.'],
    'É a mesma lógica do clamp() do CSS.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['meta viewport', 'Usar a largura real do aparelho'],
        ['@media (min-width)', 'Estilos para telas maiores'],
        ['clamp()', 'Tamanho fluido entre limites'],
        ['max-width: 100%', 'Imagens que não estouram o pai'],
      ],
      'Ferramentas responsivas.',
    ),
    completar(
      'Complete para aplicar o estilo a partir de 768 px.',
      '@media (___-width: 768px) {\n  .g { display: flex; }\n}',
      [{ aceitas: ['min'], feedback: 'min-width vale de 768 px para cima.' }],
      'É o padrão mobile-first.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique mobile-first e dois recursos para tornar a página fluida.',
    modelo:
      'Mobile-first é escrever o CSS base para celular e ampliar com min-width. Para ficar fluida, uso unidades relativas e clamp() em tamanhos, grid com auto-fit e imagens com max-width: 100%.',
    rubrica: [
      'Definiu mobile-first',
      'Citou min-width ou media queries',
      'Citou clamp, grid ou imagens fluidas',
    ],
  },
  resumo: [
    'Meta viewport é obrigatório.',
    'Mobile-first com min-width.',
    'Breakpoints pelo conteúdo.',
    'clamp() e unidades fluidas.',
  ],
  cards: [
    ['O que é mobile-first?', 'Base no celular, ampliar depois.'],
    ['Tamanho fluido?', 'clamp().'],
    ['Imagens?', 'max-width: 100%.'],
    ['Alvo de toque?', '44 px.'],
  ],
  conexoes: {
    disciplinas: [
      'UX/UI Design: design adaptativo e prioridade de conteúdo.',
      'Redes: tamanho de recursos e carregamento no celular.',
      'JavaScript: matchMedia e comportamento por tamanho.',
    ],
    profissional: 'Mais da metade do tráfego web vem do celular: responsividade é requisito.',
  },
  extra: {
    contexto:
      'Mais da metade dos acessos é por celular. Um site que só funciona no desktop perde usuários. Mobile-first é a abordagem para começar pelo mais restrito e **acrescentar** conforme a tela cresce, resultando em CSS mais simples e leve.',
    fundamentos:
      '**Fundamentos**\n1. **Meta viewport** no `<head>` (sem ele o celular finge ser uma tela de desktop).\n2. **Mobile-first:** estilos base para telas pequenas; use `min-width` nas media queries para ampliar.\n`@media (min-width: 48rem) { ... }`\n3. **Pontos de quebra pelo conteúdo:** quebre onde o layout **piora**, não por aparelhos específicos. Use `em`/`rem`.\n\n**Ferramentas**\n- **Layout fluido:** `%`, `fr`, `minmax()`, `auto-fit`, `flex-wrap`.\n- **Tipografia fluida:** `clamp()`.\n- **Imagens responsivas:** `max-width: 100%; height: auto;`, `srcset`/`sizes`, `<picture>` para versões diferentes, `loading="lazy"`.\n- **Container queries** (aula adiante) adaptam o **componente** ao espaço do contêiner.\n\n**Toque x mouse**\n- Alvos de toque de pelo menos **44×44 px**.\n- Não dependa de `:hover`; `@media (hover: hover)` e `(pointer: coarse)` ajudam.\n\n**Preferências do usuário:** `prefers-color-scheme`, `prefers-reduced-motion`.\n\n**Testar:** modo dispositivo do navegador **e** aparelhos reais; teste rotação, zoom e fonte maior.\n\n**Desempenho:** menos CSS/JS e imagens leves importam muito em conexões móveis.',
    casos:
      '**Caso 1 — menu.**\nNo celular, itens em coluna (ou botão de menu); a partir de 48rem, em linha com Flexbox.\n\n**Caso 2 — imagem estourando.**\nSem `max-width: 100%`, uma imagem de 1200 px gera rolagem lateral no celular.\n\n**Caso 3 — botões pequenos.**\nLinks de 20 px de altura são difíceis de tocar. Aumente a área com padding.',
  },
});
