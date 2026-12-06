import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs12 = montar({
  id: 'web.m04.a02',
  titulo: 'CSS e acessibilidade: foco, contraste e movimento',
  objetivo:
    'Aplicar critérios WCAG em CSS: foco visível, contraste, tamanho de alvo, zoom, movimento e preferências do usuário.',
  pre: ['web.m04.a01'],
  min: 30,
  diag: mc(
    'Qual é a prática correta para o indicador de foco?',
    'Mantê-lo visível e com bom contraste, estilizando-o se necessário',
    [
      [
        'Remover o outline em todos os elementos para o visual ficar limpo',
        'Usuários de teclado ficam perdidos.',
      ],
      [
        'Mostrá-lo só quando o mouse passa por cima do elemento',
        'Foco é do teclado, e não do mouse.',
      ],
    ],
    'Foco visível é requisito.',
    0,
  ),
  simples: {
    titulo: 'Acessível por padrão',
    texto:
      'CSS afeta muito a acessibilidade. Pontos-chave (WCAG):\n\n- **Foco visível:** nunca remova `outline` sem alternativa; use `:focus-visible`.\n- **Contraste:** 4,5:1 para texto normal, 3:1 para texto grande e componentes de interface.\n- **Não só cor:** acrescente texto, ícone ou sublinhado.\n- **Zoom e texto:** use `rem`, permita zoom até 200% sem perder conteúdo; evite alturas fixas que cortam texto.\n- **Alvos de toque:** pelo menos 24 px (mínimo WCAG 2.2) e idealmente 44 px.\n- **Movimento:** `prefers-reduced-motion`.\n- **Esconder com cuidado:** `display: none` e `visibility: hidden` escondem de **todos**; para esconder só visualmente, use a classe `.sr-only`.\n- **Preferências:** `prefers-color-scheme`, `prefers-contrast`, `forced-colors` (modo de alto contraste).\n- **Ordem visual:** `order` e grid não mudam a ordem do teclado: mantenha coerência.\n\nTeste com **teclado**, **zoom**, **leitor de tela** e ferramentas automáticas (que pegam só parte dos problemas).',
    essencial:
      'Foco visível, contraste, não depender só de cor, alvos de toque, zoom e movimento reduzido: o CSS acessível respeita o usuário.',
    guiado:
      'Checklist de teste:\n1. Navegue só com Tab.\n2. Dê zoom de 200%.\n3. Confira o contraste.\n4. Ative movimento reduzido.',
    tecnico:
      'No modo `forced-colors`, o sistema substitui cores: use `border` em vez de depender de `background` para delimitar controles. `outline` com `offset` e contraste de 3:1 contra o fundo atende ao foco. O padrão `.sr-only` usa `position: absolute; clip` para esconder só visualmente. A acessibilidade combina **HTML semântico**, **ARIA** quando necessário e CSS cuidadoso. No Brasil, a **LBI** e o **eMAG** referenciam a acessibilidade digital.',
  },
  analogia: {
    titulo: 'Rampa de acesso',
    texto:
      'Uma rampa não atrapalha quem usa escada, e ajuda muito mais gente. Recursos de acessibilidade em CSS beneficiam todos: foco visível ajuda quem digita rápido; bom contraste ajuda quem usa o celular ao sol.',
    limites: 'Uma rampa é construída uma vez; a acessibilidade precisa ser testada a cada mudança.',
  },
  demo: {
    titulo: 'Foco e alvo',
    instrucoes: 'Use Tab para focar nos botões. Aumente o alvo e mude o outline, sem removê-lo.',
    simulacao: {
      tipo: 'editor',
      html: '<button class="b">Salvar</button>\n<button class="b">Cancelar</button>\n<a href="#" class="b">Ajuda</a>',
      css: 'body { font-family: system-ui; padding: 20px; }\n.b { display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; margin-right: 8px; border: 2px solid #1d4ed8; border-radius: 10px; background: white; color: #1e3a8a; text-decoration: none; font-size: 1rem; }\n.b:focus-visible { outline: 3px solid #f59e0b; outline-offset: 3px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Checklist rápido',
    texto:
      '- Foco visível (3:1).\n- Contraste 4,5:1 / 3:1.\n- Alvos de 44 px.\n- Zoom de 200%.\n- Movimento reduzido.',
  },
  diagrama: {
    titulo: 'Teste manual',
    nos: [
      { forma: 'inicio', texto: 'Navegar só com o teclado' },
      { forma: 'passo', texto: 'Verificar o foco visível' },
      { forma: 'passo', texto: 'Dar zoom de 200%' },
      { forma: 'fim', texto: 'Testar com leitor de tela e alto contraste' },
    ],
    descricao: 'Automático não basta.',
  },
  exemplo: {
    titulo: 'Texto só para leitores de tela',
    codigo: {
      linguagem: 'css',
      fonte:
        '.sr-only {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Esconde só visualmente.' },
      { linha: 4, texto: 'Continua disponível para leitores de tela.' },
    ],
  },
  guiado: [
    prever(
      'Este CSS é uma boa prática?',
      'button:focus {\n  outline: none;\n}',
      ['não', 'nao'],
      'Remover o outline sem alternativa prejudica quem navega pelo teclado.',
      [{ resposta: 'sim', feedback: 'Sem foco visível, o usuário de teclado se perde.' }],
      [],
      'css',
    ),
    mc(
      'Qual é a melhor forma de indicar um erro em um campo?',
      'Cor, ícone e texto explicando o problema',
      [
        ['Apenas mudar a borda do campo para vermelho', 'Quem não distingue cores não percebe.'],
        [
          'Apenas fazer o campo tremer por meio de uma animação',
          'Movimento pode não ser percebido.',
        ],
      ],
      'Não dependa só da cor.',
      0,
    ),
  ],
  indep: [
    prever(
      'display: none esconde o elemento de quem?',
      '.x {\n  display: none;\n}',
      ['todos', 'de todos'],
      'Também some para leitores de tela.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual tamanho de alvo de toque é recomendado?',
      'Cerca de 44 por 44 pixels, confortável para o toque',
      [
        ['4 por 4 pixels, para economizar espaço nas telas', 'Pequeno demais.'],
        ['Qualquer tamanho, pois o dedo se ajusta ao alvo', 'Alvos pequenos geram erros.'],
      ],
      'Alvos maiores reduzem erros.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva aprovadoAA(razao, textoGrande): devolva true se razao >= 4.5 (texto normal) ou razao >= 3 (texto grande).',
    'function aprovadoAA(razao, textoGrande) {\n  // seu código aqui\n}',
    'function aprovadoAA(razao, textoGrande) {\n  return razao >= (textoGrande ? 3 : 4.5);\n}',
    'aprovadoAA',
    [
      { argumentos: [4.5, false], esperado: true },
      { argumentos: [4.4, false], esperado: false },
      { argumentos: [3, true], esperado: true },
    ],
    ['O mínimo depende do tamanho do texto.', 'Compare com >=.'],
    'É a verificação que ferramentas de contraste fazem.',
  ),
  rec: [
    associar(
      'Associe a prática ao benefício.',
      [
        [':focus-visible', 'Mostra onde o teclado está'],
        ['prefers-reduced-motion', 'Respeita quem evita movimento'],
        ['Alvos de 44 px', 'Reduz erros de toque'],
        ['.sr-only', 'Texto só para leitores de tela'],
      ],
      'CSS acessível.',
    ),
    completar(
      'Complete para respeitar movimento reduzido.',
      '@media (prefers-___-motion: reduce) {\n  * { animation: none; }\n}',
      [{ aceitas: ['reduced'], feedback: 'prefers-reduced-motion.' }],
      'Reduz animações.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique quatro cuidados de CSS que melhoram a acessibilidade.',
    modelo:
      'Mantenho o foco visível com :focus-visible, garanto contraste de 4,5:1, não dependo só da cor para informar e respeito prefers-reduced-motion. Também uso alvos de toque grandes e testo com teclado e zoom.',
    rubrica: ['Citou foco visível', 'Citou contraste', 'Citou cor, movimento ou alvos'],
  },
  resumo: [
    'Foco visível sempre.',
    'Contraste 4,5:1 / 3:1.',
    'Não dependa só da cor.',
    'Respeite movimento reduzido e zoom.',
  ],
  cards: [
    ['Foco do teclado?', ':focus-visible.'],
    ['Alvo mínimo?', '24 px (ideal 44 px).'],
    ['Esconder só visualmente?', '.sr-only.'],
    ['Alto contraste?', 'forced-colors.'],
  ],
  conexoes: {
    disciplinas: [
      'HTML: semântica e ARIA.',
      'UX/UI Design: design inclusivo.',
      'Legislação: LBI e eMAG no Brasil.',
    ],
    profissional: 'Acessibilidade amplia o público e, em muitos casos, é obrigação legal.',
  },
  extra: {
    contexto:
      'Acessibilidade não é "extra": é qualidade básica. Milhões de pessoas usam teclado, leitores de tela, ampliação ou têm sensibilidade a movimento. O CSS influencia diretamente se elas conseguem usar o site.',
    fundamentos:
      '**Foco**\n- O **foco visível** mostra a quem usa teclado onde está.\n- **Nunca** `outline: none` sem substituto. Prefira `:focus-visible` com contorno de contraste suficiente (3:1) e `outline-offset`.\n- Ordem visual coerente com a ordem do HTML (cuidado com `order` e `position`).\n\n**Contraste**\n- Texto: 4,5:1 (3:1 se for grande); componentes de interface e foco: 3:1.\n- Verifique estados (`hover`, `disabled`) e **modo escuro**.\n- Não use só cor para indicar estado; combine com texto, ícone ou sublinhado.\n\n**Movimento**\n- `prefers-reduced-motion: reduce` para reduzir animações.\n- Evite paralaxe e rolagem "sequestrada".\n\n**Tamanho e espaço**\n- Respeite zoom de 200% e **reflow** em 320 px sem rolagem horizontal.\n- Texto em `rem`; evite alturas fixas que cortem texto ampliado.\n- Alvos de toque ≥ 44 px (WCAG recomenda 24 px no mínimo).\n\n**Ocultar corretamente**\n- `display: none` / `visibility: hidden` escondem **de todos**, inclusive leitores de tela.\n- Classe **`.sr-only`** esconde visualmente, mas mantém para leitores de tela (posicionamento absoluto, 1px, `clip`).\n\n**Outros:** `forced-colors` (modo de alto contraste), `prefers-contrast`, e **teste com teclado** (Tab/Shift+Tab/Enter/Espaço) e com leitor de tela.',
    casos:
      '**Caso 1 — link sem foco.**\nO reset do projeto removeu os contornos. Resultado: usuários de teclado se perdem. Restaure com `:focus-visible`.\n\n**Caso 2 — animação de rolagem.**\nPara quem tem sensibilidade vestibular, o efeito causa enjoo. A media query desliga o movimento.\n\n**Caso 3 — texto cortado ao ampliar.**\nAltura fixa em px esconde parte do conteúdo. Use `min-height` e unidades relativas.',
  },
});
