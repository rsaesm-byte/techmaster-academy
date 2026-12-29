import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const vu05 = montar({
  id: 'vue.m01.a05',
  titulo: 'Consumindo uma API e navegando entre telas',
  objetivo:
    'Buscar dados de uma API tratando carregando, erro e vazio, e entender rotas com o Vue Router.',
  pre: ['vue.m01.a04', 'javascript.m02.a04'],
  min: 45,
  diag: mc(
    'O que a tela deve mostrar enquanto os dados ainda estão chegando da API?',
    'Um indicador de carregamento',
    [
      ['Uma lista vazia, sem aviso', 'O usuário acharia que não há dados.'],
      ['Nada, a página fica em branco', 'Uma tela em branco parece travada.'],
    ],
    'Sempre sinalize o carregamento.',
    0,
  ),
  simples: {
    titulo: 'Quatro estados de uma tela',
    texto:
      'Uma tela que busca dados da API passa por quatro estados: **carregando**, **erro**, **vazio** (deu certo, mas não há registros) e **lista** (dados prontos). Tratar os quatro evita telas quebradas.\n\nPara trocar de tela sem recarregar a página, o **Vue Router** liga um endereço (`/clientes/5`) a um componente. Parâmetros da rota, como o 5, viram dados do componente.',
    essencial: 'Carregando, erro, vazio, lista. O Router liga endereço a componente.',
    guiado:
      'Para consumir uma API:\n1. Crie refs para carregando, erro e dados.\n2. Chame a API ao montar o componente.\n3. Atualize os refs no sucesso e no erro.\n4. No template, escolha o estado com v-if.',
    tecnico:
      'Chamadas usam `fetch` ou uma biblioteca como axios, normalmente em `onMounted` ou em um watch. O Router oferece rotas aninhadas, guardas de navegação (por exemplo, exigir login) e carregamento preguiçoso de componentes. Estado de servidor em geral é bem tratado por bibliotecas de cache; o Pinia guarda estado de aplicação.',
  },
  analogia: {
    titulo: 'Fila de balcão',
    texto:
      'A tela é o balcão: pode estar atendendo (carregando), com o sistema fora do ar (erro), sem ninguém na fila (vazio) ou com a lista de senhas (lista).',
    limites: 'No balcão o atendente avisa; na tela é você quem precisa programar cada aviso.',
  },
  demo: {
    titulo: 'Estado da tela',
    instrucoes: 'Execute e troque os valores.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function estado(carregando, erro, dados) {\n  if (carregando) return "carregando";\n  if (erro) return "erro";\n  return dados.length === 0 ? "vazio" : "lista";\n}\nconsole.log(estado(false, null, []));',
    },
  },
  tecnica: {
    titulo: 'Nunca esqueça o erro',
    texto:
      'Toda chamada de rede pode falhar. Mostre uma mensagem clara e uma forma de tentar de novo, em vez de deixar a tela carregando para sempre.',
  },
  diagrama: {
    titulo: 'Ciclo de uma chamada',
    nos: [
      { forma: 'inicio', texto: 'Componente montado' },
      { forma: 'passo', texto: 'carregando = true' },
      { forma: 'decisao', texto: 'Sucesso?' },
      { forma: 'fim', texto: 'Mostrar lista, vazio ou erro' },
    ],
    descricao: 'Os estados são mutuamente exclusivos.',
  },
  exemplo: {
    titulo: 'Buscar ao montar',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const carregando = ref(true);\nconst erro = ref(null);\nconst clientes = ref([]);\nonMounted(async () => {\n  try {\n    clientes.value = await (await fetch("/api/clientes")).json();\n  } catch (e) {\n    erro.value = "Não foi possível carregar";\n  } finally {\n    carregando.value = false;\n  }\n});',
    },
    comentarios: [
      { linha: 1, texto: 'Estado inicial: carregando.' },
      { linha: 5, texto: 'Busca e guarda os dados.' },
      { linha: 7, texto: 'Em falha, guarda uma mensagem.' },
      { linha: 9, texto: 'Em qualquer caso, termina o carregamento.' },
    ],
  },
  extra: {
    contexto:
      'Quase toda tela de sistema consome uma API. Tratar os quatro estados é o que separa uma tela profissional de um protótipo.',
    fundamentos:
      '**fetch:** chamada HTTP no navegador.\n\n**onMounted:** quando o componente aparece.\n\n**Vue Router:** endereços e telas.\n\n**Guarda de rota:** barra o acesso, por exemplo sem login.',
    casos:
      '**Caso 1: lista de chamados.** Carregando, erro, vazio e lista.\n\n**Caso 2: detalhe.** /chamados/:id.\n\n**Caso 3: área restrita.** Guarda redireciona ao login.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'function estado(c, e, d) {\n  if (c) return "carregando";\n  if (e) return "erro";\n  return d.length === 0 ? "vazio" : "lista";\n}\nconsole.log(estado(false, null, [1]));',
      ['lista'],
      'Não carrega, não há erro, e há dados.',
      [{ resposta: 'vazio', feedback: 'A lista tem um item.' }],
      [],
      'javascript',
    ),
    mc(
      'O que o Vue Router faz?',
      'Liga endereços a componentes sem recarregar a página',
      [
        ['Guarda dados no banco', 'Isso é outra camada.'],
        ['Valida props', 'Isso é feito pelo componente.'],
      ],
      'Rota = endereço + componente.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'function estado(c, e, d) {\n  if (c) return "carregando";\n  if (e) return "erro";\n  return d.length === 0 ? "vazio" : "lista";\n}\nconsole.log(estado(true, "falhou", []));',
      ['carregando'],
      'Carregando vem primeiro.',
      [{ resposta: 'erro', feedback: 'Ainda está carregando.' }],
      [],
      'javascript',
    ),
    mc(
      'Uma lista vazia que veio com sucesso é...',
      'Um estado "vazio", diferente de erro',
      [
        ['Um erro', 'Não houve falha na chamada.'],
        ['Um carregamento', 'A chamada já terminou.'],
      ],
      'Vazio é um estado próprio.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva estadoDaTela(carregando, erro, dados): devolva "carregando" se carregando for verdadeiro; senão "erro" se erro não for vazio (null ou ""); senão "vazio" se a lista dados estiver vazia; senão "lista".',
    'function estadoDaTela(carregando, erro, dados) {\n  // seu código aqui\n}\n',
    'function estadoDaTela(carregando, erro, dados) {\n  if (carregando) return "carregando";\n  if (erro) return "erro";\n  if (dados.length === 0) return "vazio";\n  return "lista";\n}\n',
    'estadoDaTela',
    [
      { argumentos: [true, null, []], esperado: 'carregando' },
      { argumentos: [false, 'falhou', [1]], esperado: 'erro' },
      { argumentos: [false, null, []], esperado: 'vazio' },
      { argumentos: [false, '', [1, 2]], esperado: 'lista' },
      { argumentos: [true, 'x', [1]], esperado: 'carregando' },
      { argumentos: [false, null, [3]], esperado: 'lista' },
    ],
    [
      'Teste carregando primeiro.',
      'Depois erro (texto não vazio).',
      'Por fim, o tamanho da lista.',
    ],
    'É a lógica do v-if / v-else-if / v-else da tela de lista.',
  ),
  rec: [
    associar(
      'Associe o estado ao significado.',
      [
        ['carregando', 'A chamada ainda está em andamento'],
        ['erro', 'A chamada falhou'],
        ['vazio', 'Deu certo, mas não há registros'],
        ['lista', 'Há dados para mostrar'],
      ],
      'Quatro estados de uma tela.',
    ),
    completar(
      'Complete: buscar dados quando o componente aparecer.',
      '___(async () => { /* busca */ });',
      [{ aceitas: ['onMounted'] }],
      'onMounted roda quando o componente aparece.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que tratar o estado de erro e o de vazio separadamente.',
    modelo:
      'Erro significa que a chamada falhou e o usuário pode tentar de novo; vazio significa que deu certo, mas não há registros. Misturar os dois confunde o usuário e esconde falhas reais, como indisponibilidade do serviço.',
    rubrica: [
      'Disse que erro é falha da chamada',
      'Disse que vazio é sucesso sem registros',
      'Falou em confundir o usuário ou esconder falhas',
    ],
  },
  resumo: [
    'Quatro estados: carregando, erro, vazio, lista.',
    'Chame a API em onMounted ou watch.',
    'O Router liga endereço a componente.',
    'Guardas de rota protegem telas.',
  ],
  cards: [
    ['Quais os 4 estados da tela?', 'Carregando, erro, vazio e lista.'],
    ['Onde buscar dados ao abrir a tela?', 'Em onMounted.'],
    ['O que faz o Vue Router?', 'Liga endereços a componentes.'],
    ['O que é uma guarda de rota?', 'Regra que barra ou redireciona a navegação.'],
  ],
  conexoes: {
    disciplinas: [
      'FastAPI e APIs: o outro lado da conversa.',
      'JavaScript: async/await e Promises.',
      'UX: estados de interface.',
    ],
    profissional: 'Toda tela de sistema corporativo consome uma API.',
  },
});
