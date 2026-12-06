import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs04 = montar({
  id: 'web.m02.a04',
  titulo: 'CSS: display, posicionamento e z-index',
  objetivo:
    'Entender display, fluxo normal, position (relative, absolute, fixed, sticky) e empilhamento com z-index.',
  pre: ['web.m02.a03'],
  min: 30,
  diag: mc(
    'O que position: absolute usa como referência?',
    'O ancestral posicionado mais próximo, ou a página',
    [
      ['Sempre a janela do navegador, sem nenhuma exceção possível', 'Isso seria position: fixed.'],
      ['O elemento irmão logo acima dele no HTML', 'O irmão não é a referência.'],
    ],
    'Por isso o pai costuma ter position: relative.',
    0,
  ),
  simples: {
    titulo: 'Tirando elementos do fluxo (com cuidado)',
    texto:
      '**Fluxo normal:** blocos (`display: block`) empilham na vertical, e linhas (`inline`) correm na horizontal. `inline-block` mistura os dois e `display: none` esconde.\n\n**position:**\n- `static`: padrão.\n- `relative`: desloca a partir da posição original e vira referência para filhos.\n- `absolute`: sai do fluxo e se posiciona em relação ao ancestral posicionado.\n- `fixed`: fixo na janela (cabeçalhos fixos).\n- `sticky`: rola até certo ponto e "gruda".\n\n**z-index** decide o empilhamento de elementos posicionados (maior fica por cima), dentro de um mesmo **contexto de empilhamento**.\n\n**Dica:** para a maioria dos layouts, prefira **Flexbox e Grid**; use `position` para sobreposições (selos, menus, tooltips).',
    essencial:
      'Fluxo normal primeiro; position para sobreposição; z-index ordena camadas. Use flex e grid para layout.',
    guiado:
      'Para um selo no canto do cartão:\n1. Cartão com position: relative.\n2. Selo com position: absolute.\n3. Defina top e right.',
    tecnico:
      'Contextos de empilhamento nascem com `position` + `z-index`, `opacity < 1`, `transform` e outros: um `z-index` alto não passa por cima de outro contexto. `position: sticky, que gruda ao rolar` falha se um ancestral tiver `overflow` diferente de visible. Elementos `fixed` saem do fluxo e podem cobrir conteúdo: reserve espaço. `inset` abrevia top, right, bottom e left.',
  },
  analogia: {
    titulo: 'Cartazes em um mural',
    texto:
      'Os cartazes do mural seguem uma ordem (fluxo). Colar um selo no canto de um cartaz é o absolute dentro do relative. O z-index decide qual cartaz fica por cima do outro.',
    limites: 'No mural, os cartazes têm espessura; em CSS o empilhamento depende de contextos.',
  },
  demo: {
    titulo: 'Selo no canto',
    instrucoes: 'Mude top e right, troque absolute por relative e veja o selo mudar de lugar.',
    simulacao: {
      tipo: 'editor',
      html: '<div class="cartao">\n  <span class="selo">NOVO</span>\n  <p>Cartão com selo no canto.</p>\n</div>',
      css: 'body { font-family: system-ui; padding: 30px; }\n.cartao { position: relative; width: 240px; padding: 24px 16px; border: 2px solid #1d4ed8; border-radius: 12px; }\n.selo { position: absolute; top: -12px; right: -12px; background: crimson; color: white; padding: 4px 8px; border-radius: 999px; font-size: 12px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Qual position usar',
    texto:
      '- relative: deslocar um pouco e criar referência.\n- absolute: selo, menu, tooltip.\n- fixed: barra sempre visível.\n- sticky: cabeçalho que gruda ao rolar.',
  },
  diagrama: {
    titulo: 'Referência do absolute',
    nos: [
      { forma: 'inicio', texto: 'Elemento com position: absolute' },
      { forma: 'decisao', texto: 'Existe ancestral posicionado?' },
      { forma: 'passo', texto: 'Sim: usa o mais próximo como referência' },
      { forma: 'fim', texto: 'Não: usa a página inicial' },
    ],
    descricao: 'Procura o ancestral mais próximo.',
  },
  exemplo: {
    titulo: 'Selo posicionado',
    codigo: {
      linguagem: 'css',
      fonte:
        '.cartao {\n  position: relative;\n}\n.selo {\n  position: absolute;\n  top: -12px;\n  right: -12px;\n  z-index: 2;\n}',
    },
    comentarios: [
      { linha: 1, texto: 'O cartão vira a referência.' },
      { linha: 4, texto: 'O selo sai do fluxo.' },
      { linha: 7, texto: 'z-index mantém o selo por cima.' },
    ],
  },
  guiado: [
    prever(
      'Qual elemento fica por cima?',
      '.a { position: relative; z-index: 1; }\n.b { position: relative; z-index: 5; }',
      ['.b', 'b'],
      'O maior z-index fica por cima, no mesmo contexto.',
      [{ resposta: '.a', feedback: 'z-index menor fica por baixo.' }],
      [],
      'css',
    ),
    mc(
      'Para um cabeçalho que grude ao rolar a página, qual valor usar?',
      'position: sticky',
      [
        ['position: static, o valor padrão dos elementos', 'Static não gruda.'],
        ['display: none, para o cabeçalho ficar sempre visível', 'none esconde o elemento.'],
      ],
      'sticky gruda após certo ponto.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que display: none faz?',
      '.oculto {\n  display: none;\n}',
      ['esconde', 'oculta', 'remove'],
      'O elemento deixa de ocupar espaço e some da tela.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que um z-index alto às vezes não funciona?',
      'Porque está em outro contexto de empilhamento',
      [
        ['Porque z-index só aceita valores menores que 100 na página', 'Não há esse limite.'],
        ['Porque z-index só funciona dentro de imagens', 'Funciona em elementos posicionados.'],
      ],
      'Contextos de empilhamento isolam camadas.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva ordemDeEmpilhamento(itens): receba objetos {nome, z} e devolva os nomes do que fica por baixo ao que fica por cima (z crescente; empate: mantém a ordem original).',
    'function ordemDeEmpilhamento(itens) {\n  // seu código aqui\n}',
    'function ordemDeEmpilhamento(itens) {\n  return itens\n    .map((it, i) => ({ ...it, i }))\n    .sort((a, b) => a.z - b.z || a.i - b.i)\n    .map((it) => it.nome);\n}',
    'ordemDeEmpilhamento',
    [
      {
        argumentos: [
          [
            { nome: 'a', z: 1 },
            { nome: 'b', z: 5 },
            { nome: 'c', z: 1 },
          ],
        ],
        esperado: ['a', 'c', 'b'],
      },
      { argumentos: [[]], esperado: [] },
      { argumentos: [[{ nome: 'x', z: 0 }]], esperado: ['x'] },
    ],
    ['Guarde o índice original para o empate.', 'Ordene por z e, se igual, pelo índice.'],
    'Assim o navegador decide quem fica por cima no mesmo contexto.',
  ),
  rec: [
    associar(
      'Associe o valor de position ao comportamento.',
      [
        ['relative', 'Desloca e vira referência'],
        ['absolute', 'Sai do fluxo e usa o ancestral posicionado'],
        ['fixed', 'Fica fixo na janela'],
        ['sticky', 'Gruda após certo ponto da rolagem'],
      ],
      'Valores de position.',
    ),
    completar(
      'Complete para o selo se posicionar em relação ao cartão.',
      '.cartao {\n  position: ___;\n}',
      [{ aceitas: ['relative'], feedback: 'O pai precisa de position diferente de static.' }],
      'relative cria a referência.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como colocar um selo no canto de um cartão.',
    modelo:
      'Dou position: relative ao cartão para ele ser a referência e position: absolute ao selo, com top e right definidos. Uso z-index se precisar mantê-lo por cima.',
    rubrica: ['Citou relative no cartão', 'Citou absolute no selo', 'Citou top/right ou z-index'],
  },
  resumo: [
    'Fluxo normal vem primeiro.',
    'relative, absolute, fixed e sticky têm usos diferentes.',
    'z-index depende do contexto de empilhamento.',
    'Prefira flex e grid para layout.',
  ],
  cards: [
    ['Referência do absolute?', 'Ancestral posicionado.'],
    ['Gruda ao rolar?', 'sticky.'],
    ['Esconde sem espaço?', 'display: none.'],
    ['O que isola z-index?', 'Contexto de empilhamento.'],
  ],
  conexoes: {
    disciplinas: [
      'HTML: ordem dos elementos define o fluxo.',
      'JavaScript: menus e modais usam sobreposição.',
      'UX/UI Design: camadas e hierarquia visual.',
    ],
    profissional: 'Sobreposições bem feitas (menus, modais) evitam bugs visuais difíceis de achar.',
  },
  extra: {
    contexto:
      'Posicionar elementos (barras fixas, menus sobrepostos, balões) exige entender como o navegador organiza a página e o que muda com `position`. Também explica fenômenos como "o `z-index` não funciona".',
    fundamentos:
      '**`display`**\n- `block` (ocupa a linha), `inline` (flui no texto, sem largura/altura), `inline-block`, `none` (remove do layout) e `flex`/`grid`.\n- Diferente de `visibility: hidden` (esconde, mas mantém o espaço).\n\n**`position`**\n- **`static`** (padrão, fluxo normal).\n- **`relative`:** continua no fluxo; `top/left` deslocam; **serve de referência** para filhos absolutos.\n- **`absolute`:** sai do fluxo e se posiciona em relação ao **ancestral posicionado** mais próximo.\n- **`fixed`:** em relação à janela (barras fixas).\n- **`sticky`:** normal até chegar ao limite e então "gruda" (cabeçalhos de tabela, índice).\n\n**`z-index`:** ordem de empilhamento, só em elementos **posicionados** (ou itens flex/grid). Cria **contexto de empilhamento**: um filho nunca passa por cima de algo fora do contexto do pai, mesmo com z-index enorme.\n\n**Armadilhas:** elemento absoluto sem ancestral `relative` posiciona-se pela página inteira; `overflow: hidden` no pai corta filhos posicionados.\n\n**Regra:** use Flexbox/Grid para layout e `position` para sobreposições pontuais.',
    casos:
      '**Caso 1 — selo no canto do cartão.**\n`.cartao { position: relative; }` e `.selo { position: absolute; top: .5rem; right: .5rem; }`.\n\n**Caso 2 — cabeçalho fixo cobrindo conteúdo.**\nCom `position: fixed`, ele sai do fluxo; adicione `padding-top` no corpo.\n\n**Caso 3 — menu atrás do banner.**\nO `z-index: 999` não funciona porque o menu está dentro de um contexto de empilhamento inferior; ajuste o pai.',
  },
});
