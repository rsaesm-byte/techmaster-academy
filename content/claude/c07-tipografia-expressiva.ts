import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl15 = montar({
  id: 'claude.m03.a07',
  titulo: 'Tipografia expressiva e texto em movimento: como pedir',
  objetivo:
    'Usar a tipografia como assinatura visual: escala fluida, fontes variáveis, texto com contorno ou degradê, texto cinético, e saber pedir cada efeito de texto ao Claude sem perder a leitura.',
  pre: ['claude.m03.a06'],
  min: 45,
  diag: mc(
    'Qual é a primeira função do texto em uma interface?',
    'Ser lido com facilidade',
    [
      ['Ser o elemento mais animado', 'Texto animado demais atrapalha a leitura.'],
      ['Ocupar o maior espaço possível', 'Tamanho não garante leitura.'],
    ],
    'Expressão nunca vem antes da leitura.',
    0,
  ),
  simples: {
    titulo: 'A voz do sistema',
    texto:
      'A tipografia é o jeito mais barato de dar identidade. Artigos de tendências de 2026 citam **tipografia ousada e expressiva**, texto **cinético** (em movimento) e estilos próprios. Ferramentas para pedir:\n- **Escala fluida:** `clamp(min, ideal, max)` faz o título crescer com a tela, sem saltos.\n- **Fontes variáveis:** uma fonte com eixos (peso, largura) que você anima de fino a grosso.\n- **Pares tipográficos:** um título com personalidade e um texto neutro.\n- **Efeitos de texto:** contorno (`-webkit-text-stroke`), degradê no texto (`background-clip: text`), sombra dura, texto gigante cortado pela borda.\n- **Texto cinético:** letras que entram em cascata, palavra que troca, texto que reage à rolagem.\n\nRegras: tamanho mínimo legível no corpo do texto, contraste, e movimento só em títulos curtos.',
    essencial:
      'Tipografia ousada nos títulos, neutra no corpo. Escala fluida, fontes variáveis e efeitos só onde não atrapalham a leitura.',
    guiado:
      'Para pedir um efeito de texto:\n1. Diga onde (só o título da página).\n2. Diga o efeito (contorno, degradê, cascata).\n3. Dê limites de leitura (corpo mínimo 16px).\n4. Peça escala fluida com clamp.\n5. Peça o texto estático para movimento reduzido.',
    tecnico:
      'Para o texto ficar acessível, mantenha o conteúdo real no HTML (não em imagem) e, se animar letra por letra, peça que o texto completo continue disponível para leitores de tela (por exemplo, com um rótulo no elemento inteiro). Evite animar parágrafos. Fontes personalizadas aumentam o tamanho da página: peça `font-display: swap` e poucos pesos. Verifique a licença da fonte antes de usar; peça ao Claude para sugerir apenas fontes de licença aberta e indique onde confirmar. Fontes de tendências (conferidas em 30/12/2026): Webflow, Elementor, Lovable, IONOS, DesignRush e Wix Studio; são análises de mercado, use como inspiração.',
  },
  analogia: {
    titulo: 'Letreiro de uma loja',
    texto:
      'O letreiro chama a atenção de longe e dá a personalidade da loja; as etiquetas dos produtos precisam ser simples e legíveis. Título é letreiro, corpo é etiqueta.',
    limites:
      'Na loja você vê o letreiro de longe; na tela ele divide o espaço com tudo, então precisa de limite.',
  },
  demo: {
    titulo: 'Tamanho fluido',
    instrucoes: 'Execute e mude a largura.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const [min, max, wMin, wMax] = [16, 40, 320, 1280];\nfor (const w of [320, 600, 900, 1280]) {\n  const t = Math.min(1, Math.max(0, (w - wMin) / (wMax - wMin)));\n  console.log(w + "px ->", (min + (max - min) * t).toFixed(1) + "px");\n}',
    },
  },
  tecnica: {
    titulo: 'Peça o título de assinatura e o corpo neutro',
    texto:
      'Escreva: "Título em fonte condensada gigante com contorno; corpo em sem serifa neutra de 17px; escala fluida com clamp; texto cinético só no título da página inicial."',
  },
  diagrama: {
    titulo: 'Decidindo o efeito de texto',
    nos: [
      { forma: 'inicio', texto: 'Onde o texto aparece?' },
      { forma: 'decisao', texto: 'É título curto?' },
      { forma: 'passo', texto: 'Sim: pode ter efeito' },
      { forma: 'fim', texto: 'Não: texto simples e legível' },
    ],
    descricao: 'Efeito só em texto curto.',
  },
  exemplo: {
    titulo: 'Título com contorno, degradê e escala fluida',
    codigo: {
      linguagem: 'css',
      fonte:
        '.titulo {\n  font-size: clamp(2.5rem, 8vw, 6rem);\n  font-weight: 800;\n  line-height: 0.95;\n  background: linear-gradient(90deg, #f97316, #ec4899);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n.contorno {\n  -webkit-text-stroke: 2px currentColor;\n  color: transparent;\n}\n@media (prefers-reduced-motion: reduce) {\n  .cinetico span { animation: none; }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'clamp cria a escala fluida sem saltos.' },
      { linha: 5, texto: 'O degradê é um fundo recortado pelo texto.' },
      { linha: 9, texto: 'O contorno deixa o texto vazado.' },
      { linha: 13, texto: 'Texto cinético para quando há movimento reduzido.' },
    ],
  },
  extra: {
    contexto:
      'Tipografia é a identidade mais forte e mais leve que existe; mal usada, destrói a leitura.',
    fundamentos:
      '**clamp():** valor com mínimo, ideal e máximo.\n\n**Fonte variável:** uma fonte com eixos ajustáveis.\n\n**Texto cinético:** texto em movimento.\n\n**Par tipográfico:** título e corpo combinados.',
    casos:
      '**Caso 1: capa de produto com título gigante.**\n\n**Caso 2: painel com números em fonte monoespaçada.**\n\n**Caso 3: pôster digital com texto vazado.**',
  },
  guiado: [
    mc(
      'Qual propriedade cria um título que cresce com a tela?',
      'clamp() no font-size',
      [
        ['text-transform', 'Muda maiúsculas e minúsculas, não o tamanho.'],
        ['letter-spacing', 'Ajusta o espaço entre letras.'],
      ],
      'clamp dá a escala fluida.',
      0,
    ),
    mc(
      'Onde um efeito cinético faz mais sentido?',
      'Em um título curto de destaque',
      [
        ['Em todo o parágrafo de texto', 'Dificulta a leitura.'],
        ['Em campos de formulário', 'Atrapalha o preenchimento.'],
      ],
      'Efeito em texto curto.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o tamanho em 800px?',
      'const [min, max, a, b, w] = [16, 32, 320, 1280, 800];\nconst t = (w - a) / (b - a);\nconsole.log(min + (max - min) * t);',
      ['24'],
      't = 480 / 960 = 0,5; 16 + 16 × 0,5 = 24.',
      [{ resposta: '32', feedback: 'Esse é o máximo, não o valor em 800px.' }],
      [],
      'javascript',
    ),
    mc(
      'Como manter o texto animado acessível?',
      'Manter o texto real no HTML e oferecer versão sem movimento',
      [
        ['Transformar o texto em imagem', 'Imagens de texto não são lidas.'],
        ['Remover o texto para o efeito aparecer', 'Sem texto o conteúdo se perde.'],
      ],
      'Conteúdo antes do efeito.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva tamanhoFluido(min, max, larguraMin, larguraMax, largura): devolve o tamanho de fonte entre min e max conforme a largura, crescendo de forma linear entre larguraMin e larguraMax; abaixo de larguraMin devolve min e acima de larguraMax devolve max. Arredonde para 2 casas decimais.',
    'function tamanhoFluido(min, max, larguraMin, larguraMax, largura) {\n  // seu código aqui\n}\n',
    'function tamanhoFluido(min, max, larguraMin, larguraMax, largura) {\n  const t = Math.min(1, Math.max(0, (largura - larguraMin) / (larguraMax - larguraMin)));\n  return Math.round((min + (max - min) * t) * 100) / 100;\n}\n',
    'tamanhoFluido',
    [
      { argumentos: [16, 32, 320, 1280, 800], esperado: 24 },
      { argumentos: [16, 40, 320, 1280, 200], esperado: 16 },
      { argumentos: [16, 40, 320, 1280, 2000], esperado: 40 },
      { argumentos: [14, 18, 360, 1024, 500], esperado: 14.84 },
      { argumentos: [20, 20, 320, 1280, 700], esperado: 20 },
    ],
    [
      'Calcule t = (largura - larguraMin) / (larguraMax - larguraMin).',
      'Limite t entre 0 e 1.',
      'Resultado: min + (max - min) * t, arredondado.',
    ],
    'É a conta que o clamp() faz no navegador.',
  ),
  rec: [
    associar(
      'Associe o efeito de texto à técnica.',
      [
        ['Degradê no texto', 'background-clip: text'],
        ['Texto vazado', '-webkit-text-stroke'],
        ['Título fluido', 'clamp()'],
        ['Texto em movimento', 'Texto cinético'],
      ],
      'Efeitos de texto.',
    ),
    completar(
      'Complete o título fluido.',
      'font-size: ___(2rem, 6vw, 5rem);',
      [{ aceitas: ['clamp'] }],
      'clamp(min, ideal, max).',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria uma capa com tipografia ousada sem perder a leitura.',
    modelo:
      'Pediria um título curto em fonte expressiva com escala fluida (clamp) e contorno ou degradê, e o corpo em fonte neutra com no mínimo 16px e bom contraste. O texto continuaria no HTML, e haveria versão estática para movimento reduzido.',
    rubrica: [
      'Citou título expressivo e corpo neutro',
      'Citou escala fluida ou limite de leitura',
      'Citou acessibilidade ou movimento reduzido',
    ],
  },
  resumo: [
    'Tipografia é a identidade mais leve.',
    'clamp dá escala fluida.',
    'Efeitos só em títulos curtos.',
    'Texto real no HTML e licença da fonte conferida.',
  ],
  cards: [
    ['O que faz clamp()?', 'Limita um valor entre mínimo e máximo, com valor ideal no meio.'],
    ['O que é texto cinético?', 'Texto em movimento.'],
    ['Onde usar efeito de texto?', 'Em títulos curtos.'],
    ['O que conferir numa fonte?', 'A licença e o peso do arquivo.'],
  ],
  conexoes: {
    disciplinas: [
      'Design gráfico: tipografia.',
      'CSS: unidades e funções.',
      'Acessibilidade: leitura.',
    ],
    profissional: 'A tipografia define a voz de um produto.',
  },
});
