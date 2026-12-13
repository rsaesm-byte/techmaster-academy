import { associar, completar, mc, montar, prever, programaPy } from '../fundamentos/montar';

export const gh05 = montar({
  id: 'github.m02.a01',
  titulo: 'GitHub Actions: automação e integração contínua',
  objetivo:
    'Entender workflows, gatilhos, jobs e dependências entre jobs, e como a CI roda testes a cada mudança.',
  pre: ['github.m01.a04', 'engsoft.m01.a05'],
  min: 40,
  diag: mc(
    'O que dispara um workflow do GitHub Actions?',
    'Eventos como push e pull request',
    [
      ['Só o relógio do computador', 'Há também agendamento, mas o comum são eventos.'],
      ['Apenas um e-mail', 'Não é assim.'],
    ],
    'on: push, pull_request.',
  ),
  simples: {
    titulo: 'Um robô que roda tarefas a cada mudança',
    texto:
      'O **GitHub Actions** executa **workflows** definidos em arquivos YAML em `.github/workflows/`. Um workflow tem **gatilhos** (`on: push`), **jobs** (grupos de passos que rodam em uma máquina) e **steps** (comandos ou ações prontas). Jobs rodam em paralelo, a menos que um declare `needs:` para esperar outro.\n\nÉ a base da **integração contínua (CI)**: testar a cada mudança antes de mesclar.',
    essencial: 'Workflow = gatilho + jobs + steps. needs ordena os jobs.',
    guiado:
      'Para montar uma CI:\n1. Escolha o gatilho (push, pull_request).\n2. Faça checkout do código.\n3. Instale dependências e rode testes.\n4. Use needs para publicar só depois dos testes.',
    tecnico:
      'Cada job roda em um runner limpo (ubuntu-latest). Use `actions/checkout`, cache de dependências e matrizes (`strategy.matrix`) para testar várias versões. Segredos ficam em `secrets.*`; o `GITHUB_TOKEN` é temporário e tem permissões configuráveis (`permissions:`). Fixe versões de ações de terceiros (idealmente por hash) para evitar ataques de cadeia de suprimentos. Deploy em Pages pode ser um job com `needs: testes`.',
  },
  analogia: {
    titulo: 'Linha de montagem',
    texto:
      'Cada estação faz uma etapa e só passa adiante se a anterior terminou bem. O needs é a regra "só depois de".',
    limites: 'Se uma estação falha, a linha para.',
  },
  demo: {
    titulo: 'Ordem dos jobs',
    instrucoes: 'Execute e adicione um job.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const jobs = { deploy: ["teste"], teste: ["build"], build: [] };\nconst ordem = [], feitos = new Set();\nwhile (ordem.length < Object.keys(jobs).length) {\n  const prox = Object.keys(jobs).sort().find((j) => !feitos.has(j) && jobs[j].every((d) => feitos.has(d)));\n  if (!prox) break;\n  feitos.add(prox); ordem.push(prox);\n}\nconsole.log(ordem);',
    },
  },
  tecnica: {
    titulo: 'Falhar cedo',
    texto:
      'Rode primeiro as verificações rápidas (lint, tipos) e só depois as lentas. O desenvolvedor descobre o erro em segundos.',
  },
  diagrama: {
    titulo: 'Pipeline de CI',
    nos: [
      { forma: 'inicio', texto: 'Push ou pull request' },
      { forma: 'passo', texto: 'Job build' },
      { forma: 'passo', texto: 'Job testes (needs: build)' },
      { forma: 'fim', texto: 'Job deploy (needs: testes)' },
    ],
    descricao: 'Cada etapa depende da anterior.',
  },
  exemplo: {
    titulo: 'Workflow mínimo',
    codigo: {
      linguagem: 'python',
      fonte:
        'name: ci\non: [push, pull_request]\njobs:\n  testes:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm test',
    },
    comentarios: [
      { linha: 2, texto: 'Gatilhos: push e pull_request.' },
      { linha: 4, texto: 'Um job chamado testes.' },
      { linha: 7, texto: 'Baixa o código; depois instala e testa.' },
    ],
  },
  extra: {
    contexto:
      'Equipes sem CI descobrem defeitos tarde e caro; a CI transforma "funciona na minha máquina" em verificação repetível.',
    fundamentos:
      '**Workflow:** arquivo YAML de automação.\n\n**Job / step:** grupo de passos / passo.\n\n**Runner:** máquina que executa.\n\n**needs:** dependência entre jobs.\n\n**Matrix:** várias combinações em paralelo.',
    casos:
      '**Caso 1: ciclo de needs.** O workflow não é válido.\n\n**Caso 2: segredo em log.** Vazamento de credenciais.\n\n**Caso 3: job lento demais.** Ninguém espera pelo resultado.',
  },
  guiado: [
    prever(
      'O que o código imprime?',
      'jobs = {"deploy": ["teste"], "teste": []}\nprint(jobs["deploy"])',
      ["['teste']"],
      'deploy depende de teste.',
      [{ resposta: '[]', feedback: 'deploy tem uma dependência.' }],
      [],
      'python',
    ),
    mc(
      'Para que serve needs entre jobs?',
      'Fazer um job esperar outro terminar com sucesso',
      [
        ['Trocar a linguagem', 'Não tem relação.'],
        ['Apagar logs', 'Não é função de needs.'],
      ],
      'Dependência de ordem.',
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      'dependencias = {"a": [], "b": ["a"]}\nprint(all(d in dependencias for d in dependencias["b"]))',
      ['True'],
      'a existe.',
      [{ resposta: 'False', feedback: 'a está em dependencias.' }],
      [],
      'python',
    ),
    mc(
      'O que é um runner?',
      'A máquina que executa os jobs',
      [
        ['Um tipo de branch', 'Não é branch.'],
        ['Um segredo', 'Não é segredo.'],
      ],
      'Ex.: ubuntu-latest.',
    ),
  ],
  desafio: programaPy(
    'Escreva ordem_dos_jobs(jobs): jobs é um dicionário {job: [jobs de que depende]}. Devolva a lista dos jobs em uma ordem válida de execução, escolhendo sempre, entre os jobs prontos, o de menor nome em ordem alfabética. Se houver ciclo (ou dependência inexistente), devolva None.',
    'def ordem_dos_jobs(jobs):\n    # seu código aqui\n    pass\n',
    'def ordem_dos_jobs(jobs):\n    feitos = []\n    while len(feitos) < len(jobs):\n        prontos = []\n        for j in jobs:\n            if j not in feitos:\n                ok = True\n                for d in jobs[j]:\n                    if d not in feitos:\n                        ok = False\n                if ok:\n                    prontos.append(j)\n        if len(prontos) == 0:\n            return None\n        feitos.append(sorted(prontos)[0])\n    return feitos\n',
    'ordem_dos_jobs',
    [
      {
        argumentos: [{ deploy: ['teste'], teste: ['build'], build: [] }],
        esperado: ['build', 'teste', 'deploy'],
      },
      { argumentos: [{ b: [], a: [] }], esperado: ['a', 'b'] },
      { argumentos: [{ a: ['b'], b: ['a'] }], esperado: null },
      { argumentos: [{ a: ['z'] }], esperado: null },
      { argumentos: [{}], esperado: [] },
      {
        argumentos: [{ lint: [], teste: ['lint'], build: ['lint'], deploy: ['teste', 'build'] }],
        esperado: ['lint', 'build', 'teste', 'deploy'],
      },
    ],
    [
      'Repita até todos os jobs estarem feitos.',
      'Um job está pronto se todas as dependências já foram feitas.',
      'Se nenhum estiver pronto e ainda faltam jobs, há ciclo.',
    ],
    'É a ordenação topológica que o Actions faz com needs para decidir a ordem e o paralelismo dos jobs.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Workflow', 'Automação definida em YAML'],
        ['Job', 'Grupo de passos num runner'],
        ['needs', 'Dependência entre jobs'],
        ['Matrix', 'Várias combinações de teste'],
      ],
      'Actions.',
    ),
    completar(
      'Complete: rodar o workflow em push.',
      'on: [___, pull_request]',
      [{ aceitas: ['push'], feedback: 'O gatilho push.' }],
      'Envio de commits.',
      'python',
    ),
  ],
  explique: {
    enunciado: 'Explique como o GitHub Actions ajuda a manter a qualidade de um projeto.',
    modelo:
      'O Actions roda testes e verificações automaticamente a cada push e pull request, em ambiente limpo. Isso detecta erros cedo, impede mesclar código quebrado (com checks obrigatórios) e dá confiança para mudar o código.',
    rubrica: [
      'Citou execução automática a cada mudança',
      'Citou detectar erros cedo ou impedir merge quebrado',
      'Citou confiança para evoluir',
    ],
  },
  resumo: [
    'Workflows ficam em .github/workflows.',
    'Gatilhos, jobs e steps.',
    'needs ordena jobs.',
    'CI roda testes a cada mudança.',
  ],
  cards: [
    ['Onde ficam os workflows?', '.github/workflows/.'],
    ['O que é runner?', 'Máquina que executa jobs.'],
    ['needs faz o quê?', 'Cria dependência entre jobs.'],
    ['O que é CI?', 'Testar a cada mudança.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: CI/CD.',
      'Infraestrutura: automação.',
      'Cibersegurança: cadeia de suprimentos.',
    ],
    profissional:
      'Montar e manter pipelines de CI é tarefa comum de quem desenvolve e de quem opera.',
  },
});
