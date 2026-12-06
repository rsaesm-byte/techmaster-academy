import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd02 = montar({
  id: 'suporte.m01.a02',
  titulo: 'Triagem e priorização: mandar o chamado para o lugar certo',
  objetivo:
    'Classificar chamados, calcular a prioridade por impacto e urgência e direcionar para a fila correta, evitando chamados mal encaminhados.',
  pre: ['suporte.m01.a01'],
  min: 30,
  diag: mc(
    'O que determina a prioridade de um chamado?',
    'A combinação de impacto e urgência',
    [
      ['A ordem de chegada na fila de atendimento', 'Ordem de chegada não mede a gravidade.'],
      ['O cargo da pessoa que abriu o chamado', 'O cargo não define a gravidade.'],
    ],
    'Impacto e urgência formam a matriz de prioridade.',
    0,
  ),
  simples: {
    titulo: 'Chegar na fila certa',
    texto:
      'Um chamado mal direcionado perde tempo: volta, gera retrabalho e estoura o SLA. A **triagem** evita isso.\n\n**Passo a passo:**\n1. **Entender:** o que parou, para quem e desde quando.\n2. **Classificar:** incidente ou requisição; categoria e sistema afetado.\n3. **Priorizar:** impacto × urgência.\n4. **Direcionar:** a fila que tem a ferramenta e a permissão para resolver.\n\n**Impacto:** quantas pessoas ou processos são afetados (uma pessoa, um setor, a empresa).\n**Urgência:** quão rápido precisa voltar (há prazo, há contorno?).\n\n| | Urgência alta | Média | Baixa |\n|---|---|---|---|\n| **Impacto alto** | P1 | P2 | P3 |\n| **Impacto médio** | P2 | P3 | P4 |\n| **Impacto baixo** | P3 | P4 | P4 |\n\n**Mapa de direcionamento (exemplo):**\n- Senha, bloqueio, grupo: **Acesso/Identidade**.\n- Computador, Office, impressora local: **Suporte N1/N2**.\n- Sem rede em um andar, switch, Wi-Fi: **Redes**.\n- ERP/SRP/GCA com erro de tela: **Time do sistema**; sem login: **Acesso**.\n- Servidor, VDI, Citrix fora: **Infraestrutura**.\n- Suspeita de phishing ou invasão: **Segurança**.',
    essencial:
      'Classifique, priorize por impacto e urgência e envie à fila que tem o acesso para resolver.',
    guiado:
      'Antes de encaminhar:\n1. Teste o básico no seu nível.\n2. Veja quantos usuários são afetados.\n3. Anexe o que já testou.\n4. Escolha a fila pelo sintoma.',
    tecnico:
      'A triagem melhora com **perguntas fixas** (formulários por categoria) e **regras de roteamento** na ferramenta. Registre o **contorno** (workaround) quando existir: ele reduz a urgência. Chamados com **muitos usuários** devem virar um **incidente maior** ligado aos demais. Reclassificar um chamado deve ser exceção: registre o motivo para melhorar o formulário.',
  },
  analogia: {
    titulo: 'Recepção de hospital',
    texto:
      'A triagem classifica a gravidade: dor no peito vai direto ao cardiologista, e um corte leve vai ao ambulatório. Mandar para o lugar errado faz o paciente esperar duas vezes.',
    limites:
      'No hospital há um protocolo oficial; na TI, o seu mapa de filas precisa ser mantido e atualizado.',
  },
  demo: {
    titulo: 'Prioridade',
    instrucoes: 'Calcula a prioridade pela matriz (1 = alto, 3 = baixo).',
    simulacao: {
      tipo: 'js',
      codigo:
        'function prioridade(impacto, urgencia) {\n  const soma = impacto + urgencia;\n  if (soma === 2) return "P1";\n  if (soma === 3) return "P2";\n  if (soma === 4) return "P3";\n  return "P4";\n}\nconsole.log(prioridade(1, 1), prioridade(1, 3), prioridade(2, 2), prioridade(3, 3));',
    },
  },
  tecnica: {
    titulo: 'Perguntas de triagem',
    texto:
      '- Quem é afetado e quantos?\n- O que parou e desde quando?\n- Existe contorno?\n- O que mudou recentemente?',
  },
  diagrama: {
    titulo: 'Decisão de roteamento',
    nos: [
      { forma: 'inicio', texto: 'Ler o chamado' },
      { forma: 'decisao', texto: 'É acesso, rede, sistema ou equipamento?' },
      { forma: 'passo', texto: 'Calcular a prioridade' },
      { forma: 'fim', texto: 'Enviar à fila com o que já foi testado' },
    ],
    descricao: 'Direcione com evidências.',
  },
  exemplo: {
    titulo: 'Chamado bem encaminhado',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Fila: Redes\nPrioridade: P2\nResumo: 12 usuários do 3º andar sem rede desde 9h\nTestes: cabo OK, IP 169.254.x.x, switch SW-3A com luz âmbar\nUsuários: 12',
    },
    comentarios: [
      { linha: 1, texto: 'A fila segue o sintoma.' },
      { linha: 2, texto: 'Muitos usuários elevam a prioridade.' },
      { linha: 4, texto: 'Testes evitam que a fila refaça o básico.' },
    ],
  },
  guiado: [
    prever(
      'Qual a fila adequada para "ERP pede senha e diz usuário inexistente"?',
      'Chamado: não consigo entrar no ERP, aparece usuário inexistente',
      ['acesso', 'identidade', 'acesso/identidade'],
      'O erro é de acesso, e não de tela do sistema.',
      [{ resposta: 'time do sistema', feedback: 'Sem login, o ponto é a conta de acesso.' }],
      [],
      'pseudocodigo',
    ),
    mc(
      'O que fazer ao receber 20 chamados iguais em 10 minutos?',
      'Ligar todos a um incidente maior e priorizar pelo impacto',
      [
        ['Resolver um de cada vez, na ordem de chegada', 'Ignora o impacto coletivo.'],
        [
          'Fechar os repetidos sem avisar aos demais usuários',
          'Os usuários precisam ser informados.',
        ],
      ],
      'Um incidente maior concentra a investigação.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual a prioridade com impacto alto e urgência baixa?',
      'Impacto alto e urgência baixa',
      ['P3'],
      'A matriz dá P3.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Qual informação mais ajuda a fila seguinte a resolver mais rápido?',
      'O que já foi testado e o resultado de cada teste',
      [
        ['Uma descrição curta dizendo apenas que não funciona', 'Não ajuda a diagnosticar.'],
        ['O nome do técnico que abriu o chamado originalmente', 'Não guia o diagnóstico.'],
      ],
      'Evita repetir testes.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva prioridade(impacto, urgencia), com 1 = alto e 3 = baixo: soma 2 devolve "P1", soma 3 "P2", soma 4 "P3" e soma 5 ou 6 "P4".',
    'function prioridade(impacto, urgencia) {\n  // seu código aqui\n}',
    'function prioridade(impacto, urgencia) {\n  const soma = impacto + urgencia;\n  if (soma === 2) return "P1";\n  if (soma === 3) return "P2";\n  if (soma === 4) return "P3";\n  return "P4";\n}',
    'prioridade',
    [
      { argumentos: [1, 1], esperado: 'P1' },
      { argumentos: [1, 2], esperado: 'P2' },
      { argumentos: [2, 2], esperado: 'P3' },
      { argumentos: [3, 3], esperado: 'P4' },
      { argumentos: [1, 3], esperado: 'P3' },
    ],
    ['Some impacto e urgência.', 'Compare a soma com 2, 3 e 4.'],
    'A matriz vira uma regra simples e consistente.',
  ),
  rec: [
    associar(
      'Associe o sintoma à fila.',
      [
        ['Bloqueio de senha', 'Acesso e identidade'],
        ['Sem rede no andar', 'Redes'],
        ['Citrix fora para todos', 'Infraestrutura'],
        ['E-mail suspeito', 'Segurança'],
      ],
      'Roteamento de chamados.',
    ),
    completar(
      'Complete o critério da prioridade.',
      'Prioridade = impacto x ___',
      [{ aceitas: ['urgência', 'urgencia'], feedback: 'Impacto e urgência.' }],
      'Quão rápido precisa voltar.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique como a triagem evita que um chamado seja mal direcionado.',
    modelo:
      'A triagem entende o sintoma, classifica o tipo e a categoria, calcula a prioridade por impacto e urgência e envia o chamado à fila que tem acesso para resolver, anexando o que já foi testado, o que evita idas e vindas.',
    rubrica: [
      'Citou a classificação',
      'Citou impacto e urgência',
      'Citou a fila certa e as evidências',
    ],
  },
  resumo: [
    'Triagem: entender, classificar, priorizar e direcionar.',
    'Prioridade = impacto x urgência.',
    'Muitos chamados iguais viram um incidente maior.',
    'Anexe sempre o que já testou.',
  ],
  cards: [
    ['Prioridade?', 'Impacto e urgência.'],
    ['Sem login no ERP?', 'Fila de Acesso.'],
    ['Vários iguais?', 'Incidente maior.'],
    ['O que anexar?', 'Os testes feitos.'],
  ],
  conexoes: {
    disciplinas: [
      'Redes: quando o problema é de infraestrutura.',
      'Segurança: quando escalar ao time de segurança.',
      'Servidores: filas de infraestrutura.',
    ],
    profissional: 'Triagem correta reduz retrabalho e protege o SLA.',
  },
});
