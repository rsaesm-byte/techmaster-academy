import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const nd05 = montar({
  id: 'nodejs.m01.a05',
  titulo: 'Node em produção: configuração, testes, logs e contêineres',
  objetivo:
    'Preparar um serviço Node para produção: variáveis de ambiente, testes automatizados, logs, tratamento de falhas e empacotamento em contêiner.',
  pre: ['nodejs.m01.a04'],
  min: 45,
  diag: mc(
    'Onde devem ficar senhas e chaves de um serviço em produção?',
    'Em variáveis de ambiente ou em um cofre, fora do código',
    [
      ['Escritas no código-fonte', 'Qualquer pessoa com o código as veria.'],
      ['Em um arquivo público no GitHub', 'Seria exposto a todos.'],
    ],
    'Segredos fora do repositório.',
    0,
  ),
  simples: {
    titulo: 'Do "funciona na minha máquina" ao serviço confiável',
    texto:
      'Um serviço em produção precisa de mais do que rotas funcionando:\n- **Configuração por ambiente:** valores como porta e conexão vêm de **variáveis de ambiente** (`process.env.PORT`), nunca fixos no código. O mesmo código roda em desenvolvimento, homologação e produção.\n- **Testes automatizados:** o Node traz o `node --test`; há também Jest e Vitest. Testam-se funções puras e rotas.\n- **Logs:** mensagens estruturadas (JSON) com nível (info, erro) e sem dados sensíveis.\n- **Falhas:** capturar erros, encerrar com elegância e deixar o orquestrador reiniciar.\n- **Contêiner:** um **Dockerfile** empacota o app com tudo o que ele precisa, para rodar igual em qualquer lugar.',
    essencial:
      'Configuração por variáveis de ambiente, testes, logs estruturados, falhas tratadas e Docker.',
    guiado:
      'Antes de publicar:\n1. Tire a configuração do código.\n2. Escreva testes das regras principais.\n3. Adicione logs úteis, sem segredos.\n4. Empacote em Docker e rode na esteira de CI.',
    tecnico:
      'Valide a configuração **ao iniciar**: se faltar uma variável obrigatória, o serviço deve falhar logo, com uma mensagem clara, em vez de quebrar na primeira requisição. `process.env` sempre devolve **texto**, então converta números e booleanos. Crie um endpoint de saúde (`GET /saude`) para o balanceador verificar. Em CI (GitHub Actions) rode `npm ci`, os testes e o lint a cada commit. No Dockerfile use uma imagem enxuta, copie primeiro o package.json (cache das dependências), rode como usuário sem privilégios e não copie o arquivo `.env`.',
  },
  analogia: {
    titulo: 'Abrir uma loja',
    texto:
      'Montar o produto é uma parte. Para abrir a loja você ainda precisa do endereço configurável, de conferências antes de abrir (testes), de um caderno de ocorrências (logs) e de um plano para quando algo falhar.',
    limites:
      'Em uma loja você resolve o imprevisto na hora; em produção o plano tem que estar pronto antes.',
  },
  demo: {
    titulo: 'Lendo variáveis de ambiente',
    instrucoes: 'Execute: variáveis chegam como texto.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const env = { PORT: "3000", DEBUG: "true" };\nconst porta = Number(env.PORT);\nconst debug = env.DEBUG === "true";\nconsole.log(typeof env.PORT, typeof porta, debug);',
    },
  },
  tecnica: {
    titulo: 'Falhe cedo na inicialização',
    texto:
      'Confira toda a configuração obrigatória ao iniciar e encerre com uma mensagem clara. É melhor o serviço nem subir do que quebrar no meio de um atendimento.',
  },
  diagrama: {
    titulo: 'Do commit ao serviço',
    nos: [
      { forma: 'inicio', texto: 'Commit no GitHub' },
      { forma: 'passo', texto: 'CI: npm ci, lint e testes' },
      { forma: 'passo', texto: 'Docker: imagem com o app' },
      { forma: 'fim', texto: 'Deploy com variáveis do ambiente' },
    ],
    descricao: 'Cada etapa barra problemas diferentes.',
  },
  exemplo: {
    titulo: 'Dockerfile de um serviço Node',
    codigo: {
      linguagem: 'shell',
      fonte:
        'FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY src ./src\nUSER node\nEXPOSE 3000\nCMD ["node", "src/servidor.js"]',
    },
    comentarios: [
      { linha: 1, texto: 'Imagem base enxuta com o Node.' },
      { linha: 3, texto: 'Copia só o package primeiro: cache das dependências.' },
      { linha: 4, texto: 'Instala somente o necessário em produção.' },
      { linha: 6, texto: 'Roda sem privilégios de administrador.' },
      { linha: 8, texto: 'Comando que inicia o serviço.' },
    ],
  },
  extra: {
    contexto:
      'Subir um serviço é só o começo: quem opera precisa de configuração limpa, logs legíveis e uma esteira que impeça código quebrado de ir para produção.',
    fundamentos:
      '**Variável de ambiente:** configuração fora do código.\n\n**Log estruturado:** mensagens em JSON.\n\n**CI/CD:** esteira automática de testes e deploy.\n\n**Docker:** pacote que roda igual em qualquer lugar.',
    casos:
      '**Caso 1: troca de banco.** Só muda a variável.\n\n**Caso 2: incidente à noite.** Logs mostram a causa.\n\n**Caso 3: deploy seguro.** Testes bloqueiam o erro.',
  },
  guiado: [
    mc(
      'Que tipo de valor o process.env devolve?',
      'Sempre texto',
      [
        ['Números quando parece número', 'Tudo vem como texto.'],
        ['Objetos JSON', 'É um mapa de textos.'],
      ],
      'Converta com Number e comparações.',
      0,
    ),
    mc(
      'Por que falhar ao iniciar se faltar configuração?',
      'Para o problema aparecer logo e não no meio de um atendimento',
      [
        ['Para deixar o serviço mais lento', 'Não é o objetivo.'],
        ['Para esconder o erro', 'O objetivo é o contrário.'],
      ],
      'Falhar cedo.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'const env = { PORT: "8080" };\nconst porta = Number(env.PORT) + 1;\nconsole.log(porta);',
      ['8081'],
      'Number converte o texto "8080" antes de somar.',
      [{ resposta: '80801', feedback: 'Sem a conversão seria concatenação; com Number é soma.' }],
      [],
      'javascript',
    ),
    mc(
      'Qual comando instala exatamente o que o lock descreve, em CI?',
      'npm ci',
      [
        ['npm update', 'Atualiza versões.'],
        ['npm audit', 'Procura vulnerabilidades.'],
      ],
      'npm ci é reprodutível.',
      0,
    ),
  ],
  desafio: programaJs(
    'Escreva carregarConfig(env, definicoes): definicoes é uma lista de { nome, tipo, obrigatoria, padrao } (tipo "string", "number" ou "boolean"). Devolva { config, faltando }: para cada definição use env[nome] se existir; senão, use o padrao se houver; senão, se for obrigatória, coloque o nome em faltando. Converta "number" com Number e "boolean" com o texto igual a "true". Só coloque em config os valores encontrados.',
    'function carregarConfig(env, definicoes) {\n  // seu código aqui\n}\n',
    'function carregarConfig(env, definicoes) {\n  const config = {};\n  const faltando = [];\n  for (const d of definicoes) {\n    let v = env[d.nome];\n    if (v === undefined) {\n      if (d.padrao !== undefined) {\n        config[d.nome] = d.padrao;\n      } else if (d.obrigatoria) {\n        faltando.push(d.nome);\n      }\n      continue;\n    }\n    if (d.tipo === "number") v = Number(v);\n    else if (d.tipo === "boolean") v = v === "true";\n    config[d.nome] = v;\n  }\n  return { config, faltando };\n}\n',
    'carregarConfig',
    [
      {
        argumentos: [
          { PORT: '3000', DEBUG: 'true' },
          [
            { nome: 'PORT', tipo: 'number', obrigatoria: true },
            { nome: 'DEBUG', tipo: 'boolean', obrigatoria: false },
          ],
        ],
        esperado: { config: { PORT: 3000, DEBUG: true }, faltando: [] },
      },
      {
        argumentos: [{}, [{ nome: 'PORT', tipo: 'number', obrigatoria: false, padrao: 3000 }]],
        esperado: { config: { PORT: 3000 }, faltando: [] },
      },
      {
        argumentos: [{}, [{ nome: 'DB_URL', tipo: 'string', obrigatoria: true }]],
        esperado: { config: {}, faltando: ['DB_URL'] },
      },
      {
        argumentos: [
          { DEBUG: 'false' },
          [{ nome: 'DEBUG', tipo: 'boolean', obrigatoria: false, padrao: true }],
        ],
        esperado: { config: { DEBUG: false }, faltando: [] },
      },
      {
        argumentos: [
          { A: 'x' },
          [
            { nome: 'A', tipo: 'string', obrigatoria: true },
            { nome: 'B', tipo: 'string', obrigatoria: true },
          ],
        ],
        esperado: { config: { A: 'x' }, faltando: ['B'] },
      },
    ],
    [
      'Percorra as definições e leia env[nome].',
      'Sem valor: use o padrão ou marque como faltando se for obrigatória.',
      'Converta number com Number e boolean com === "true".',
    ],
    'É a validação de configuração que se faz ao iniciar um serviço.',
  ),
  rec: [
    associar(
      'Associe a prática ao ganho.',
      [
        ['Variáveis de ambiente', 'Mesmo código em vários ambientes'],
        ['Testes automatizados', 'Barram regressões antes do deploy'],
        ['Logs estruturados', 'Investigar incidentes'],
        ['Dockerfile', 'Rodar igual em qualquer lugar'],
      ],
      'Práticas de produção.',
    ),
    completar(
      'Complete: ler a porta da configuração.',
      'const porta = Number(process.env.___);',
      [{ aceitas: ['PORT'] }],
      'PORT é o nome usual da variável.',
      'javascript',
    ),
  ],
  explique: {
    enunciado:
      'Explique por que a configuração deve ficar em variáveis de ambiente e não no código.',
    modelo:
      'Porque o mesmo código roda em ambientes diferentes, com bancos e chaves diferentes, e segredos não podem ficar no repositório. Trocar o valor passa a ser uma configuração do ambiente, sem alterar nem republicar o código.',
    rubrica: [
      'Citou ambientes diferentes',
      'Citou segredos ou repositório',
      'Disse que não precisa alterar o código',
    ],
  },
  resumo: [
    'Configuração vem de variáveis de ambiente.',
    'Valide a configuração ao iniciar.',
    'Testes e CI barram regressões.',
    'Docker empacota o serviço.',
  ],
  cards: [
    ['O que é process.env?', 'Mapa das variáveis de ambiente, sempre em texto.'],
    ['Para que serve o CI?', 'Rodar testes a cada commit.'],
    ['O que é um log estruturado?', 'Mensagem em JSON com nível e campos.'],
    ['Por que Docker?', 'Para rodar igual em qualquer ambiente.'],
  ],
  conexoes: {
    disciplinas: [
      'GitHub: Actions e pull requests.',
      'Infraestrutura: contêineres e ambientes.',
      'Engenharia de Software: testes e CI/CD.',
    ],
    profissional: 'Preparar o serviço para produção é parte do trabalho de quem o escreve.',
  },
});
