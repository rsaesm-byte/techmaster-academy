import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const pe19 = montar({
  id: 'prompt.m04.a04',
  titulo: 'Prompts em produção',
  objetivo:
    'Tratar prompts como software: templates, versionamento, testes, monitoramento, custo e privacidade.',
  pre: ['prompt.m04.a03'],
  min: 30,
  diag: mc(
    'Qual é a melhor forma de guardar os prompts de um produto real?',
    'Em arquivos versionados, com variáveis, testes e histórico de mudanças',
    [
      [
        'Copiados à mão em várias conversas de chat, sem registro',
        'Sem versionamento, ninguém sabe qual versão está em uso.',
      ],
      [
        'Só na memória de quem escreveu, para ninguém alterar sem querer',
        'Conhecimento que mora em uma pessoa se perde.',
      ],
    ],
    'Prompt em produção é código: precisa de versão, teste e revisão.',
  ),
  simples: {
    titulo: 'Prompt é software',
    texto:
      'Quando um prompt faz parte de um produto, ele deve ser tratado como **código**:\n\n- **Templates com variáveis:** `"Resuma o texto de {cliente}"`.\n- **Versionamento** (Git), com **revisão** das mudanças.\n- **Testes de regressão** ao mudar o prompt **ou o modelo**.\n- **Monitoramento:** custo, latência, taxa de erro e qualidade.\n- **Fallback:** o que fazer se o modelo falhar (tentar de novo, outro modelo, avisar o usuário).\n- **Cache** de partes repetidas, para economizar.\n- **Privacidade:** não enviar dados pessoais sem necessidade e seguir a **LGPD**.\n\nModelos mudam e são atualizados: um prompt que funcionava pode piorar. Por isso o **conjunto de testes** do módulo anterior é o seu seguro.',
    essencial:
      'Trate o prompt como código: template, versão, teste e monitoramento. Pense em custo, falhas e privacidade (LGPD).',
    guiado:
      'Para colocar em produção:\n1. Guarde o prompt em arquivo versionado, com variáveis.\n2. Escreva o conjunto de testes.\n3. Registre custo e latência.\n4. Defina o que fazer em caso de falha.\n5. Revise a privacidade dos dados.',
    tecnico:
      'Registre em cada chamada: **versão do prompt, modelo, parâmetros, tokens, latência e resultado**. Use **implantação gradual** (uma parcela do tráfego) e **testes A/B** para novas versões. Fixe a **versão do modelo** quando possível e rode a **regressão** ao atualizar. Aplique **minimização de dados** (envie só o necessário), **anonimização** e controles de acesso aos logs, que podem conter dados pessoais.',
  },
  analogia: {
    titulo: 'Receita de uma cozinha industrial',
    texto:
      'Em uma cozinha industrial, a receita tem versão, quantidades padronizadas, controle de qualidade e registro de lotes. Se o fornecedor muda um ingrediente, refaz-se o teste de sabor.',
    limites: 'O "ingrediente" do prompt é o modelo, que pode mudar sem aviso detalhado.',
  },
  demo: {
    titulo: 'Preenchendo um template',
    instrucoes:
      'Execute: o código troca as variáveis do template por valores. Remova um valor e veja a variável permanecer.',
    simulacao: {
      tipo: 'js',
      codigo:
        'const template = "Resuma o chamado {numero} de {cliente} em 2 linhas.";\nconst valores = { numero: "4812", cliente: "Ana" };\nconst prompt = template.replace(/\\{(\\w+)\\}/g, (m, k) => (k in valores ? valores[k] : m));\nconsole.log(prompt);',
    },
  },
  tecnica: {
    titulo: 'Painel mínimo de produção',
    texto:
      '- Versão do prompt e do modelo em uso.\n- Custo por dia e por chamada.\n- Latência (mediana e pior caso).\n- Taxa de falhas e de saídas inválidas.\n- Amostra de respostas para revisão humana.',
  },
  diagrama: {
    titulo: 'Ciclo de vida do prompt',
    nos: [
      { forma: 'inicio', texto: 'Escrever e versionar o template' },
      { forma: 'passo', texto: 'Rodar a avaliação e a regressão' },
      { forma: 'passo', texto: 'Implantar aos poucos' },
      { forma: 'fim', texto: 'Monitorar, registrar e melhorar' },
    ],
    descricao: 'O ciclo se repete a cada mudança.',
  },
  exemplo: {
    titulo: 'Registro de uma chamada',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        '{"prompt": "resumo-chamado@3", "modelo": "modelo-x", "tokens_entrada": 820,\n "tokens_saida": 95, "latencia_ms": 1400, "valido": true}',
    },
    comentarios: [
      { linha: 1, texto: 'A versão do prompt e o modelo ficam registrados.' },
      { linha: 2, texto: 'Tokens, latência e validade permitem medir custo e qualidade.' },
    ],
  },
  guiado: [
    prever(
      'O que o código imprime?',
      `const t = "Olá {nome}";\nconsole.log(t.replace("{nome}", "Ana"));`,
      ['Olá Ana'],
      'replace troca o marcador pelo valor.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Por que rodar a regressão quando o provedor atualiza o modelo?',
      'Porque um prompt que funcionava pode piorar com o modelo novo',
      [
        [
          'Porque um modelo novo sempre melhora todos os prompts antigos',
          'Pode melhorar uns e piorar outros.',
        ],
        [
          'Porque o prompt precisa ser reescrito do zero a cada atualização',
          'Em geral não: basta testar e ajustar o que piorou.',
        ],
      ],
      'Medir antes e depois evita surpresas.',
      2,
    ),
  ],
  indep: [
    prever(
      'O que o código imprime?',
      `const v = { nome: "Ana", pedido: "7" };\nconsole.log("{nome}-{pedido}".replace(/\\{(\\w+)\\}/g, (_, k) => v[k]));`,
      ['Ana-7'],
      'Cada marcador {chave} é trocado pelo valor correspondente.',
      [],
      [],
      'javascript',
    ),
    mc(
      'Qual é um cuidado de privacidade ao enviar dados a um modelo?',
      'Enviar só o necessário e evitar dados pessoais quando possível',
      [
        [
          'Enviar o banco de dados inteiro, para o modelo ter todo o contexto',
          'Minimize os dados enviados.',
        ],
        [
          'Guardar todos os logs abertos para qualquer pessoa consultar',
          'Logs podem ter dados pessoais e precisam de controle de acesso.',
        ],
      ],
      'Minimização de dados é um princípio da LGPD.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva preencherTemplate(template, valores): troque cada marcador {chave} pelo valor de valores[chave]. Se a chave não existir em valores, mantenha o marcador como está.',
    'function preencherTemplate(template, valores) {\n  // seu código aqui\n}',
    'function preencherTemplate(template, valores) {\n  return template.replace(/\\{(\\w+)\\}/g, (m, k) => (k in valores ? valores[k] : m));\n}',
    'preencherTemplate',
    [
      { argumentos: ['Olá {nome}', { nome: 'Ana' }], esperado: 'Olá Ana' },
      { argumentos: ['{a}{b}', { a: '1' }], esperado: '1{b}' },
      { argumentos: ['sem chaves', {}], esperado: 'sem chaves' },
    ],
    [
      'Use replace com uma expressão regular global.',
      'A função de troca recebe o trecho encontrado e o nome da chave.',
    ],
    'Templates com variáveis são a base de prompts reutilizáveis em produção.',
  ),
  rec: [
    associar(
      'Associe a prática ao motivo.',
      [
        ['Versionamento', 'Saber qual prompt está em uso e voltar atrás'],
        ['Teste de regressão', 'Detectar pioras após mudanças'],
        ['Monitoramento', 'Acompanhar custo, latência e erros'],
        ['Minimização de dados', 'Enviar só o necessário ao modelo'],
      ],
      'Práticas de prompts em produção.',
    ),
    completar(
      'Complete: um prompt em produção deve ser guardado com controle de ___.',
      'Prompts em produção devem ter controle de ___, como o Git.',
      [
        {
          aceitas: ['versão', 'versao', 'versões', 'versoes', 'versionamento'],
          feedback: 'Histórico de mudanças.',
        },
      ],
      'Sem versão, não há como saber o que mudou.',
    ),
  ],
  explique: {
    enunciado: 'Liste quatro práticas para levar um prompt à produção com segurança.',
    modelo:
      'Guardar o prompt como template versionado e revisado; manter um conjunto de testes e rodar a regressão a cada mudança de prompt ou de modelo; monitorar custo, latência e erros; e cuidar da privacidade, enviando só os dados necessários e definindo um fallback para falhas.',
    rubrica: [
      'Citou versionamento ou template',
      'Citou testes de regressão',
      'Citou monitoramento, fallback ou privacidade',
    ],
  },
  resumo: [
    'Trate prompts como código: template, versão e revisão.',
    'Rode regressão ao mudar o prompt ou o modelo.',
    'Monitore custo, latência e erros e tenha um fallback.',
    'Proteja dados pessoais (LGPD).',
  ],
  cards: [
    ['Por que versionar prompts?', 'Para saber o que mudou e poder voltar atrás.'],
    ['Quando rodar a regressão?', 'Ao mudar o prompt ou o modelo.'],
    ['O que monitorar?', 'Custo, latência, erros e qualidade.'],
    ['O que é minimização de dados?', 'Enviar só o necessário ao modelo.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: versionamento, revisão de código e integração contínua.',
      'Infraestrutura e Servidores: monitoramento, logs e falhas.',
      'Fundamentos de Cibersegurança: privacidade e proteção de logs.',
    ],
    profissional:
      'Engenheiros de IA e de produto valorizam quem consegue operar prompts com a disciplina de software.',
  },
  extra: {
    contexto:
      'Um prompt que funciona no seu teste pode falhar com usuários reais. **Levar a produção** exige versionamento, monitoramento, controle de custo e segurança contínuos.',
    fundamentos:
      '**Ciclo de vida de um prompt em produção**\n1. **Versionar:** prompts em controle de versão, com histórico e motivo.\n2. **Testar** com o conjunto de avaliação antes de publicar.\n3. **Implantar gradualmente** (parte dos usuários) e comparar.\n4. **Monitorar:** erros, formato inválido, recusas, latência, custo, feedback dos usuários.\n5. **Registrar (logs)** com cuidado com privacidade (LGPD).\n6. **Reagir:** corrigir, reverter (rollback) e reavaliar.\n\n**Confiabilidade**\n- **Validação** de saída e tentativas (retry) com limite.\n- **Fallbacks:** modelo alternativo, resposta padrão ou humano.\n- **Timeouts** e tratamento de falhas da API.\n- **Cache** para perguntas repetidas.\n\n**Custos e limites:** orçamento por usuário, limites de taxa (*rate limits*), modelo adequado.\n\n**Mudanças de modelo:** atualizações do provedor podem **alterar o comportamento**; fixe a versão e reteste.\n\n**Governança:** responsáveis, revisão de segurança, política de dados, documentação.\n\n**Feedback do usuário:** botões de "útil/não útil" alimentam novos casos de teste.',
    casos:
      '**Caso 1 — regressão após atualização.**\nO provedor trocou o modelo; os testes automáticos acusam queda de formato.\n\n**Caso 2 — custo disparado.**\nAlertas por usuário e limite de tokens evitam surpresas.\n\n**Caso 3 — falha de API.**\nFallback para uma resposta padrão e fila para tentar de novo.',
  },
});
