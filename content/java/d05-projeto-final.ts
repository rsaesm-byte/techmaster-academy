import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const jv20 = montar({
  id: 'java.m04.a05',
  titulo: 'Projeto final: API de chamados em Java',
  objetivo:
    'Planejar e entregar uma API de chamados com modelo, regras, testes, documentação e publicação.',
  pre: ['java.m04.a04'],
  min: 45,
  diag: mc(
    'Qual é a melhor ordem para começar o projeto?',
    'Definir o domínio e as regras, escrever os testes e só então expor a API',
    [
      ['Criar primeiro a tela e deixar as regras para o fim', 'Regras guiam o resto.'],
      ['Escrever tudo em uma única classe e dividir depois', 'Dificulta testes e manutenção.'],
    ],
    'Domínio, testes e exposição.',
    0,
  ),
  simples: {
    titulo: 'Juntando tudo',
    texto:
      '**Projeto:** uma API para registrar e acompanhar **chamados de suporte**.\n\n1. **Domínio:** `Chamado` (id, título, descrição, status, prioridade, criadoEm); `enum Status` e `enum Prioridade`.\n2. **Regras:** só se pode fechar um chamado em andamento; título obrigatório; prioridade alta exige descrição.\n3. **Camadas:** Controller → Service → Repository (JPA com H2 ou PostgreSQL).\n4. **Endpoints:** `POST /chamados`, `GET /chamados`, `GET /chamados/{id}`, `PATCH /chamados/{id}/status`.\n5. **Validação e erros:** `@Valid`, `@ControllerAdvice`, códigos 400/404/409.\n6. **Testes:** JUnit para regras; `MockMvc` para os endpoints.\n7. **Documentação:** OpenAPI/Swagger e README.\n8. **Build e CI:** Maven e GitHub Actions.\n9. **Publicação:** Docker e um serviço de nuvem.\n\n**Entrega esperada:** repositório limpo, testes verdes, README com como rodar e exemplos de requisições.',
    essencial:
      'Domínio, regras, camadas, endpoints, testes, documentação e CI formam a API completa.',
    guiado:
      'Roteiro:\n1. Modele o domínio.\n2. Escreva as regras e os testes.\n3. Exponha os endpoints.\n4. Documente e publique.',
    tecnico:
      'Aplique **SOLID**: serviços pequenos, dependências por interface. Use **migrações** (Flyway) para o banco. Configure **logs** estruturados e **métricas** (Actuator). Trate **concorrência** com versionamento otimista (`@Version`). Garanta **idempotência** em operações repetíveis. Revise com **Pull Requests**.',
  },
  analogia: {
    titulo: 'Obra com planta',
    texto:
      'Primeiro a planta (domínio), depois fundação (regras e testes), paredes (camadas) e acabamento (documentação e publicação).',
    limites: 'Uma obra tem prazo fechado; um software evolui, e os testes protegem as mudanças.',
  },
  demo: {
    titulo: 'Priorizando chamados',
    instrucoes: 'Equivale à ordenação por prioridade: o mais urgente primeiro.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const peso = { ALTA: 3, MEDIA: 2, BAIXA: 1 };\nconst fila = [{ id: 1, p: "BAIXA" }, { id: 2, p: "ALTA" }, { id: 3, p: "MEDIA" }];\nconsole.log(fila.sort((a, b) => peso[b.p] - peso[a.p]).map((c) => c.id));',
    },
  },
  tecnica: {
    titulo: 'Entrega',
    texto: '- Domínio e regras testados.\n- API documentada.\n- README e exemplos.\n- CI verde.',
  },
  diagrama: {
    titulo: 'Do plano à API',
    nos: [
      { forma: 'inicio', texto: 'Modelar o domínio' },
      { forma: 'passo', texto: 'Regras e testes' },
      { forma: 'passo', texto: 'Camadas e endpoints' },
      { forma: 'fim', texto: 'Documentar, publicar e medir' },
    ],
    descricao: 'Cada etapa apoia a seguinte.',
  },
  exemplo: {
    titulo: 'Regra de fechamento',
    codigo: {
      linguagem: 'java',
      fonte:
        'public void fechar() {\n    if (status != Status.EM_ANDAMENTO) {\n        throw new IllegalStateException("Só fecha chamado em andamento");\n    }\n    status = Status.FECHADO;\n}',
    },
    comentarios: [
      { linha: 2, texto: 'Valida o estado atual.' },
      { linha: 5, texto: 'Muda o estado.' },
    ],
  },
  guiado: [
    prever(
      'O que ocorre?',
      'Chamado c = new Chamado(); // status ABERTO\nc.fechar();',
      ['IllegalStateException', 'exceção', 'erro'],
      'Só se fecha um chamado em andamento.',
      [],
      [],
      'java',
    ),
    mc(
      'Onde ficam as regras de negócio?',
      'No service ou no próprio domínio, com testes',
      [
        ['No controller, junto da conversão de JSON', 'O controller só cuida do HTTP.'],
        ['No repository, junto das consultas ao banco', 'O repository só acessa os dados.'],
      ],
      'Regras testáveis e isoladas.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual status HTTP indica um conflito de estado, como fechar um chamado já fechado?',
      'PATCH /chamados/1/status',
      ['409'],
      '409 Conflict.',
      [],
      [],
      'java',
    ),
    mc(
      'Para que serve o README do projeto?',
      'Explicar como rodar, testar e usar a API',
      [
        ['Guardar as senhas de acesso ao banco de dados', 'Segredos não vão no README.'],
        ['Substituir os testes automatizados do projeto', 'Não substitui testes.'],
      ],
      'Porta de entrada do repositório.',
      2,
    ),
  ],
  desafio: programaJs(
    'Escreva totalComDesconto(itens, percentual): some preco*qtd dos itens e aplique o desconto percentual, arredondando para 2 casas.',
    'function totalComDesconto(itens, percentual) {\n  // seu código aqui\n}',
    'function totalComDesconto(itens, percentual) {\n  const total = itens.reduce((s, i) => s + i.preco * i.qtd, 0);\n  return Math.round(total * (1 - percentual / 100) * 100) / 100;\n}',
    'totalComDesconto',
    [
      {
        argumentos: [
          [
            { preco: 10, qtd: 2 },
            { preco: 5, qtd: 1 },
          ],
          10,
        ],
        esperado: 22.5,
      },
      { argumentos: [[], 10], esperado: 0 },
      { argumentos: [[{ preco: 100, qtd: 1 }], 0], esperado: 100 },
    ],
    ['Some preco × qtd.', 'Aplique 1 - percentual/100.'],
    'Regras de cálculo viram métodos testáveis.',
  ),
  rec: [
    associar(
      'Associe a etapa ao objetivo.',
      [
        ['Domínio', 'Modelar entidades e regras'],
        ['Testes', 'Proteger contra regressões'],
        ['Documentação', 'Facilitar o uso da API'],
        ['CI', 'Verificar a cada mudança'],
      ],
      'Etapas do projeto.',
    ),
    completar(
      'Complete o status do enum.',
      'enum Status { ABERTO, EM_ANDAMENTO, ___ }',
      [{ aceitas: ['FECHADO'], feedback: 'Estado final do chamado.' }],
      'Completa o ciclo.',
      'java',
    ),
  ],
  explique: {
    enunciado: 'Resuma como construir a API de chamados.',
    modelo:
      'Modelo o domínio com enums e regras, escrevo testes JUnit, organizo em controller, service e repository, valido entradas e trato erros com códigos HTTP, documento com OpenAPI e README e uso CI para verificar tudo antes de publicar.',
    rubrica: ['Citou domínio e regras', 'Citou testes e camadas', 'Citou documentação e CI'],
  },
  resumo: [
    'Domínio e regras primeiro.',
    'Testes protegem a evolução.',
    'Camadas e validação organizam a API.',
    'README, CI e publicação fecham o projeto.',
  ],
  cards: [
    ['Primeiro passo?', 'Modelar o domínio.'],
    ['Conflito?', '409.'],
    ['Onde ficam as regras?', 'Service/domínio.'],
    ['Documentar?', 'OpenAPI e README.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: arquitetura, testes e CI.',
      'Bancos de Dados: modelo e migrações.',
      'Infraestrutura: Docker e deploy.',
    ],
    profissional: 'Uma API completa, testada e documentada é um excelente item de portfólio.',
  },
  extra: {
    contexto:
      'Este projeto reúne tudo: POO, coleções, exceções, testes e API REST em uma aplicação de **chamados**. É o tipo de projeto que você mostra em entrevista e em que se enxerga como as camadas se conversam.',
    fundamentos:
      '**Visão do sistema**\nEntidade `Chamado` (id, título, descrição, status, prioridade, abertura) com **enum** de `Status` e `Prioridade`.\n\n**Camadas**\n1. **Controller:** recebe HTTP, valida DTO, devolve status corretos.\n2. **Service:** regras (ex.: só abrir/fechar conforme o status; prioridade padrão).\n3. **Repository:** guarda os dados (em memória no começo, depois banco com JPA).\n4. **Exceções de domínio** e tratamento central.\n\n**Endpoints sugeridos:** `POST /chamados`, `GET /chamados?status=ABERTO`, `GET /chamados/{id}`, `PATCH /chamados/{id}/status`.\n\n**Regras de negócio exemplo:** não fechar chamado já fechado; título obrigatório; prioridade alta exige descrição.\n\n**Plano de trabalho**\n1. Modele a entidade e os enums.\n2. Implemente o service com testes JUnit **antes** da API.\n3. Exponha a API e teste com MockMvc/curl.\n4. Adicione validação e tratamento de erros.\n5. Documente no README e inclua exemplos de requisição.\n\n**Qualidade:** nomes claros, métodos pequenos, sem lógica no controller, commits frequentes.',
    casos:
      '**Caso 1 — fluxo completo.**\n`POST /chamados` cria com status ABERTO; `PATCH .../status` com FECHADO muda; novo PATCH FECHADO retorna 409/400 pela regra.\n\n**Caso 2 — teste do service.**\n`assertThrows(...)` ao tentar fechar um chamado já fechado, garantindo a regra sem subir o servidor.\n\n**Caso 3 — evolução.**\nTrocar o repositório em memória por JPA sem mudar controller nem service, graças à interface do repositório.',
  },
});
