import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const t02 = montar({
  id: 'testes.m01.a02',
  titulo: 'Níveis e tipos de teste',
  objetivo:
    'Distinguir níveis (componente, integração, sistema, aceite) e tipos (funcional e não funcional) e saber onde testes em desktop, web e mobile se encaixam.',
  pre: ['testes.m01.a01'],
  min: 30,
  simples: {
    titulo: 'Onde e o que se testa',
    texto:
      'Os **níveis** dizem **onde** testamos; os **tipos** dizem **o que** verificamos.\n\n**Níveis:**\n- **Componente (unitário):** uma função ou classe isolada.\n- **Integração:** módulos conversando (tela e API, API e banco).\n- **Sistema:** o produto inteiro, ponta a ponta.\n- **Aceite (homologação):** o cliente ou usuário valida.\n\n**Tipos:**\n- **Funcional:** o sistema faz o que deve (calcular, gravar, emitir nota).\n- **Não funcional:** como ele faz: desempenho, usabilidade, segurança, compatibilidade.\n- **Regressão:** o que já funcionava continua funcionando.\n- **Confirmação (reteste):** o defeito corrigido realmente sumiu.\n\nA vaga cita sistemas **desktop (ERP)**, **mobile** e **web**: o nível e o tipo são os mesmos, mudam a plataforma e as ferramentas.',
    essencial:
      'Níveis: componente, integração, sistema e aceite. Tipos: funcional, não funcional, regressão e reteste.',
    guiado:
      'Para cada teste, responda duas perguntas: em que nível estou (parte, ligação, todo ou cliente) e que tipo estou fazendo (função, qualidade, regressão ou reteste).',
    tecnico:
      'Uma **matriz** ajuda: cada nível pode ter testes funcionais e não funcionais. O **teste de aceite** pode ser de usuário (UAT), operacional ou contratual. **Teste de fumaça** é uma verificação rápida de que o básico funciona antes de seguir; **sanidade** confere uma correção ou funcionalidade específica. **Caixa-preta** olha só entradas e saídas; **caixa-branca** usa a estrutura interna.',
  },
  analogia: {
    titulo: 'Construir uma casa',
    texto:
      'O pedreiro confere cada **tijolo** (componente), o engenheiro confere se **parede e viga** se encaixam (integração), a vistoria olha a **casa inteira** (sistema) e o **morador** recebe as chaves e aprova (aceite). Medir a resistência do piso ou o barulho da rua são testes **não funcionais**.',
    limites:
      'Software muda o tempo todo, por isso existe a regressão: a casa pronta é revisada de novo a cada reforma.',
  },
  demo: {
    titulo: 'Montando um relatório de execução',
    instrucoes: 'Execute, troque algum resultado por "falhou" e veja o percentual mudar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const execucao = [\n  { caso: "login valido", nivel: "sistema", resultado: "passou" },\n  { caso: "calculo do frete", nivel: "componente", resultado: "passou" },\n  { caso: "pedido grava no banco", nivel: "integracao", resultado: "falhou" },\n  { caso: "cliente aprova fatura", nivel: "aceite", resultado: "passou" },\n];\nlet passou = 0;\nfor (const e of execucao) {\n  if (e.resultado === "passou") passou++;\n  console.log(e.nivel.padEnd(11) + " " + e.caso + ": " + e.resultado);\n}\nconsole.log(passou + " de " + execucao.length + " passaram (" + Math.round(passou * 100 / execucao.length) + "%)");',
    },
  },
  tecnica: {
    titulo: 'Escolhendo o nível certo',
    texto:
      '- Defeito na **conta** de uma função? Teste de **componente**.\n- Defeito na **conversa** entre tela e banco? **Integração**.\n- Defeito só no **fluxo completo**? **Sistema**.\n- Dúvida se atende à **necessidade**? **Aceite**.\nQuanto mais baixo o nível, mais **rápido e barato** é achar o defeito.',
  },
  diagrama: {
    titulo: 'Qual nível usar?',
    nos: [
      { forma: 'inicio', texto: 'Apareceu um problema ou uma dúvida' },
      { forma: 'decisao', texto: 'Está em uma parte isolada?' },
      {
        forma: 'passo',
        texto:
          'Sim: teste de componente. Não: veja se é a ligação entre partes (integração) ou o fluxo todo (sistema)',
      },
      { forma: 'fim', texto: 'Se a dúvida é se atende ao cliente: aceite' },
    ],
    descricao: 'Comece pelo nível mais baixo que reproduz o problema.',
  },
  exemplo: {
    titulo: 'Plano por nível',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Sistema: ERP de pedidos (FICTÍCIO)\nComponente: calcular_imposto(valor) com 5 valores\nIntegração: pedido gravado e estoque baixado\nSistema: emitir pedido do login até a nota\nAceite: o financeiro aprova o relatório mensal\nNão funcional: 200 usuários emitindo pedidos ao mesmo tempo',
    },
    comentarios: [
      { linha: 2, texto: 'Nível mais baixo, rápido de rodar.' },
      { linha: 3, texto: 'Testa a ligação entre módulos.' },
      { linha: 4, texto: 'Ponta a ponta.' },
      { linha: 5, texto: 'O cliente decide.' },
      { linha: 6, texto: 'Tipo não funcional: desempenho.' },
    ],
  },
  explique: {
    enunciado: 'Explique a diferença entre nível e tipo de teste, com um exemplo de cada.',
    modelo:
      'Nível é onde o teste acontece: componente, integração, sistema ou aceite. Tipo é o que se verifica: funcional, não funcional, regressão ou confirmação. Exemplo: um teste de integração funcional confere se o pedido é gravado no banco; um teste de sistema não funcional mede o tempo de resposta com muitos usuários.',
    rubrica: ['Definiu nível', 'Definiu tipo', 'Deu exemplos coerentes'],
  },
  resumo: [
    'Níveis: componente, integração, sistema, aceite.',
    'Tipos: funcional, não funcional, regressão, reteste.',
    'Reteste confirma a correção; regressão confere o resto.',
    'Desktop, web e mobile mudam a ferramenta, não os conceitos.',
  ],
  cards: [
    ['Níveis de teste?', 'Componente, integração, sistema e aceite.'],
    ['Teste não funcional?', 'Desempenho, usabilidade, segurança, compatibilidade.'],
    ['Regressão?', 'Conferir se o que funcionava ainda funciona.'],
    ['Homologação?', 'Aceite do cliente antes de ir para produção.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: níveis do V-model.',
      'Redes e Banco: integração passa por rede e banco.',
      'DevOps: regressão automática em cada entrega.',
    ],
    profissional:
      'Testar ERP, web e mobile seguem os mesmos níveis e tipos; a homologação com o cliente fecha o ciclo.',
  },
  diag: mc(
    'Em qual nível o cliente confirma se o sistema atende à necessidade dele?',
    'Aceite (homologação)',
    [
      [
        'Componente, feito pelo programador sobre uma função isolada',
        'Teste de componente é o nível mais baixo, sobre partes isoladas.',
      ],
      [
        'Integração, entre dois módulos do sistema',
        'Integração verifica a comunicação entre partes.',
      ],
    ],
    'Homologação com o cliente é o teste de aceite.',
    2,
  ),
  guiado: [
    prever(
      'Quantos passaram e qual o percentual?',
      'const r = ["passou", "falhou", "passou", "passou"];\nconst p = r.filter((x) => x === "passou").length;\nconsole.log(p + " " + Math.round(p * 100 / r.length));',
      ['3 75'],
      '3 de 4 passaram: 75%.',
      [{ resposta: '3 100', feedback: 'O percentual é sobre o total de 4.' }],
      [],
      'javascript',
    ),
    mc(
      'Depois de corrigir um defeito, o testador executa de novo o caso que falhou. Que teste é esse?',
      'Teste de confirmação (reteste)',
      [
        [
          'Teste de regressão, que procura efeitos colaterais',
          'Regressão olha o que pode ter sido afetado, não só o caso que falhou.',
        ],
        ['Teste de carga, que mede desempenho', 'Carga é um tipo não funcional de desempenho.'],
      ],
      'Reteste confirma a correção; regressão confere o resto.',
      0,
    ),
  ],
  indep: [
    mc(
      'Qual destes é um teste não funcional?',
      'Verificar o tempo de resposta com muitos usuários',
      [
        [
          'Conferir se o total do pedido soma os itens',
          'Isso é funcional: a função faz o que deve.',
        ],
        ['Validar se o campo CPF aceita só números', 'Isso também é funcional: regra de negócio.'],
      ],
      'Não funcional avalia como o sistema se comporta.',
      1,
    ),
    mc(
      'Em que nível se verifica se a tela e a API trocam dados corretamente?',
      'Integração',
      [
        ['Componente', 'Componente testa partes isoladas.'],
        ['Aceite', 'Aceite é a validação do cliente.'],
      ],
      'Integração testa a comunicação entre partes.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva resumoExecucao(resultados). Cada item é "passou" ou "falhou". Devolva o texto "P passaram, F falharam (X%)", com X arredondado (Math.round) sobre o total.',
    'function resumoExecucao(resultados) {\n  // seu código aqui\n}',
    'function resumoExecucao(resultados) {\n  const p = resultados.filter((r) => r === "passou").length;\n  const f = resultados.length - p;\n  const x = Math.round((p * 100) / resultados.length);\n  return p + " passaram, " + f + " falharam (" + x + "%)";\n}',
    'resumoExecucao',
    [
      {
        argumentos: [['passou', 'passou', 'falhou', 'passou']],
        esperado: '3 passaram, 1 falharam (75%)',
      },
      { argumentos: [['passou', 'passou']], esperado: '2 passaram, 0 falharam (100%)' },
      { argumentos: [['falhou', 'passou', 'falhou']], esperado: '1 passaram, 2 falharam (33%)' },
    ],
    ['Use filter para contar os que passaram.', 'falharam = total - passaram.'],
    'Relatórios de execução resumem exatamente isso para a gestão.',
  ),
  rec: [
    associar(
      'Associe o nível ao exemplo.',
      [
        ['Componente', 'Uma função de cálculo de imposto'],
        ['Integração', 'Tela gravando no banco'],
        ['Sistema', 'Emitir pedido do login à nota'],
        ['Aceite', 'Financeiro aprovando o fluxo'],
      ],
      'Cada nível amplia o escopo.',
    ),
    ordenar(
      'Ordene do menor para o maior escopo.',
      ['Componente', 'Integração', 'Sistema', 'Aceite'],
      'Partes, ligações, todo e cliente.',
    ),
  ],
});
