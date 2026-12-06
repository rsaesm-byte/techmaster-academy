import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs15 = montar({
  id: 'web.m04.a05',
  titulo: 'Projeto final: landing page responsiva com design system',
  objetivo:
    'Montar uma landing page responsiva e acessível com tokens de design, componentes, grid, temas e boas práticas de desempenho.',
  pre: ['web.m04.a04'],
  min: 40,
  diag: mc(
    'Qual é a melhor ordem para começar uma landing page profissional?',
    'Definir tokens e base, depois componentes e só então refinar o layout',
    [
      [
        'Pintar cada seção por último, em uma única camada de estilos',
        'Sem base, o CSS vira bagunça.',
      ],
      [
        'Escrever tudo em um único arquivo sem planejar nada antes',
        'Sem plano, a manutenção sofre.',
      ],
    ],
    'Do sistema para os detalhes.',
    0,
  ),
  simples: {
    titulo: 'Juntando tudo',
    texto:
      'Passos de um projeto final:\n\n1. **Planejamento:** público, objetivo (ex.: matricular em um curso) e seções (herói, benefícios, prova social, planos, perguntas, rodapé).\n2. **Tokens (variáveis):** cores, espaços, tipografia, raios e sombras.\n3. **Base:** reset, `box-sizing`, tipografia, links e foco visível.\n4. **Componentes (BEM):** botão, cartão, cabeçalho, formulário.\n5. **Layout:** grid para as seções, flex para os componentes, **mobile-first**.\n6. **Temas:** claro e escuro por variáveis.\n7. **Acessibilidade:** HTML semântico, contraste, teclado, movimento reduzido.\n8. **Desempenho:** imagens otimizadas, fontes com `swap`, sem layout shifts.\n9. **Revisão:** Lighthouse, teste em celular real e com teclado.\n10. **Publicação:** GitHub Pages (como no módulo 1), com **README**.\n\n**Entrega esperada:** repositório com código limpo, página publicada e uma nota sobre decisões de design.',
    essencial:
      'Tokens, base, componentes, layout mobile-first, temas, acessibilidade e desempenho se combinam em uma landing page completa.',
    guiado:
      'Roteiro:\n1. Planeje seções.\n2. Crie tokens e base.\n3. Construa os componentes.\n4. Monte o layout responsivo.\n5. Teste e publique.',
    tecnico:
      'Documente os tokens em uma página de **guia de estilo**. Use `@layer` para ordenar reset, base e componentes. Valide o HTML e rode **Lighthouse** em modo móvel (meta: 90+ em acessibilidade e desempenho). Mantenha o **CSS sem JavaScript** quando possível. Considere **CSS Modules** ou **Tailwind** caso o projeto cresça. Versione com Git e use **Pull Requests** para revisar mudanças.',
  },
  analogia: {
    titulo: 'Construir uma casa',
    texto:
      'Primeiro a planta e a fundação (tokens e base), depois as paredes (componentes), e só então o acabamento (animações e refinamentos). Pular etapas custa caro depois.',
    limites: 'Uma casa dificilmente muda de lugar; páginas evoluem, e a base facilita as mudanças.',
  },
  demo: {
    titulo: 'Mini landing page',
    instrucoes:
      'Mude os tokens no :root e veja a página inteira se transformar. Redimensione para testar o layout.',
    simulacao: {
      tipo: 'editor',
      html: '<header class="topo"><strong>TechMaster</strong><a class="btn" href="#">Começar</a></header>\n<main>\n  <h1>Aprenda tecnologia do zero</h1>\n  <p>Aulas curtas, exercícios e projetos.</p>\n  <section class="grade">\n    <article class="cartao"><h3>Lógica</h3><p>Base de tudo.</p></article>\n    <article class="cartao"><h3>Web</h3><p>Crie páginas.</p></article>\n    <article class="cartao"><h3>IA</h3><p>Use com critério.</p></article>\n  </section>\n</main>',
      css: '*, *::before, *::after { box-sizing: border-box; }\n:root { --fundo: #f8fafc; --texto: #0f172a; --primaria: #1d4ed8; --raio: 12px; --espaco: 1rem; }\nbody { margin: 0; font: 1rem/1.6 system-ui, sans-serif; background: var(--fundo); color: var(--texto); }\n.topo { display: flex; justify-content: space-between; align-items: center; padding: var(--espaco); background: white; border-bottom: 1px solid #e2e8f0; }\n.btn { background: var(--primaria); color: white; padding: 0.6rem 1rem; border-radius: var(--raio); text-decoration: none; }\n.btn:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }\nmain { max-width: 960px; margin: 0 auto; padding: var(--espaco); }\nh1 { font-size: clamp(1.6rem, 5vw, 2.6rem); }\n.grade { display: grid; gap: var(--espaco); grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }\n.cartao { background: white; border: 1px solid #cbd5e1; border-radius: var(--raio); padding: var(--espaco); }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Checklist de entrega',
    texto:
      '- Tokens e base.\n- Componentes e layout fluido.\n- Acessibilidade: teclado e contraste.\n- Lighthouse e celular real.\n- README e publicação.',
  },
  diagrama: {
    titulo: 'Do plano à publicação',
    nos: [
      { forma: 'inicio', texto: 'Planejar seções e tokens' },
      { forma: 'passo', texto: 'Base e componentes' },
      { forma: 'passo', texto: 'Layout, temas e acessibilidade' },
      { forma: 'fim', texto: 'Medir, corrigir e publicar' },
    ],
    descricao: 'Cada etapa apoia a seguinte.',
  },
  exemplo: {
    titulo: 'Escala de espaçamento',
    codigo: {
      linguagem: 'css',
      fonte:
        '.stack > * + * {\n  margin-top: var(--espaco);\n}\n.container {\n  width: min(100% - 2rem, 960px);\n  margin-inline: auto;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Espaço consistente entre irmãos.' },
      { linha: 4, texto: 'Contêiner fluido e centralizado.' },
    ],
  },
  guiado: [
    prever(
      'Qual é a largura máxima do contêiner?',
      '.container {\n  width: min(100% - 2rem, 960px);\n}',
      ['960px', '960'],
      'min escolhe o menor entre 100% - 2rem e 960px; em telas grandes, 960px.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que usar tokens (variáveis) de design?',
      'Para mudar a identidade visual em um só lugar',
      [
        [
          'Para o navegador carregar a página inteira mais rápido',
          'Não é uma otimização de carregamento.',
        ],
        ['Para impedir que alguém edite o CSS depois de pronto', 'Não bloqueia edições.'],
      ],
      'Consistência e manutenção.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é a cor do botão?',
      '.btn {\n  background: var(--primaria);\n}\n:root {\n  --primaria: tomato;\n}',
      ['tomato', 'tomate'],
      'var(--primaria) vale tomato.',
      [],
      [],
      'css',
    ),
    mc(
      'Quando rodar o Lighthouse?',
      'Durante o projeto e antes de publicar, em modo móvel',
      [
        ['Apenas depois de a página ter milhares de acessos reais', 'É melhor medir antes.'],
        [
          'Nunca, pois o resultado sempre é igual entre as páginas',
          'Cada página tem resultados próprios.',
        ],
      ],
      'Meça cedo e com frequência.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva gerarEscala(base, passos): devolva uma lista com passos valores, começando em base e dobrando a cada passo (ex.: 4, 8, 16, 32).',
    'function gerarEscala(base, passos) {\n  // seu código aqui\n}',
    'function gerarEscala(base, passos) {\n  return Array.from({ length: passos }, (_, i) => base * 2 ** i);\n}',
    'gerarEscala',
    [
      { argumentos: [4, 4], esperado: [4, 8, 16, 32] },
      { argumentos: [8, 1], esperado: [8] },
      { argumentos: [2, 0], esperado: [] },
    ],
    [
      'Cada valor é base × 2 elevado ao índice.',
      'Array.from cria a lista com a quantidade de passos.',
    ],
    'Escalas consistentes são a base de um design system.',
  ),
  rec: [
    associar(
      'Associe a etapa ao objetivo.',
      [
        ['Tokens', 'Centralizar cores, espaços e tipografia'],
        ['Componentes', 'Reutilizar partes da interface'],
        ['Mobile-first', 'Começar pela tela pequena'],
        ['Lighthouse', 'Medir desempenho e acessibilidade'],
      ],
      'Etapas do projeto.',
    ),
    completar(
      'Complete para limitar a largura do conteúdo.',
      'main {\n  max-___: 960px;\n}',
      [{ aceitas: ['width'], feedback: 'max-width limita o crescimento.' }],
      'Boa para leitura.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Resuma como construir uma landing page profissional com CSS.',
    modelo:
      'Planejo as seções, crio tokens e uma base com foco visível, construo componentes com BEM e monto o layout mobile-first com grid e flex. Adiciono tema por variáveis, cuido de acessibilidade e desempenho, meço com o Lighthouse e publico com um README.',
    rubrica: [
      'Citou tokens e base',
      'Citou componentes e layout responsivo',
      'Citou acessibilidade, medição ou publicação',
    ],
  },
  resumo: [
    'Tokens e base primeiro.',
    'Componentes e layout fluido.',
    'Acessibilidade e desempenho desde o início.',
    'Meça, corrija e publique.',
  ],
  cards: [
    ['Primeiro passo?', 'Planejar e criar tokens.'],
    ['Layout?', 'Mobile-first com grid e flex.'],
    ['Medição?', 'Lighthouse.'],
    ['Publicação?', 'GitHub Pages.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: Git, revisão e publicação.',
      'UX/UI Design: identidade visual e hierarquia.',
      'JavaScript: interatividade sobre uma base sólida.',
    ],
    profissional:
      'Uma landing page bem feita é um ótimo item de portfólio para vagas de front-end.',
  },
  extra: {
    contexto:
      'Este projeto fecha o curso: uma landing page responsiva baseada em um **design system** (cores, tipografia, espaçamento e componentes reutilizáveis). É o tipo de entrega que mostra domínio real de CSS.',
    fundamentos:
      '**Estrutura da landing page**\n1. **Hero:** título, subtítulo e chamada para ação (CTA).\n2. **Benefícios:** 3–4 cartões.\n3. **Prova/Detalhes:** depoimentos, números ou etapas.\n4. **Preços ou formulário de contato.**\n5. **Rodapé.**\n\n**Design system mínimo**\n- **Tokens (variáveis):** cores (primária, neutros, estados), escala de tipografia, escala de espaçamento (4, 8, 16, 24, 32), raios e sombras.\n- **Componentes:** botão (primário/secundário), cartão, campo de formulário, cabeçalho/navegação.\n- **Regras:** contraste ≥ 4,5:1, foco visível, alvos de toque ≥ 44 px.\n\n**Técnicas a aplicar**\n- Mobile-first com Grid + Flexbox.\n- `clamp()` para tipografia fluida; `auto-fit/minmax` para galerias.\n- Modo escuro com variáveis; `prefers-reduced-motion`.\n- Arquitetura: `@layer` e nomes BEM.\n- Imagens com `width/height`, `loading="lazy"` e `srcset`.\n\n**Checklist de entrega**\n- Lighthouse ≥ 90 em acessibilidade e desempenho.\n- Teste de teclado completo; zoom 200%; 320 px sem rolagem lateral.\n- HTML validado; sem erros no console.\n- Publicado (GitHub Pages) com README e capturas.',
    casos:
      '**Caso 1 — botão como componente.**\n`.btn`, `.btn--secundario`, `.btn--grande` usam tokens; mudar a cor primária atualiza todos.\n\n**Caso 2 — escala de espaçamento.**\nEm vez de margens aleatórias, só valores `--esp-1..--esp-6`. O visual fica coerente.\n\n**Caso 3 — auditoria final.**\nO Lighthouse aponta contraste baixo no rodapé e imagem sem `alt`. Corrija, repita e anote a melhoria no README.',
  },
});
