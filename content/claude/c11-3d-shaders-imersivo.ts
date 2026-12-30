import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl19 = montar({
  id: 'claude.m03.a11',
  titulo: '3D, shaders e experiências imersivas: o extraordinário com os pés no chão',
  objetivo:
    'Conhecer o que existe do CSS 3D ao WebGL, Three.js e shaders, entender perspectiva e câmera, e pedir cenas 3D ao Claude com orçamento de desempenho e plano B.',
  pre: ['claude.m03.a10'],
  min: 55,
  diag: mc(
    'Qual é a base de quase todo 3D na web?',
    'WebGL (e, mais recente, WebGPU)',
    [
      ['Apenas CSS', 'CSS faz transformações 3D simples, mas não cenas complexas.'],
      ['O elemento audio', 'Não tem relação com gráficos.'],
    ],
    'WebGL é a base da maioria das cenas 3D.',
    0,
  ),
  simples: {
    titulo: 'Da profundidade simples à cena completa',
    texto:
      'Em ordem de custo e poder:\n- **CSS 3D:** `perspective` e `transform: rotateY()` para cartões que giram e camadas com profundidade.\n- **Canvas 2D:** partículas e efeitos desenhados por código.\n- **Three.js:** biblioteca de 3D sobre WebGL: cena, câmera, luzes, materiais e modelos.\n- **Shaders:** pequenos programas na placa de vídeo que calculam a cor de cada pixel (ondas, ruído, distorção, gradientes vivos).\n- **Modelos 3D (glTF):** objetos prontos, leves se otimizados.\n- **Experiências imersivas:** cenas que reagem à rolagem e ao mouse; artigos de 2026 citam o 3D interativo como tendência.\n\nA pergunta de ouro é "isso ajuda o usuário?". Um produto girando pode vender; um 3D pesado que trava o celular afasta.',
    essencial:
      'CSS 3D para o simples, Three.js para cenas, shaders para efeitos de pixel. Sempre com orçamento de peso e plano B.',
    guiado:
      'Para pedir 3D:\n1. Diga o objeto e a interação.\n2. Escolha a tecnologia (CSS 3D ou Three.js).\n3. Dê o orçamento (KB e quadros por segundo).\n4. Peça modelo leve e plano B estático.\n5. Peça pausa fora da tela.',
    tecnico:
      "A perspectiva faz o que está longe parecer menor: em uma projeção simples, `x' = x * foco / (foco + z)`; o desafio desta aula calcula isso. Em cenas reais, limite a resolução em telas de alta densidade, pause o laço quando a aba ou a cena estiverem fora de vista, e libere memória (geometrias e texturas) ao sair. Este projeto TechMaster usa Three.js nas cenas 3D e tem um orçamento de tamanho para elas; peça sempre ao Claude uma estimativa do peso e de como carregar a biblioteca só quando a cena aparecer (carregamento preguiçoso). Para quem prefere menos movimento, mostre a cena parada. Fontes de tendências (conferidas em 30/12/2026): Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio; são análises de mercado, use como inspiração.",
  },
  analogia: {
    titulo: 'Teatro de sombras e palco real',
    texto:
      'O CSS 3D é um teatro de sombras com camadas de papel; o Three.js é um palco real com cenário, luzes e câmera. O primeiro é leve e rápido de montar; o segundo é poderoso e custa mais.',
    limites: 'No palco real você contrata equipe; no navegador, o custo é peso e bateria.',
  },
  demo: {
    titulo: 'Projeção em perspectiva',
    instrucoes: 'Execute: o mesmo ponto em profundidades diferentes.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const foco = 300;\nfor (const z of [0, 100, 300, 900]) {\n  const k = foco / (foco + z);\n  console.log("z =", z, "->", (100 * k).toFixed(1));\n}',
    },
  },
  tecnica: {
    titulo: 'Peça o orçamento primeiro',
    texto:
      '"Cena 3D de um tênis girando, no máximo 150 KB de código extra, modelo de até 300 KB, 60 FPS em celular modesto, carregamento preguiçoso e imagem estática como plano B."',
  },
  diagrama: {
    titulo: 'Escolhendo o 3D',
    nos: [
      { forma: 'inicio', texto: 'Qual é o efeito?' },
      { forma: 'decisao', texto: 'Só profundidade simples?' },
      { forma: 'passo', texto: 'Sim: CSS 3D' },
      { forma: 'fim', texto: 'Não: Three.js, com orçamento e plano B' },
    ],
    descricao: 'O mais simples que resolve.',
  },
  exemplo: {
    titulo: 'Cartão que gira em CSS 3D',
    codigo: {
      linguagem: 'css',
      fonte:
        '.cena { perspective: 800px; }\n.cartao {\n  transform-style: preserve-3d;\n  transition: transform 600ms ease-out;\n}\n.cena:hover .cartao,\n.cena:focus-within .cartao {\n  transform: rotateY(180deg);\n}\n.face { backface-visibility: hidden; }\n.verso { transform: rotateY(180deg); }\n@media (prefers-reduced-motion: reduce) {\n  .cartao { transition: none; }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'perspective dá a sensação de profundidade.' },
      { linha: 3, texto: 'preserve-3d mantém as faces em 3D.' },
      { linha: 7, texto: 'O foco do teclado também vira o cartão.' },
      { linha: 10, texto: 'backface-visibility esconde o lado de trás.' },
    ],
  },
  extra: {
    contexto: 'O 3D dá impacto e memória de marca, mas custa peso, bateria e acessibilidade.',
    fundamentos:
      '**Perspectiva:** o que está longe parece menor.\n\n**WebGL:** 3D na placa de vídeo.\n\n**Shader:** programa de pixel na GPU.\n\n**glTF:** formato de modelos 3D para a web.',
    casos:
      '**Caso 1: produto girando.**\n\n**Caso 2: fundo de ondas com shader.**\n\n**Caso 3: cartão que vira em CSS 3D.**',
  },
  guiado: [
    mc(
      'Para um cartão que gira ao passar o mouse, qual tecnologia basta?',
      'CSS 3D com perspective e transform',
      [
        ['Um motor 3D completo', 'Seria exagero para um cartão.'],
        ['Um vídeo gravado', 'Não reage ao usuário.'],
      ],
      'O mais simples que resolve.',
      0,
    ),
    mc(
      'O que pedir junto com uma cena 3D?',
      'Orçamento de peso, quadros por segundo e plano B',
      [
        ['Apenas "faça impressionante"', 'Sem limites o resultado pode ser pesado.'],
        ['Nada, o navegador resolve', 'O navegador não protege contra excesso.'],
      ],
      'Limites claros.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o x projetado em z = 300 com foco 300, e x = 100?',
      'const foco = 300, x = 100, z = 300;\nconsole.log(x * foco / (foco + z));',
      ['50'],
      '300 / 600 = 0,5; 100 × 0,5 = 50.',
      [{ resposta: '100', feedback: 'Esse é o x sem perspectiva (z = 0).' }],
      [],
      'javascript',
    ),
    mc(
      'O que é um shader?',
      'Um programa que calcula a cor de pixels na placa de vídeo',
      [
        ['Uma imagem de fundo', 'Pode gerar imagens, mas é código.'],
        ['Um tipo de fonte', 'Não tem relação com fontes.'],
      ],
      'Cálculo de pixels na GPU.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva projetar(ponto, foco): ponto é { x, y, z } e foco é a distância focal. Se foco + z for menor ou igual a 0, devolva null (ponto atrás da câmera). Caso contrário, k = foco / (foco + z) e devolva { x, y } = { ponto.x * k, ponto.y * k }, cada um arredondado para 2 casas decimais (some 0 para evitar -0).',
    'function projetar(ponto, foco) {\n  // seu código aqui\n}\n',
    'function projetar(ponto, foco) {\n  if (foco + ponto.z <= 0) return null;\n  const k = foco / (foco + ponto.z);\n  const r = (n) => Math.round(n * 100) / 100 + 0;\n  return { x: r(ponto.x * k), y: r(ponto.y * k) };\n}\n',
    'projetar',
    [
      { argumentos: [{ x: 100, y: 50, z: 0 }, 300], esperado: { x: 100, y: 50 } },
      { argumentos: [{ x: 100, y: 50, z: 300 }, 300], esperado: { x: 50, y: 25 } },
      { argumentos: [{ x: -60, y: 20, z: 600 }, 300], esperado: { x: -20, y: 6.67 } },
      { argumentos: [{ x: 10, y: 10, z: -300 }, 300], esperado: null },
      { argumentos: [{ x: 10, y: 10, z: -400 }, 300], esperado: null },
    ],
    [
      'Primeiro trate o ponto atrás da câmera (foco + z <= 0).',
      'Calcule k = foco / (foco + z).',
      'Multiplique x e y por k e arredonde a 2 casas.',
    ],
    'É a base da projeção em perspectiva usada por qualquer motor 3D.',
  ),
  rec: [
    associar(
      'Associe a tecnologia ao seu uso.',
      [
        ['CSS 3D', 'Cartões que giram e camadas simples'],
        ['Three.js', 'Cenas 3D com câmera e luz'],
        ['Shader', 'Efeitos calculados por pixel na GPU'],
        ['glTF', 'Formato de modelos 3D para a web'],
      ],
      'Escolha do 3D.',
    ),
    completar(
      'Complete a perspectiva de um cartão que gira.',
      '.cena { ___: 800px; }',
      [{ aceitas: ['perspective'] }],
      'perspective define a profundidade da cena.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria uma cena 3D ao Claude sem prejudicar o desempenho.',
    modelo:
      'Escolheria a tecnologia mais simples que resolve, definiria um orçamento de peso e de quadros por segundo, pediria carregamento preguiçoso, pausa fora da tela, um modelo leve e uma imagem estática como plano B para movimento reduzido e aparelhos fracos.',
    rubrica: [
      'Citou orçamento ou desempenho',
      'Citou carregamento preguiçoso ou pausa',
      'Citou plano B ou movimento reduzido',
    ],
  },
  resumo: [
    'CSS 3D para o simples; Three.js para cenas.',
    'Shaders calculam pixels na GPU.',
    'Perspectiva: longe parece menor.',
    'Orçamento, pausa e plano B sempre.',
  ],
  cards: [
    ['O que é perspective?', 'A distância que dá profundidade ao 3D em CSS.'],
    ['O que é Three.js?', 'Biblioteca de 3D sobre WebGL.'],
    ['O que é shader?', 'Programa de pixel na GPU.'],
    ['O que pedir junto com 3D?', 'Orçamento de peso e plano B.'],
  ],
  conexoes: {
    disciplinas: ['Computação gráfica.', 'Matemática: projeção.', 'Desempenho web.'],
    profissional: 'O extraordinário funciona quando é leve e acessível.',
  },
});
