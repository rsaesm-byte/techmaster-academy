import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl12 = montar({
  id: 'claude.m03.a04',
  titulo: 'Movimento com JavaScript, Canvas e 3D: partículas, física e cenas',
  objetivo:
    'Entender o laço de animação (requestAnimationFrame), o tempo entre quadros (delta time), partículas e física simples, e saber quando pedir Canvas, WebGL ou Three.js ao Claude.',
  pre: ['claude.m03.a03'],
  min: 50,
  diag: mc(
    'O que é o "delta time" em uma animação?',
    'O tempo decorrido desde o quadro anterior',
    [
      ['O número total de quadros desenhados', 'Isso seria uma contagem de quadros.'],
      ['A cor do fundo', 'Não tem relação com cor.'],
    ],
    'Movimento proporcional ao tempo, não ao número de quadros.',
    0,
  ),
  simples: {
    titulo: 'Quando o CSS não basta',
    texto:
      'CSS resolve interface. Para **partículas, jogos, visualizações e cenas 3D** você precisa de código que desenha **a cada quadro**:\n- **`requestAnimationFrame`:** pede ao navegador para chamar sua função antes do próximo desenho (cerca de 60 vezes por segundo).\n- **Delta time:** a cada chamada, calcule quanto tempo passou e mova as coisas **em função do tempo**; assim a animação tem a mesma velocidade em telas de 60 Hz ou 144 Hz.\n- **Canvas 2D:** uma tela de pixels em que você desenha formas; ótima para partículas e gráficos.\n- **WebGL e Three.js:** 3D acelerado pela placa de vídeo; o Three.js simplifica cenas, câmeras, luzes e modelos.\n\nA física simples cabe em duas linhas: **velocidade += gravidade × dt** e **posição += velocidade × dt**. Um **quique** inverte a velocidade e perde energia.',
    essencial:
      'Laço por quadro com delta time. Canvas para 2D, Three.js para 3D. Velocidade e posição dependem do tempo, não dos quadros.',
    guiado:
      'Para pedir movimento em código:\n1. Diga o efeito (chuva de partículas, rastro do mouse).\n2. Diga a tecnologia (Canvas 2D ou Three.js).\n3. Peça delta time e limite de partículas.\n4. Peça pausa quando a aba estiver oculta.\n5. Peça movimento reduzido.',
    tecnico:
      'Em um laço de animação, nunca aloque objetos novos a cada quadro se puder reaproveitá-los (um "pool" de partículas); isso evita pausas do coletor de lixo. Limite a quantidade de partículas e reduza em aparelhos fracos. Pause o laço quando a aba estiver oculta e respeite `prefers-reduced-motion` (uma opção é mostrar o efeito parado). Este projeto TechMaster já usa Three.js em cenas 3D e tem um orçamento de tamanho para elas; ao pedir 3D, peça também o custo em kilobytes e um fallback estático.',
  },
  analogia: {
    titulo: 'Flipbook (livro de desenhos)',
    texto:
      'Um flipbook é feito de desenhos folheados rápido. Cada quadro é uma página; o delta time é a velocidade com que você folheia. Se você folheia mais devagar, quer que o personagem ande a mesma distância por segundo, não por página.',
    limites:
      'No flipbook a velocidade é a mão de quem folheia; no navegador, ela varia com a tela e a carga do aparelho.',
  },
  demo: {
    titulo: 'Uma bolinha em queda',
    instrucoes: 'Execute: simula 1 segundo de queda com quique.',
    simulacao: {
      tipo: 'js',
      codigo:
        'let y = 0, vy = 0;\nconst g = 500, chao = 100, dt = 1 / 60;\nfor (let q = 0; q < 60; q++) {\n  vy += g * dt;\n  y += vy * dt;\n  if (y > chao) { y = chao; vy = -vy * 0.6; }\n}\nconsole.log(y.toFixed(1), vy.toFixed(1));',
    },
  },
  tecnica: {
    titulo: 'Peça limites e pausa',
    texto:
      'Ao pedir partículas, escreva: "no máximo 150 partículas, reaproveite os objetos, use delta time, pause com a aba oculta e desligue com prefers-reduced-motion". Isso evita o efeito bonito que trava o celular.',
  },
  diagrama: {
    titulo: 'O laço de animação',
    nos: [
      { forma: 'inicio', texto: 'requestAnimationFrame' },
      { forma: 'passo', texto: 'Calcular delta time' },
      { forma: 'passo', texto: 'Atualizar posições e desenhar' },
      { forma: 'decisao', texto: 'Aba visível?' },
      { forma: 'fim', texto: 'Sim: próximo quadro' },
    ],
    descricao: 'Cada quadro atualiza e desenha.',
  },
  exemplo: {
    titulo: 'Laço com delta time no Canvas',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const canvas = document.querySelector("canvas");\nconst ctx = canvas.getContext("2d");\nconst particula = { x: 20, y: 0, vy: 0 };\nlet anterior = performance.now();\n\nfunction quadro(agora) {\n  const dt = Math.min((agora - anterior) / 1000, 0.05);\n  anterior = agora;\n  particula.vy += 500 * dt;\n  particula.y += particula.vy * dt;\n  ctx.clearRect(0, 0, canvas.width, canvas.height);\n  ctx.fillRect(particula.x, particula.y, 6, 6);\n  requestAnimationFrame(quadro);\n}\nrequestAnimationFrame(quadro);',
    },
    comentarios: [
      { linha: 5, texto: 'Guarda o instante do quadro anterior.' },
      { linha: 8, texto: 'Delta time em segundos, com teto para evitar saltos.' },
      { linha: 10, texto: 'Velocidade aumenta com a gravidade vezes o tempo.' },
      { linha: 14, texto: 'Pede o próximo quadro.' },
    ],
  },
  extra: {
    contexto:
      'Movimento por código abre jogos, visualizações e cenas 3D, mas exige cuidado com desempenho e acessibilidade.',
    fundamentos:
      '**requestAnimationFrame:** laço sincronizado com a tela.\n\n**Delta time:** tempo entre quadros.\n\n**Canvas 2D:** desenho por pixels.\n\n**Three.js:** biblioteca de 3D sobre WebGL.',
    casos:
      '**Caso 1: fundo de partículas.**\n\n**Caso 2: gráfico animado.**\n\n**Caso 3: cena 3D de produto.**',
  },
  guiado: [
    mc(
      'Por que usar delta time?',
      'Para o movimento ter a mesma velocidade em telas diferentes',
      [
        ['Para gastar mais bateria', 'O objetivo é consistência.'],
        ['Para o código ficar menor', 'Não muda o tamanho do código.'],
      ],
      'Movimento em função do tempo.',
      0,
    ),
    mc(
      'O que fazer ao pedir milhares de partículas?',
      'Limitar a quantidade e reaproveitar objetos',
      [
        ['Criar milhares de objetos novos a cada quadro', 'Isso causa pausas e lentidão.'],
        [
          'Desenhar tudo no CSS com uma div cada',
          'Milhares de elementos no DOM também são pesados.',
        ],
      ],
      'Limite e reaproveitamento.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o valor de vy ao final?',
      'let vy = 0;\nconst g = 10, dt = 0.5;\nfor (let i = 0; i < 2; i++) vy += g * dt;\nconsole.log(vy);',
      ['10'],
      'Duas vezes 10 × 0,5 = 5 + 5 = 10.',
      [{ resposta: '5', feedback: 'Ele soma duas vezes, não uma.' }],
      [],
      'javascript',
    ),
    mc(
      'Quando pausar o laço de animação?',
      'Quando a aba está oculta ou o usuário pediu menos movimento',
      [
        ['Nunca', 'Gasta bateria à toa.'],
        ['Só quando o navegador fechar', 'O objetivo é economizar antes disso.'],
      ],
      'Desempenho e acessibilidade.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva passoParticula(p, dt): p é { y, vy } (posição vertical, com o eixo y crescendo para baixo, e velocidade). Aplique a gravidade 500: vy = vy + 500 * dt; depois y = y + vy * dt. Se o novo y passar do chão (100), fixe y em 100 e inverta e amorteça a velocidade: vy = -vy * 0,6. Devolva { y, vy } com cada valor arredondado para 2 casas decimais.',
    'function passoParticula(p, dt) {\n  // seu código aqui\n}\n',
    'function passoParticula(p, dt) {\n  let vy = p.vy + 500 * dt;\n  let y = p.y + vy * dt;\n  if (y > 100) {\n    y = 100;\n    vy = -vy * 0.6;\n  }\n  const r = (n) => Math.round(n * 100) / 100;\n  return { y: r(y), vy: r(vy) };\n}\n',
    'passoParticula',
    [
      { argumentos: [{ y: 0, vy: 0 }, 0.016], esperado: { y: 0.13, vy: 8 } },
      { argumentos: [{ y: 50, vy: 100 }, 0.1], esperado: { y: 65, vy: 150 } },
      { argumentos: [{ y: 99, vy: 300 }, 0.05], esperado: { y: 100, vy: -195 } },
      { argumentos: [{ y: 100, vy: -50 }, 0.02], esperado: { y: 99.2, vy: -40 } },
    ],
    [
      'Atualize primeiro a velocidade e depois a posição.',
      'Se y > 100, fixe y e inverta vy com perda de 40%.',
      'Arredonde ao final: Math.round(n * 100) / 100.',
    ],
    'É a base de qualquer física de jogo: integrar velocidade e posição a cada quadro.',
  ),
  rec: [
    associar(
      'Associe a tecnologia ao uso.',
      [
        ['CSS animation', 'Interface e microinterações'],
        ['Canvas 2D', 'Partículas e gráficos desenhados por código'],
        ['Three.js', 'Cenas 3D com câmera e luz'],
        ['requestAnimationFrame', 'Laço sincronizado com a tela'],
      ],
      'Escolha da ferramenta.',
    ),
    completar(
      'Complete o pedido do próximo quadro.',
      '___(quadro);',
      [{ aceitas: ['requestAnimationFrame'] }],
      'Registra a função para o próximo desenho.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria ao Claude um fundo de partículas leve.',
    modelo:
      'Pediria um Canvas 2D com no máximo 150 partículas reaproveitadas, movimento por delta time, pausa com a aba oculta, e uma versão estática quando prefers-reduced-motion estiver ativo. Pediria também uma estimativa de custo e um teste em celular modesto.',
    rubrica: [
      'Citou limite de partículas',
      'Citou delta time ou pausa',
      'Citou movimento reduzido ou fallback',
    ],
  },
  resumo: [
    'requestAnimationFrame cria o laço por quadro.',
    'Delta time torna o movimento independente da tela.',
    'Limite partículas e reaproveite objetos.',
    'Pause e respeite o movimento reduzido.',
  ],
  cards: [
    ['O que é delta time?', 'Tempo entre dois quadros.'],
    ['Quando usar Canvas?', 'Partículas e desenho por código em 2D.'],
    ['Quando usar Three.js?', 'Cenas 3D.'],
    ['Como evitar travadas?', 'Limitar objetos e reaproveitá-los.'],
  ],
  conexoes: {
    disciplinas: [
      'Física: velocidade e aceleração.',
      'Computação gráfica.',
      'Jogos: laço principal.',
    ],
    profissional: 'Movimento por código é a base de jogos e visualizações.',
  },
});
