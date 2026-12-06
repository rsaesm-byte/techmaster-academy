import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv12 = montar({
  id: 'servcorp.m03.a02',
  titulo: 'Identidade moderna: SSO, MFA e Entra ID',
  objetivo:
    'Entender SSO, federação, MFA, identidade híbrida e diagnosticar falhas de login em nuvem.',
  pre: ['servcorp.m03.a01'],
  min: 30,
  diag: mc(
    'O que é SSO?',
    'Autenticar uma vez e acessar vários sistemas sem digitar a senha de novo',
    [
      ['Salvar a senha no navegador', 'Não é isso.'],
      ['Compartilhar a senha com a equipe', 'Inseguro.'],
    ],
    'SSO reduz fadiga de senha.',
    0,
  ),
  simples: {
    titulo: 'Uma identidade, muitos sistemas',
    texto:
      '**SSO (Single Sign-On):** uma autenticação, vários sistemas.\n\n**Protocolos:** **SAML**, **OAuth 2.0/OpenID Connect**, **Kerberos** (interno).\n\n**Microsoft Entra ID (antigo Azure AD):** diretório em nuvem do Microsoft 365.\n\n**Identidade híbrida:** o AD local sincroniza com o Entra ID (**Entra Connect**), com autenticação por **hash de senha**, **pass-through** ou **federação (ADFS)**.\n\n**MFA:** algo que você **sabe** + **tem** + **é**. Métodos: aplicativo autenticador, chave FIDO2, SMS (mais fraco).\n\n**Acesso condicional:** regras por usuário, dispositivo, local e risco.\n\n**Problemas comuns:**\n- **Sincronização** atrasada (alteração no AD não aparece na nuvem).\n- **MFA** perdido ou aparelho trocado.\n- **Senha expirada** que não propaga.\n- **Licença** ausente.\n- **Bloqueio** por acesso condicional (local, dispositivo não conforme).\n- **Tokens** em cache.\n\n**Diagnóstico:** **logs de entrada** (sign-in logs) mostram o motivo e a política; verificar sincronização, licença e métodos de autenticação.\n\n**Segurança:** valide identidade para reset de MFA; use **contas de emergência** protegidas.',
    essencial:
      'SSO e MFA reduzem fricção e risco; os logs de entrada dizem por que o acesso foi negado.',
    guiado: 'Login em nuvem falha:\n1. Log de entrada.\n2. Licença.\n3. MFA.\n4. Sincronização.',
    tecnico:
      '**Hash de senha** sincronizado costuma ser a opção mais simples e resiliente. **Federação** depende do ADFS ativo. **Conditional Access** pode exigir dispositivo conforme. **Tokens** expiram e renovam. **Sessões** podem ser revogadas. **Contas privilegiadas** devem ter MFA resistente a phishing.',
  },
  analogia: {
    titulo: 'Crachá único',
    texto:
      'Um crachá abre várias portas do prédio. Perder o crachá exige validar quem você é antes de emitir outro.',
    limites: 'O crachá é físico; no SSO, o token expira e é renovado sozinho.',
  },
  demo: {
    titulo: 'Decisão de acesso',
    instrucoes: 'Combina identidade, MFA e conformidade.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function acesso(mfa, conforme) {\n  if (!mfa) return "Pedir MFA";\n  return conforme ? "Permitir" : "Bloquear";\n}\nconsole.log(acesso(true, true), acesso(false, true), acesso(true, false));',
    },
  },
  tecnica: {
    titulo: 'Conceitos',
    texto: '- SSO e MFA.\n- SAML e OIDC.\n- Entra ID e identidade híbrida.\n- Acesso condicional.',
  },
  diagrama: {
    titulo: 'Falha de login em nuvem',
    nos: [
      { forma: 'inicio', texto: 'Usuário não entra no Microsoft 365' },
      { forma: 'passo', texto: 'Ver o log de entrada' },
      { forma: 'decisao', texto: 'Credencial, MFA, licença ou política?' },
      { forma: 'fim', texto: 'Corrigir e reautenticar' },
    ],
    descricao: 'O log tem o motivo.',
  },
  exemplo: {
    titulo: 'Log de entrada',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Status: Failure\nCódigo de erro: 53003 (bloqueado por acesso condicional)\nDispositivo: não conforme\nLocal: fora do país',
    },
    comentarios: [
      { linha: 2, texto: 'Falha.' },
      { linha: 3, texto: 'Política de acesso condicional.' },
      { linha: 4, texto: 'Dispositivo não conforme.' },
      { linha: 5, texto: 'Local fora da política.' },
    ],
  },
  guiado: [
    prever(
      'O que o acesso condicional avalia?',
      'Condições',
      ['usuário, dispositivo, local e risco', 'usuário dispositivo local', 'contexto'],
      'Contexto do acesso.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que validar a identidade antes de resetar o MFA?',
      'Porque atacantes tentam tomar contas por esse caminho',
      [
        ['Porque o MFA é opcional', 'Não é regra.'],
        ['Porque o reset é sempre automático', 'Não é regra.'],
      ],
      'Alvo comum de engenharia social.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que sincroniza o AD local com o Entra ID?',
      'Ferramenta',
      ['entra connect', 'azure ad connect', 'entra cloud sync'],
      'Entra Connect.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual método de MFA é considerado mais fraco?',
      'SMS',
      [
        ['Chave FIDO2', 'É forte.'],
        ['Aplicativo autenticador', 'É mais forte que SMS.'],
      ],
      'SMS pode ser interceptado.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva acesso(mfa, conforme): sem MFA devolva "Pedir MFA"; com MFA e conforme "Permitir"; com MFA não conforme "Bloquear".',
    'function acesso(mfa, conforme) {\n  // seu código aqui\n}',
    'function acesso(mfa, conforme) {\n  if (!mfa) return "Pedir MFA";\n  return conforme ? "Permitir" : "Bloquear";\n}',
    'acesso',
    [
      { argumentos: [true, true], esperado: 'Permitir' },
      { argumentos: [false, true], esperado: 'Pedir MFA' },
      { argumentos: [true, false], esperado: 'Bloquear' },
    ],
    ['Teste o MFA primeiro.', 'Depois a conformidade.'],
    'Acesso condicional combina fatores.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['SSO', 'Uma autenticação para vários sistemas'],
        ['MFA', 'Mais de um fator'],
        ['SAML', 'Protocolo de federação'],
        ['Entra ID', 'Diretório em nuvem da Microsoft'],
      ],
      'Identidade.',
    ),
    completar(
      'Complete o protocolo moderno de autorização.',
      '___ 2.0 é a base do acesso delegado',
      [{ aceitas: ['OAuth'], feedback: 'OAuth.' }],
      'Cinco letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar uma falha de login em nuvem.',
    modelo:
      'Consultar o log de entrada para ver o erro e a política, conferir licença, MFA, sincronização e conformidade do dispositivo, e corrigir a causa antes de reautenticar.',
    rubrica: ['Citou o log de entrada', 'Citou licença, MFA ou sincronização', 'Citou a correção'],
  },
  resumo: ['SSO e MFA.', 'Entra ID híbrido.', 'Acesso condicional.', 'Log de entrada.'],
  cards: [
    ['SSO?', 'Uma autenticação.'],
    ['MFA?', 'Mais de um fator.'],
    ['Sync?', 'Entra Connect.'],
    ['Motivo?', 'Log de entrada.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: identidade.', 'Servidores: AD híbrido.', 'Nuvem: Microsoft 365.'],
    profissional: 'Identidade é o novo perímetro.',
  },
});
