import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv19 = montar({
  id: 'servcorp.m04.a04',
  titulo: 'Resposta a incidentes de segurança',
  objetivo:
    'Seguir o ciclo de resposta a incidentes em cenários de ransomware, conta comprometida e phishing.',
  pre: ['servcorp.m04.a03'],
  min: 30,
  diag: mc(
    'Qual a primeira prioridade diante de um suspeito de ransomware em um PC?',
    'Conter: desconectar da rede e acionar o time de segurança',
    [
      ['Reiniciar o computador várias vezes', 'Pode agravar.'],
      ['Pagar o resgate imediatamente', 'Decisão de governança.'],
    ],
    'Contenção primeiro.',
    0,
  ),
  simples: {
    titulo: 'Quando o pior acontece',
    texto:
      '**Ciclo de resposta (NIST):** **Preparação → Detecção e análise → Contenção, erradicação e recuperação → Pós-incidente.**\n\n**Cenário 1: ransomware**\n- Sinais: arquivos renomeados/criptografados, nota de resgate.\n- Ação: **isolar da rede** (cabo/Wi-Fi), **não desligar** sem orientação (memória pode ter evidências), avisar o SOC.\n- Recuperação: **restaurar de backup** íntegro, após erradicar; trocar credenciais.\n\n**Cenário 2: conta comprometida**\n- Sinais: logons estranhos, regras de e-mail criadas, MFA inesperado.\n- Ação: **resetar senha**, **revogar sessões/tokens**, revisar **MFA e regras de caixa**, verificar acessos.\n\n**Cenário 3: phishing**\n- Remover a mensagem de todas as caixas, bloquear o remetente/URL, resetar quem clicou/digitou senha.\n\n**Papéis:** comandante do incidente, equipe técnica, comunicação, jurídico/DPO (**LGPD**: notificação em caso de dados pessoais).\n\n**Evidências:** preserve logs, imagens, horários, cadeia de custódia.\n\n**Comunicação:** controlada e verdadeira; evite especulação.\n\n**Pós-incidente:** lições, correção de controles, treinamento.',
    essencial:
      'Contenha, preserve evidências, erradique, recupere e aprenda; acione SOC e jurídico quando houver dados pessoais.',
    guiado: 'Suspeita de ataque:\n1. Isolar.\n2. Preservar.\n3. Escalar.\n4. Registrar.',
    tecnico:
      '**Backups imutáveis** garantem recuperação. **Segmentação** limita o alcance. **Playbooks** ensaiados reduzem o tempo de resposta. **Contas privilegiadas** são prioridade de reset. **Notificação à ANPD** segue a LGPD quando há risco relevante. **Exercícios de mesa** treinam a equipe.',
  },
  analogia: {
    titulo: 'Simulado de incêndio',
    texto:
      'Todos sabem para onde ir, quem aciona o alarme e quem fecha as portas. Ensaiar evita improviso sob pressão.',
    limites:
      'O simulado é calmo; o incidente real é estressante, por isso o procedimento deve ser claro.',
  },
  demo: {
    titulo: 'Primeira ação',
    instrucoes: 'Escolhe a primeira ação conforme o tipo de incidente.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function primeira(tipo) {\n  const m = { ransomware: "Isolar da rede", "conta-comprometida": "Resetar senha e revogar sessões", phishing: "Remover mensagem e bloquear remetente" };\n  return m[tipo] || "Escalar ao SOC";\n}\nconsole.log(primeira("ransomware"), primeira("phishing"), primeira("x"));',
    },
  },
  tecnica: {
    titulo: 'Fases',
    texto:
      '- Preparação.\n- Detecção e análise.\n- Contenção, erradicação e recuperação.\n- Pós-incidente.',
  },
  diagrama: {
    titulo: 'Ransomware',
    nos: [
      { forma: 'inicio', texto: 'Arquivos criptografados em um PC' },
      { forma: 'passo', texto: 'Isolar da rede e avisar o SOC' },
      { forma: 'passo', texto: 'Preservar evidências' },
      { forma: 'fim', texto: 'Erradicar, restaurar de backup e revisar' },
    ],
    descricao: 'Não desligue sem orientação.',
  },
  exemplo: {
    titulo: 'Registro inicial',
    codigo: {
      linguagem: 'pseudocodigo',
      fonte:
        'Incidente: suspeita de ransomware\nMáquina: NB-FIN-0231\nHorário: 09:12\nAção: cabo desconectado, Wi-Fi desligado\nEscalado: SOC às 09:15',
    },
    comentarios: [
      { linha: 2, texto: 'Equipamento.' },
      { linha: 4, texto: 'Contenção realizada.' },
      { linha: 5, texto: 'Escalonamento registrado.' },
    ],
  },
  guiado: [
    prever(
      'Qual a primeira ação diante de ransomware?',
      'Primeira ação',
      ['isolar da rede', 'desconectar da rede', 'isolar'],
      'Conter para evitar propagação.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Por que backups imutáveis ajudam em ransomware?',
      'Porque não podem ser criptografados ou apagados pelo atacante',
      [
        ['Porque são mais baratos', 'Não é isso.'],
        ['Porque dispensam testes', 'Não é isso.'],
      ],
      'Permitem a recuperação.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que fazer com as sessões de uma conta comprometida?',
      'Sessões',
      ['revogar', 'revogar sessões', 'revogar tokens'],
      'Revogar sessões e tokens.',
      [],
      [],
      'pseudocodigo',
    ),
    mc(
      'Quando a LGPD exige atenção em um incidente?',
      'Quando há dados pessoais envolvidos, com possível notificação',
      [
        ['Apenas em incidentes de impressora', 'Não é isso.'],
        ['Nunca', 'Pode exigir.'],
      ],
      'Envolva o DPO e o jurídico.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva primeira(tipo): "ransomware" devolva "Isolar", "conta-comprometida" "Resetar", "phishing" "Remover"; outro tipo devolva "Escalar".',
    'function primeira(tipo) {\n  // seu código aqui\n}',
    'function primeira(tipo) {\n  const m = { ransomware: "Isolar", "conta-comprometida": "Resetar", phishing: "Remover" };\n  return m[tipo] || "Escalar";\n}',
    'primeira',
    [
      { argumentos: ['ransomware'], esperado: 'Isolar' },
      { argumentos: ['phishing'], esperado: 'Remover' },
      { argumentos: ['conta-comprometida'], esperado: 'Resetar' },
      { argumentos: ['x'], esperado: 'Escalar' },
    ],
    ['Use um objeto.', 'Valor padrão com ||.'],
    'Playbooks começam por ações simples e claras.',
  ),
  rec: [
    associar(
      'Associe o cenário à ação.',
      [
        ['Ransomware', 'Isolar da rede'],
        ['Conta comprometida', 'Resetar e revogar sessões'],
        ['Phishing', 'Remover a mensagem e bloquear'],
        ['Dados pessoais', 'Envolver DPO e jurídico'],
      ],
      'Resposta a incidentes.',
    ),
    completar(
      'Complete a sigla da lei de proteção de dados.',
      'A ___ exige cuidado com dados pessoais',
      [{ aceitas: ['LGPD'], feedback: 'LGPD.' }],
      'Quatro letras.',
      'pseudocodigo',
    ),
  ],
  explique: {
    enunciado: 'Explique por que preservar evidências é importante na resposta a incidentes.',
    modelo:
      'Porque as evidências permitem entender a origem e o alcance do ataque, apoiar a erradicação, a recuperação e eventuais ações legais, e evitam perder informações em reinícios ou limpezas precipitadas.',
    rubrica: [
      'Citou entender a origem e o alcance',
      'Citou erradicação ou ação legal',
      'Citou evitar perder informações',
    ],
  },
  resumo: [
    'Ciclo: preparar, detectar, conter, recuperar, aprender.',
    'Isolar e preservar.',
    'Backups imutáveis.',
    'LGPD e jurídico.',
  ],
  cards: [
    ['Ransomware?', 'Isolar.'],
    ['Conta?', 'Reset e revogar.'],
    ['Phishing?', 'Remover e bloquear.'],
    ['Dados pessoais?', 'DPO.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: resposta a incidentes.',
      'Governança: LGPD.',
      'Operações: continuidade.',
    ],
    profissional: 'Preparo e calma salvam o dia.',
  },
  extra: {
    contexto:
      'Quando uma conta é roubada, um malware aparece ou dados vazam, **minutos importam**. Um roteiro de resposta evita o pânico, protege evidências e reduz o dano. Mesmo que a investigação seja da equipe de segurança, o suporte é muitas vezes **o primeiro a perceber** e precisa agir certo.',
    fundamentos:
      '**Fases da resposta (modelo NIST)**\n\n1. **Preparação:** processos, contatos, ferramentas, treinamento.\n2. **Detecção e análise:** confirmar se é incidente, classificar gravidade e escopo.\n3. **Contenção:** impedir que se espalhe (isolar equipamento, bloquear conta, desabilitar acesso).\n4. **Erradicação:** remover a causa (malware, vulnerabilidade, conta comprometida).\n5. **Recuperação:** restaurar serviços com segurança e monitorar.\n6. **Lições aprendidas:** o que melhorar.\n\n**O que o suporte faz no início**\n- **Não desligue** o equipamento sem orientação (pode apagar evidências na memória); **isole da rede** (tire o cabo/desligue o Wi-Fi) se instruído.\n- **Preserve:** anote horário, tela, mensagens, o que foi clicado.\n- **Comunique rapidamente** a segurança pelo canal oficial.\n- **Não apague** e-mails, arquivos ou logs suspeitos.\n- **Registre tudo** em linha do tempo.\n\n**Cadeia de custódia:** evidências com data, local e quem manuseou.\n\n**Comunicação:** poucas pessoas, informações precisas, sem especular em canais abertos. Incidentes com **dados pessoais** podem exigir notificação à autoridade e aos titulares (LGPD).',
    casos:
      '**Caso 1 — usuário abriu anexo suspeito.**\nVocê isola o notebook da rede, orienta a não desligar, anota o horário e aciona a segurança. A equipe analisa com o EDR e decide a erradicação.\n\n**Caso 2 — conta administrativa comprometida.**\nA prioridade é **conter**: desabilitar a conta, revogar sessões, trocar credenciais relacionadas e revisar o que foi acessado nesse período.\n\n**Caso 3 — pós-incidente.**\nA linha do tempo mostra que o alerta de EDR ficou 4 horas sem resposta. A melhoria é definir escala e prazo de resposta por gravidade.',
  },
});
