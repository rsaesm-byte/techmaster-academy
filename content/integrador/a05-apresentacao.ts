import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const ig05 = montar({
  id: 'integrador.m01.a05',
  titulo: 'README, apresentação e portfólio',
  objetivo:
    'Documentar o projeto com um README claro e contar a sua história em uma apresentação curta de portfólio.',
  pre: ['integrador.m01.a04', 'carreira.m01.a05'],
  min: 30,
  diag: mc(
    'O que um README precisa responder logo no começo?',
    'O que o projeto faz, para quem e como rodar',
    [
      ['A lista de todos os commits', 'O histórico fica no Git.'],
      ['Só o nome do autor', 'Falta explicar o projeto.'],
    ],
    'Quem chega deve entender em um minuto.',
  ),
  simples: {
    titulo: 'Contar o que você fez',
    texto:
      'Um bom projeto precisa ser **entendido**. O **README** é a porta de entrada:\n1. **Título e uma frase** dizendo o que é e para quem.\n2. **Captura de tela** ou GIF.\n3. **Como rodar** em poucos passos.\n4. **Decisões e aprendizados:** o que você escolheu e por quê.\n5. **Próximos passos** e licença.\n\nPara a **apresentação**, siga a ordem: problema → solução → demonstração → o que aprendeu. Em 3 a 5 minutos.',
    essencial:
      'README responde "o que é, como rodar e o que aprendi"; a apresentação conta problema, solução e demonstração.',
    guiado:
      'Para documentar:\n1. Escreva a frase de apresentação do projeto.\n2. Adicione uma captura de tela.\n3. Liste os passos para rodar, testando-os em uma pasta nova.\n4. Descreva 2 decisões técnicas e o motivo.\n5. Ensaie a apresentação em voz alta, cronometrando.',
    tecnico:
      'Estrutura sugerida de README: título, descrição, demonstração, tecnologias, instalação, uso, testes, decisões de arquitetura, limitações conhecidas, roadmap, licença e contato. Em portfólio, destaque o impacto e as decisões, não só a lista de tecnologias. Fixe os melhores repositórios no perfil do GitHub e publique uma versão que funcione online (por exemplo, GitHub Pages).',
  },
  analogia: {
    titulo: 'Vitrine de loja',
    texto:
      'A vitrine mostra em segundos o que a loja vende e convida a entrar. O README é a vitrine do projeto: se ninguém entende o que há ali, ninguém entra para ver o código.',
    limites: 'A vitrine promete o que a loja entrega; o README não deve exagerar.',
  },
  demo: {
    titulo: 'Gerando um README básico',
    instrucoes: 'Execute e acrescente um passo em "passos" para ver a lista numerada crescer.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const projeto = {\n  titulo: "Controle de Estoque",\n  descricao: "Registra entradas e saídas de uma loja pequena.",\n  passos: ["npm install", "npm start"],\n};\nconst passos = projeto.passos.map((p, i) => (i + 1) + ". " + p).join("\\n");\nconsole.log("# " + projeto.titulo + "\\n\\n" + projeto.descricao + "\\n\\n## Como rodar\\n" + passos);',
    },
  },
  tecnica: {
    titulo: 'Estrutura da apresentação',
    texto:
      'Use a regra **problema, solução, demonstração, aprendizado**. Mostre o sistema funcionando em vez de slides cheios de texto, e termine dizendo o que faria diferente.',
  },
  diagrama: {
    titulo: 'Da ideia ao portfólio',
    nos: [
      { forma: 'inicio', texto: 'Projeto revisado e publicado' },
      { forma: 'passo', texto: 'Escrever README e captura de tela' },
      { forma: 'decisao', texto: 'Um estranho entende em 1 minuto?' },
      { forma: 'fim', texto: 'Sim: divulgar; não: melhorar o texto' },
    ],
    descricao: 'Peça a alguém de fora para ler o README e contar o que entendeu.',
  },
  exemplo: {
    titulo: 'Passos numerados',
    codigo: {
      linguagem: 'javascript',
      fonte:
        'const passos = ["npm install", "npm start"];\nconst texto = passos.map((p, i) => (i + 1) + ". " + p).join("\\n");\nconsole.log(texto);',
    },
    comentarios: [
      { linha: 2, texto: 'map recebe o item e a posição; somamos 1 para começar do 1.' },
    ],
  },
  extra: {
    contexto:
      'Quem avalia seu portfólio tem poucos minutos por projeto. Um README claro e uma demonstração funcionando valem mais do que código excelente que ninguém consegue entender.',
    fundamentos:
      '**README:** documento de entrada do projeto.\n\n**Demonstração:** o sistema funcionando, ao vivo ou em vídeo.\n\n**Pitch:** apresentação curta de problema e solução.\n\n**Roadmap:** próximos passos planejados.\n\n**Licença:** regra de uso do código.',
    casos:
      '**Caso 1: README vazio.** O repositório tem ótimo código, mas ninguém sabe o que faz.\n\n**Caso 2: só tecnologias.** A lista de ferramentas não diz qual problema foi resolvido.\n\n**Caso 3: demo quebrada.** O link do portfólio não abre no dia da entrevista.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'console.log(["a", "b"].map((p, i) => (i + 1) + ". " + p).join(" | "));',
      ['1. a | 2. b'],
      'Cada item recebe seu número, depois são unidos por " | ".',
      [{ resposta: '0. a | 1. b', feedback: 'Somamos 1 à posição.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual ordem de apresentação funciona melhor?',
      'Problema, solução, demonstração e aprendizado',
      [
        ['Lista de tecnologias, depois o problema', 'Quem ouve ainda não sabe por que importa.'],
        ['Só mostrar o código', 'Faltam o contexto e o resultado.'],
      ],
      'Conte uma história.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'console.log("# " + "Meu app");',
      ['# Meu app'],
      'Em Markdown, # inicia um título.',
      [{ resposta: 'Meu app', feedback: 'O # do início faz parte do texto.' }],
      [],
      'javascript',
    ),
    mc(
      'O que deixa um README mais convincente?',
      'Captura de tela e passos curtos para rodar',
      [
        ['Texto longo sem exemplos', 'Cansa e não mostra o resultado.'],
        ['Somente emojis', 'Não informa nada.'],
      ],
      'Mostre e simplifique.',
    ),
  ],
  desafio: programaJs(
    'Escreva gerarReadme(projeto): recebe { titulo, descricao, passos } e devolve o texto "# titulo", uma linha em branco, a descrição, outra linha em branco, "## Como rodar" e os passos numerados a partir de 1 ("1. passo"), cada um em uma linha. Separe as linhas com "\\n".',
    'function gerarReadme(projeto) {\n  // seu código aqui\n}',
    'function gerarReadme(projeto) {\n  const passos = projeto.passos.map((p, i) => (i + 1) + ". " + p).join("\\n");\n  return "# " + projeto.titulo + "\\n\\n" + projeto.descricao + "\\n\\n## Como rodar\\n" + passos;\n}',
    'gerarReadme',
    [
      {
        argumentos: [
          { titulo: 'App', descricao: 'Faz algo.', passos: ['npm install', 'npm start'] },
        ],
        esperado: '# App\n\nFaz algo.\n\n## Como rodar\n1. npm install\n2. npm start',
      },
      {
        argumentos: [{ titulo: 'X', descricao: 'Y', passos: ['abrir index.html'] }],
        esperado: '# X\n\nY\n\n## Como rodar\n1. abrir index.html',
      },
      {
        argumentos: [{ titulo: 'T', descricao: 'D', passos: [] }],
        esperado: '# T\n\nD\n\n## Como rodar\n',
      },
    ],
    [
      'Monte primeiro o texto dos passos com map e join.',
      'Some 1 à posição para numerar.',
      'Concatene título, descrição e a seção "Como rodar" com "\\n".',
    ],
    'Gerar o README por código mostra a estrutura que todo projeto precisa ter.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['README', 'Documento de entrada do projeto'],
        ['Demonstração', 'O sistema funcionando'],
        ['Pitch', 'Apresentação curta de problema e solução'],
        ['Roadmap', 'Próximos passos planejados'],
      ],
      'Vocabulário de portfólio.',
    ),
    completar(
      'Complete: a apresentação segue a ordem problema, solução, ___ e aprendizado.',
      '// problema, solução, ___, aprendizado',
      [{ aceitas: ['demonstração', 'demonstracao', 'demo'], feedback: 'Demonstração.' }],
      'Demonstração.',
      'javascript',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um README claro importa tanto quanto o código em um portfólio.',
    modelo:
      'Quem avalia vê muitos projetos em pouco tempo. O README mostra, em um minuto, o que o projeto faz, como rodar e quais decisões foram tomadas. Sem ele, mesmo um bom código passa despercebido; com ele, a pessoa entende o valor e consegue testar.',
    rubrica: [
      'Citou o pouco tempo de quem avalia',
      'Mencionou o que o README comunica (o que faz, como rodar)',
      'Concluiu que sem README o código perde valor',
    ],
  },
  resumo: [
    'README: o que é, para quem, como rodar e o que aprendi.',
    'Apresentação: problema, solução, demonstração e aprendizado.',
    'Publique uma versão que funcione online.',
    'Peça a alguém de fora para ler e contar o que entendeu.',
  ],
  cards: [
    ['O que vai no README?', 'O que é, como rodar e decisões.'],
    ['Ordem da apresentação?', 'Problema, solução, demonstração, aprendizado.'],
    ['O que é pitch?', 'Apresentação curta de problema e solução.'],
    ['Teste final do README?', 'Um estranho entende em um minuto.'],
  ],
  conexoes: {
    disciplinas: [
      'Empreendedorismo e Carreira: portfólio e valor.',
      'Engenharia de Software: documentação.',
      'Desenvolvimento Web: publicação online.',
    ],
    profissional:
      'Documentação e comunicação clara diferenciam quem consegue ser contratado e crescer na carreira em TI.',
  },
});
