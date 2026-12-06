import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd19 = montar({
  id: 'suporte.m04.a04',
  titulo: 'Segurança no atendimento: phishing, identidade e LGPD',
  objetivo:
    'Reconhecer phishing e engenharia social, validar identidade, aplicar privilégio mínimo e escalar incidentes de segurança.',
  pre: ['suporte.m04.a03'],
  min: 30,
  diag: mc(
    'O que deve ser feito ao receber um chamado de usuário que clicou em um link suspeito?',
    'Isolar o equipamento se orientado, reunir evidências e escalar ao time de segurança',
    [
      ['Apagar o e-mail e fechar o chamado imediatamente', 'Perde evidências e não trata o risco.'],
      ['Pedir ao usuário que reenvie o e-mail a todos', 'Espalha o risco.'],
    ],
    'Registre e escale ao SOC.',
    0,
  ),
  simples: {
    titulo: 'Você é a linha de frente',
    texto:
      'O service desk é alvo de **engenharia social**: atacantes fingem ser executivos ou usuários para obter senhas e acessos.\n\n**Boas práticas:**\n- **Validar identidade** antes de resetar senha, liberar acesso ou mexer em MFA (perguntas definidas, retorno no ramal oficial, aprovação do gestor).\n- **Nunca** pedir ou receber senha.\n- **Privilégio mínimo:** só o necessário, pelo tempo necessário.\n- **Registrar** tudo.\n\n**Phishing:** remetente estranho, urgência, link ou anexo inesperado, erro de domínio (empresa.co vs empresa.com).\n\n**Se o usuário clicou ou informou a senha:**\n1. Mantenha a calma e **não culpe**.\n2. Oriente a **trocar a senha** (de outro dispositivo) e revogar sessões se possível.\n3. **Isole** o equipamento se a política mandar.\n4. **Reúna evidências** (e-mail original, horário, link).\n5. **Escale** ao time de segurança (SOC).\n\n**LGPD:** trate dados pessoais com necessidade e finalidade; acesso remoto e logs têm regras.\n\n**Sinais de alerta:** muitos bloqueios, logons em horários estranhos, arquivos criptografados, solicitações incomuns de acesso.',
    essencial:
      'Valide a identidade, aplique privilégio mínimo, preserve evidências e escale ao time de segurança.',
    guiado:
      'Suspeita de incidente:\n1. Preserve evidências.\n2. Isole se a política mandar.\n3. Escale ao SOC.\n4. Registre tudo.',
    tecnico:
      '**Redefinição de MFA** é alvo comum de ataque: exija validação forte. **Relatório de phishing** pelo botão do cliente de e-mail ajuda o SOC. **Ransomware**: desconecte da rede, não desligue sem orientação, avise o SOC. **Contas privilegiadas** devem ter MFA e monitoramento. **Cultura sem culpa** incentiva o relato rápido. **Treinamentos** reduzem cliques.',
  },
  analogia: {
    titulo: 'Segurança do prédio',
    texto:
      'O porteiro confere o crachá antes de abrir. Quem diz ser diretor e pede a chave sem crachá deve ser parado, mesmo com pressa.',
    limites:
      'O porteiro vê o rosto; no telefone, só a voz, então é preciso um segundo meio de validação.',
  },
  demo: {
    titulo: 'Validar antes de resetar',
    instrucoes: 'Só libera se a validação passou.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function pode(v) {\n  return v.identidade && v.aprovacao;\n}\nconsole.log(pode({ identidade: true, aprovacao: true }), pode({ identidade: true, aprovacao: false }));',
    },
  },
  tecnica: {
    titulo: 'Sinais de phishing',
    texto:
      '- Urgência e pressão.\n- Domínio parecido.\n- Anexo ou link inesperado.\n- Pedido de senha.',
  },
  diagrama: {
    titulo: 'Usuário clicou em link suspeito',
    nos: [
      { forma: 'inicio', texto: 'Usuário relata clique suspeito' },
      { forma: 'passo', texto: 'Orientar troca de senha e coletar evidências' },
      { forma: 'decisao', texto: 'Há sinal de comprometimento?' },
      { forma: 'fim', texto: 'Escalar ao SOC e registrar' },
    ],
    descricao: 'Sem culpar o usuário.',
  },
  exemplo: {
    titulo: 'Relato de phishing',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Assunto: Atualização urgente de senha\nRemetente: suporte@empresa-ti.co\nAção: clicou no link, não informou a senha\nHorário: 09:12',
    },
    comentarios: [
      { linha: 2, texto: 'Domínio diferente do oficial.' },
      { linha: 3, texto: 'Informação importante para o SOC.' },
      { linha: 4, texto: 'Horário para correlação nos logs.' },
    ],
  },
  guiado: [
    prever(
      'O que fazer se alguém ligar pedindo reset urgente de senha de diretor?',
      'Pedido urgente por telefone',
      ['validar a identidade', 'validar identidade', 'confirmar a identidade', 'validar'],
      'Urgência é tática de engenharia social.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que não culpar o usuário que clicou?',
      'Para que ele relate rápido e a TI contenha o incidente antes',
      [
        ['Porque cliques em links nunca são perigosos', 'Podem ser perigosos.'],
        ['Porque o chamado seria fechado de qualquer forma', 'Não é essa razão.'],
      ],
      'Cultura sem culpa acelera a resposta.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que significa privilégio mínimo?',
      'Dar só o acesso...',
      ['necessário', 'o necessário', 'apenas o necessário'],
      'Reduz o impacto de erros e ataques.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que fazer ao suspeitar de ransomware em um computador?',
      'Desconectar da rede, preservar o estado e acionar o time de segurança',
      [
        ['Reiniciar várias vezes até o problema desaparecer', 'Pode agravar.'],
        ['Pagar o resgate imediatamente sem consultar ninguém', 'Decisão exige governança.'],
      ],
      'Contenção e escalonamento.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva pode(v): devolva true somente se v.identidade e v.aprovacao forem verdadeiros.',
    'function pode(v) {\n  // seu código aqui\n}',
    'function pode(v) {\n  return Boolean(v.identidade && v.aprovacao);\n}',
    'pode',
    [
      { argumentos: [{ identidade: true, aprovacao: true }], esperado: true },
      { argumentos: [{ identidade: true, aprovacao: false }], esperado: false },
      { argumentos: [{}], esperado: false },
    ],
    ['Combine as duas condições.', 'Use Boolean para um resultado limpo.'],
    'Duas validações reduzem o risco de fraude.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Engenharia social', 'Manipular pessoas para obter acesso'],
        ['Phishing', 'Mensagem enganosa'],
        ['SOC', 'Time de monitoramento de segurança'],
        ['Privilégio mínimo', 'Só o acesso necessário'],
      ],
      'Segurança.',
    ),
    completar(
      'Complete a lei de proteção de dados.',
      'A ___ regula o tratamento de dados pessoais',
      [{ aceitas: ['LGPD'], feedback: 'Lei Geral de Proteção de Dados.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como proteger a empresa ao atender pedidos de reset de senha.',
    modelo:
      'Validando a identidade por um meio confiável, exigindo aprovação quando necessário, nunca pedindo senha, registrando tudo e desconfiando de urgência, que é tática de engenharia social.',
    rubrica: [
      'Citou validação de identidade',
      'Citou aprovação ou registro',
      'Citou urgência ou engenharia social',
    ],
  },
  resumo: [
    'Valide identidade e aprove.',
    'Urgência é sinal de alerta.',
    'Preserve evidências e escale.',
    'Cultura sem culpa.',
  ],
  cards: [
    ['Phishing?', 'Mensagem enganosa.'],
    ['Quem monitora?', 'SOC.'],
    ['Privilégio mínimo?', 'Só o necessário.'],
    ['Ransomware?', 'Desconecte e escale.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: engenharia social e LGPD.',
      'Redes: isolamento de máquinas.',
      'Servidores: contas privilegiadas.',
    ],
    profissional: 'O service desk é a primeira linha de defesa da empresa.',
  },
  extra: {
    contexto:
      'Boa parte dos incidentes de segurança começa no atendimento: um e-mail de phishing, uma ligação pedindo "só uma senha", um pedido de acesso que não deveria ser feito. O técnico de suporte é parte da defesa. Além disso, a LGPD obriga a proteger dados pessoais que você vê todos os dias (e-mails, arquivos, telas).',
    fundamentos:
      '**Phishing e engenharia social**\n\n- **Sinais de phishing:** urgência ("sua conta será bloqueada"), remetente parecido mas diferente, link que não leva ao domínio oficial, anexos inesperados, erros de português estranhos.\n- **O que fazer:** não clique, **reporte** pelo canal da empresa, apague conforme o procedimento. Se clicou ou digitou senha, trate como incidente: troque a senha e acione a segurança **imediatamente**.\n- **Engenharia social:** o golpista usa o seu desejo de ajudar. Defesa: **validar identidade** antes de qualquer reset, mesmo com pressão.\n\n**Princípios do atendimento seguro**\n1. **Mínimo necessário:** acesse e peça só o que o chamado exige.\n2. **Nunca peça nem registre senhas** no chamado.\n3. **Consentimento** para acesso remoto.\n4. **Registro:** tudo que for feito fica no chamado.\n\n**LGPD no dia a dia:** dado pessoal é qualquer informação que identifica uma pessoa. Se você vê um arquivo com CPF ou saúde durante um atendimento, **não copie, não comente e não envie** fora do necessário. Incidente com dados pessoais deve ser comunicado ao time responsável (encarregado/DPO).',
    casos:
      '**Caso 1 — e-mail "da diretoria" pedindo transferência.**\nO remetente tem o nome certo, mas o endereço é de um domínio externo. O usuário perguntou antes de responder. Você orienta a reportar e não responder. A segurança bloqueia o remetente.\n\n**Caso 2 — usuário clicou em um link.**\nEle conta que digitou a senha numa página suspeita. Ação: **trocar a senha agora**, revogar sessões, acionar a segurança e registrar. Quanto mais cedo, menor o dano.\n\n**Caso 3 — reset "urgente" por telefone.**\nO contato diz estar viajando e sem acesso ao e-mail. O procedimento exige validação por outro meio (gestor/ramal oficial). Não se abre exceção por pressa.',
  },
});
