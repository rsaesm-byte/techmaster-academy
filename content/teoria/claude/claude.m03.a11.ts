import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'claude.m03.a11',
  resumo:
    '3D, shaders e experiências imersivas: CSS 3D, perspective, rotateY, Canvas 2D, Three.js, cena, câmera, luzes, materiais, glTF, shaders, GLSL, WebGL, desempenho, orçamento, plano B, acessibilidade, quando usar 3D.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do simples ao extraordinário, em ordem de custo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Há uma **escada** de técnicas para profundidade e imersão, em ordem de **custo e poder**: **CSS 3D** (cartões que giram, camadas com profundidade), **Canvas 2D** (partículas e efeitos por código), **Three.js** (3D sobre WebGL: cena, câmera, luzes, materiais e modelos), **shaders** (pequenos programas na placa de vídeo que calculam a **cor de cada pixel**) e **modelos 3D (glTF)**. A pergunta de ouro é sempre: "**isso ajuda o usuário?**". Um produto girando pode **vender**; um 3D pesado que trava o celular **afasta**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Escolher a técnica é como escolher o **meio de transporte**: para ir à padaria, **a pé** (CSS). Para cruzar a cidade, **ônibus** (Canvas). Para outra cidade, **carro** (Three.js). Para outro continente, **avião** (shaders e cenas complexas). Usar avião para ir à padaria é caro, demorado e cheio de burocracia.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Técnica', 'Custo', 'Bom para'],
              linhas: [
                ['CSS 3D', 'baixo', 'cartões que giram, profundidade leve'],
                ['Canvas 2D', 'baixo a médio', 'partículas, gráficos'],
                ['Three.js', 'médio a alto', 'cenas 3D, produtos, visualizações'],
                ['Shaders (GLSL)', 'alto (complexo)', 'ondas, ruído, distorções, gradientes vivos'],
                ['Modelos glTF', 'depende do peso', 'objetos prontos (otimizar!)'],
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
          titulo: 'CSS 3D: o cartão que vira',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'css',
              fonte:
                '.cena { perspective: 900px; }                  /* "distância da câmera": menor = mais dramático */\n\n.cartao3d {\n  position: relative; width: 240px; height: 320px;\n  transform-style: preserve-3d;\n  transition: transform 600ms var(--curva-entrada, ease-out);\n}\n.cena:hover .cartao3d,\n.cena:focus-within .cartao3d { transform: rotateY(180deg); }\n\n.frente, .verso {\n  position: absolute; inset: 0;\n  backface-visibility: hidden;                  /* esconde o lado de trás */\n}\n.verso { transform: rotateY(180deg); }',
              legenda:
                '`perspective` cria a sensação de profundidade; `preserve-3d` mantém os filhos no espaço 3D; `backface-visibility: hidden` evita ver o "espelhado". Ofereça também um **botão** para virar (teclado e toque). Exemplo ilustrativo.',
            },
          ],
        },
        {
          titulo: 'Three.js: cena, câmera, luz e malha',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'javascript',
              fonte:
                "import * as THREE from 'three';\n\nconst cena = new THREE.Scene();\nconst camera = new THREE.PerspectiveCamera(50, largura / altura, 0.1, 100);\ncamera.position.set(0, 0, 4);\n\nconst renderizador = new THREE.WebGLRenderer({ antialias: true, alpha: true });\nrenderizador.setPixelRatio(Math.min(window.devicePixelRatio, 2));    // limita o custo em telas densas\nrenderizador.setSize(largura, altura);\ndocument.querySelector('#cena3d').appendChild(renderizador.domElement);\n\nconst cubo = new THREE.Mesh(\n  new THREE.BoxGeometry(1.2, 1.2, 1.2),\n  new THREE.MeshStandardMaterial({ color: 0x3fa7a0, metalness: 0.3, roughness: 0.4 }),\n);\ncena.add(cubo);\ncena.add(new THREE.AmbientLight(0xffffff, 0.6));\nconst luz = new THREE.DirectionalLight(0xffffff, 1.2);\nluz.position.set(2, 3, 4);\ncena.add(luz);\n\nlet anterior = performance.now();\nfunction quadro(agora) {\n  const dt = Math.min((agora - anterior) / 1000, 0.05); anterior = agora;\n  cubo.rotation.y += 0.6 * dt;                    // gira em função do tempo\n  renderizador.render(cena, camera);\n  requestAnimationFrame(quadro);\n}\nrequestAnimationFrame(quadro);",
              legenda:
                'Os quatro ingredientes de qualquer cena: **cena, câmera, luz e objeto (geometria + material)**. `largura` e `altura` são as dimensões do elemento. Exemplo ilustrativo, com a biblioteca `three` instalada; não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Shaders: um programa por pixel',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um **shader de fragmento** roda **para cada pixel**, em paralelo, na placa de vídeo, e devolve **uma cor**. É assim que se criam ondas, ruído, distorções e gradientes vivos. A linguagem é o **GLSL**. A ideia básica: a cor do pixel é uma **função da posição (`uv`) e do tempo**.',
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '// GLSL (ideia de um shader de fragmento): gradiente que "respira" com o tempo\nprecision mediump float;\nuniform float uTempo;        // segundos desde o início (enviado pelo JS)\nuniform vec2  uResolucao;    // tamanho da tela\n\nvoid main() {\n  vec2 uv = gl_FragCoord.xy / uResolucao;            // posição de 0 a 1\n  float onda = 0.5 + 0.5 * sin(uv.x * 6.0 + uTempo); // valor entre 0 e 1\n  vec3 cor = mix(vec3(0.05, 0.10, 0.14), vec3(0.24, 0.65, 0.63), onda * uv.y);\n  gl_FragColor = vec4(cor, 1.0);\n}',
              legenda:
                'A função `mix` mistura duas cores; `sin` cria a ondulação. O código está no bloco de **pseudocódigo** porque é GLSL; **depure em pouco a pouco** e meça o custo: shaders complexos pesam.',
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
          titulo: 'Orçamento e plano B',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Item', 'Orçamento sugerido (exemplo)', 'Por quê'],
              linhas: [
                [
                  'Triângulos por cena',
                  'dezenas de milhares no celular; mais no desktop',
                  'custo de desenho',
                ],
                ['Luzes', '1 a 3', 'cada luz multiplica o trabalho'],
                ['Sombras', 'evite em móvel, ou 1 só', 'muito caras'],
                ['Tamanho das texturas', 'até 1024 a 2048 px, comprimidas', 'memória de vídeo'],
                [
                  'Tamanho do modelo',
                  'poucos MB, idealmente abaixo de 2 a 5 MB',
                  'tempo de carregamento',
                ],
                ['Densidade de pixels', 'limite a 2×', 'telas 3× custam muito'],
                [
                  'Quadros por segundo',
                  'alvo 60 no desktop, ≥ 30 estáveis no celular',
                  'sensação de fluidez',
                ],
              ],
              legenda: 'Valores **indicativos**: meça nos aparelhos do **seu público**.',
            },
            {
              tipo: 'destaque',
              variante: 'dica',
              texto:
                'Tenha sempre um **plano B**: imagem estática ou vídeo curto se o WebGL não estiver disponível, se o aparelho for fraco ou se o usuário preferir movimento reduzido.',
            },
          ],
        },
        {
          titulo: 'Roteiro para pedir uma cena 3D',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Justifique o 3D',
                  texto: 'Qual pergunta do usuário ele responde? Qual o ganho?',
                },
                {
                  titulo: 'Escolha o menor recurso que resolve',
                  texto: 'CSS 3D antes de Three.js; Three.js antes de shaders.',
                },
                {
                  titulo: 'Defina o orçamento',
                  texto: 'Triângulos, texturas, luzes, quadros por segundo.',
                },
                {
                  titulo: 'Peça carregamento preguiçoso',
                  texto: 'Carregue a biblioteca e o modelo só quando necessário.',
                },
                {
                  titulo: 'Exija pausa e limpeza',
                  texto: 'Fora da tela, aba oculta, liberar memória (`dispose`).',
                },
                {
                  titulo: 'Exija plano B e acessibilidade',
                  texto: 'Imagem estática; controles por teclado; descrição textual.',
                },
                { titulo: 'Teste em aparelho modesto', texto: 'E meça a bateria e a temperatura.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplo de pedido',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Crie uma visualização 3D de um produto fictício (uma caixa de som) com Three.js:\n\n- 1 modelo simples (geometrias básicas, sem arquivos externos), material metálico fosco.\n- Rotação lenta automática (0.4 rad/s, em função do tempo); arrastar com o mouse ou o dedo gira o modelo.\n- 1 luz direcional + 1 ambiente; sem sombras; pixel ratio limitado a 2.\n- Carregue o Three.js sob demanda (import dinâmico) quando a seção ficar visível.\n- Pause o laço quando a seção sair da tela ou a aba ficar oculta; chame dispose() ao remover.\n- Sem WebGL, ou com prefers-reduced-motion: mostre uma imagem estática (placeholder) e um texto descritivo.\n- Controles por teclado (setas giram) e um botão "pausar rotação".\n- Meta: 60 quadros por segundo em notebook comum e 30 estáveis em celular simples.',
              legenda:
                'Este pedido tem **justificativa, orçamento, pausa, plano B e acessibilidade**. Exemplo sintético.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Configuradores de produto, visualizações científicas, jogos e páginas de campanha usam 3D. O diferencial do profissional é **saber quando não usar**, estimar o **custo** e oferecer **alternativas leves**. Em projetos com IA, vale pedir sempre o **orçamento e o plano B** logo no primeiro pedido.',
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
              texto: '**3D sem propósito:** peso e complexidade sem benefício.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Modelos e texturas gigantes:** páginas que demoram a carregar e travam o celular.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Não liberar recursos** (`dispose`) ao sair: vazamento de memória de vídeo.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Laço rodando fora da tela.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sem plano B para WebGL indisponível** ou aparelhos fracos.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**Só mouse:** sem teclado nem toque.' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Sombras e pós-processamento em tudo**, sem medir.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Licença de modelos e texturas:** use ativos criados por você ou com licença que permita o uso. Não baixe modelos de terceiros sem conferir os termos.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma página de produto carregava um modelo 3D de **38 MB** ao abrir, antes de qualquer conteúdo. Em redes móveis, a página levava mais de 20 segundos e muita gente saía. A equipe **otimizou o modelo para menos de 3 MB**, comprimiu as texturas, **carregou o 3D só quando a seção ficava visível** e colocou uma **imagem de pré-visualização** no lugar. A página abriu quase instantaneamente, e o 3D virou um **bônus** e não uma barreira.',
            },
          ],
        },
        {
          titulo: 'Por dentro: a GPU, o pipeline e os shaders',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **WebGL** expõe a **placa de vídeo** ao navegador. O **pipeline** básico: o **shader de vértices** posiciona cada ponto no espaço; a placa **rasteriza** os triângulos em pixels; o **shader de fragmentos** decide a cor de cada pixel. O custo depende de **quantos triângulos**, **quantos pixels** e **quão complexo** é o shader por pixel (o "overdraw" de camadas transparentes também pesa). Em telas de alta densidade, **limitar o `devicePixelRatio`** reduz muito os pixels. O **glTF** é o formato de modelo recomendado para a web ("o JPEG do 3D"), com compressões como **Draco** e **meshopt** para geometria e **KTX2/Basis** para texturas. O **WebGPU** é o sucessor moderno do WebGL, em adoção crescente (confira o suporte). Em **acessibilidade**, conteúdo 3D é opaco para leitores de tela: ofereça **descrição textual**, **alternativas estáticas** e **controles por teclado**. Em **segurança e privacidade**, bibliotecas e modelos vêm de fontes confiáveis, com versões **fixas**, e sem carregar scripts arbitrários de terceiros.',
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
                ['Escada', 'CSS 3D → Canvas → Three.js → shaders'],
                ['Three.js', 'cena, câmera, luz, objeto'],
                ['Shader', 'programa por pixel na placa de vídeo'],
                ['Orçamento', 'triângulos, texturas, luzes, quadros'],
                ['Plano B', 'imagem estática, movimento reduzido'],
                ['Carregamento', 'sob demanda; dispose ao sair'],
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
                  'Quais os quatro ingredientes básicos de uma cena Three.js?',
                  'cena, câmera, luz e objeto com geometria e material',
                ],
                [
                  'O que faz um shader de fragmento?',
                  'calcula a cor de cada pixel na placa de vídeo',
                ],
                [
                  'Por que limitar o devicePixelRatio?',
                  'para reduzir o número de pixels desenhados e o custo em telas densas',
                ],
                [
                  'O que deve existir ao usar 3D?',
                  'um propósito claro, orçamento de desempenho e plano B',
                ],
                [
                  'Por que carregar o 3D sob demanda?',
                  'para não atrasar a página nem gastar dados de quem não verá a cena',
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
                'Próxima aula: **Biblioteca de pedidos visuais**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
