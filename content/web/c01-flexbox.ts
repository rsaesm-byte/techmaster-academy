import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs06 = montar({
  id: 'web.m03.a01',
  titulo: 'CSS: Flexbox em profundidade',
  objetivo:
    'Dominar eixo principal e cruzado, justify-content, align-items, flex-wrap, gap e flex: grow/shrink/basis.',
  pre: ['web.m02.a05', 'web.m01.a03'],
  min: 30,
  diag: mc(
    'O que justify-content controla em um contêiner flex de linha?',
    'O alinhamento dos itens no eixo principal (horizontal)',
    [
      [
        'O alinhamento dos itens no eixo vertical, de cima para baixo',
        'Isso é align-items em uma linha.',
      ],
      ['A ordem dos itens no HTML, de forma permanente', 'A ordem do HTML não muda.'],
    ],
    'Eixo principal = direção do flex-direction.',
    0,
  ),
  simples: {
    titulo: 'Alinhando em uma dimensão',
    texto:
      'Com `display: flex` o pai vira **contêiner flex** e os filhos viram **itens**.\n\n- **`flex-direction`:** `row` (padrão) ou `column`: define o **eixo principal**.\n- **`justify-content`:** distribui no eixo principal (`flex-start`, `center`, `space-between`, `space-around`, `space-evenly`).\n- **`align-items`:** alinha no eixo cruzado (`stretch`, `center`, `flex-start`).\n- **`flex-wrap: wrap`:** quebra linhas quando falta espaço.\n- **`gap`:** espaço entre itens (sem margens).\n- **`flex: 1`** (grow, shrink, basis): o item cresce para ocupar o espaço livre.\n\n**Receitas:**\n- Centralizar: `display:flex; justify-content:center; align-items:center;`\n- Barra de navegação: `justify-content: space-between`.\n- Rodapé colado: `body { min-height: 100vh; display: flex; flex-direction: column }` e `main { flex: 1 }`.',
    essencial:
      'Flexbox alinha em uma dimensão: justify-content no eixo principal, align-items no cruzado, gap entre itens e flex para crescer.',
    guiado:
      'Para um layout flex:\n1. display: flex no pai.\n2. Escolha a direção.\n3. Alinhe com justify e align.\n4. Use gap e flex: 1.',
    tecnico:
      '`flex` é abreviação de `flex-grow flex-shrink flex-basis`. O espaço livre é distribuído **proporcionalmente** ao grow. `min-width: 0` evita estouros em itens com texto longo. `align-self` muda o alinhamento de um item e `order` altera a ordem visual (cuide da acessibilidade). Flex é ideal para **componentes** e linhas simples; para grades de duas dimensões use Grid.',
  },
  analogia: {
    titulo: 'Prateleira com divisórias',
    texto:
      'Os itens são livros em uma prateleira: você decide se ficam juntos, espalhados ou centralizados (justify-content), e se encostam em cima ou no meio (align-items). O gap é o espaço entre eles.',
    limites: 'Em uma prateleira o espaço é fixo; em flex ele se ajusta ao tamanho do contêiner.',
  },
  demo: {
    titulo: 'Barra de navegação',
    instrucoes: 'Mude justify-content, align-items e a direção. Depois dê flex: 2 ao segundo item.',
    simulacao: {
      tipo: 'editor',
      html: '<nav>\n  <div>Logo</div><div>Início</div><div>Cursos</div><div>Contato</div>\n</nav>',
      css: 'body { font-family: system-ui; }\nnav { display: flex; justify-content: space-between; align-items: center; gap: 12px; background: #1e293b; color: white; padding: 12px; }\nnav div { background: #334155; padding: 10px 14px; border-radius: 8px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Receitas',
    texto:
      '- Centralizar: justify-content e align-items center.\n- Espaço entre: space-between.\n- Grade fluida: flex-wrap + flex: 1 1 200px.\n- Rodapé na base: coluna + main com flex: 1.',
  },
  diagrama: {
    titulo: 'Eixos do flex',
    nos: [
      { forma: 'inicio', texto: 'display: flex no pai' },
      { forma: 'passo', texto: 'flex-direction escolhe o eixo principal' },
      { forma: 'passo', texto: 'justify-content: eixo principal' },
      { forma: 'fim', texto: 'align-items: eixo cruzado' },
    ],
    descricao: 'Troque a direção e os eixos também trocam.',
  },
  exemplo: {
    titulo: 'Centralizar',
    codigo: {
      linguagem: 'css',
      fonte:
        '.pai {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  min-height: 200px;\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Contêiner flex.' },
      { linha: 3, texto: 'Centro no eixo principal.' },
      { linha: 4, texto: 'Centro no eixo cruzado.' },
    ],
  },
  guiado: [
    prever(
      'Em flex-direction: column, qual propriedade alinha na HORIZONTAL?',
      '.pai {\n  display: flex;\n  flex-direction: column;\n}',
      ['align-items'],
      'Em coluna, o eixo cruzado é o horizontal, controlado por align-items.',
      [{ resposta: 'justify-content', feedback: 'Em coluna ele age na vertical.' }],
      [],
      'css',
    ),
    mc(
      'Para que serve gap?',
      'Criar espaço entre itens sem usar margens',
      [
        ['Mudar a cor dos itens quando o mouse passa por cima', 'Isso é :hover.'],
        ['Esconder os itens que não cabem na linha', 'Não esconde nada.'],
      ],
      'Mais limpo que margens.',
      0,
    ),
  ],
  indep: [
    prever(
      'Que valor faz o item ocupar o espaço livre?',
      '.item {\n  flex: ___;\n}',
      ['1'],
      'flex: 1 faz o item crescer.',
      [],
      [],
      'css',
    ),
    mc(
      'Qual valor de justify-content separa os itens, com o primeiro e o último nas pontas?',
      'space-between, que separa os itens e deixa os extremos nas pontas',
      [
        ['center, que junta todos os itens no meio do contêiner', 'Center junta no centro.'],
        ['flex-start, que empurra todos para o início do contêiner', 'Mantém tudo no início.'],
      ],
      'Espaço entre os itens.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva distribuirEspaco(espacoLivre, grows): divida o espaço livre proporcionalmente aos valores de flex-grow e devolva a lista de acréscimos. Lista vazia devolve [].',
    'function distribuirEspaco(espacoLivre, grows) {\n  // seu código aqui\n}',
    'function distribuirEspaco(espacoLivre, grows) {\n  const soma = grows.reduce((a, b) => a + b, 0);\n  if (soma === 0) return grows.map(() => 0);\n  return grows.map((g) => (espacoLivre * g) / soma);\n}',
    'distribuirEspaco',
    [
      { argumentos: [30, [1, 2]], esperado: [10, 20] },
      { argumentos: [100, [1, 1, 2]], esperado: [25, 25, 50] },
      { argumentos: [50, []], esperado: [] },
    ],
    ['Some os grows primeiro.', 'Cada item recebe espaço × grow ÷ soma.'],
    'É o que o navegador faz com flex-grow.',
  ),
  rec: [
    associar(
      'Associe a propriedade ao efeito.',
      [
        ['justify-content', 'Distribui no eixo principal'],
        ['align-items', 'Alinha no eixo cruzado'],
        ['flex-wrap', 'Permite quebrar linhas'],
        ['gap', 'Espaço entre os itens'],
      ],
      'Propriedades do flex.',
    ),
    completar(
      'Complete para ativar o Flexbox.',
      '.pai {\n  display: ___;\n}',
      [{ aceitas: ['flex'], feedback: 'Valor que cria o contêiner flex.' }],
      'Os filhos viram itens.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique os dois eixos do Flexbox e como centralizar um elemento.',
    modelo:
      'O eixo principal segue flex-direction e é controlado por justify-content; o cruzado é perpendicular e é controlado por align-items. Para centralizar, uso display: flex com justify-content: center e align-items: center no pai.',
    rubrica: [
      'Citou os dois eixos',
      'Citou justify-content e align-items',
      'Descreveu a centralização',
    ],
  },
  resumo: [
    'Flex alinha em uma dimensão.',
    'justify-content: eixo principal; align-items: cruzado.',
    'gap cria espaço entre itens.',
    'flex: 1 ocupa o espaço livre.',
  ],
  cards: [
    ['Eixo principal?', 'Segue flex-direction.'],
    ['Centralizar?', 'justify e align center.'],
    ['Quebrar linhas?', 'flex-wrap: wrap.'],
    ['Crescer?', 'flex: 1.'],
  ],
  conexoes: {
    disciplinas: [
      'HTML: estrutura semântica que o flex organiza.',
      'JavaScript: menus e componentes dinâmicos.',
      'UX/UI Design: alinhamento e ritmo visual.',
    ],
    profissional: 'Flexbox resolve a maior parte dos alinhamentos do dia a dia com poucas linhas.',
  },
  extra: {
    contexto:
      'Flexbox é a ferramenta de layout mais usada: barras de navegação, cartões, centralização, rodapés. Entender como o espaço é distribuído (e encolhido) elimina tentativa e erro.',
    fundamentos:
      '**Eixos:** o **principal** (direção do `flex-direction`) e o **cruzado** (perpendicular).\n\n**No contêiner**\n- `flex-direction`: `row` | `column` (+ `-reverse`).\n- `justify-content` (eixo **principal**): `flex-start`, `center`, `space-between`, `space-around`, `space-evenly`.\n- `align-items` (eixo **cruzado**): `stretch` (padrão), `center`, `flex-start`, `baseline`.\n- `flex-wrap: wrap` permite várias linhas; `align-content` alinha as linhas.\n- `gap` para espaçamento.\n\n**Nos itens**\n- **`flex-grow`** (quanto cresce com o espaço livre), **`flex-shrink`** (quanto encolhe) e **`flex-basis`** (tamanho inicial). Atalho: `flex: 1` = `1 1 0`.\n- `align-self` muda o alinhamento de um item; `order` muda a ordem visual (cuidado com acessibilidade: o foco segue a ordem do HTML).\n- **`margin-left: auto`** empurra o item para a direita (ótimo em barras de navegação).\n\n**Problema clássico:** itens não encolhem com texto longo → `min-width: 0` no item.\n\n**Flexbox x Grid:** Flexbox é **uma dimensão** (linha **ou** coluna, guiado pelo conteúdo); Grid é **duas dimensões** (linhas **e** colunas, guiado pelo layout).\n\n**Centralizar tudo:** `display: grid; place-items: center;` também funciona.',
    casos:
      '**Caso 1 — logo à esquerda, menu à direita.**\n`header { display: flex; align-items: center; } .menu { margin-left: auto; }`.\n\n**Caso 2 — três cartões iguais.**\n`.cards { display: flex; gap: 1rem; } .card { flex: 1; }`.\n\n**Caso 3 — texto longo estoura o item.**\nItens flex têm `min-width: auto`; aplique `min-width: 0` e `overflow-wrap: anywhere`.',
  },
});
