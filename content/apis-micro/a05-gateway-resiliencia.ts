import { associar, mc, montar, ordenar, prever, programaJs } from '../fundamentos/montar';

export const api5 = montar({
  id: 'apis-micro.m01.a05',
  titulo: 'Gateway, contêineres e resiliência',
  objetivo:
    'Conhecer API Gateway, contêineres, verificação de saúde, logs e o padrão circuit breaker.',
  pre: ['apis-micro.m01.a04'],
  min: 35,
  simples: {
    titulo: 'Operando vários serviços',
    texto:
      'Com vários serviços, aparecem novas necessidades:\n- **API Gateway:** porta de entrada que **roteia**, **autentica** e **limita** as chamadas.\n- **Contêineres (Docker):** empacotam cada serviço com suas dependências para rodar igual em qualquer lugar; **orquestradores** como o Kubernetes cuidam de muitos contêineres.\n- **Health check:** um endpoint (`/saude`) diz se o serviço está de pé.\n- **Observabilidade:** **logs**, **métricas** e **rastreamento** ligam uma requisição aos serviços que ela atravessou.\n- **Circuit breaker:** depois de várias falhas seguidas, **para de chamar** o serviço com problema por um tempo, evitando efeito dominó.',
    essencial:
      'Gateway na frente, contêineres para empacotar, health checks, logs e circuit breaker contra falhas em cadeia.',
    guiado:
      'Para cada serviço defina: 1) endpoint de saúde; 2) logs com id de correlação; 3) métricas; 4) timeout e circuit breaker nas chamadas.',
    tecnico:
      'O **circuit breaker** tem três estados: **fechado** (chamadas normais), **aberto** (falha rápido, sem chamar) e **meio aberto** (testa se voltou). O **id de correlação** acompanha a requisição por todos os serviços e facilita achar o problema nos logs. **Readiness** diz se o serviço pode receber tráfego; **liveness** diz se precisa ser reiniciado. Contêineres são **efêmeros**: guarde dados em volumes ou bancos, nunca só dentro do contêiner.',
  },
  analogia: {
    titulo: 'O disjuntor da casa',
    texto:
      'Quando há um curto, o **disjuntor desarma** e evita que a fiação pegue fogo. Depois de um tempo você religa para **testar**. O circuit breaker faz o mesmo com chamadas que falham sem parar.',
    limites: 'Se o limite for curto demais, o disjuntor desarma à toa; é preciso calibrar.',
  },
  demo: {
    titulo: 'Quando abrir o circuito',
    instrucoes: 'Execute e mude a lista de resultados.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function circuitoAberto(resultados, limite) {\n  if (resultados.length < limite) return false;\n  const ultimos = resultados.slice(resultados.length - limite);\n  return ultimos.every((r) => r === false);\n}\nconsole.log(circuitoAberto([true, false, false, false], 3));\nconsole.log(circuitoAberto([false, false, true, false], 3));',
    },
  },
  tecnica: {
    titulo: 'Resiliência em 5 passos',
    texto:
      '1. **Timeout** em toda chamada.\n2. **Retry** limitado, com espera crescente.\n3. **Circuit breaker** para falhas seguidas.\n4. **Plano B** (cache ou resposta simplificada).\n5. **Alertas** e painéis para agir rápido.',
  },
  diagrama: {
    titulo: 'Vida do circuit breaker',
    nos: [
      { forma: 'inicio', texto: 'Chamadas normais (circuito fechado)' },
      { forma: 'decisao', texto: 'Várias falhas seguidas?' },
      { forma: 'passo', texto: 'Sim: abre o circuito e falha rápido' },
      { forma: 'fim', texto: 'Após um tempo, testa de novo (meio aberto) e fecha se voltar' },
    ],
    descricao: 'Falhar rápido protege o resto do sistema.',
  },
  exemplo: {
    titulo: 'Health check e log',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'GET /saude -> 200 { "status": "ok", "banco": "ok" }   (FICTÍCIO)\n\nLog: 2027-01-01T10:00:00 id=ab12 servico=pedidos msg="chamando pagamentos" tempo=230ms',
    },
    comentarios: [
      { linha: 1, texto: 'Verifica o próprio serviço e suas dependências.' },
      { linha: 3, texto: 'O id liga esta linha aos logs de outros serviços.' },
    ],
  },
  explique: {
    enunciado:
      'Explique como gateway, health check e circuit breaker ajudam um sistema com vários serviços.',
    modelo:
      'O gateway centraliza roteamento, autenticação e limites na entrada. O health check informa se cada serviço está saudável, permitindo reiniciar ou tirar do tráfego. O circuit breaker evita falhas em cadeia ao parar de chamar um serviço que falha repetidamente.',
    rubrica: ['Explicou o gateway', 'Explicou o health check', 'Explicou o circuit breaker'],
  },
  resumo: [
    'Gateway: porta de entrada com roteamento, autenticação e limites.',
    'Contêineres empacotam serviços; orquestradores gerenciam muitos.',
    'Health checks, logs e métricas dão visibilidade.',
    'Circuit breaker evita falhas em cadeia.',
  ],
  cards: [
    ['API Gateway?', 'Porta de entrada dos serviços.'],
    ['Circuit breaker?', 'Para de chamar após falhas seguidas.'],
    ['Readiness x liveness?', 'Pode receber tráfego x precisa reiniciar.'],
    ['Id de correlação?', 'Liga logs de uma requisição entre serviços.'],
  ],
  conexoes: {
    disciplinas: [
      'DevOps: contêineres, pipelines e monitoramento.',
      'Redes: balanceamento e DNS.',
      'Cibersegurança: autenticação na borda.',
    ],
    profissional:
      'Times de plataforma e operações usam essas peças para manter dezenas de serviços no ar.',
  },
  diag: mc(
    'Qual o papel de um API Gateway?',
    'Ser a porta de entrada que roteia, autentica e limita as chamadas aos serviços',
    [
      [
        'Guardar os dados de todos os serviços em um só banco',
        'O gateway não é um banco de dados.',
      ],
      ['Compilar o código dos serviços a cada mudança', 'Isso é papel do build.'],
    ],
    'Centraliza preocupações comuns na borda.',
    0,
  ),
  guiado: [
    prever(
      'O que este código imprime?',
      'const r = [true, false, false, false];\nconsole.log(r.slice(r.length - 3).every((x) => x === false));',
      ['true'],
      'As 3 últimas são todas false.',
      [{ resposta: 'false', feedback: 'As três últimas são false.' }],
      [],
      'javascript',
    ),
    mc(
      'Para que serve um id de correlação?',
      'Acompanhar uma requisição por todos os serviços nos logs',
      [
        ['Criptografar as mensagens entre os serviços', 'Não tem função de segurança.'],
        ['Acelerar as consultas ao banco de dados', 'Ele ajuda a investigar, não a acelerar.'],
      ],
      'Facilita achar a origem dos problemas.',
      1,
    ),
  ],
  indep: [
    mc(
      'O que um contêiner empacota?',
      'O serviço e suas dependências, para rodar igual em qualquer lugar',
      [
        ['O banco de dados de produção com todos os dados', 'Dados devem ficar fora do contêiner.'],
        ['Somente a documentação técnica do serviço', 'Ele empacota o software e seu ambiente.'],
      ],
      'Portabilidade e repetibilidade.',
      2,
    ),
    mc(
      'O que faz o circuit breaker aberto?',
      'Falha rápido sem chamar o serviço com problema',
      [
        ['Repete a chamada infinitamente até dar certo', 'Isso piora a sobrecarga.'],
        ['Desliga o serviço que estava com problema', 'Ele só deixa de chamá-lo por um tempo.'],
      ],
      'Protege o chamador e dá tempo ao serviço.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva circuitoAberto(resultados, limite). resultados é uma lista de true (sucesso) e false (falha). Devolva true se houver pelo menos "limite" resultados e os últimos "limite" forem todos false.',
    'function circuitoAberto(resultados, limite) {\n  // seu código aqui\n}',
    'function circuitoAberto(resultados, limite) {\n  if (resultados.length < limite) return false;\n  const ultimos = resultados.slice(resultados.length - limite);\n  return ultimos.every((r) => r === false);\n}',
    'circuitoAberto',
    [
      { argumentos: [[true, false, false, false], 3], esperado: true },
      { argumentos: [[false, false, true, false], 3], esperado: false },
      { argumentos: [[false, false], 3], esperado: false },
      { argumentos: [[false, false, false], 3], esperado: true },
    ],
    ['Primeiro veja se há resultados suficientes.', 'Use slice nos últimos e every.'],
    'É a regra mais simples de um circuit breaker.',
  ),
  rec: [
    associar(
      'Associe a peça à função.',
      [
        ['API Gateway', 'Porta de entrada da API'],
        ['Health check', 'Informar se o serviço está de pé'],
        ['Contêiner', 'Empacotar o serviço'],
        ['Circuit breaker', 'Evitar falhas em cadeia'],
      ],
      'Peças de uma arquitetura resiliente.',
    ),
    ordenar(
      'Ordene os estados do circuit breaker.',
      [
        'Fechado: chamadas normais',
        'Muitas falhas seguidas',
        'Aberto: falha rápido',
        'Meio aberto: testa e volta a fechar',
      ],
      'Do normal ao teste de recuperação.',
    ),
  ],
});
