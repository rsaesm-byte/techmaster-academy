import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const t04 = montar({
  id: 'testes.m01.a04',
  titulo: 'Automação de testes e TestComplete',
  objetivo:
    'Entender quando automatizar, como funciona uma ferramenta como o TestComplete (C# ou JavaScript) e como evitar testes instáveis.',
  pre: ['testes.m01.a03'],
  min: 35,
  simples: {
    titulo: 'Deixar o computador repetir o que já sabemos',
    texto:
      '**Automação de testes** é escrever **scripts** que executam os casos e comparam o resultado sozinhos. Vale para **regressão**, dados repetitivos e execução frequente; não substitui o teste **exploratório**, feito por uma pessoa curiosa.\n\nO **TestComplete** é uma ferramenta de automação de interface para **desktop (incluindo ERPs), web e mobile**. Scripts podem ser escritos em linguagens como **C#** e **JavaScript** (entre outras), ou montados por **palavras-chave** sem código. Ideias comuns:\n- **Gravar e reproduzir**: ponto de partida, mas gera scripts frágeis.\n- **Reconhecimento de objetos**: o script localiza botões e campos por propriedades, não por posição na tela.\n- **Verificações (checkpoints)**: comparam o obtido com o esperado.\n- **Dados externos**: o mesmo teste roda com várias linhas de dados.\n\nA **pirâmide de testes** sugere muitos testes rápidos de baixo nível e poucos de interface, que são lentos e frágeis.',
    essencial:
      'Automatize regressão repetitiva e estável. Scripts em C# ou JavaScript, com verificações e dados externos, evitam retrabalho.',
    guiado:
      'Antes de automatizar: o caso é repetitivo? é estável? o resultado é claro? Se sim, escreva o script com passos pequenos, uma verificação clara e dados separados do código.',
    tecnico:
      'Os scripts devem ser **independentes**, **idempotentes** (podem rodar de novo) e limpar o que criam. Use **esperas por condição**, não pausas fixas. Organize em **funções reutilizáveis** (padrão Page Object ou equivalente) para que uma mudança de tela mude só um lugar. Execute em **pipeline** (por exemplo, Azure DevOps) e guarde os relatórios. Um teste **instável (flaky)** passa e falha sem mudança no sistema e destrói a confiança na suíte.',
  },
  analogia: {
    titulo: 'O caixa automático de conferência',
    texto:
      'Uma máquina que **confere notas** repete o mesmo gesto milhares de vezes sem cansar, mas se a nota mudar de formato ela erra, enquanto uma pessoa percebe. Automação é ótima para o repetitivo e cega para o inesperado.',
    limites:
      'Todo script tem custo de manutenção: se a tela muda muito, o script quebra e alguém precisa ajustá-lo.',
  },
  demo: {
    titulo: 'Detectando um teste instável',
    instrucoes: 'Execute. Ajuste os históricos e veja quais testes seriam marcados como instáveis.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const historico = {\n  "login": [true, true, true, true],\n  "busca de cliente": [true, false, true, true],\n  "emitir nota": [false, false, false, false],\n};\nfor (const nome in historico) {\n  const r = historico[nome];\n  const passou = r.filter(Boolean).length;\n  let situacao = "estavel";\n  if (passou === 0) situacao = "quebrado (defeito ou script)";\n  else if (passou < r.length) situacao = "INSTAVEL";\n  console.log(nome + ": " + situacao);\n}',
    },
  },
  tecnica: {
    titulo: 'Boas práticas de automação',
    texto:
      '1. Automatize **poucos casos valiosos** primeiro.\n2. Um script, **uma intenção**.\n3. **Dados fora do código**.\n4. **Esperas por condição**, nunca `sleep` fixo.\n5. **Isolar** o que muda (localizadores em um só lugar).\n6. **Tratar flaky** imediatamente: investigar ou remover.\n7. Rodar na **pipeline** e publicar o relatório.',
  },
  diagrama: {
    titulo: 'Do caso manual ao script',
    nos: [
      { forma: 'inicio', texto: 'Caso manual repetido a cada entrega' },
      { forma: 'decisao', texto: 'É estável, repetitivo e tem resultado claro?' },
      { forma: 'passo', texto: 'Sim: escrever script com verificações e dados externos' },
      { forma: 'fim', texto: 'Rodar na pipeline, analisar falhas e manter os scripts' },
    ],
    descricao: 'Nem tudo deve ser automatizado, só o que compensa.',
  },
  exemplo: {
    titulo: 'Roteiro de um script (pseudocódigo)',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Teste: emitir pedido (FICTÍCIO)\n  abrir aplicativo\n  entrar com usuario_de_teste\n  para cada linha em pedidos.csv:\n    preencher cliente e produto\n    confirmar\n    verificar que status == "Criado"\n  fechar aplicativo',
    },
    comentarios: [
      { linha: 2, texto: 'Preparação do ambiente.' },
      { linha: 4, texto: 'Dados vêm de arquivo externo.' },
      { linha: 7, texto: 'Verificação compara com o esperado.' },
      { linha: 8, texto: 'Limpeza ao final.' },
    ],
  },
  explique: {
    enunciado: 'Explique quando vale a pena automatizar um teste e cite dois riscos da automação.',
    modelo:
      'Vale automatizar casos repetitivos, estáveis e de resultado claro, como a regressão executada a cada entrega. Riscos: scripts frágeis que quebram quando a tela muda e testes instáveis que passam e falham sem motivo, além do custo de manutenção.',
    rubrica: [
      'Citou repetitivo e estável',
      'Citou fragilidade ou manutenção',
      'Citou teste instável',
    ],
  },
  resumo: [
    'Automatize regressão repetitiva, estável e de resultado claro.',
    'TestComplete testa desktop, web e mobile com scripts em C# ou JavaScript.',
    'Dados externos e esperas por condição deixam o script robusto.',
    'Teste instável destrói a confiança: trate logo.',
  ],
  cards: [
    ['Quando automatizar?', 'Teste repetitivo, estável, resultado claro.'],
    ['TestComplete?', 'Ferramenta de automação de interface (desktop, web, mobile).'],
    ['Teste flaky?', 'Passa e falha sem mudança no sistema.'],
    ['Pirâmide de testes?', 'Muitos testes baixos, poucos de interface.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript e C#: linguagens dos scripts.',
      'DevOps: rodar testes na pipeline.',
      'Web: localizar elementos por propriedades.',
    ],
    profissional:
      'A vaga pede desenvolver e customizar scripts no TestComplete (C# ou JavaScript) e executar testes automatizados.',
  },
  diag: mc(
    'Qual teste é o melhor candidato a automação?',
    'Regressão repetida em toda entrega, com resultado previsível',
    [
      [
        'Um teste exploratório feito uma única vez',
        'O que se faz uma vez não paga o custo de automatizar.',
      ],
      [
        'Uma avaliação de estética que depende da opinião de pessoas',
        'Julgamento humano não se automatiza bem.',
      ],
    ],
    'Automatize o que é repetitivo, estável e de resultado claro.',
    1,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const r = [true, false, true];\nconsole.log(r.filter(Boolean).length + " de " + r.length);',
      ['2 de 3'],
      'Boolean mantém só os true; são 2 de 3.',
      [{ resposta: '3 de 3', feedback: 'Há um false na lista.' }],
      [],
      'javascript',
    ),
    mc(
      'Por que usar esperas por condição em vez de pausas fixas?',
      'Porque o script continua assim que o elemento aparece, sem atrasos nem erros por lentidão',
      [
        [
          'Porque pausas fixas são proibidas pelas ferramentas de teste',
          'Elas existem, mas tornam o script lento e frágil.',
        ],
        [
          'Porque esperas por condição dispensam as verificações',
          'Continua sendo preciso verificar o esperado.',
        ],
      ],
      'A espera por condição é mais rápida e estável.',
      1,
    ),
  ],
  indep: [
    mc(
      'O que é um teste instável (flaky)?',
      'Um teste que passa e falha sem que o sistema tenha mudado',
      [
        [
          'Um teste que sempre falha por causa de um defeito real',
          'Esse é um teste que revela defeito, não instável.',
        ],
        [
          'Um teste manual feito por várias pessoas diferentes',
          'Instabilidade é sobre resultados inconsistentes.',
        ],
      ],
      'Flaky destrói a confiança na suíte.',
      2,
    ),
    mc(
      'A vaga cita o TestComplete com C# ou JavaScript. O que isso significa?',
      'Os scripts de teste podem ser escritos em uma dessas linguagens',
      [
        [
          'O sistema testado precisa ser escrito em C# ou JavaScript',
          'A linguagem do script é independente da do sistema.',
        ],
        ['A ferramenta só testa aplicações web', 'Ela cobre também desktop e mobile.'],
      ],
      'Linguagem do script e do sistema testado são coisas separadas.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva ehInstavel(resultados). Receba uma lista de true e false e devolva true se houver pelo menos um true e pelo menos um false; senão, false.',
    'function ehInstavel(resultados) {\n  // seu código aqui\n}',
    'function ehInstavel(resultados) {\n  return resultados.includes(true) && resultados.includes(false);\n}',
    'ehInstavel',
    [
      { argumentos: [[true, true, true]], esperado: false },
      { argumentos: [[false, false]], esperado: false },
      { argumentos: [[true, false, true]], esperado: true },
      { argumentos: [[]], esperado: false },
    ],
    ['Use includes para procurar true e false.', 'Precisa ter os dois.'],
    'Resultados mistos em um mesmo cenário indicam instabilidade.',
  ),
  rec: [
    associar(
      'Associe a prática ao benefício.',
      [
        ['Dados externos', 'Mesmo teste com muitas entradas'],
        ['Espera por condição', 'Menos lentidão e menos falhas'],
        ['Localizadores centralizados', 'Menos manutenção quando a tela muda'],
        ['Pipeline', 'Execução automática a cada entrega'],
      ],
      'Boas práticas reduzem custo de manutenção.',
    ),
    ordenar(
      'Ordene o caminho para automatizar um caso.',
      [
        'Escolher um caso estável e repetitivo',
        'Escrever o script com verificações',
        'Separar os dados do código',
        'Rodar na pipeline e acompanhar os resultados',
      ],
      'Primeiro escolher bem, depois construir e operar.',
    ),
  ],
});
