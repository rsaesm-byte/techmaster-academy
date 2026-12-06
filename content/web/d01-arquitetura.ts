import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs11 = montar({
  id: 'web.m04.a01',
  titulo: 'CSS: arquitetura, BEM e camadas',
  objetivo:
    'Organizar CSS em escala com nomes previsíveis (BEM), baixa especificidade, @layer e componentes.',
  pre: ['web.m03.a05'],
  min: 30,
  diag: mc(
    'Qual é o objetivo de uma convenção como o BEM?',
    'Tornar os nomes de classes previsíveis e evitar conflitos',
    [
      ['Fazer o navegador carregar o CSS mais rápido do servidor', 'Não afeta o carregamento.'],
      ['Impedir que outras pessoas editem o arquivo de estilos', 'Não é controle de acesso.'],
    ],
    'Bloco, elemento e modificador.',
    0,
  ),
  simples: {
    titulo: 'CSS que escala',
    texto:
      'Com o tempo, CSS vira bagunça se não houver regras. Práticas:\n\n- **BEM:** `bloco__elemento--modificador`, como `cartao__titulo--grande`. Classes planas, previsíveis e de baixa especificidade.\n- **Baixa especificidade:** use classes, evite ids, seletores aninhados longos e `!important`.\n- **Componentes:** cada pedaço de interface com suas classes e variáveis.\n- **Camadas com `@layer`:** `@layer reset, base, componentes, utilitarios;` define a ordem de prioridade **independente da especificidade**.\n- **Estrutura de arquivos:** reset, variáveis, base, componentes, utilitários.\n- **Utilitários** (como `.mt-2`) para ajustes pequenos.\n- **Remova CSS morto** e documente exceções.\n\n**Alternativas:** CSS Modules, Tailwind (utilitários) e CSS-in-JS: cada uma troca a organização por convenções diferentes. O que importa é **ter uma regra e segui-la**.',
    essencial:
      'Use convenção (BEM), baixa especificidade, componentes e @layer para o CSS crescer sem virar uma guerra de pesos.',
    guiado:
      'Para organizar:\n1. Escolha uma convenção.\n2. Use classes simples.\n3. Defina camadas.\n4. Revise e apague o que não usa.',
    tecnico:
      '`@layer` ordena grupos: camadas declaradas depois vencem as anteriores, e estilos **sem camada** vencem os de camadas. **CSS nesting** reduz repetição. **Especificidade zero** com `:where()` ajuda a criar bases fáceis de sobrescrever. Ferramentas como **Stylelint** padronizam regras, e a análise de **cobertura** do navegador mostra CSS não usado. Tailwind e CSS Modules evitam colisões de nomes por construção.',
  },
  analogia: {
    titulo: 'Biblioteca organizada',
    texto:
      'Em uma biblioteca, cada livro tem seção, prateleira e número. Com BEM, cada classe também tem um endereço claro (bloco, elemento, modificador): você acha e entende sem procurar.',
    limites:
      'Uma biblioteca é estável; um projeto muda todo dia, e a organização precisa ser mantida.',
  },
  demo: {
    titulo: 'Cartão em BEM',
    instrucoes:
      'Veja o bloco, o elemento e o modificador. Mude o modificador no HTML para trocar o estilo.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="cartao cartao--destaque">\n  <h3 class="cartao__titulo">Título</h3>\n  <p class="cartao__texto">Texto do cartão.</p>\n</div>',
      css: 'body { font-family: system-ui; padding: 20px; }\n.cartao { border: 2px solid #94a3b8; border-radius: 12px; padding: 16px; max-width: 260px; }\n.cartao--destaque { border-color: #1d4ed8; background: #eff6ff; }\n.cartao__titulo { margin: 0 0 8px; color: #1e293b; }\n.cartao__texto { margin: 0; color: #475569; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Convenções',
    texto:
      '- Bloco: .cartao\n- Elemento: .cartao__titulo\n- Modificador: .cartao--destaque\n- Camadas: reset, base, componentes, utilitários',
  },
  diagrama: {
    titulo: 'Organizando o CSS',
    nos: [
      { forma: 'inicio', texto: 'Escolher convenção e camadas' },
      { forma: 'passo', texto: 'Criar variáveis e base' },
      { forma: 'passo', texto: 'Escrever componentes com classes simples' },
      { forma: 'fim', texto: 'Revisar, apagar o que não usa e documentar' },
    ],
    descricao: 'Regra clara, seguida por todos.',
  },
  exemplo: {
    titulo: 'Camadas',
    codigo: {
      linguagem: 'css',
      fonte:
        '@layer reset, base, componentes, utilitarios;\n\n@layer componentes {\n  .cartao { padding: 1rem; }\n  .cartao__titulo { margin: 0; }\n}\n@layer utilitarios {\n  .mt-2 { margin-top: 0.5rem; }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Define a ordem das camadas.' },
      { linha: 4, texto: 'Estilos de componentes ficam juntos.' },
      { linha: 8, texto: 'Utilitários vencem os componentes.' },
    ],
  },
  guiado: [
    prever(
      'Qual é o bloco em .menu__item--ativo?',
      '.menu__item--ativo {\n  font-weight: bold;\n}',
      ['menu'],
      'O bloco é o que vem antes de __.',
      [{ resposta: 'item', feedback: 'Item é o elemento.' }],
      [],
      'css',
    ),
    mc(
      'Por que evitar ids e !important para estilizar?',
      'Porque aumentam a especificidade e dificultam sobrescrever',
      [
        ['Porque o navegador ignora ids em arquivos CSS externos', 'Não ignora.'],
        ['Porque ids e !important deixam as páginas mais pesadas', 'Não é por peso.'],
      ],
      'Baixa especificidade facilita a manutenção.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o modificador em .btn--grande?',
      '.btn--grande {\n  padding: 1rem;\n}',
      ['grande'],
      'O modificador vem depois de --.',
      [],
      [],
      'css',
    ),
    mc(
      'Para que serve @layer?',
      'Definir uma ordem de prioridade entre grupos de estilos',
      [
        [
          'Carregar o arquivo de estilos só quando o usuário rolar',
          'Isso seria carregamento tardio.',
        ],
        ['Criar uma nova camada de imagem sobre a página', 'Não cria imagens.'],
      ],
      'Organiza a cascata.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva nomeBEM(bloco, elemento, modificador): devolva "bloco", "bloco__elemento" ou "bloco__elemento--modificador" conforme os argumentos informados (elemento e modificador podem ser vazios).',
    'function nomeBEM(bloco, elemento, modificador) {\n  // seu código aqui\n}',
    'function nomeBEM(bloco, elemento, modificador) {\n  let nome = bloco;\n  if (elemento) nome += "__" + elemento;\n  if (modificador) nome += "--" + modificador;\n  return nome;\n}',
    'nomeBEM',
    [
      { argumentos: ['cartao', 'titulo', 'grande'], esperado: 'cartao__titulo--grande' },
      { argumentos: ['cartao', '', ''], esperado: 'cartao' },
      { argumentos: ['btn', '', 'primario'], esperado: 'btn--primario' },
    ],
    ['Comece só com o bloco.', 'Acrescente "__" e "--" quando houver valor.'],
    'Convenções previsíveis podem ser geradas por código.',
  ),
  rec: [
    associar(
      'Associe o conceito ao significado.',
      [
        ['Bloco', 'Componente independente'],
        ['Elemento', 'Parte de um bloco'],
        ['Modificador', 'Variação de aparência ou estado'],
        ['@layer', 'Ordem de prioridade entre grupos'],
      ],
      'Arquitetura de CSS.',
    ),
    completar(
      'Complete o nome BEM do elemento título do bloco cartão.',
      '.cartao___titulo {\n  margin: 0;\n}',
      [{ aceitas: ['__'], feedback: 'Dois sublinhados ligam elemento ao bloco.' }],
      'Padrão BEM.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como manter um CSS grande organizado.',
    modelo:
      'Adoto uma convenção como BEM, uso classes simples de baixa especificidade, organizo em componentes e camadas com @layer e removo CSS morto. Evito ids e !important para que tudo seja fácil de sobrescrever.',
    rubrica: [
      'Citou convenção BEM ou equivalente',
      'Citou baixa especificidade',
      'Citou camadas ou componentes',
    ],
  },
  resumo: [
    'BEM: bloco__elemento--modificador.',
    'Classes simples e baixa especificidade.',
    '@layer organiza a cascata.',
    'Apague CSS morto e documente.',
  ],
  cards: [
    ['BEM?', 'bloco__elemento--modificador.'],
    ['Evitar?', 'ids e !important.'],
    ['Camadas?', '@layer.'],
    ['Utilitários?', 'Classes de uso único.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: convenções, revisão e dívida técnica.',
      'JavaScript: componentes e CSS Modules.',
      'UX/UI Design: design systems.',
    ],
    profissional: 'CSS organizado reduz bugs visuais e acelera a evolução do produto.',
  },
  extra: {
    contexto:
      'Com poucos estilos, qualquer organização serve. Com centenas de regras e várias pessoas, o CSS vira um emaranhado frágil, onde mexer em uma coisa quebra outra. Arquitetura e convenções mantêm o projeto sustentável.',
    fundamentos:
      '**Problemas típicos:** seletores profundos (`.menu ul li a span`), especificidade em escalada, dependência da estrutura HTML, regras repetidas.\n\n**BEM (Bloco, Elemento, Modificador)**\n- **Bloco:** componente independente (`.card`).\n- **Elemento:** parte dele (`.card__titulo`).\n- **Modificador:** variação (`.card--destaque`).\n- Resultado: **seletores de uma classe**, especificidade baixa e nomes autoexplicativos.\n\n**Camadas com `@layer`**\n`@layer reset, base, componentes, utilitarios;` — define a **ordem de prioridade** independentemente da especificidade e da ordem de arquivo. Camadas declaradas **depois** vencem.\n\n**Organização de arquivos (ex.):** `reset/base` (tipografia, variáveis) → `layout` → `componentes` → `utilitários`.\n\n**Princípios**\n1. **Classes, não elementos nem ids**, para estilização.\n2. **Um componente, um arquivo/bloco.**\n3. **Variáveis** para valores de design.\n4. **Evite aninhar demais** (máx. 2–3 níveis).\n5. **Documente** e padronize nomes.\n6. Remova CSS não usado.\n\n**Outras abordagens:** utilitários (Tailwind), CSS Modules, CSS-in-JS: cada uma troca regras globais por **escopo** ou **classes atômicas**; entenda a base antes.',
    casos:
      '**Caso 1 — componente sem conflito.**\n`.card`, `.card__titulo`, `.card--destaque`: alterar o card não afeta outros blocos.\n\n**Caso 2 — prioridade previsível.**\nCom `@layer`, os utilitários sempre vencem os componentes, sem `!important`.\n\n**Caso 3 — seletor frágil.**\n`.sidebar ul li a` quebra se o HTML mudar. Dê uma classe ao link: `.menu__link`.',
  },
});
