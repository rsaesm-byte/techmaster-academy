import { associar, completar, mc, montar, ordenar, prever } from '../fundamentos/montar';

export const sd03 = montar({
  id: 'suporte.m01.a03',
  titulo: 'O método de diagnóstico: do sintoma à causa',
  objetivo:
    'Aplicar um roteiro de diagnóstico: entender, reproduzir, isolar, testar hipóteses, corrigir e documentar.',
  pre: ['suporte.m01.a02'],
  min: 30,
  diag: mc(
    'Qual é o primeiro passo ao diagnosticar um problema?',
    'Entender o sintoma exato e o que mudou antes de mexer',
    [
      [
        'Reiniciar o computador do usuário para ver se melhora',
        'Reiniciar sem entender pode apagar evidências.',
      ],
      ['Reinstalar o programa que apresentou o erro', 'É uma ação drástica sem diagnóstico.'],
    ],
    'Sem entendimento, a correção vira tentativa e erro.',
    0,
  ),
  simples: {
    titulo: 'Pensar como investigador',
    texto:
      'Diagnosticar é **reduzir o espaço de possibilidades** até encontrar a causa.\n\n**Roteiro:**\n1. **Entender:** o que acontece, o que o usuário esperava, a mensagem de erro exata.\n2. **Quando e onde:** desde quando, só nele ou em outros, só em um local, só em um sistema.\n3. **O que mudou:** atualização, senha, troca de equipamento, novo software, política nova.\n4. **Reproduzir:** acompanhe o erro ou peça print.\n5. **Isolar:** troque uma variável por vez (outro usuário, outra rede, outro PC).\n6. **Hipóteses:** liste as causas mais prováveis e teste a mais simples primeiro.\n7. **Corrigir e validar:** confirme com o usuário.\n8. **Documentar:** causa, solução e como evitar.\n\n**Técnicas úteis:**\n- **Dividir para conquistar:** o problema está no PC, na rede ou no servidor?\n- **Comparar com um caso que funciona.**\n- **Seguir o caminho:** usuário → dispositivo → rede → servidor → aplicação.\n- **Mudar uma coisa de cada vez.**',
    essencial:
      'Entenda, isole, teste hipóteses simples primeiro, corrija e documente: uma variável por vez.',
    guiado:
      'Quando travar:\n1. Volte ao que mudou.\n2. Compare com quem funciona.\n3. Divida o caminho ao meio.\n4. Anote cada teste.',
    tecnico:
      '**Navalha de Occam:** a causa mais simples costuma ser a certa (cabo, senha, serviço parado). **Mudar várias coisas ao mesmo tempo** impede saber o que resolveu. Colete **logs** antes de reiniciar serviços: reiniciar pode apagar a evidência. Conhecer o **estado normal** (baseline) de cada sistema ajuda a perceber o que está fora do padrão.',
  },
  analogia: {
    titulo: 'Mecânico experiente',
    texto:
      'O mecânico pergunta quando o barulho começou, se houve pancada, e testa uma peça por vez, sem trocar o motor inteiro por palpite.',
    limites: 'O carro não responde perguntas; o usuário responde, mas nem sempre com precisão.',
  },
  demo: {
    titulo: 'Dividir o caminho',
    instrucoes: 'Simula a divisão do caminho entre usuário, rede e servidor.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function onde(pcOk, redeOk, servidorOk) {\n  if (!pcOk) return "Dispositivo";\n  if (!redeOk) return "Rede";\n  if (!servidorOk) return "Servidor";\n  return "Aplicação ou conta";\n}\nconsole.log(onde(true, true, false), onde(true, false, true), onde(true, true, true));',
    },
  },
  tecnica: {
    titulo: 'Perguntas-chave',
    texto:
      '- Qual é a mensagem de erro exata?\n- Desde quando e o que mudou?\n- Acontece só com você?\n- Já funcionou antes?',
  },
  diagrama: {
    titulo: 'Roteiro de diagnóstico',
    nos: [
      { forma: 'inicio', texto: 'Entender o sintoma' },
      { forma: 'passo', texto: 'Isolar a variável' },
      { forma: 'decisao', texto: 'A hipótese se confirmou?' },
      { forma: 'fim', texto: 'Corrigir, validar e documentar' },
    ],
    descricao: 'Teste uma hipótese por vez.',
  },
  exemplo: {
    titulo: 'Anotações de um diagnóstico',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Sintoma: não conecta ao ERP desde 8h\nMudou: senha trocada ontem\nTeste 1: outro PC, mesma conta → falha\nTeste 2: mesmo PC, outra conta → funciona\nConclusão: problema na conta do usuário',
    },
    comentarios: [
      { linha: 3, texto: 'Teste que descarta o dispositivo.' },
      { linha: 4, texto: 'Teste que isola a conta.' },
    ],
  },
  guiado: [
    prever(
      'Se outro usuário no mesmo PC funciona, onde está o problema?',
      'Conta A falha no PC 1; conta B funciona no PC 1.',
      ['na conta', 'conta do usuário', 'conta'],
      'O dispositivo funciona, então a conta ou o perfil é o suspeito.',
      [{ resposta: 'no pc', feedback: 'O PC funcionou com outra conta.' }],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que mudar uma variável por vez?',
      'Para saber exatamente o que resolveu ou piorou o problema',
      [
        [
          'Para gastar menos tempo no total de cada atendimento',
          'Pode até demorar mais, mas é confiável.',
        ],
        ['Para evitar que o usuário perceba a investigação', 'Não é essa a razão.'],
      ],
      'Sem isolamento, não há causa conhecida.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é baseline?',
      'Conhecer o estado normal de um sistema ajuda a achar o que está diferente.',
      ['estado normal', 'o estado normal do sistema', 'referência do que é normal'],
      'É a referência do funcionamento normal.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que coletar logs antes de reiniciar um serviço?',
      'Porque reiniciar pode apagar as evidências da causa',
      [
        ['Porque o serviço não inicia sem logs coletados antes', 'Não há essa dependência.'],
        ['Porque os logs aceleram o reinício do serviço', 'Não aceleram o reinício.'],
      ],
      'Evidência primeiro, ação depois.',
      1,
    ),
  ],
  desafio: ordenar(
    'Ordene o roteiro de diagnóstico.',
    [
      'Entender o sintoma e a mensagem de erro',
      'Descobrir desde quando e o que mudou',
      'Isolar variáveis e testar a hipótese mais simples',
      'Corrigir, validar com o usuário e documentar',
    ],
    'Do sintoma à documentação.',
  ),
  rec: [
    associar(
      'Associe a técnica ao objetivo.',
      [
        ['Dividir o caminho', 'Achar em qual camada está o problema'],
        ['Comparar com quem funciona', 'Achar o que difere'],
        ['Uma variável por vez', 'Saber o que resolveu'],
        ['Baseline', 'Reconhecer o que é anormal'],
      ],
      'Técnicas de diagnóstico.',
    ),
    completar(
      'Complete a pergunta essencial.',
      'O que ___ desde a última vez que funcionou?',
      [{ aceitas: ['mudou'], feedback: 'Mudanças recentes explicam muitos problemas.' }],
      'Cinco letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que investigar antes de agir resolve mais rápido a longo prazo.',
    modelo:
      'Entender o sintoma, o que mudou e isolar variáveis evita ações aleatórias que escondem a causa, geram novos problemas e apagam evidências. Com o diagnóstico, a correção é precisa e fica documentada para casos futuros.',
    rubrica: [
      'Citou entender e isolar',
      'Citou evidências ou riscos de agir às cegas',
      'Citou a documentação',
    ],
  },
  resumo: [
    'Entender, isolar, testar e documentar.',
    'Uma variável por vez.',
    'Teste a hipótese mais simples primeiro.',
    'Colete logs antes de reiniciar.',
  ],
  cards: [
    ['Primeiro passo?', 'Entender o sintoma.'],
    ['Como isolar?', 'Mudar uma variável.'],
    ['Evidência?', 'Logs.'],
    ['Estado normal?', 'Baseline.'],
  ],
  conexoes: {
    disciplinas: [
      'Lógica de Programação: depuração.',
      'Redes: diagnóstico por camadas.',
      'Servidores: análise de logs.',
    ],
    profissional: 'O mesmo método funciona para PC, rede, servidor e aplicação.',
  },
});
