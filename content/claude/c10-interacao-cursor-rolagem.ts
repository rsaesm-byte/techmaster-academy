import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl18 = montar({
  id: 'claude.m03.a10',
  titulo: 'Interação e rolagem: cursor, hover, tilt, parallax e narrativa em rolagem',
  objetivo:
    'Criar interfaces que reagem ao cursor, ao toque e à rolagem (hover, tilt 3D, parallax, elementos magnéticos, revelações) com cuidado de acessibilidade e desempenho, e pedir cada um ao Claude.',
  pre: ['claude.m03.a09'],
  min: 50,
  diag: mc(
    'Qual dispositivo não tem "hover"?',
    'Tela de toque',
    [
      ['Mouse', 'O mouse tem hover.'],
      ['Trackpad', 'O trackpad também tem hover.'],
    ],
    'Não dependa de hover para o essencial.',
    0,
  ),
  simples: {
    titulo: 'Interfaces que respondem',
    texto:
      'Interações que fazem um sistema parecer vivo:\n- **Hover e foco:** o elemento reage à aproximação; sempre dê o mesmo efeito ao foco do teclado.\n- **Tilt 3D:** o cartão inclina conforme a posição do mouse.\n- **Magnético:** o botão é levemente atraído pelo cursor.\n- **Cursor personalizado:** um brilho que segue o mouse (só em desktop).\n- **Parallax:** camadas que se movem em velocidades diferentes na rolagem.\n- **Revelações:** itens que aparecem ao entrar na tela, com `IntersectionObserver` ou animações guiadas pela rolagem.\n- **Narrativa em rolagem (scrollytelling):** a página conta uma história conforme você rola.\n\nRegras: nada essencial só no hover; áreas de toque grandes no celular; poucos elementos animados por vez; versão sem movimento.',
    essencial:
      'A interação deve funcionar com mouse, toque e teclado. Hover é bônus, nunca o único caminho.',
    guiado:
      'Para pedir uma interação:\n1. Diga o gatilho (mouse, toque, rolagem).\n2. Diga a resposta (inclinar 8 graus).\n3. Peça o equivalente para teclado e toque.\n4. Peça limite de desempenho.\n5. Peça a versão sem movimento.',
    tecnico:
      'A MDN descreve as animações guiadas por rolagem como animações conduzidas pela posição de rolagem em vez do tempo, com `animation-timeline` (`scroll()` e `view()`) e `animation-range`, e o exemplo da própria página usa `@supports` como proteção; confira o suporte nos navegadores que você atende e ofereça plano B (por exemplo, `IntersectionObserver`). Para parallax, evite mover imagens grandes em cada evento de rolagem; prefira `transform` com `requestAnimationFrame` e desligue com `prefers-reduced-motion`. Fonte: MDN, conferida em 30/12/2026. Fontes de tendências (conferidas em 30/12/2026): Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio; são análises de mercado, use como inspiração.',
  },
  analogia: {
    titulo: 'Um brinquedo que reage',
    texto:
      'Uma caixa de música abre e toca quando você mexe nela. A interface faz o mesmo: responde ao seu gesto. Se o brinquedo só funcionasse de um jeito, quem não alcançasse a manivela ficaria de fora.',
    limites: 'Todo gesto precisa de um caminho alternativo para teclado e toque.',
  },
  demo: {
    titulo: 'Inclinação pelo mouse',
    instrucoes: 'Execute: calcula a inclinação em 4 posições.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function inclinar(x, y, l, a, max) {\n  const nx = (x / l - 0.5) * 2, ny = (y / a - 0.5) * 2;\n  return { rx: -ny * max, ry: nx * max };\n}\nconsole.log(inclinar(0, 0, 200, 100, 10), inclinar(100, 50, 200, 100, 10), inclinar(200, 100, 200, 100, 10));',
    },
  },
  tecnica: {
    titulo: 'Peça o par mouse e teclado',
    texto:
      'Escreva: "O cartão inclina 8 graus com o mouse; ao receber foco pelo teclado ele sobe 4px. Em telas de toque, sem inclinação. Desligue com prefers-reduced-motion."',
  },
  diagrama: {
    titulo: 'Interação responsável',
    nos: [
      { forma: 'inicio', texto: 'Gesto do usuário' },
      { forma: 'decisao', texto: 'Funciona com teclado e toque?' },
      { forma: 'passo', texto: 'Sim: adicione o efeito' },
      { forma: 'fim', texto: 'Não: adicione o caminho alternativo' },
    ],
    descricao: 'Efeito extra, caminho principal sempre.',
  },
  exemplo: {
    titulo: 'Cartão com inclinação e revelação',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const cartao = document.querySelector(".cartao");\nconst reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;\n\nif (!reduzir) {\n  cartao.addEventListener("pointermove", (e) => {\n    const r = cartao.getBoundingClientRect();\n    const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;\n    const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;\n    cartao.style.transform = `rotateX(${-ny * 8}deg) rotateY(${nx * 8}deg)`;\n  });\n  cartao.addEventListener("pointerleave", () => {\n    cartao.style.transform = "";\n  });\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Respeita a preferência de movimento reduzido.' },
      { linha: 5, texto: 'pointermove cobre mouse e caneta.' },
      { linha: 8, texto: 'Converte a posição em um valor de -1 a 1.' },
      { linha: 9, texto: 'Inclina até 8 graus nos dois eixos.' },
    ],
  },
  extra: {
    contexto: 'Interações bem feitas encantam, mas só valem se todos conseguirem usar o sistema.',
    fundamentos:
      '**Hover:** passar o cursor.\n\n**Tilt:** inclinação 3D.\n\n**Parallax:** camadas em velocidades diferentes.\n\n**Scrollytelling:** história guiada pela rolagem.',
    casos:
      '**Caso 1: cartões de produto com tilt.**\n\n**Caso 2: página de história com revelações.**\n\n**Caso 3: botão magnético de chamada.**',
  },
  guiado: [
    mc(
      'Por que não colocar uma ação essencial só no hover?',
      'Porque telas de toque e teclado não têm hover',
      [
        ['Porque hover é proibido', 'Não é proibido, só não pode ser único.'],
        ['Porque hover deixa a página lenta', 'O problema é o acesso, não a lentidão.'],
      ],
      'Caminho alternativo.',
      0,
    ),
    mc(
      'Como tratar o parallax para quem pediu menos movimento?',
      'Desligar ou reduzir bastante o efeito',
      [
        ['Aumentar a velocidade', 'Pioraria o desconforto.'],
        ['Ignorar a preferência', 'Pode causar mal-estar em algumas pessoas.'],
      ],
      'Respeite a preferência.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é rx no centro do cartão?',
      'const ny = (50 / 100 - 0.5) * 2;\nconsole.log(-ny * 10 + 0);',
      ['0'],
      'No centro, ny é 0; logo rx é 0.',
      [{ resposta: '10', feedback: 'No centro não há inclinação.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual recurso detecta um elemento entrando na tela?',
      'IntersectionObserver',
      [
        ['setInterval', 'Seria ineficiente.'],
        ['localStorage', 'Guarda dados, não observa posição.'],
      ],
      'API própria para isso.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva inclinacao(x, y, largura, altura, max): x e y são a posição do cursor dentro do cartão. Calcule nx = (x / largura - 0,5) * 2 e ny = (y / altura - 0,5) * 2, limitando ambos a [-1, 1]. Devolva { rx, ry } com rx = -ny * max e ry = nx * max, arredondados para 1 casa decimal (some 0 ao resultado para evitar -0).',
    'function inclinacao(x, y, largura, altura, max) {\n  // seu código aqui\n}\n',
    'function inclinacao(x, y, largura, altura, max) {\n  const lim = (n) => Math.min(1, Math.max(-1, n));\n  const nx = lim((x / largura - 0.5) * 2);\n  const ny = lim((y / altura - 0.5) * 2);\n  const r = (n) => Math.round(n * 10) / 10 + 0;\n  return { rx: r(-ny * max), ry: r(nx * max) };\n}\n',
    'inclinacao',
    [
      { argumentos: [0, 0, 200, 100, 10], esperado: { rx: 10, ry: -10 } },
      { argumentos: [100, 50, 200, 100, 10], esperado: { rx: 0, ry: 0 } },
      { argumentos: [200, 100, 200, 100, 10], esperado: { rx: -10, ry: 10 } },
      { argumentos: [300, -40, 200, 100, 8], esperado: { rx: 8, ry: 8 } },
      { argumentos: [150, 25, 200, 100, 12], esperado: { rx: 6, ry: 6 } },
    ],
    [
      'Normalize x e y para -1 a 1 e limite.',
      'rx usa o ny invertido; ry usa o nx.',
      'Arredonde a 1 casa e some 0.',
    ],
    'É o cálculo do efeito de inclinação em cartões.',
  ),
  rec: [
    associar(
      'Associe a interação à tecnologia.',
      [
        ['Entrar na tela', 'IntersectionObserver'],
        ['Rolagem guiando a animação', 'animation-timeline'],
        ['Inclinar pelo mouse', 'pointermove'],
        ['Menos movimento', 'prefers-reduced-motion'],
      ],
      'Tecnologias de interação.',
    ),
    completar(
      'Complete o evento do cursor.',
      'cartao.addEventListener("___", mover);',
      [{ aceitas: ['pointermove', 'mousemove'] }],
      'pointermove cobre mouse, caneta e toque.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria um cartão com inclinação ao Claude, de forma acessível.',
    modelo:
      'Pediria inclinação de poucos graus com o cursor, um efeito equivalente para o foco do teclado, nenhuma inclinação em telas de toque, o uso só de transform e a desativação com prefers-reduced-motion.',
    rubrica: [
      'Citou o gatilho e o efeito',
      'Citou teclado ou toque',
      'Citou movimento reduzido ou desempenho',
    ],
  },
  resumo: [
    'Hover é bônus; teclado e toque são o caminho.',
    'Tilt, parallax e revelações dão vida.',
    'Use transform e limite elementos animados.',
    'Respeite prefers-reduced-motion.',
  ],
  cards: [
    ['O que é parallax?', 'Camadas em velocidades diferentes.'],
    ['O que é scrollytelling?', 'História contada pela rolagem.'],
    ['O que detecta entrada na tela?', 'IntersectionObserver.'],
    ['Hover pode ser o único caminho?', 'Não.'],
  ],
  conexoes: {
    disciplinas: ['JavaScript: eventos.', 'Acessibilidade: teclado.', 'Desempenho: transform.'],
    profissional: 'Interações acessíveis encantam mais gente.',
  },
});
