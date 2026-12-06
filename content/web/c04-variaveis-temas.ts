import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs09 = montar({
  id: 'web.m03.a04',
  titulo: 'CSS: variáveis, temas e modo escuro',
  objetivo:
    'Usar custom properties (variáveis CSS) para criar tokens de design, temas claro e escuro e componentes configuráveis.',
  pre: ['web.m03.a03'],
  min: 30,
  diag: mc(
    'Como se declara uma variável CSS?',
    'Com dois hifens no nome, como --cor-primaria: #1d4ed8;',
    [
      ['Com a palavra let antes do nome da variável', 'let é do JavaScript.'],
      [
        'Com um cifrão no início do nome, como $cor: #1d4ed8;',
        'O cifrão é de pré-processadores como Sass.',
      ],
    ],
    'Variáveis CSS começam com --.',
    0,
  ),
  simples: {
    titulo: 'Um valor, vários lugares',
    texto:
      '**Custom properties** guardam valores reutilizáveis:\n\n```\n:root {\n  --cor-primaria: #1d4ed8;\n  --espaco: 1rem;\n}\n.botao {\n  background: var(--cor-primaria);\n  padding: var(--espaco);\n}\n```\n\n- Herdam como outras propriedades e podem ser **redefinidas** em qualquer escopo.\n- `var(--x, valor-padrao)` define um **fallback**.\n- Mudam em **tempo de execução** (inclusive por JavaScript).\n\n**Temas:** redefina as variáveis em um seletor:\n```\n[data-tema="escuro"] {\n  --fundo: #0f172a;\n  --texto: #e2e8f0;\n}\n```\ne acompanhe o sistema com `@media (prefers-color-scheme: dark)`.\n\n**Tokens de design:** nomeie por **função** (`--cor-fundo`, `--cor-destaque`), e não por valor (`--azul`).',
    essencial:
      'Variáveis CSS (--x e var(--x)) centralizam valores e permitem temas, como o modo escuro, mudando só as variáveis.',
    guiado:
      'Para criar um tema:\n1. Declare variáveis em :root.\n2. Use var() nos componentes.\n3. Redefina as variáveis em [data-tema].\n4. Respeite prefers-color-scheme.',
    tecnico:
      'Variáveis são **dinâmicas** (diferente das de pré-processadores, que são compiladas). Podem ser lidas e alteradas com `getComputedStyle` e `style.setProperty`. `color-scheme: light dark` ajusta controles nativos. `@property` registra tipo e permite animar variáveis. Tokens em camadas (primitivos, semânticos, de componente) facilitam manutenção. Guarde a preferência do usuário e evite "flash" de tema errado ao carregar.',
  },
  analogia: {
    titulo: 'Painel de controle central',
    texto:
      'Em vez de trocar cada lâmpada, você muda o botão central e toda a casa ajusta o brilho. As variáveis são esse painel: mudar um valor muda todos os lugares que o usam.',
    limites: 'Um painel físico é um só; variáveis podem ser redefinidas por escopo.',
  },
  demo: {
    titulo: 'Troque o tema',
    instrucoes:
      'Mude as variáveis do tema escuro no CSS ou adicione data-tema="escuro" ao body no HTML.',
    simulacao: {
      tipo: 'editor',
      html: '<body data-tema="escuro">\n  <div class="cartao"><h2>Tema escuro</h2><button>Ação</button></div>\n</body>',
      css: 'body { --fundo: #f8fafc; --texto: #0f172a; --destaque: #1d4ed8; background: var(--fundo); color: var(--texto); font-family: system-ui; padding: 20px; }\nbody[data-tema="escuro"] { --fundo: #0f172a; --texto: #e2e8f0; --destaque: #60a5fa; }\n.cartao { border: 2px solid var(--destaque); border-radius: 12px; padding: 16px; max-width: 240px; }\nbutton { background: var(--destaque); color: var(--fundo); border: 0; padding: 8px 14px; border-radius: 8px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Boas práticas',
    texto:
      '- Nomeie por função, não por valor.\n- Declare em :root.\n- Use fallbacks quando necessário.\n- Teste contraste em cada tema.',
  },
  diagrama: {
    titulo: 'Tema claro e escuro',
    nos: [
      { forma: 'inicio', texto: 'Declarar variáveis em :root' },
      { forma: 'passo', texto: 'Usar var() nos componentes' },
      { forma: 'passo', texto: 'Redefinir variáveis para o tema escuro' },
      { forma: 'fim', texto: 'Alternar por atributo ou preferência do sistema' },
    ],
    descricao: 'Muda o valor, não cada regra.',
  },
  exemplo: {
    titulo: 'Variáveis e tema',
    codigo: {
      linguagem: 'css',
      fonte:
        'body {\n  --fundo: #f8fafc;\n  --texto: #0f172a;\n}\nbody[data-tema="escuro"] {\n  --fundo: #0f172a;\n  --texto: #e2e8f0;\n}\nmain {\n  background: var(--fundo);\n  color: var(--texto);\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Valores do tema claro.' },
      { linha: 6, texto: 'Redefine no tema escuro.' },
      { linha: 10, texto: 'Os componentes usam var() e acompanham o tema.' },
    ],
  },
  guiado: [
    prever(
      'Qual será a cor do texto?',
      'body {\n  --texto: green;\n}\np {\n  color: var(--texto);\n}',
      ['green', 'verde'],
      'A variável vale green e o p a usa.',
      [],
      [],
      'css',
    ),
    mc(
      'Para que serve o segundo valor em var(--x, azul)?',
      'Ser usado se a variável não estiver definida',
      [
        [
          'Substituir sempre o valor da variável por um valor fixo',
          'Só vale se a variável não existir.',
        ],
        ['Definir o tamanho da fonte do elemento escolhido', 'Não define tamanho de fonte.'],
      ],
      'Fallback.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual variável o botão usa?',
      '.btn {\n  background: var(--destaque);\n}',
      ['--destaque', 'destaque'],
      'var() recebe o nome com os dois hifens.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que nomear variáveis por função (--cor-fundo)?',
      'Para trocar o valor sem tornar o nome enganoso',
      [
        [
          'Para o navegador carregar a variável mais rápido na página',
          'Não há ganho de velocidade.',
        ],
        ['Porque variáveis com nomes de cor deixam de funcionar', 'Funcionam, mas ficam confusas.'],
      ],
      'O nome descreve o papel.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva resolverVariavel(nome, temas, tema): devolva temas[tema][nome]; se não existir nesse tema, use temas.claro[nome].',
    'function resolverVariavel(nome, temas, tema) {\n  // seu código aqui\n}',
    'function resolverVariavel(nome, temas, tema) {\n  const t = temas[tema];\n  if (t && nome in t) return t[nome];\n  return temas.claro[nome];\n}',
    'resolverVariavel',
    [
      {
        argumentos: [
          '--fundo',
          { claro: { '--fundo': '#fff', '--texto': '#000' }, escuro: { '--fundo': '#000' } },
          'escuro',
        ],
        esperado: '#000',
      },
      {
        argumentos: [
          '--texto',
          { claro: { '--fundo': '#fff', '--texto': '#000' }, escuro: { '--fundo': '#000' } },
          'escuro',
        ],
        esperado: '#000',
      },
      { argumentos: ['--fundo', { claro: { '--fundo': '#fff' } }, 'claro'], esperado: '#fff' },
    ],
    ['Veja se o tema tem o nome.', 'Senão, use o tema claro.'],
    'É o fallback de herança dos temas.',
  ),
  rec: [
    associar(
      'Associe o recurso ao uso.',
      [
        [':root', 'Escopo global das variáveis'],
        ['var(--x)', 'Usa o valor da variável'],
        ['prefers-color-scheme', 'Acompanha o tema do sistema'],
        ['color-scheme', 'Ajusta controles nativos ao tema'],
      ],
      'Temas em CSS.',
    ),
    completar(
      'Complete para usar a variável --cor.',
      'p {\n  color: ___(--cor);\n}',
      [{ aceitas: ['var'], feedback: 'A função var() lê a variável.' }],
      'Aceita fallback.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como criar um modo escuro com variáveis CSS.',
    modelo:
      'Declaro variáveis como --fundo e --texto em :root e uso var() nos componentes. Para o modo escuro, redefino essas variáveis em um seletor como [data-tema="escuro"] ou em prefers-color-scheme: dark, sem mexer em cada regra, e confiro o contraste.',
    rubrica: [
      'Citou declarar e usar variáveis',
      'Citou redefinir no tema escuro',
      'Citou contraste ou prefers-color-scheme',
    ],
  },
  resumo: [
    'Variáveis: --nome e var(--nome).',
    'Temas redefinem as variáveis.',
    'Nomeie por função.',
    'Confira contraste em cada tema.',
  ],
  cards: [
    ['Sintaxe?', '--nome e var(--nome).'],
    ['Fallback?', 'var(--x, valor).'],
    ['Mudar por JS?', 'style.setProperty.'],
    ['Acompanhar o sistema?', 'prefers-color-scheme.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: setProperty e localStorage para guardar o tema.',
      'UX/UI Design: tokens e design systems.',
      'Acessibilidade: contraste e preferências do usuário.',
    ],
    profissional: 'Design systems profissionais são construídos sobre variáveis e tokens.',
  },
  extra: {
    contexto:
      'Alterar uma cor de marca em 80 lugares é pedir erro. Variáveis CSS (custom properties) centralizam valores e permitem **temas** (claro/escuro) com poucas linhas, mudando em tempo de execução.',
    fundamentos:
      '**Declarar e usar**\n`:root { --cor-primaria: #1a73e8; --espaco: 1rem; }`\n`.botao { background: var(--cor-primaria); padding: var(--espaco); }`\n- Valor reserva: `var(--cor, #333)`.\n- Herdam como outras propriedades e podem ser **redefinidas em qualquer escopo**: `.card.perigo { --cor-primaria: #c0392b; }`.\n- Funcionam com `calc()`: `calc(var(--espaco) * 2)`.\n- **Diferente de variáveis de pré-processadores:** existem em tempo de execução e podem ser alteradas pelo JavaScript: `el.style.setProperty("--cor", "red")`.\n\n**Tokens de design:** nomeie pelo **papel**, não pelo valor (`--cor-texto`, `--superficie`, não `--cinza-escuro`).\n\n**Tema escuro**\n- Defina o conjunto no `:root` e sobrescreva em `[data-tema="escuro"]` ou em `@media (prefers-color-scheme: dark)`.\n- `color-scheme: light dark;` ajusta controles nativos.\n- Permita **escolha manual** e guarde em `localStorage`; evite "piscar" aplicando o tema antes de renderizar.\n\n**Cuidados**\n- Recalcule **contraste** nos dois temas.\n- Imagens e sombras também precisam de ajustes.\n- Evite variáveis demais.',
    casos:
      '**Caso 1 — troca de marca.**\nMudar `--cor-primaria` em um único lugar atualiza botões, links e destaques em todo o site.\n\n**Caso 2 — modo escuro.**\n`:root[data-tema="escuro"] { --fundo: #121212; --texto: #eee; }` e o resto do CSS usa `var(--fundo)`.\n\n**Caso 3 — variação local.**\nUm alerta redefine `--cor-primaria` dentro de `.alerta`; só seus filhos mudam.',
  },
});
