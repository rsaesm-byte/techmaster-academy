import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const sd01 = montar({
  id: 'suporte.m01.a01',
  titulo: 'O service desk e o ciclo de vida do chamado',
  objetivo:
    'Entender o papel do service desk, os tipos de chamado (incidente, requisição, problema e mudança), os níveis de atendimento e o SLA.',
  pre: [],
  min: 30,
  diag: mc(
    'Qual tipo de chamado descreve algo que parou de funcionar e precisa ser restaurado?',
    'Incidente',
    [
      [
        'Requisição, que é um pedido padrão como acesso ou instalação',
        'Requisição é um pedido, não uma falha.',
      ],
      ['Mudança, que é uma alteração planejada no ambiente', 'Mudança é planejada, não uma falha.'],
    ],
    'Incidente é a interrupção ou degradação de um serviço.',
    0,
  ),
  simples: {
    titulo: 'Quem atende, o quê e em quanto tempo',
    texto:
      'O **service desk** é o ponto único de contato entre os colaboradores e a TI. Em uma empresa com mais de 10 mil pessoas, ele organiza o atendimento para que cada chamado chegue a quem sabe resolver.\n\n**Tipos de chamado (ITIL):**\n- **Incidente:** algo parou ou piorou (o Outlook não abre).\n- **Requisição de serviço:** pedido padrão (instalar um programa, criar acesso).\n- **Problema:** a causa raiz de incidentes que se repetem.\n- **Mudança:** alteração planejada e aprovada (atualizar um servidor).\n\n**Níveis de atendimento:**\n- **N1:** primeiro contato, resolve o conhecido e registra.\n- **N2:** técnico, com acesso a ferramentas e servidores.\n- **N3:** especialistas (redes, servidores, sistemas) e fornecedores.\n\n**SLA** (acordo de nível de serviço) define prazos de resposta e de resolução; **OLA** é o acordo entre equipes internas.\n\n**Ciclo do chamado:** registro, classificação, diagnóstico, resolução ou escalonamento, confirmação com o usuário e encerramento.',
    essencial:
      'O chamado nasce no service desk, é classificado, diagnosticado e resolvido ou escalonado, e só é encerrado com a confirmação do usuário.',
    guiado:
      'No dia a dia:\n1. Leia o chamado inteiro.\n2. Classifique o tipo.\n3. Veja o SLA.\n4. Resolva ou escale com informações completas.',
    tecnico:
      'Boas ferramentas medem **TMA** (tempo médio de atendimento), **FCR** (resolução no primeiro contato) e a satisfação do usuário. Um **chamado mal direcionado** gera retrabalho: a fila errada consome o SLA sem resolver nada. O **problema** (ITIL) é tratado em paralelo ao incidente: o incidente restaura o serviço, o problema elimina a causa. Registre sempre o que foi feito para que a **base de conhecimento** cresça.',
  },
  analogia: {
    titulo: 'Pronto-socorro',
    texto:
      'O service desk é como a recepção do pronto-socorro: classifica a gravidade, resolve o simples na hora e encaminha o complexo ao especialista certo, com o prontuário preenchido.',
    limites:
      'Um paciente descreve o que sente; usuários muitas vezes descrevem a causa errada, e é preciso investigar.',
  },
  demo: {
    titulo: 'Tipos de chamado',
    instrucoes: 'Simulação do tipo de chamado conforme a descrição.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function tipo(texto) {\n  const t = texto.toLowerCase();\n  if (t.includes("não abre") || t.includes("parou") || t.includes("erro")) return "Incidente";\n  if (t.includes("instalar") || t.includes("criar acesso") || t.includes("solicito")) return "Requisição";\n  if (t.includes("atualizar servidor")) return "Mudança";\n  return "Analisar";\n}\nconsole.log(tipo("Outlook não abre"), tipo("Solicito instalar o Visio"), tipo("Atualizar servidor de arquivos"));',
    },
  },
  tecnica: {
    titulo: 'Níveis e acordos',
    texto:
      '- N1: primeiro contato e resolução do conhecido.\n- N2: análise técnica e ferramentas.\n- N3: especialistas e fornecedores.\n- SLA: prazo com o cliente; OLA: prazo entre equipes.',
  },
  diagrama: {
    titulo: 'Ciclo do chamado',
    nos: [
      { forma: 'inicio', texto: 'Registrar o chamado' },
      { forma: 'passo', texto: 'Classificar e priorizar' },
      { forma: 'decisao', texto: 'Resolvo no meu nível?' },
      { forma: 'fim', texto: 'Resolver ou escalar e confirmar com o usuário' },
    ],
    descricao: 'Cada etapa deixa registro.',
  },
  exemplo: {
    titulo: 'Registro de um chamado',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Chamado 48213\nTipo: Incidente\nSistema: Outlook\nSintoma: não abre desde as 8h\nUsuário: Ana (Financeiro)\nPrioridade: P3\nFila: N1',
    },
    comentarios: [
      { linha: 2, texto: 'O tipo define o fluxo.' },
      { linha: 5, texto: 'Quem e onde ajudam a escolher a fila.' },
      { linha: 6, texto: 'A prioridade vem do impacto e da urgência.' },
    ],
  },
  guiado: [
    prever(
      'Que tipo de chamado é "Preciso de acesso à pasta do Jurídico"?',
      'Chamado: preciso de acesso à pasta do Jurídico',
      ['requisição', 'requisicao', 'requisição de serviço'],
      'É um pedido padrão, não uma falha.',
      [{ resposta: 'incidente', feedback: 'Nada quebrou; é um pedido.' }],
      [],
      'pseudocodigo',
    ),
    mc(
      'O que é um OLA?',
      'Um acordo entre equipes internas sobre prazos de atendimento',
      [
        ['Um acordo de prazos firmado entre a empresa e o cliente final', 'Esse é o SLA.'],
        ['Um registro de todas as mudanças feitas no ambiente', 'Isso é o registro de mudanças.'],
      ],
      'OLA apoia o cumprimento do SLA.',
      0,
    ),
  ],
  indep: [
    prever(
      'Quando um incidente vira candidato a problema?',
      'O mesmo erro de VPN se repete toda segunda-feira em vários usuários.',
      ['quando se repete', 'se repete', 'quando ocorre repetidamente'],
      'Repetição indica uma causa raiz a investigar.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Quando um chamado deve ser encerrado?',
      'Depois que o usuário confirma que o serviço voltou ao normal',
      [
        [
          'Assim que o técnico executar o último passo planejado',
          'Sem confirmação, pode não estar resolvido.',
        ],
        ['Quando o prazo do SLA estiver prestes a vencer', 'O prazo não define a resolução.'],
      ],
      'A confirmação evita reabertura.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o ciclo de vida de um chamado.',
    [
      'Registrar o chamado com todas as informações',
      'Classificar o tipo e a prioridade',
      'Diagnosticar e resolver ou escalar',
      'Confirmar com o usuário e encerrar',
    ],
    'Registrar, classificar, tratar e confirmar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Incidente', 'Falha ou degradação de um serviço'],
        ['Requisição', 'Pedido padrão de serviço'],
        ['Problema', 'Causa raiz de incidentes repetidos'],
        ['Mudança', 'Alteração planejada e aprovada'],
      ],
      'Tipos de chamado.',
    ),
    completar(
      'Complete a sigla do acordo de prazos com o cliente.',
      '___ = acordo de nível de serviço',
      [{ aceitas: ['SLA'], feedback: 'SLA é o acordo de nível de serviço.' }],
      'Três letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique a diferença entre incidente e problema.',
    modelo:
      'O incidente é uma interrupção ou degradação que precisa ser restaurada rapidamente. O problema é a causa raiz por trás de incidentes que se repetem e é investigado para eliminar a origem, e não só o sintoma.',
    rubrica: ['Definiu incidente', 'Definiu problema', 'Citou causa raiz ou repetição'],
  },
  resumo: [
    'Incidente: algo falhou.',
    'Requisição: pedido padrão.',
    'Problema: causa raiz.',
    'Mudança: alteração planejada.',
  ],
  cards: [
    ['Falha?', 'Incidente.'],
    ['Pedido padrão?', 'Requisição.'],
    ['Causa raiz?', 'Problema.'],
    ['Prazo com o cliente?', 'SLA.'],
  ],
  conexoes: {
    disciplinas: [
      'Engenharia de Software: gestão de serviços.',
      'Servidores: operação e continuidade.',
      'Redes: incidentes de conectividade.',
    ],
    profissional: 'Entender o ciclo do chamado é a base para atender bem e escalar certo.',
  },
});
