import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const cs01 = montar({
  id: 'web.m02.a01',
  titulo: 'CSS: seletores, cascata e especificidade',
  objetivo:
    'Usar seletores de tag, classe, id, atributo e combinadores, e prever qual regra vence pela cascata.',
  pre: ['web.m01.a02'],
  min: 30,
  diag: mc(
    'Qual seletor tem MAIOR especificidade?',
    '#menu, o seletor de id, de maior peso na cascata',
    [
      ['.menu, o seletor de classe com o mesmo nome', 'Classe vence tag, mas perde para id.'],
      ['nav, o seletor de tag do elemento de navegação', 'Tag tem a menor especificidade.'],
    ],
    'Ordem: inline > id > classe/atributo/pseudo-classe > tag.',
    0,
  ),
  simples: {
    titulo: 'Quem manda no estilo?',
    texto:
      '**Seletores** escolhem elementos:\n- `p` (tag), `.aviso` (classe), `#topo` (id), `[type="email"]` (atributo).\n- **Combinadores:** `nav a` (descendente), `ul > li` (filho direto), `h2 + p` (irmão seguinte), `h2 ~ p` (irmãos seguintes).\n- **Agrupamento:** `h1, h2 { ... }`.\n\n**Cascata:** quando regras brigam, vence por esta ordem:\n1. `!important` (evite).\n2. **Especificidade** (id > classe > tag).\n3. **Ordem:** a última escrita.\n\nEspecificidade se conta em três números **(ids, classes, tags)**: `#a .b p` vale (1, 1, 1). Compare da esquerda para a direita.\n\n**Boa prática:** use **classes** para estilizar, evite ids e `!important`: fica mais fácil sobrescrever.',
    essencial:
      'Seletores escolhem elementos; a cascata decide pelo peso (id > classe > tag) e, no empate, pela ordem. Prefira classes.',
    guiado:
      'Para descobrir quem vence:\n1. Conte (ids, classes, tags) de cada seletor.\n2. Compare da esquerda para a direita.\n3. Empate? Vale a última regra.',
    tecnico:
      'Existem 3 origens: navegador, autor e usuário. `:where()` tem especificidade **zero** e `:is()` pega a do argumento mais forte. **`@layer`** permite organizar a cascata por camadas. Estilos **inline** valem mais que seletores. O **herdado** (como `color`) perde para qualquer regra direta. Seletores muito longos criam acoplamento ao HTML.',
  },
  analogia: {
    titulo: 'Fila de prioridade',
    texto:
      'Em um aeroporto, quem tem cartão ouro (id) passa à frente de quem tem cartão prata (classe), que passa à frente dos demais (tag). Entre iguais, quem chegou por último prevalece.',
    limites:
      'Na fila real há ordem de chegada; na cascata o empate é decidido pela última regra escrita.',
  },
  demo: {
    titulo: 'Quem vence?',
    instrucoes:
      'Veja a regra mais específica vencer. Troque a classe no HTML, ou apague a regra do id, e observe.',
    simulacao: {
      tipo: 'editor',
      html: '<p class="aviso" id="especial">Qual cor eu terei?</p>',
      css: 'p { color: gray; }\n.aviso { color: orange; }\n#especial { color: crimson; }\nbody { font-family: system-ui; font-size: 22px; padding: 20px; }',
      js: '',
    },
  },
  tecnica: {
    titulo: 'Combinadores',
    texto:
      '- `a b` descendente.\n- `a > b` filho direto.\n- `a + b` irmão seguinte.\n- `a ~ b` irmãos seguintes.\n- `[attr]`, `[attr="x"]` atributos.',
  },
  diagrama: {
    titulo: 'Decidindo o vencedor',
    nos: [
      { forma: 'inicio', texto: 'Duas regras no mesmo elemento' },
      { forma: 'decisao', texto: 'Pesos diferentes?' },
      { forma: 'passo', texto: 'Sim: a mais específica vence' },
      { forma: 'fim', texto: 'Não: vale a última escrita' },
    ],
    descricao: 'Peso primeiro, ordem depois.',
  },
  exemplo: {
    titulo: 'Cascata em ação',
    codigo: {
      linguagem: 'css',
      fonte:
        'p { color: gray; }\n.aviso { color: orange; }\n#esp { color: crimson; }\n\n/* <p class="aviso" id="esp"> */',
    },
    comentarios: [
      { linha: 1, texto: 'Peso (0,0,1).' },
      { linha: 2, texto: 'Peso (0,1,0) vence a tag.' },
      { linha: 3, texto: 'Peso (1,0,0) vence todas.' },
    ],
  },
  guiado: [
    prever(
      'Qual será a cor do parágrafo <p class="a">?',
      'p { color: red; }\n.a { color: blue; }',
      ['blue', 'azul'],
      'A classe (0,1,0) vence a tag (0,0,1).',
      [{ resposta: 'red', feedback: 'A tag tem menos peso que a classe.' }],
      [],
      'css',
    ),
    mc(
      'Duas regras têm o mesmo peso. Qual vale?',
      'A que aparece por último no CSS',
      [
        ['A que aparece primeiro, pois chegou antes ao navegador', 'No empate vale a última.'],
        ['A que tiver o nome de classe mais longo no seletor', 'O tamanho do nome não conta.'],
      ],
      'Empate: ordem.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual será a cor de <p id="x" class="a">?',
      '.a { color: green; }\n#x { color: purple; }',
      ['purple', 'roxo'],
      'O id (1,0,0) vence a classe.',
      [],
      [],
      'css',
    ),
    mc(
      'Por que evitar !important?',
      'Porque dificulta sobrescrever estilos depois',
      [
        ['Porque o navegador ignora essa palavra em celulares', 'Funciona, mas gera conflitos.'],
        ['Porque deixa a página mais lenta ao ser carregada', 'Não é questão de desempenho.'],
      ],
      'Gera uma "guerra" de pesos.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva especificidade(seletor): devolva [ids, classes, tags]. Conte "#" como ids, "." como classes e cada parte que começa com letra (separadas por espaço, > + ~) como tag.',
    'function especificidade(seletor) {\n  // seu código aqui\n}',
    'function especificidade(seletor) {\n  const ids = (seletor.match(/#/g) || []).length;\n  const classes = (seletor.match(/\\./g) || []).length;\n  const tags = seletor.split(/[\\s>+~]+/).filter((p) => /^[a-z]/i.test(p)).length;\n  return [ids, classes, tags];\n}',
    'especificidade',
    [
      { argumentos: ['#a'], esperado: [1, 0, 0] },
      { argumentos: ['.a.b'], esperado: [0, 2, 0] },
      { argumentos: ['div p.x'], esperado: [0, 1, 2] },
    ],
    ['match com /#/g conta os ids.', 'Divida por espaços e combinadores para achar as tags.'],
    'É exatamente como o navegador compara os pesos.',
  ),
  rec: [
    associar(
      'Associe o seletor ao que escolhe.',
      [
        ['.card', 'Elementos com a classe card'],
        ['#topo', 'O elemento com id topo'],
        ['ul > li', 'Itens filhos diretos da lista'],
        ['h2 + p', 'Parágrafo logo após um h2'],
      ],
      'Seletores e combinadores.',
    ),
    completar(
      'Complete para escolher inputs do tipo e-mail.',
      'input[___="email"] {\n  border: 1px solid gray;\n}',
      [{ aceitas: ['type'], feedback: 'type é o atributo.' }],
      'O atributo está entre colchetes.',
      'css',
    ),
  ],
  explique: {
    enunciado: 'Explique como o navegador decide qual regra CSS aplicar.',
    modelo:
      'Primeiro compara a especificidade: id vence classe, que vence tag. Se o peso empata, vale a regra escrita por último. Evito !important e prefiro classes para facilitar sobrescrever.',
    rubrica: [
      'Citou especificidade com id, classe e tag',
      'Citou a ordem no empate',
      'Citou boas práticas',
    ],
  },
  resumo: [
    'Seletores: tag, classe, id, atributo e combinadores.',
    'Especificidade (ids, classes, tags).',
    'Empate: vence a última regra.',
    'Prefira classes; evite id e !important.',
  ],
  cards: [
    ['Peso do id?', '(1,0,0).'],
    ['Peso da classe?', '(0,1,0).'],
    ['Filho direto?', 'a > b.'],
    ['Empate?', 'A última regra.'],
  ],
  conexoes: {
    disciplinas: [
      'HTML: classes e ids nos elementos.',
      'JavaScript: querySelector usa os mesmos seletores.',
      'Engenharia de Software: organização e manutenção do estilo.',
    ],
    profissional: 'Dominar a cascata evita horas de depuração de "por que meu estilo não pega".',
  },
  extra: {
    contexto:
      'Você já escreveu uma regra e ela "não pegou", ou uma mudança afetou a página inteira. Em quase todos os casos, o motivo é a cascata e a **especificidade**. Dominar isso acaba com a necessidade de `!important` e de adivinhar.',
    fundamentos:
      '**Seletores**\n- Elemento `p`, classe `.card`, id `#topo`, universal `*`.\n- **Combinadores:** descendente `nav a`, filho direto `ul > li`, irmão adjacente `h2 + p`, irmão geral `h2 ~ p`.\n- **Atributo:** `input[type="email"]`, `a[href^="https"]`.\n- **Agrupar:** `h1, h2, h3 { ... }`.\n\n**A cascata decide, nesta ordem**\n1. **Origem e importância** (`!important` vence).\n2. **Especificidade.**\n3. **Ordem:** a última declarada vence em empate.\n\n**Especificidade (pontuação)**\n- Estilo inline: 1000; **id**: 100; **classe/atributo/pseudo-classe**: 10; **elemento/pseudo-elemento**: 1.\n- `#menu a` = 101; `.link` = 10; `nav a.ativo` = 21.\n- `*` e combinadores não contam.\n\n**Herança:** cor, fonte e alinhamento passam aos filhos; margem e borda não. Controle com `inherit`, `initial`, `unset`.\n\n**Boas práticas**\n1. Prefira **classes** a ids em estilos.\n2. Mantenha especificidade **baixa e uniforme**.\n3. Evite `!important` (reserve a utilitários).\n4. Ferramentas do desenvolvedor mostram regras riscadas (perdedoras).',
    casos:
      '**Caso 1 — regra ignorada.**\n`.botao { color: white }` perde para `#form button { color: black }` (101 vs 10). Reduza o seletor forte ou use uma classe mais específica na hora certa.\n\n**Caso 2 — empate.**\nDuas classes iguais: vence a que aparece **depois** no CSS. Mudar a ordem dos arquivos muda o resultado.\n\n**Caso 3 — `!important` espalhado.**\nCada novo `!important` exige outro para vencer. Refatore a especificidade.',
  },
});
