import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cl11 = montar({
  id: 'claude.m03.a03',
  titulo: 'Efeitos que dão identidade: cor, vidro, brilho, textura e rolagem',
  objetivo:
    'Conhecer um catálogo de efeitos visuais (gradientes, vidro fosco, brilho, textura, blocos em grade, rolagem animada e transições entre telas) e saber pedir cada um ao Claude com limites claros.',
  pre: ['claude.m03.a02'],
  min: 50,
  diag: mc(
    'Qual é um risco comum ao pedir "muitos efeitos"?',
    'Poluir a tela e piorar legibilidade e desempenho',
    [
      ['Nenhum: efeitos sempre ajudam', 'Efeitos em excesso atrapalham.'],
      ['O navegador recusa abrir a página', 'Não recusa; apenas pode ficar lento.'],
    ],
    'Efeito precisa ter propósito.',
    0,
  ),
  simples: {
    titulo: 'Um catálogo para escolher poucos',
    texto:
      'Estes são efeitos que costumam dar personalidade a um sistema:\n- **Gradientes e malhas de cor:** fundos que mudam de tom; ótimos para destaque, ruins se disputam com o texto.\n- **Vidro fosco (glassmorphism):** painel translúcido com `backdrop-filter: blur()`; precisa de fundo interessante atrás e contraste do texto.\n- **Brilho (glow):** `box-shadow` colorido ou `filter: drop-shadow`; combina com interfaces escuras e jogos.\n- **Textura (grão):** uma imagem de ruído sutil sobre o fundo tira o ar "plástico" do digital.\n- **Bento grid:** blocos de tamanhos diferentes numa grade, como compartimentos de uma marmita.\n- **Rolagem animada (scroll-driven):** elementos que reagem à rolagem com `animation-timeline`.\n- **Transições entre telas:** a View Transition API anima a troca de uma tela para outra.\n\nA regra de ouro: **um efeito de assinatura** (o que só o seu sistema tem) e o resto discreto.',
    essencial:
      'Escolha um efeito de assinatura e deixe o resto discreto. Todo efeito precisa de contraste e de versão sem movimento.',
    guiado:
      'Para pedir um efeito:\n1. Nomeie o efeito e onde aplicar.\n2. Dê limites (intensidade, cores, contraste).\n3. Peça fallback para navegadores sem suporte.\n4. Peça a versão de movimento reduzido.\n5. Teste em celular fraco.',
    tecnico:
      '**Scroll-driven animations:** a MDN descreve que elas usam a posição de rolagem, e não o tempo, para conduzir a animação (`animation-timeline: scroll()` ou `view()`), e o próprio exemplo da página protege o recurso com `@supports not (scroll-timeline: ...)`; por isso peça sempre um plano B e confira o suporte nos navegadores que você atende. **View Transition API:** `document.startViewTransition()` anima trocas dentro da mesma página; `@view-transition` com os eventos `pageswap` e `pagereveal` cobre navegação entre documentos; os pseudoelementos `::view-transition-old()` e `::view-transition-new()` permitem estilizar a saída e a entrada. A página da MDN não traz tabela de suporte, então confira o suporte antes de depender dela. Fontes: MDN, conferidas em 30/12/2026.',
  },
  analogia: {
    titulo: 'Tempero na comida',
    texto:
      'Um bom prato tem um tempero marcante e o resto serve a ele. Se você coloca todos os temperos ao mesmo tempo, não sente nenhum. Efeitos são tempero: um de assinatura, os outros apoiando.',
    limites:
      'Diferente do tempero, o efeito pode piorar o desempenho; teste em aparelhos modestos.',
  },
  demo: {
    titulo: 'Misturando duas cores',
    instrucoes: 'Execute e mude t (de 0 a 1).',
    simulacao: {
      tipo: 'js',
      codigo:
        'const a = [194, 65, 12], b = [255, 247, 237];\nconst t = 0.5;\nconst m = a.map((v, i) => Math.round(v + (b[i] - v) * t));\nconsole.log("rgb(" + m.join(", ") + ")");',
    },
  },
  tecnica: {
    titulo: 'Peça "um destaque e o resto discreto"',
    texto:
      'Escreva: "Aplique vidro fosco só no painel de filtros; todo o resto fica plano. Dê contraste mínimo 4,5:1 e um plano B sem blur." Limite o efeito e peça o plano B.',
  },
  diagrama: {
    titulo: 'Escolhendo um efeito',
    nos: [
      { forma: 'inicio', texto: 'Qual é a sensação?' },
      { forma: 'decisao', texto: 'O efeito ajuda a leitura?' },
      { forma: 'passo', texto: 'Sim: aplique em um ponto' },
      { forma: 'fim', texto: 'Não: tire ou suavize' },
    ],
    descricao: 'Efeito bom ajuda; efeito ruim compete.',
  },
  exemplo: {
    titulo: 'Painel de vidro com brilho',
    codigo: {
      linguagem: 'css',
      fonte:
        '.painel {\n  background: rgb(255 255 255 / 0.08);\n  backdrop-filter: blur(12px);\n  border: 1px solid rgb(255 255 255 / 0.18);\n  border-radius: 12px;\n  box-shadow: 0 0 24px rgb(194 65 12 / 0.35);\n}\n\n@supports not (backdrop-filter: blur(1px)) {\n  .painel { background: rgb(20 20 20 / 0.92); }\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Fundo translúcido com desfoque: o vidro.' },
      { linha: 4, texto: 'Borda fina clara reforça a borda do vidro.' },
      { linha: 6, texto: 'Sombra colorida cria o brilho.' },
      { linha: 9, texto: 'Plano B sem blur mantém a leitura.' },
    ],
  },
  extra: {
    contexto:
      'Efeitos distinguem produtos parecidos, mas custam desempenho e legibilidade. Escolher bem é o que separa estilo de ruído.',
    fundamentos:
      '**Glassmorphism:** painel translúcido com desfoque.\n\n**Glow:** brilho colorido.\n\n**Bento grid:** blocos de tamanhos variados.\n\n**Fallback:** plano B para quem não suporta.',
    casos:
      '**Caso 1: painel de configurações em vidro.**\n\n**Caso 2: cartões que acendem ao passar o mouse.**\n\n**Caso 3: troca de tela com View Transition.**',
  },
  guiado: [
    mc(
      'O que o vidro fosco precisa para funcionar bem?',
      'Fundo interessante atrás e contraste do texto',
      [
        ['Um fundo totalmente branco', 'Sem nada atrás, o desfoque não aparece.'],
        ['Texto em cor muito parecida com o fundo', 'Isso derruba a legibilidade.'],
      ],
      'Contraste primeiro.',
      0,
    ),
    mc(
      'Por que pedir um plano B (fallback) ao usar um efeito moderno?',
      'Porque nem todo navegador suporta o recurso',
      [
        ['Porque o efeito não funciona em lugar nenhum', 'Funciona em muitos, mas não em todos.'],
        ['Porque fallback deixa o efeito mais bonito', 'Ele só garante um resultado aceitável.'],
      ],
      'Degradação elegante.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual é o resultado?',
      'const a = 0, b = 200, t = 0.25;\nconsole.log(Math.round(a + (b - a) * t));',
      ['50'],
      '0 + 200 × 0,25 = 50.',
      [{ resposta: '25', feedback: 'Multiplicou por 0,125 em vez de 0,25.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual é a melhor forma de usar muitos efeitos?',
      'Escolher um de assinatura e manter o resto discreto',
      [
        ['Ativar todos para impressionar', 'Efeitos competem entre si.'],
        ['Nunca usar nenhum', 'Um efeito bem escolhido dá identidade.'],
      ],
      'Foco e propósito.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva misturarCores(a, b, t): a e b são cores no formato "#rrggbb" e t vai de 0 a 1 (limite t a esse intervalo). Para cada canal (vermelho, verde, azul), calcule canalA + (canalB - canalA) * t, arredonde para o inteiro mais próximo e devolva a cor no formato "#rrggbb" em letras minúsculas, com dois dígitos hexadecimais por canal.',
    'function misturarCores(a, b, t) {\n  // seu código aqui\n}\n',
    'function misturarCores(a, b, t) {\n  const x = Math.min(1, Math.max(0, t));\n  const canal = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);\n  let saida = "#";\n  for (let i = 0; i < 3; i++) {\n    const v = Math.round(canal(a, i) + (canal(b, i) - canal(a, i)) * x);\n    saida += v.toString(16).padStart(2, "0");\n  }\n  return saida;\n}\n',
    'misturarCores',
    [
      { argumentos: ['#000000', '#ffffff', 0.5], esperado: '#808080' },
      { argumentos: ['#c2410c', '#fff7ed', 0], esperado: '#c2410c' },
      { argumentos: ['#c2410c', '#fff7ed', 1], esperado: '#fff7ed' },
      { argumentos: ['#ff0000', '#0000ff', 0.25], esperado: '#bf0040' },
      { argumentos: ['#102030', '#304050', 2], esperado: '#304050' },
    ],
    [
      'Extraia cada canal com parseInt(hex.slice(...), 16).',
      'Misture e arredonde cada canal.',
      'Converta de volta com toString(16) e padStart(2, "0").',
    ],
    'É o que gradientes e animações de cor fazem por trás: interpolar canal a canal.',
  ),
  rec: [
    associar(
      'Associe o efeito ao seu truque.',
      [
        ['Vidro fosco', 'backdrop-filter: blur()'],
        ['Brilho', 'box-shadow colorido'],
        ['Rolagem animada', 'animation-timeline'],
        ['Transição entre telas', 'View Transition API'],
      ],
      'Truques por efeito.',
    ),
    completar(
      'Complete o desfoque do vidro.',
      '___-filter: blur(12px);',
      [{ aceitas: ['backdrop'] }],
      'backdrop-filter desfoca o que está atrás do elemento.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como você pediria vidro fosco para um painel, de forma segura.',
    modelo:
      'Diria onde aplicar (só no painel de filtros), a intensidade do desfoque, o contraste mínimo do texto e pediria um plano B sem blur com @supports. Também pediria a versão de movimento reduzido se houver animação e testaria em um celular modesto.',
    rubrica: [
      'Citou limitar onde aplicar',
      'Citou contraste ou legibilidade',
      'Citou plano B ou teste de desempenho',
    ],
  },
  resumo: [
    'Um efeito de assinatura, o resto discreto.',
    'Vidro, brilho, textura, bento e rolagem animada.',
    'Sempre peça plano B e contraste.',
    'Confira o suporte antes de depender de recursos novos.',
  ],
  cards: [
    ['O que é glassmorphism?', 'Painel translúcido com desfoque.'],
    ['O que são scroll-driven animations?', 'Animações conduzidas pela rolagem.'],
    ['O que faz a View Transition API?', 'Anima a troca entre telas.'],
    ['O que é fallback?', 'Plano B para quem não suporta o efeito.'],
  ],
  conexoes: {
    disciplinas: ['CSS avançado.', 'Design: contraste e hierarquia.', 'Desempenho web.'],
    profissional: 'Efeitos com critério dão identidade sem custo de usabilidade.',
  },
});
