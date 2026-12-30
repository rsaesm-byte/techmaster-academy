import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const nd01 = montar({
  id: 'nodejs.m01.a01',
  titulo: 'Node.js: JavaScript fora do navegador, npm e package.json',
  objetivo:
    'Entender o que é o Node.js, onde ele roda, o que são módulos e pacotes e como o package.json e o versionamento semântico organizam um projeto.',
  pre: ['javascript.m01.a01'],
  min: 40,
  diag: mc(
    'O que é o Node.js?',
    'Um ambiente que executa JavaScript fora do navegador',
    [
      ['Um navegador novo', 'O Node.js não tem tela nem páginas.'],
      ['Um banco de dados', 'Ele executa código, não guarda dados.'],
    ],
    'Node.js = JavaScript no servidor ou no terminal.',
    0,
  ),
  simples: {
    titulo: 'O mesmo JavaScript, em outro lugar',
    texto:
      'O **Node.js** pega o motor de JavaScript do Chrome (o **V8**) e o coloca fora do navegador. Assim você escreve **servidores, APIs, scripts e ferramentas** com a mesma linguagem do front-end.\n\nUm projeto Node tem um arquivo **package.json**: nome, versão, **scripts** (`npm start`, `npm test`) e **dependências**. O **npm** baixa essas dependências para a pasta `node_modules`. O arquivo `package-lock.json` trava as versões exatas para todo mundo instalar igual.\n\nAs versões seguem o **versionamento semântico**: `MAIOR.MENOR.CORREÇÃO`. Uma faixa `^1.4.2` aceita atualizações que não quebram: `1.4.3`, `1.9.0`, mas não `2.0.0`.',
    essencial:
      'Node = JavaScript fora do navegador. package.json lista scripts e dependências; npm instala; ^ aceita atualizações sem quebra.',
    guiado:
      'Para começar um projeto:\n1. `npm init` cria o package.json.\n2. `npm install nome` adiciona uma dependência.\n3. Escreva o código em um arquivo .js.\n4. Rode com `node arquivo.js` ou `npm start`.',
    tecnico:
      'No Node não existem `window` nem `document`; existem `process` (ambiente, argumentos, variáveis), `fs` (arquivos), `path`, `http`, entre outros módulos embutidos. Há dois sistemas de módulos: **CommonJS** (`require`, `module.exports`) e **ES Modules** (`import`, `export`, com `"type": "module"` no package.json). Separe `dependencies` (necessárias em produção) de `devDependencies` (testes, lint). Sempre versione o package-lock.json e nunca a pasta node_modules. Antes de instalar um pacote, confira a manutenção e as vulnerabilidades conhecidas (`npm audit`).',
  },
  analogia: {
    titulo: 'Cozinha com despensa',
    texto:
      'O Node.js é a cozinha onde o JavaScript trabalha longe do salão (o navegador). O package.json é a lista de receitas e ingredientes, e o npm é o fornecedor que abastece a despensa (node_modules).',
    limites:
      'Na cozinha a despensa é sua; em um projeto Node ela pode ter milhares de pacotes de terceiros, por isso a confiança no fornecedor importa.',
  },
  demo: {
    titulo: 'Lendo uma faixa de versão',
    instrucoes: 'Execute e troque a versão ou a faixa.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const versao = "1.9.0";\nconst faixa = "^1.4.2";\nconst [maior] = versao.split(".").map(Number);\nconst [maiorFaixa] = faixa.slice(1).split(".").map(Number);\nconsole.log(maior === maiorFaixa ? "compatível" : "pode quebrar");',
    },
  },
  tecnica: {
    titulo: 'Trave as versões e confira o que instala',
    texto:
      'Versione o package-lock.json, use `npm ci` em servidores e pipelines (instala exatamente o que o lock descreve) e rode `npm audit` de vez em quando para achar vulnerabilidades conhecidas.',
  },
  diagrama: {
    titulo: 'Do código ao programa rodando',
    nos: [
      { forma: 'inicio', texto: 'package.json lista as dependências' },
      { forma: 'passo', texto: 'npm install baixa para node_modules' },
      { forma: 'passo', texto: 'Você escreve o código .js' },
      { forma: 'fim', texto: 'node arquivo.js executa no V8' },
    ],
    descricao: 'O npm prepara, o Node executa.',
  },
  exemplo: {
    titulo: 'Um package.json mínimo',
    codigo: {
      linguagem: 'javascript',
      fonte:
        '{\n  "name": "api-clientes",\n  "version": "1.0.0",\n  "scripts": {\n    "start": "node src/servidor.js",\n    "test": "node --test"\n  },\n  "dependencies": {\n    "express": "^4.19.2"\n  }\n}',
    },
    comentarios: [
      { linha: 1, texto: 'Todo projeto Node começa com este arquivo.' },
      { linha: 4, texto: 'npm start executa o servidor.' },
      { linha: 5, texto: 'node --test roda o executor de testes embutido.' },
      { linha: 8, texto: 'O ^ aceita atualizações da versão 4 sem quebra.' },
    ],
  },
  extra: {
    contexto:
      'Boa parte dos serviços e ferramentas de uma equipe de desenvolvimento usa Node.js, inclusive o próprio front-end (Vue.js, Vite) roda suas ferramentas de build nele.',
    fundamentos:
      '**V8:** o motor de JavaScript.\n\n**npm:** gerenciador de pacotes.\n\n**package.json:** descrição do projeto.\n\n**Versionamento semântico:** MAIOR.MENOR.CORREÇÃO.',
    casos:
      '**Caso 1: API de serviços.** Um servidor Express simples.\n\n**Caso 2: script de automação.** Ler arquivos e chamar APIs.\n\n**Caso 3: build do front-end.** Ferramentas rodam no Node.',
  },
  guiado: [
    mc(
      'Onde o npm coloca os pacotes baixados?',
      'Na pasta node_modules',
      [
        ['No package.json', 'O package.json só lista os pacotes.'],
        ['No navegador', 'O npm não instala no navegador.'],
      ],
      'node_modules guarda as dependências.',
      0,
    ),
    mc(
      'O que o ^ em "^1.4.2" significa?',
      'Aceita atualizações compatíveis, sem mudar a versão maior',
      [
        ['Aceita qualquer versão', 'Uma versão maior nova pode quebrar o código.'],
        ['Trava exatamente na 1.4.2', 'Isso seria sem o ^.'],
      ],
      '^ respeita a versão maior.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const faixa = "^2.1.0";\nconst versao = "3.0.0";\nconsole.log(versao.split(".")[0] === faixa.slice(1).split(".")[0]);',
      ['false'],
      'A versão maior mudou de 2 para 3.',
      [{ resposta: 'true', feedback: 'As versões maiores são diferentes (3 e 2).' }],
      [],
      'javascript',
    ),
    mc(
      'Quando usar npm ci em vez de npm install?',
      'Em servidores e pipelines, para instalar exatamente o que o lock descreve',
      [
        ['Para atualizar tudo para o mais novo', 'Quem atualiza é o npm update.'],
        ['Para apagar o node_modules sem reinstalar', 'Ele apaga e reinstala fielmente ao lock.'],
      ],
      'npm ci é reprodutível.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva aceitaFaixa(versao, faixa): a faixa tem o formato "^MAIOR.MENOR.CORREÇÃO" (maior ao menos 1). Devolva true se a versão tem a MESMA versão maior e é maior ou igual à da faixa (comparando maior, menor e correção nessa ordem).',
    'function aceitaFaixa(versao, faixa) {\n  // seu código aqui\n}\n',
    'function aceitaFaixa(versao, faixa) {\n  const v = versao.split(".").map(Number);\n  const f = faixa.slice(1).split(".").map(Number);\n  if (v[0] !== f[0]) return false;\n  for (let i = 1; i < 3; i++) {\n    if (v[i] > f[i]) return true;\n    if (v[i] < f[i]) return false;\n  }\n  return true;\n}\n',
    'aceitaFaixa',
    [
      { argumentos: ['1.4.2', '^1.4.2'], esperado: true },
      { argumentos: ['1.4.3', '^1.4.2'], esperado: true },
      { argumentos: ['1.9.0', '^1.4.2'], esperado: true },
      { argumentos: ['1.4.1', '^1.4.2'], esperado: false },
      { argumentos: ['2.0.0', '^1.4.2'], esperado: false },
      { argumentos: ['1.3.9', '^1.4.2'], esperado: false },
    ],
    [
      'Troque o ^ com slice(1) e quebre com split(".").map(Number).',
      'Se a versão maior for diferente, devolva false.',
      'Compare menor e depois correção: o primeiro que for maior aceita, o primeiro menor recusa.',
    ],
    'É a regra que o npm aplica ao escolher o que instalar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['package.json', 'Descreve o projeto, scripts e dependências'],
        ['node_modules', 'Pasta com os pacotes instalados'],
        ['package-lock.json', 'Trava as versões exatas'],
        ['V8', 'Motor que executa o JavaScript'],
      ],
      'Vocabulário do Node.',
    ),
    completar(
      'Complete: rodar um arquivo com o Node.',
      '___ servidor.js',
      [{ aceitas: ['node'] }],
      'O comando node executa o arquivo.',
      'shell',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre JavaScript no navegador e no Node.js.',
    modelo:
      'No navegador o JavaScript acessa a página (window, document) e roda no computador do usuário. No Node.js ele roda no servidor ou no terminal, sem página, mas com acesso a arquivos, rede e variáveis de ambiente, usando módulos como fs e http e pacotes do npm.',
    rubrica: [
      'Citou que o Node roda fora do navegador',
      'Citou o que existe só em um dos lados (document ou fs)',
      'Mencionou npm ou módulos',
    ],
  },
  resumo: [
    'Node.js executa JavaScript fora do navegador.',
    'package.json descreve o projeto; npm instala.',
    '^ aceita atualizações sem mudar a versão maior.',
    'Versione o lock, nunca o node_modules.',
  ],
  cards: [
    ['O que é o Node.js?', 'JavaScript executado fora do navegador, no motor V8.'],
    ['O que é o npm?', 'O gerenciador de pacotes do Node.'],
    ['O que o ^ faz?', 'Aceita atualizações compatíveis na mesma versão maior.'],
    ['Para que serve o lock?', 'Garante as mesmas versões para todos.'],
  ],
  conexoes: {
    disciplinas: [
      'JavaScript: a mesma linguagem do front-end.',
      'GitHub: o que versionar e o que ignorar.',
      'Vue.js: as ferramentas de build rodam no Node.',
    ],
    profissional: 'Node.js aparece em serviços, automações e no próprio front-end.',
  },
});
