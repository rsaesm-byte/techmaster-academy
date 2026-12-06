import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs10 = montar({
  id: 'web.m03.a05',
  titulo: 'CSS: transições e animações',
  objetivo: 'Animar com transition e @keyframes de forma suave, acessível e eficiente.',
  pre: ['web.m03.a04'],
  min: 30,
  diag: mc(
    'Qual é a diferença entre transition e animation?',
    'Transition vai de um estado a outro; animation usa @keyframes com etapas',
    [
      [
        'Transition só funciona em imagens e animation só em textos de página',
        'Ambas funcionam em vários elementos.',
      ],
      ['Não há diferença; são dois nomes para a mesma propriedade', 'São recursos diferentes.'],
    ],
    'Transition: A para B. Animation: roteiro com etapas.',
    0,
  ),
  simples: {
    titulo: 'Movimento com propósito',
    texto:
      '**Transições** suavizam a mudança entre dois estados:\n\n```\n.botao { background: #1d4ed8; transition: background 200ms ease; }\n.botao:hover { background: #1e40af; }\n```\n\n**Animações** usam `@keyframes`:\n\n```\n@keyframes pulsa { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }\n.alerta { animation: pulsa 1s infinite; }\n```\n\n- **Duração** de 150 a 300 ms para microinterações; **easing** (`ease`, `ease-out`, `cubic-bezier`).\n- **Anime `transform` e `opacity`**: são baratos (rodam na GPU). Evite animar `width`, `height`, `top` e `margin`, que forçam novo layout.\n- **Acessibilidade:** respeite `@media (prefers-reduced-motion: reduce)` reduzindo ou removendo movimento. Evite piscar mais de 3 vezes por segundo.\n- Movimento deve **comunicar** (feedback, hierarquia), e não só enfeitar.',
    essencial:
      'Transition para A→B, @keyframes para roteiros. Anime transform e opacity, e respeite prefers-reduced-motion.',
    guiado:
      'Para animar bem:\n1. Escolha transition ou keyframes.\n2. Anime transform e opacity.\n3. Duração de 150-300 ms.\n4. Reduza com prefers-reduced-motion.',
    tecnico:
      'O navegador passa por **layout, pintura e composição**; animar `transform` e `opacity` só aciona a composição. `will-change` deve ser usado com parcimônia. A **Web Animations API** (`element.animate`) dá controle por JS. Transições de visualização (`view-transition`) animam trocas de página. Teste em dispositivos modestos: 60 fps é a meta.',
  },
  analogia: {
    titulo: 'Elevador suave',
    texto:
      'Um elevador que parte e para de repente incomoda; um que acelera e desacelera de forma suave parece natural. O easing faz isso com as animações.',
    limites: 'Elevadores têm física real; em CSS o easing é uma curva que você escolhe.',
  },
  demo: {
    titulo: 'Botão vivo',
    instrucoes:
      'Passe o mouse no botão e veja a transição. Mude a duração e o easing, e teste a animação de pulso.',
    simulacao: {
      tipo: 'editor',
      html: '<button class="b">Passe o mouse</button>\n<span class="p"></span>',
      css: 'body { font-family: system-ui; padding: 24px; }\n.b { background: #1d4ed8; color: white; border: 0; padding: 12px 18px; border-radius: 10px; transition: transform 200ms ease-out, background 200ms; }\n.b:hover { transform: translateY(-4px); background: #1e40af; }\n.p { display: inline-block; width: 18px; height: 18px; margin-left: 16px; border-radius: 50%; background: crimson; animation: pulsa 1.2s ease-in-out infinite; }\n@keyframes pulsa { 50% { transform: scale(1.5); opacity: .5; } }\n@media (prefers-reduced-motion: reduce) { .p { animation: none; } .b { transition: none; } }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Barato x caro',
    texto:
      '- Barato: transform, opacity.\n- Médio: color, background.\n- Caro: width, height, top, left, margin.',
  },
  diagrama: {
    titulo: 'Escolha do recurso',
    nos: [
      { forma: 'inicio', texto: 'Qual é a mudança?' },
      { forma: 'decisao', texto: 'Vai de um estado a outro?' },
      { forma: 'passo', texto: 'Sim: transition' },
      { forma: 'fim', texto: 'Não, tem etapas: @keyframes' },
    ],
    descricao: 'Simples: transition; roteiro: keyframes.',
  },
  exemplo: {
    titulo: 'Transição e movimento reduzido',
    codigo: {
      linguagem: 'css',
      fonte:
        '.card {\n  transition: transform 200ms ease-out;\n}\n.card:hover {\n  transform: translateY(-4px);\n}\n@media (prefers-reduced-motion: reduce) {\n  .card { transition: none; }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Anima apenas transform.' },
      { linha: 5, texto: 'Sobe 4 px no hover.' },
      { linha: 7, texto: 'Respeita a preferência de movimento reduzido.' },
    ],
  },
  guiado: [
    prever(
      'Qual propriedade está sendo animada?',
      '.a {\n  transition: opacity 300ms;\n}',
      ['opacity', 'opacidade'],
      'A transição se aplica à propriedade opacity.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que preferir animar transform em vez de width?',
      'Porque transform é mais barato e não força novo layout',
      [
        ['Porque width só pode ser alterado por JavaScript', 'Width pode ser alterado por CSS.'],
        [
          'Porque transform muda o tamanho de todos os elementos',
          'Transform afeta só o elemento animado.',
        ],
      ],
      'Menos trabalho para o navegador.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual valor está sendo repetido infinitamente?',
      '.p {\n  animation: pulsa 1s infinite;\n}',
      ['pulsa'],
      'O nome da animação definida em @keyframes é pulsa.',
      [],
      [],
      'css',
    ),
    mc(
      'Para que serve prefers-reduced-motion?',
      'Para reduzir ou tirar animações de quem prefere menos movimento',
      [
        ['Para tornar as animações mais rápidas em celulares lentos', 'Não é para velocidade.'],
        ['Para esconder a página quando o usuário rola o conteúdo', 'Não esconde páginas.'],
      ],
      'Acessibilidade vestibular.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva interpolar(inicio, fim, t, easing): devolva inicio + (fim - inicio) * p, onde p = t (se easing for "linear") ou t*t (se "ease-in").',
    'function interpolar(inicio, fim, t, easing) {\n  // seu código aqui\n}',
    'function interpolar(inicio, fim, t, easing) {\n  const p = easing === "ease-in" ? t * t : t;\n  return inicio + (fim - inicio) * p;\n}',
    'interpolar',
    [
      { argumentos: [0, 100, 0.5, 'linear'], esperado: 50 },
      { argumentos: [0, 100, 0.5, 'ease-in'], esperado: 25 },
      { argumentos: [10, 20, 0, 'linear'], esperado: 10 },
    ],
    ['Calcule o progresso p conforme o easing.', 'Depois aplique a fórmula linear.'],
    'É o que o navegador faz quadro a quadro.',
  ),
  rec: [
    associar(
      'Associe o conceito ao significado.',
      [
        ['transition', 'Muda suavemente entre dois estados'],
        ['@keyframes', 'Roteiro com várias etapas'],
        ['easing', 'Curva de aceleração do movimento'],
        ['prefers-reduced-motion', 'Preferência por menos movimento'],
      ],
      'Movimento em CSS.',
    ),
    completar(
      'Complete para animar com um roteiro.',
      '@___ pulsa {\n  50% { transform: scale(1.2); }\n}',
      [{ aceitas: ['keyframes'], feedback: 'Define as etapas.' }],
      'Usado em animation-name.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como animar de forma suave e acessível.',
    modelo:
      'Uso transition ou @keyframes com duração curta e animo principalmente transform e opacity, que são baratos. Respeito prefers-reduced-motion reduzindo ou removendo o movimento e evito piscadas rápidas.',
    rubrica: [
      'Citou transition ou keyframes',
      'Citou transform e opacity',
      'Citou prefers-reduced-motion',
    ],
  },
  resumo: [
    'transition: A→B; keyframes: roteiro.',
    'Anime transform e opacity.',
    'Duração de 150-300 ms em microinterações.',
    'Respeite prefers-reduced-motion.',
  ],
  cards: [
    ['O que animar?', 'transform e opacity.'],
    ['Roteiro?', '@keyframes.'],
    ['Movimento reduzido?', 'prefers-reduced-motion.'],
    ['Meta de fps?', '60.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: Web Animations API e requestAnimationFrame.',
      'UX/UI Design: microinterações e feedback.',
      'Acessibilidade: movimento e epilepsia fotossensível.',
    ],
    profissional: 'Movimento bem usado melhora a compreensão e passa qualidade ao produto.',
  },
  extra: {
    contexto:
      'Movimento bem usado orienta o olhar, dá feedback e deixa a interface viva; mal usado, cansa e atrapalha (ou até causa mal-estar em algumas pessoas). Transições e animações em CSS são leves e fáceis, desde que usadas com critério.',
    fundamentos:
      '**Transição:** muda **suavemente** entre dois estados.\n`.botao { transition: background-color .2s ease, transform .2s ease; }` e `.botao:hover { transform: translateY(-2px); }`\n- Propriedades: o que anima, duração, **easing** (`ease`, `ease-in-out`, `cubic-bezier`) e atraso.\n\n**Animação com keyframes**\n`@keyframes pulsar { from { transform: scale(1); } to { transform: scale(1.1); } }`\n`.icone { animation: pulsar 1s ease-in-out infinite alternate; }`\n- `animation-iteration-count`, `animation-direction`, `animation-fill-mode`, `animation-play-state`.\n\n**Desempenho:** anime **`transform`** e **`opacity`** (rodam na GPU, sem recalcular layout). Evite animar `width`, `height`, `top`, `left`.\n\n**Transform:** `translate`, `scale`, `rotate`; `transform-origin`.\n\n**Acessibilidade**\n- **`@media (prefers-reduced-motion: reduce)`** → reduza ou desligue animações.\n- Evite piscar mais de 3 vezes por segundo.\n- Dê controle de pausa em movimentos longos.\n\n**Boas práticas**\n- Duração curta: **150–300 ms** para interações.\n- Movimento com **propósito** (feedback, orientação), não decoração excessiva.\n- Teste em aparelhos modestos.',
    casos:
      '**Caso 1 — botão responsivo ao toque.**\n`transition: transform .15s` e `:active { transform: scale(.97); }` dão sensação física.\n\n**Caso 2 — animação travando.**\nAnimar `left` força recálculo de layout. Troque por `transform: translateX()`.\n\n**Caso 3 — respeito à preferência.**\n`@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }`.',
  },
});
