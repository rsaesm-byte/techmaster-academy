import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh08 = montar({
  id: 'github.m02.a04',
  titulo: 'GitHub Pages, README e portfólio',
  objetivo:
    'Publicar um site no GitHub Pages, escrever um README útil e montar um perfil e portfólio profissionais.',
  pre: ['github.m02.a03', 'web.m01.a05'],
  min: 40,
  diag: mc(
    'O que o GitHub Pages faz?',
    'Publica um site estático a partir de um repositório',
    [
      ['Executa um banco de dados', 'Pages é para sites estáticos.'],
      ['Treina modelos de IA', 'Não é função do Pages.'],
    ],
    'HTML, CSS e JavaScript no navegador.',
  ),
  simples: {
    titulo: 'Sua vitrine na internet',
    texto:
      'O **GitHub Pages** publica gratuitamente um **site estático** (HTML, CSS, JS) a partir de um repositório, em `usuario.github.io/repositorio`. Pode ser servido de uma branch ou, melhor, publicado por um **workflow do Actions**. O **README** é a página de entrada do repositório: diz o que é, como instalar, como usar e qual a licença.\n\nSeu perfil e seus repositórios fixados formam o **portfólio** que recrutadores olham.',
    essencial:
      'Pages publica sites estáticos; README é a porta de entrada; o perfil é o portfólio.',
    guiado:
      'Para um bom projeto no portfólio:\n1. README com descrição, instalação, uso e licença.\n2. Demonstração publicada no Pages.\n3. Commits claros e testes.\n4. Fixe os melhores repositórios no perfil.',
    tecnico:
      'Sites de página única (SPA) em Pages precisam de configuração de base (`base` no Vite) e de um fallback 404 para rotas do cliente. Domínio próprio exige registro CNAME e HTTPS. Sem servidor: nada de segredos ou back-end no Pages. Licenças (MIT, Apache-2.0, GPL) definem o que outros podem fazer; sem licença, o código não é livre para uso. Badges de CI e cobertura no README sinalizam qualidade.',
  },
  analogia: {
    titulo: 'Vitrine de loja',
    texto:
      'O repositório é o estoque. O Pages é a vitrine que o público vê, e o README é a placa que explica o que está à venda.',
    limites: 'Uma vitrine bagunçada afasta quem passa.',
  },
  demo: {
    titulo: 'Checar o README',
    instrucoes: 'Execute e remova uma seção.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const texto = "# App\\n## Instalação\\n...\\n## Uso\\n...";\nconst faltam = ["Instalação", "Uso", "Licença"].filter((s) => !texto.includes("## " + s));\nconsole.log(faltam);',
    },
  },
  tecnica: {
    titulo: 'README como primeiros 30 segundos',
    texto:
      'Em meio minuto a pessoa precisa saber: o que é, como rodar e onde ver funcionando. Coloque um link da demonstração no topo.',
  },
  diagrama: {
    titulo: 'Do código ao site',
    nos: [
      { forma: 'inicio', texto: 'Código no repositório' },
      { forma: 'passo', texto: 'Workflow faz o build' },
      { forma: 'passo', texto: 'Publica o resultado no Pages' },
      { forma: 'fim', texto: 'Site disponível em usuario.github.io' },
    ],
    descricao: 'Cada push pode atualizar o site.',
  },
  exemplo: {
    titulo: 'README enxuto',
    codigo: {
      linguagem: 'python',
      fonte:
        '# Meu App\nGerencia tarefas.\n\n## Instalação\nnpm install\n\n## Uso\nnpm start\n\n## Licença\nMIT',
    },
    comentarios: [
      { linha: 1, texto: 'Nome e frase de apresentação.' },
      { linha: 4, texto: 'Como instalar.' },
      { linha: 7, texto: 'Como usar.' },
      { linha: 10, texto: 'Licença.' },
    ],
  },
  extra: {
    contexto:
      'Para quem está começando, o GitHub é o currículo vivo: mostra como você pensa, escreve e entrega.',
    fundamentos:
      '**Pages:** hospedagem estática.\n\n**README:** apresentação do projeto.\n\n**Licença:** regras de uso do código.\n\n**Perfil:** página pessoal com repositórios fixados.\n\n**Badge:** selo de status.',
    casos:
      '**Caso 1: README vazio.** Projeto ignorado.\n\n**Caso 2: sem licença.** Ninguém pode reutilizar.\n\n**Caso 3: segredos no site.** Tudo no Pages é público.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'texto = "## Uso"\nprint(texto.startswith("## "))',
      ['True'],
      'O texto começa com ## e espaço.',
      [{ resposta: 'False', feedback: 'Começa com ##.' }],
      [],
      'python',
    ),
    mc(
      'O GitHub Pages serve sites com que característica?',
      'Estáticos, sem servidor próprio',
      [
        ['Com banco de dados', 'Não há back-end.'],
        ['Com código de servidor Python', 'Só arquivos estáticos.'],
      ],
      'HTML, CSS e JS.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'secoes = ["Instalação", "Uso"]\nprint("Licença" in secoes)',
      ['False'],
      'A seção Licença não está na lista.',
      [{ resposta: 'True', feedback: 'Só há duas seções.' }],
      [],
      'python',
    ),
    mc(
      'Por que incluir uma licença?',
      'Define o que outras pessoas podem fazer com o código',
      [
        ['Deixa o código mais rápido', 'Não afeta o desempenho.'],
        ['É obrigatório pelo Git', 'O Git não exige.'],
      ],
      'Sem licença, o reuso não é permitido.',
    ),
  ],
  desafio: programaPy(
    'Escreva checar_readme(texto): o texto do README usa seções no formato "## Nome". Devolva a lista, nesta ordem, das seções obrigatórias que estão faltando entre "Instalação", "Uso" e "Licença". A comparação deve ignorar maiúsculas e minúsculas e espaços extras nas pontas do título.',
    'def checar_readme(texto):\n    # seu código aqui\n    pass\n',
    'def checar_readme(texto):\n    titulos = []\n    for linha in texto.split("\\n"):\n        if linha.startswith("## "):\n            titulos.append(linha[3:].strip().lower())\n    faltando = []\n    for s in ["Instalação", "Uso", "Licença"]:\n        if s.lower() not in titulos:\n            faltando.append(s)\n    return faltando\n',
    'checar_readme',
    [
      { argumentos: ['# App\n## Instalação\nx\n## Uso\ny\n## Licença\nMIT'], esperado: [] },
      { argumentos: ['# App'], esperado: ['Instalação', 'Uso', 'Licença'] },
      { argumentos: ['## uso \n## LICENÇA'], esperado: ['Instalação'] },
      { argumentos: ['## Instalação\n### Uso'], esperado: ['Uso', 'Licença'] },
      { argumentos: [''], esperado: ['Instalação', 'Uso', 'Licença'] },
    ],
    [
      'Colete os títulos que começam com "## ".',
      'Normalize com strip() e lower().',
      'Percorra as obrigatórias e some as que não aparecem.',
    ],
    'É uma checagem como as de linters de documentação: garantir que o README tenha o essencial antes de publicar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['GitHub Pages', 'Hospedagem de sites estáticos'],
        ['README', 'Página de entrada do repositório'],
        ['Licença', 'Regras de uso do código'],
        ['Repositório fixado', 'Destaque no perfil'],
      ],
      'Pages e portfólio.',
    ),
    completar(
      'Complete: nome do arquivo de apresentação do projeto.',
      '___.md',
      [{ aceitas: ['README', 'readme', 'Readme'], feedback: 'README.md.' }],
      'Leia-me.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique por que um bom README e uma demonstração publicada ajudam no portfólio.',
    modelo:
      'O README explica rapidamente o que o projeto é, como rodar e qual a licença; a demonstração no Pages deixa a pessoa ver funcionando em segundos. Juntos mostram clareza e entrega, o que ajuda recrutadores a avaliar o trabalho.',
    rubrica: [
      'Citou clareza do README',
      'Citou ver funcionando rápido',
      'Relacionou ao recrutamento ou avaliação',
    ],
  },
  resumo: [
    'Pages publica sites estáticos.',
    'README: o que é, como instalar, como usar, licença.',
    'Perfil e fixados formam o portfólio.',
    'Nada de segredos em site público.',
  ],
  cards: [
    ['O que é o Pages?', 'Hospedagem estática do GitHub.'],
    ['O que vai no README?', 'Descrição, instalação, uso, licença.'],
    ['Por que licença?', 'Define o reuso do código.'],
    ['Back-end no Pages?', 'Não: só estático.'],
  ],
  conexoes: {
    disciplinas: [
      'Web: HTML, CSS e publicação.',
      'Carreira: portfólio e currículo.',
      'Projetos: documentação.',
    ],
    profissional: 'Um perfil cuidado vale como carta de apresentação para a primeira vaga.',
  },
});
