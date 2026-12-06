import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs13 = montar({
  id: 'web.m04.a03',
  titulo: 'CSS moderno: container queries, :has, nesting e mais',
  objetivo:
    'Conhecer recursos recentes do CSS (container queries, :has(), nesting, aspect-ratio, logical properties) e usá-los com cautela.',
  pre: ['web.m04.a02'],
  min: 30,
  diag: mc(
    'Em que container queries diferem das media queries?',
    'Respondem ao tamanho do contêiner, e não ao da janela',
    [
      ['Só funcionam quando a página está em modo de impressão no papel', 'Funcionam na tela.'],
      ['Substituem o HTML e dispensam a estrutura da página', 'Não substituem HTML.'],
    ],
    'Componentes se adaptam ao espaço que recebem.',
    0,
  ),
  simples: {
    titulo: 'O CSS de hoje',
    texto:
      'Recursos modernos (confira o suporte nos navegadores em **caniuse.com** ou **MDN**):\n\n- **Container queries:** `container-type: inline-size;` no pai e `@container (min-width: 400px) { ... }` no componente.\n- **`:has()`:** seleciona o pai conforme os filhos: `.cartao:has(img) { ... }`.\n- **Nesting:** aninhar regras `.cartao { & .titulo { ... } &:hover { ... } }`.\n- **`aspect-ratio: 16 / 9`:** proporção sem hacks.\n- **Propriedades lógicas:** `margin-inline`, `padding-block` (adaptam-se a idiomas RTL).\n- **`inset`, `gap`, `place-items`:** abreviações modernas.\n- **`color-mix()` e `oklch()`:** misturas e cores perceptualmente uniformes.\n- **`@supports`:** aplica estilos só se o navegador entende o recurso.\n- **`dvh`, `svh`, `lvh`:** alturas de janela confiáveis em celulares.\n\n**Estratégia:** **progressive enhancement**: uma base funcional para todos e melhorias para quem suporta.',
    essencial:
      'Container queries, :has, nesting e aspect-ratio simplificam o CSS; use @supports e melhoria progressiva para navegadores antigos.',
    guiado:
      'Antes de usar um recurso novo:\n1. Consulte o suporte.\n2. Tenha uma base que funcione sem ele.\n3. Use @supports quando útil.',
    tecnico:
      'Container queries exigem um **contêiner de consulta** (`container-type`), com unidades `cqw` e `cqi`. `:has()` é poderoso, mas pode ter custo em páginas grandes: use seletores simples. O **nesting nativo** reduz a necessidade de pré-processadores. **Propriedades lógicas** trocam esquerda/direita por início/fim. Evite depender de recursos experimentais em produção sem fallback e monitore os dados de uso do seu público.',
  },
  analogia: {
    titulo: 'Móvel que se adapta ao cômodo',
    texto:
      'Um componente com container query é um móvel modular: ele se arruma de acordo com o cômodo onde está (contêiner), e não conforme o tamanho da casa inteira (janela).',
    limites: 'Móveis são físicos; em CSS é preciso declarar qual é o contêiner.',
  },
  demo: {
    titulo: 'Cartão adaptável',
    instrucoes:
      'Estreite e alargue o painel: o cartão troca de layout conforme o espaço do contêiner.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="caixa">\n  <article class="cartao"><div class="img"></div><div><h3>Título</h3><p>Texto do cartão.</p></div></article>\n</div>',
      css: 'body { font-family: system-ui; padding: 12px; }\n.caixa { container-type: inline-size; }\n.cartao { display: grid; gap: 12px; border: 2px solid #1d4ed8; border-radius: 12px; padding: 12px; }\n.img { aspect-ratio: 16 / 9; background: #93c5fd; border-radius: 8px; }\n@container (min-width: 380px) { .cartao { grid-template-columns: 140px 1fr; } }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Usar com segurança',
    texto:
      '- Consulte o suporte.\n- Tenha uma base que funcione.\n- @supports para melhorias.\n- Teste em navegadores reais.',
  },
  diagrama: {
    titulo: 'Melhoria progressiva',
    nos: [
      { forma: 'inicio', texto: 'Base que funciona em todo navegador' },
      { forma: 'passo', texto: 'Testar se o recurso é suportado' },
      { forma: 'passo', texto: 'Aplicar a melhoria com @supports' },
      { forma: 'fim', texto: 'Monitorar o suporte e remover fallbacks' },
    ],
    descricao: 'Quem não suporta ainda usa a página.',
  },
  exemplo: {
    titulo: 'Container query',
    codigo: {
      linguagem: 'css',
      fonte:
        '.caixa {\n  container-type: inline-size;\n}\n@container (min-width: 380px) {\n  .cartao {\n    grid-template-columns: 140px 1fr;\n  }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Declara o contêiner de consulta.' },
      { linha: 4, texto: 'Vale pelo tamanho da caixa, não da janela.' },
      { linha: 6, texto: 'Muda para duas colunas.' },
    ],
  },
  guiado: [
    prever(
      'A regra vale quando o contêiner tem 300 px?',
      '@container (min-width: 380px) {\n  .c { color: red; }\n}',
      ['não', 'nao'],
      '300 px é menor que 380 px, então a regra não vale.',
      [{ resposta: 'sim', feedback: 'A condição exige 380 px ou mais.' }],
      [],
      'css',
    ),
    mc(
      'Para que serve aspect-ratio: 16 / 9?',
      'Manter a proporção do elemento ao redimensionar',
      [
        ['Aumentar a resolução das imagens da página', 'Não altera a resolução.'],
        ['Girar o elemento em 90 graus na tela', 'Não gira o elemento.'],
      ],
      'Proporção sem hacks.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que .cartao:has(img) escolhe?',
      '.cartao:has(img) {\n  padding: 0;\n}',
      ['cartões que contêm uma imagem', 'cartoes com imagem', 'cartão com imagem'],
      'O :has() escolhe o pai que contém uma img.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual é a estratégia ideal ao usar um recurso novo de CSS?',
      'Ter uma base que funcione e aplicar a melhoria onde houver suporte',
      [
        [
          'Usá-lo sem verificar o suporte, pois navegadores se atualizam sozinhos',
          'Alguns usuários demoram a atualizar.',
        ],
        ['Evitar qualquer recurso lançado nos últimos dez anos', 'Isso impede melhorias úteis.'],
      ],
      'Melhoria progressiva.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva layoutDoCartao(larguraContainer): devolva "horizontal" se a largura for 380 ou mais, senão "vertical".',
    'function layoutDoCartao(larguraContainer) {\n  // seu código aqui\n}',
    'function layoutDoCartao(larguraContainer) {\n  return larguraContainer >= 380 ? "horizontal" : "vertical";\n}',
    'layoutDoCartao',
    [
      { argumentos: [380], esperado: 'horizontal' },
      { argumentos: [300], esperado: 'vertical' },
      { argumentos: [800], esperado: 'horizontal' },
    ],
    ['Compare a largura com 380.', 'Use >= para o limite.'],
    'É a regra de uma container query.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        ['@container', 'Estilos pelo tamanho do contêiner'],
        [':has()', 'Escolher o pai pelos filhos'],
        ['aspect-ratio', 'Proporção do elemento'],
        ['@supports', 'Aplicar se o navegador suporta'],
      ],
      'CSS moderno.',
    ),
    completar(
      'Complete para declarar um contêiner de consulta.',
      '.caixa {\n  container-___: inline-size;\n}',
      [{ aceitas: ['type'], feedback: 'container-type habilita as consultas.' }],
      'Sem isso, @container não funciona.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique container queries e a ideia de melhoria progressiva.',
    modelo:
      'Container queries adaptam um componente ao tamanho do seu contêiner, e não ao da janela, o que o torna reutilizável. Na melhoria progressiva, a base funciona em todos os navegadores e os recursos novos, protegidos por @supports, são aplicados onde há suporte.',
    rubrica: [
      'Explicou container queries',
      'Explicou melhoria progressiva',
      'Citou @supports ou suporte',
    ],
  },
  resumo: [
    'Container queries: o componente decide pelo contêiner.',
    ':has() escolhe o pai pelos filhos.',
    'Nesting e aspect-ratio reduzem código.',
    'Consulte o suporte e use melhoria progressiva.',
  ],
  cards: [
    ['Declarar contêiner?', 'container-type.'],
    ['Pai pelos filhos?', ':has().'],
    ['Proporção?', 'aspect-ratio.'],
    ['Verificar suporte?', '@supports / MDN.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: detecção de recursos.',
      'Engenharia de Software: compatibilidade e dívida técnica.',
      'UX/UI Design: componentes reutilizáveis.',
    ],
    profissional: 'Quem acompanha o CSS moderno escreve menos código e entrega melhor experiência.',
  },
  extra: {
    contexto:
      'O CSS evoluiu muito: componentes que se adaptam ao **espaço onde estão**, seleção do pai conforme o filho, aninhamento nativo, camadas e escopo. Conhecer os recursos modernos permite escrever menos código, e mais robusto.',
    fundamentos:
      '**Container queries**\nAdaptam o componente ao tamanho do **contêiner**, não da janela.\n`.cartao-wrap { container-type: inline-size; }`\n`@container (min-width: 400px) { .cartao { display: grid; grid-template-columns: 1fr 2fr; } }`\n- Componente reutilizável em barra lateral ou área principal, cada um decidindo seu layout.\n\n**`:has()` (seletor pai)**\n`.card:has(img) { ... }` estiliza o card que contém imagem; `label:has(input:checked)` destaca o rótulo marcado; `form:has(:invalid)` estiliza o form inválido.\n\n**Nesting nativo**\n`.card { padding: 1rem; &:hover { ... } .titulo { ... } }` sem pré-processador.\n\n**Outros recursos**\n- **`@layer`** (ordem de prioridade), **`@scope`** (limita estilos a uma parte).\n- **`clamp()`, `min()`, `max()`**, **`aspect-ratio`**, **`gap`**, `inset`, propriedades lógicas.\n- **`color-mix()`**, `oklch()`, `light-dark()`.\n- **`:is()`/`:where()`** para agrupar seletores (`:where` tem especificidade 0).\n- **View transitions** e **scroll-driven animations** (animações guiadas pela rolagem).\n- **Subgrid.**\n\n**Uso responsável:** verifique **suporte nos navegadores** (caniuse) e ofereça **fallback** com `@supports (selector(:has(*)))`.',
    casos:
      '**Caso 1 — cartão adaptável.**\nEm uma coluna estreita o cartão fica empilhado; na área principal larga, vira duas colunas, pelo mesmo CSS.\n\n**Caso 2 — destacar opção escolhida.**\n`label:has(input:checked) { border-color: var(--cor-primaria); }` sem JavaScript.\n\n**Caso 3 — compatibilidade.**\n`@supports (container-type: inline-size) { ... }` aplica o recurso só onde há suporte, com layout simples como base.',
  },
});
