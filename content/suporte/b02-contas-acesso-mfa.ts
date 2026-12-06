import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd07 = montar({
  id: 'suporte.m02.a02',
  titulo: 'Contas, bloqueios, senhas e MFA: "não consigo logar"',
  objetivo:
    'Diagnosticar falhas de login com uma árvore de decisão e identificar causas de bloqueio, expiração e MFA.',
  pre: ['suporte.m02.a01'],
  min: 30,
  diag: mc(
    'Qual é a causa mais comum de bloqueio de conta em empresas?',
    'Senha antiga salva em algum dispositivo ou sessão tentando autenticar repetidamente',
    [
      ['Falha física do monitor do computador do usuário', 'Não tem relação com bloqueio.'],
      ['Excesso de arquivos na área de trabalho', 'Não causa bloqueio.'],
    ],
    'Credenciais antigas em celular, e-mail ou unidade mapeada geram falhas repetidas.',
    0,
  ),
  simples: {
    titulo: 'Por que não entra?',
    texto:
      '"Não consigo logar" tem várias causas. Separe o **onde**:\n\n**1. Em que tela falha?**\n- **No Windows:** conta, senha, domínio, rede ou VPN.\n- **Em um sistema (ERP, e-mail):** conta no sistema, perfil de acesso ou SSO.\n- **No MFA:** autenticador, aparelho trocado, relógio errado.\n\n**2. Causas comuns:**\n- **Senha expirada** ou trocada recentemente (dispositivos com a senha antiga).\n- **Conta bloqueada** por tentativas erradas.\n- **Conta desabilitada** (desligamento, afastamento, expiração).\n- **Horário de logon** ou estação restrita.\n- **Relógio do PC** muito diferente do servidor (Kerberos exige diferença pequena).\n- **Sem comunicação com o domínio** (primeiro logon fora da rede).\n\n**Eventos úteis:** 4625 (falha de logon), 4740 (conta bloqueada, indica a origem), 4624 (sucesso).\n\n**MFA:** confirme o método, reconfigure após troca de aparelho e valide a identidade antes.',
    essencial:
      'Descubra em que tela falha e se a conta está bloqueada, desabilitada, expirada ou fora de sincronia.',
    guiado:
      'Árvore rápida:\n1. Conta bloqueada? Desbloqueie e ache a origem.\n2. Senha expirada? Oriente a troca.\n3. Conta desabilitada? Escale.\n4. Relógio e rede OK?',
    tecnico:
      '**Sempre procure a origem do bloqueio**: desbloquear sem tratar a causa faz a conta bloquear de novo. O evento **4740** informa a máquina de origem. **Reset de senha** exige validação de identidade e política (senha temporária, troca obrigatória). Contas **de serviço** têm outras regras. Em **SSO**, o problema pode estar no provedor de identidade, e não na conta local. **Nunca** compartilhe senhas.',
  },
  analogia: {
    titulo: 'Porteiro do prédio',
    texto:
      'O crachá pode estar vencido, bloqueado, desativado, ou o porteiro (servidor) não consegue conferir a lista. Cada caso tem uma solução diferente.',
    limites: 'O porteiro vê o crachá; no sistema, a conta pode estar boa e o problema ser a rede.',
  },
  demo: {
    titulo: 'Árvore de login',
    instrucoes: 'Decide o próximo passo pelo estado da conta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function proximo(c) {\n  if (c.desabilitada) return "Escalar: conta desabilitada";\n  if (c.bloqueada) return "Desbloquear e achar a origem";\n  if (c.expirada) return "Orientar troca de senha";\n  return "Verificar rede, relógio e sistema";\n}\nconsole.log(proximo({ bloqueada: true }), proximo({ expirada: true }), proximo({}));',
    },
  },
  tecnica: {
    titulo: 'Eventos de segurança',
    texto:
      '- 4625: falha de logon.\n- 4740: conta bloqueada.\n- 4624: logon com sucesso.\n- Origem do bloqueio: a máquina informada no 4740.',
  },
  diagrama: {
    titulo: 'Não consigo logar',
    nos: [
      { forma: 'inicio', texto: 'Falha de login' },
      { forma: 'decisao', texto: 'Conta bloqueada, expirada ou desabilitada?' },
      { forma: 'passo', texto: 'Tratar a causa e achar a origem' },
      { forma: 'fim', texto: 'Validar o login com o usuário' },
    ],
    descricao: 'Cheque o estado antes de resetar.',
  },
  exemplo: {
    titulo: 'Evento 4740',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Log Name: Security\nEvent ID: 4740\nA user account was locked out.\nAccount Name: ana.silva\nCaller Computer Name: NB-FIN-0231',
    },
    comentarios: [
      { linha: 2, texto: 'Evento de bloqueio de conta.' },
      { linha: 3, texto: 'Conta afetada.' },
      { linha: 4, texto: 'Máquina que originou as tentativas.' },
    ],
  },
  guiado: [
    prever(
      'O que o campo Caller Computer Name informa no evento 4740?',
      'Caller Computer Name: NB-FIN-0231',
      ['a origem do bloqueio', 'a máquina de origem', 'a máquina que causou o bloqueio'],
      'Indica de onde vieram as tentativas erradas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que o relógio do PC importa no logon do domínio?',
      'O Kerberos exige que o horário esteja próximo do servidor',
      [
        ['Porque o relógio define o tamanho da senha aceita', 'Não tem relação.'],
        [
          'Porque o logon só funciona em horário comercial',
          'Isso depende de política, não do relógio.',
        ],
      ],
      'Diferença grande de horário causa falha de autenticação.',
      0,
    ),
  ],
  indep: [
    prever(
      'Antes de redefinir a senha, o que é obrigatório?',
      'Redefinir a senha de um usuário exige...',
      ['validar a identidade', 'validação de identidade', 'confirmar a identidade'],
      'Evita engenharia social.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que desbloquear sem achar a origem é insuficiente?',
      'Porque a causa provavelmente fará a conta bloquear novamente',
      [
        ['Porque o desbloqueio dura apenas um minuto', 'Não há essa regra.'],
        ['Porque o desbloqueio exige reiniciar o servidor', 'Não exige.'],
      ],
      'Trate a causa, não só o sintoma.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva proximo(c): se c.desabilitada devolva "Escalar", se c.bloqueada "Desbloquear", se c.expirada "Trocar senha", senão "Verificar rede".',
    'function proximo(c) {\n  // seu código aqui\n}',
    'function proximo(c) {\n  if (c.desabilitada) return "Escalar";\n  if (c.bloqueada) return "Desbloquear";\n  if (c.expirada) return "Trocar senha";\n  return "Verificar rede";\n}',
    'proximo',
    [
      { argumentos: [{ desabilitada: true }], esperado: 'Escalar' },
      { argumentos: [{ bloqueada: true }], esperado: 'Desbloquear' },
      { argumentos: [{ expirada: true }], esperado: 'Trocar senha' },
      { argumentos: [{}], esperado: 'Verificar rede' },
    ],
    ['Verifique na ordem da árvore.', 'Retorne cedo em cada caso.'],
    'Uma árvore de decisão padroniza o atendimento.',
  ),
  rec: [
    associar(
      'Associe o evento ao significado.',
      [
        ['4625', 'Falha de logon'],
        ['4740', 'Conta bloqueada'],
        ['4624', 'Logon com sucesso'],
        ['MFA', 'Segundo fator de autenticação'],
      ],
      'Eventos e autenticação.',
    ),
    completar(
      'Complete o protocolo que exige relógio sincronizado.',
      'O ___ exige horário próximo ao do servidor',
      [{ aceitas: ['Kerberos'], feedback: 'Kerberos usa tickets com validade curta.' }],
      'Oito letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como investigar um bloqueio recorrente de conta.',
    modelo:
      'Verificar o evento 4740 para descobrir a máquina de origem, procurar credenciais antigas salvas em celular, e-mail, unidades mapeadas ou serviços, corrigir essa origem e só então desbloquear e validar com o usuário.',
    rubrica: [
      'Citou o evento 4740 ou a origem',
      'Citou credenciais antigas',
      'Citou validação final',
    ],
  },
  resumo: [
    'Descubra em que tela falha.',
    'Conta bloqueada, expirada ou desabilitada.',
    'Evento 4740 mostra a origem.',
    'Valide identidade antes de resetar.',
  ],
  cards: [
    ['Origem do bloqueio?', 'Evento 4740.'],
    ['Exige relógio?', 'Kerberos.'],
    ['Resetar senha?', 'Valide a identidade.'],
    ['Conta desabilitada?', 'Escale.'],
  ],
  conexoes: {
    disciplinas: [
      'Segurança: autenticação e MFA.',
      'Servidores: AD e Kerberos.',
      'Redes: conectividade ao domínio.',
    ],
    profissional: 'Boa parte dos chamados de acesso se resolve com esta árvore.',
  },
  extra: {
    contexto:
      '"Não consigo logar" é um dos chamados mais frequentes e mais urgentes: o usuário fica totalmente parado. A causa costuma ser simples (senha expirada, conta bloqueada, relógio errado, MFA no celular novo), mas só se resolve rápido se você sabe **qual** é.\n\nE tem o lado da segurança: reset de senha é o alvo favorito de golpistas. Aprender o fluxo correto protege o usuário e você.',
    fundamentos:
      '**Por que uma conta não loga (do mais comum ao menos)**\n\n1. **Senha errada ou expirada.** A política exige troca periódica; o Windows avisa antes, mas nem sempre o usuário vê.\n2. **Conta bloqueada.** Após N tentativas erradas, o AD bloqueia por um tempo. Costuma ser uma senha antiga salva em celular, e-mail ou unidade mapeada tentando logar sozinha.\n3. **Conta desabilitada ou expirada.** Desligamento, licença ou prazo vencido.\n4. **Horário ou estação de trabalho restritos** na conta.\n5. **Relógio do computador fora de hora** (diferença maior que 5 min quebra a autenticação Kerberos).\n6. **MFA:** código errado, celular trocado, aplicativo sem sincronia.\n\n**Fluxo seguro de reset de senha:** 1) **confirme a identidade** por canal definido pela empresa (matrícula, pergunta, retorno ao gestor); 2) redefina com senha temporária e marque "trocar no próximo logon"; 3) nunca fale a senha em canal inseguro; 4) registre o chamado.\n\n**Dica:** se a conta bloqueia de novo minutos depois, **algum dispositivo guarda a senha antiga**. Procure no celular (e-mail), Wi-Fi e credenciais salvas (`cmdkey /list`).',
    casos:
      '**Caso 1 — bloqueio recorrente.**\nCarlos desbloqueia a conta e em 10 minutos ela bloqueia de novo. Você descobre que o e-mail no celular dele ainda usa a senha antiga. Atualizando a senha no celular, o problema some. Desbloquear de novo sem investigar só repetiria o ciclo.\n\n**Caso 2 — "esqueci a senha" suspeito.**\nAlguém liga dizendo ser a diretora e pedindo senha nova com urgência. O fluxo exige validar identidade por outro canal. Você **não** redefine, retorna a ligação ao ramal oficial. Era tentativa de golpe (engenharia social).\n\n**Caso 3 — MFA com celular novo.**\nUsuária trocou de aparelho e o app de autenticação não tem os códigos. Você abre a requisição para **reiniciar o método de MFA** (após validar a identidade) e orienta o novo registro. Não é problema de senha.',
  },
});
