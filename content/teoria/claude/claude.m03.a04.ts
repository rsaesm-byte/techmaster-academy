import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a04',
  resumo:
    'Movimento com JavaScript, Canvas e 3D: requestAnimationFrame, laço de animação, delta time, partículas, física simples, gravidade, quique, Canvas 2D, WebGL, Three.js, desempenho, pausa em aba oculta, como pedir ao Claude.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Quando o CSS não basta',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'CSS resolve a **interface**. Para **partículas, jogos, visualizações e cenas 3D**, você precisa de código que **desenha a cada quadro**. As peças são: **`requestAnimationFrame`** (o navegador chama a sua função antes do próximo desenho, cerca de 60 vezes por segundo), **delta time** (mover as coisas **em função do tempo**, e não do número de quadros), **Canvas 2D** (uma tela de pixels em que você desenha formas) e **WebGL/Three.js** (3D acelerado pela placa de vídeo).',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **flipbook** (caderninho de desenho animado): o movimento nasce de **desenhar um quadro, apagar e desenhar o próximo, bem rápido**. O **delta time** é o cuidado de desenhar o personagem no ponto certo **para o tempo que passou**, e não "um passinho por folha": assim, em um caderno mais rápido ou mais lento, a corrida dura o mesmo tempo.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tecnologia', 'Use para', 'Custo'],
              linhas: [
                ['CSS', 'interface, microanimações', 'baixo'],
                ['Canvas 2D', 'partículas, gráficos, jogos 2D', 'médio'],
                ['WebGL', '3D e efeitos pesados na placa de vídeo', 'alto (complexo)'],
                [
                  'Three.js',
                  '3D sem escrever WebGL cru: cena, câmera, luz, modelos',
                  'médio a alto',
                ],
                ['SVG animado', 'ilustrações e ícones vetoriais', 'baixo a médio'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'O laço de animação com delta time',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "const canvas = document.querySelector('canvas');\nconst ctx = canvas.getContext('2d');\n\nlet anterior = performance.now();\nlet x = 0;                       // posição em pixels\nconst velocidade = 120;          // pixels POR SEGUNDO\n\nfunction quadro(agora) {\n  const dt = Math.min((agora - anterior) / 1000, 0.05);   // segundos desde o último quadro (limitado)\n  anterior = agora;\n\n  x += velocidade * dt;                                   // move em função do TEMPO\n  if (x > canvas.width) x = 0;\n\n  ctx.clearRect(0, 0, canvas.width, canvas.height);       // limpa\n  ctx.fillRect(x, 80, 24, 24);                            // desenha\n\n  requestAnimationFrame(quadro);                          // pede o próximo\n}\nrequestAnimationFrame(quadro);",
              legenda:
                'Em uma tela de 60 Hz, `dt` é ≈ 0,0167 s e o quadrado anda 2 px por quadro; em 144 Hz, ≈ 0,0069 s e 0,83 px por quadro, **com a mesma velocidade visível**. O `Math.min` impede um "salto" gigante quando a aba volta de uma pausa. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Física simples: gravidade e quique',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const bola = { y: 20, vy: 0, raio: 10 };\nconst gravidade = 900;          // pixels/s²\nconst chao = 300;\nconst elasticidade = 0.7;       // perde 30% da energia a cada quique\n\nfunction atualizar(dt) {\n  bola.vy += gravidade * dt;    // velocidade += gravidade × dt\n  bola.y  += bola.vy * dt;      // posição   += velocidade × dt\n  if (bola.y + bola.raio > chao) {\n    bola.y = chao - bola.raio;\n    bola.vy = -bola.vy * elasticidade;    // inverte a velocidade e perde energia\n  }\n}',
              legenda:
                'São **duas linhas** de física: o resto é bom senso. Um **quique** inverte a velocidade e multiplica por um fator menor que 1. Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Partículas',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                'const particulas = Array.from({ length: 120 }, () => ({\n  x: Math.random() * 400, y: Math.random() * 300,\n  vx: (Math.random() - 0.5) * 40, vy: (Math.random() - 0.5) * 40,\n  vida: Math.random(),\n}));\n\nfunction desenharParticulas(ctx, dt) {\n  for (const p of particulas) {\n    p.x += p.vx * dt; p.y += p.vy * dt;\n    if (p.x < 0 || p.x > 400) p.vx *= -1;         // rebate nas bordas\n    if (p.y < 0 || p.y > 300) p.vy *= -1;\n    ctx.globalAlpha = 0.3 + 0.7 * p.vida;\n    ctx.fillRect(p.x, p.y, 2, 2);\n  }\n  ctx.globalAlpha = 1;\n}',
              legenda:
                'Poucos elementos simples, em movimento, criam a sensação de "campo vivo". **Reduza** a quantidade em telas pequenas. Exemplo ilustrativo.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Pausa, limpeza e movimento reduzido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "let rodando = true;\nlet idQuadro = 0;\n\nfunction iniciar() {\n  anterior = performance.now();\n  idQuadro = requestAnimationFrame(quadro);\n}\n\ndocument.addEventListener('visibilitychange', () => {\n  rodando = !document.hidden;              // aba oculta: pare de gastar bateria\n  if (rodando) iniciar(); else cancelAnimationFrame(idQuadro);\n});\n\nconst reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\nif (reduzir) {\n  desenharQuadroEstatico();                // versão sem movimento\n} else {\n  iniciar();\n}",
              legenda:
                'Boas práticas: **pausar** quando a aba fica oculta, **respeitar** o movimento reduzido e **cancelar** o laço quando o componente sai da tela. (`desenharQuadroEstatico` e `quadro` são as suas funções.) Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir movimento por código',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Escolha a tecnologia pelo problema',
                  texto: 'CSS, Canvas 2D ou Three.js. O mais simples que resolve.',
                },
                {
                  titulo: 'Descreva o comportamento com números',
                  texto: 'Velocidade, quantidade, gravidade, limites.',
                },
                {
                  titulo: 'Exija delta time',
                  texto: '"Mova em função do tempo, não do número de quadros."',
                },
                { titulo: 'Exija pausa e limpeza', texto: 'Aba oculta, saída do componente.' },
                {
                  titulo: 'Defina um orçamento',
                  texto: '"Máximo de 200 partículas; 60 quadros por segundo no celular simples."',
                },
                { titulo: 'Peça o plano B', texto: 'Versão estática para movimento reduzido.' },
                { titulo: 'Teste em aparelho modesto', texto: 'E com a aba em segundo plano.' },
              ],
            },
          ],
        },
        {
          titulo: 'Um pedido completo',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie um fundo de partículas em Canvas 2D (um arquivo HTML, sem bibliotecas):\n\n- 120 partículas de 2px, velocidade aleatória de até 40px/s, rebatendo nas bordas.\n- Cor: ciano a 30%-100% de opacidade; fundo quase preto.\n- Use requestAnimationFrame com delta time (limite o dt a 50ms).\n- Reduza para 40 partículas quando a largura da janela for menor que 600px.\n- Pause quando a aba estiver oculta (visibilitychange) e retome depois.\n- Com prefers-reduced-motion: desenhe as partículas paradas (um quadro só).\n- Redimensione o canvas quando a janela mudar de tamanho (considere devicePixelRatio).\n- Comente o laço principal.',
              legenda:
                'Repare nos **números**, no **orçamento**, na **pausa** e no **plano B**: o que separa um efeito de demonstração de um efeito utilizável. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Visualizações de dados, jogos, simuladores e experiências de produto usam estas técnicas. Quem entende **laço de animação, delta time e orçamento de desempenho** consegue **revisar o que a IA entrega** (e corrigir o que está errado), em vez de aceitar uma animação que funciona só no seu computador.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Mover "N pixels por quadro":** a velocidade muda conforme a taxa de atualização da tela.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`setInterval` para animar:** não acompanha a tela. Use `requestAnimationFrame`.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Laço que nunca para:** consome bateria com a aba oculta ou o componente removido.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Criar objetos novos a cada quadro:** o coletor de lixo causa engasgos. Reutilize.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Partículas demais:** 5 mil no celular simples derrubam a fluidez.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Canvas borrado em telas de alta densidade:** ajuste o tamanho com `devicePixelRatio`.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Ignorar movimento reduzido.**' },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**3D é caro:** modelos pesados, sombras e muitas luzes travam aparelhos simples. Defina **orçamento** (triângulos, texturas, luzes) e um **plano B** 2D ou estático.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma animação de fundo rodava suave no notebook do desenvolvedor, mas em um celular antigo chegava a **15 quadros por segundo** e esquentava o aparelho. O **perfil de desempenho** mostrou que 3 mil partículas eram desenhadas com sombras. A correção: **200 partículas**, sem sombras, com **pausa** fora da tela e **versão estática** para movimento reduzido. Ficou praticamente igual ao olho e **muito mais leve**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o laço, o tempo e a placa de vídeo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O `requestAnimationFrame` sincroniza com o **ciclo de atualização da tela** (vsync) e recebe um **carimbo de tempo** de alta precisão; ele **pausa sozinho** em abas ocultas em muitos navegadores, mas é bom tratar explicitamente. O **delta time** resolve a variação da taxa de quadros; em simulações físicas, usa-se um **passo fixo** (por exemplo, 1/60 s) com um **acumulador**, para resultados **determinísticos e estáveis**, e interpola-se o desenho. O **Canvas 2D** é desenhado pela CPU/GPU conforme o navegador; o **WebGL** dá acesso à placa de vídeo com **shaders**; o **Three.js** organiza cena, câmera, luzes, materiais e geometrias, e cuida de detalhes repetitivos. Em 3D, o custo vem de **número de objetos (draw calls)**, **triângulos**, **texturas** e **luzes/sombras**. Técnicas como **instanciamento** (desenhar milhares de cópias de uma vez), **níveis de detalhe** e **texturas comprimidas** ajudam. O **OffscreenCanvas** e **Web Workers** permitem tirar trabalho pesado da thread principal. Em todos os casos, o **perfil de desempenho** do navegador mostra onde o tempo vai.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['requestAnimationFrame', 'chama a função antes de cada desenho'],
                ['Delta time', 'mover em função do tempo'],
                ['Física simples', 'v += g·dt; p += v·dt; quique inverte v'],
                ['Canvas/WebGL/Three.js', '2D, 3D acelerado, biblioteca 3D'],
                ['Pausa e plano B', 'aba oculta; movimento reduzido'],
                ['Orçamento', 'partículas, triângulos, quadros por segundo'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'Para que serve requestAnimationFrame?',
                  'para o navegador chamar a função antes do próximo desenho, sincronizado com a tela',
                ],
                [
                  'O que é delta time?',
                  'o tempo entre quadros, usado para mover as coisas em função do tempo',
                ],
                [
                  'Como se simula um quique?',
                  'invertendo a velocidade e multiplicando por um fator de elasticidade menor que 1',
                ],
                [
                  'Por que pausar a animação em aba oculta?',
                  'para economizar bateria e processamento',
                ],
                [
                  'Quando usar Three.js?',
                  'quando é preciso 3D interativo, com cena, câmera, luzes e modelos',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Transições entre telas e microinterações**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
