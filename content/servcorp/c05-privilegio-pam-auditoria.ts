import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv15 = montar({
  id: 'servcorp.m03.a05',
  titulo: 'Privilégio mínimo, PAM e auditoria',
  objetivo: 'Aplicar privilégio mínimo, contas privilegiadas, PAM e auditoria de acesso.',
  pre: ['servcorp.m03.a04'],
  min: 30,
  diag: mc(
    'O que é privilégio mínimo?',
    'Dar a cada pessoa apenas o acesso necessário para sua função',
    [
      ['Dar acesso total a todos', 'Inseguro.'],
      ['Remover o acesso de todos os usuários', 'Impraticável.'],
    ],
    'Reduz o impacto de erros e ataques.',
    0,
  ),
  simples: {
    titulo: 'Poder com controle',
    texto:
      '**Contas privilegiadas** (administradores de domínio, servidores, banco) são o alvo mais valioso.\n\n**Práticas:**\n- **Separar** conta do dia a dia e conta administrativa.\n- **Menor privilégio** e **delegação** (por OU, por tarefa).\n- **MFA** em contas privilegiadas.\n- **PAM (Privileged Access Management):** cofre de senhas, **acesso just-in-time**, **gravação de sessão**, aprovação.\n- **Estações de acesso privilegiado (PAW)**.\n- **Revisão periódica** de acessos (recertificação).\n- **Remoção imediata** em desligamentos.\n\n**Auditoria:**\n- Registre **quem**, **o quê**, **quando** e **de onde**.\n- Logs protegidos e retidos.\n- **Segregação de funções:** quem solicita não aprova.\n\n**Contas de serviço:** senhas fortes/gMSA, sem logon interativo, dono definido.\n\n**Problemas comuns:**\n- **Acúmulo de permissões** (privilege creep).\n- **Contas órfãs** (de quem saiu).\n- **Senhas compartilhadas.**\n- **Admins** usando a conta privilegiada para e-mail e web.\n\n**No service desk:** pedidos de acesso exigem **aprovação do dono**, registro e prazo quando temporário.',
    essencial:
      'Menor privilégio, contas separadas, PAM e auditoria: acesso poderoso só quando necessário e sempre registrado.',
    guiado: 'Pedido de acesso:\n1. Dono aprova.\n2. Menor nível.\n3. Prazo.\n4. Registro.',
    tecnico:
      '**JIT** concede privilégio por tempo limitado. **Break-glass** são contas de emergência com alarme. **Recertificação** remove acessos desnecessários. **Segregação de funções** previne fraude. **Logs de auditoria** devem ser imutáveis. **Tiering** separa administração de domínio, servidores e estações.',
  },
  analogia: {
    titulo: 'Chave-mestra',
    texto:
      'A chave-mestra fica em cofre, só sai com registro e por tempo limitado. Ninguém a leva para casa.',
    limites: 'No prédio o cofre é físico; no PAM, o acesso expira sozinho.',
  },
  demo: {
    titulo: 'Acesso temporário',
    instrucoes: 'Verifica se o acesso temporário ainda é válido.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function valido(agora, fim) {\n  return new Date(agora) <= new Date(fim);\n}\nconsole.log(valido("2026-12-06", "2026-12-10"), valido("2026-12-12", "2026-12-10"));',
    },
  },
  tecnica: {
    titulo: 'Práticas',
    texto: '- Contas separadas.\n- PAM e JIT.\n- MFA e auditoria.\n- Revisão e remoção.',
  },
  diagrama: {
    titulo: 'Pedido de acesso',
    nos: [
      { forma: 'inicio', texto: 'Solicitação de acesso privilegiado' },
      { forma: 'passo', texto: 'Aprovação do dono e justificativa' },
      { forma: 'passo', texto: 'Conceder o mínimo e com prazo' },
      { forma: 'fim', texto: 'Registrar e revisar' },
    ],
    descricao: 'Nada de acesso permanente por padrão.',
  },
  exemplo: {
    titulo: 'Solicitação',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Solicitante: Rui (Redes)\nAcesso: administrador do switch SW-3A\nMotivo: troca de módulo\nPrazo: 08/12/2026\nAprovador: gerente de Redes',
    },
    comentarios: [
      { linha: 1, texto: 'Quem pede.' },
      { linha: 2, texto: 'O que pede.' },
      { linha: 4, texto: 'Prazo para expirar.' },
      { linha: 5, texto: 'Quem aprova.' },
    ],
  },
  guiado: [
    prever(
      'O que significa JIT em PAM?',
      'Just-in-time',
      ['acesso por tempo limitado', 'acesso pontual', 'sob demanda'],
      'Privilégio concedido só quando necessário.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que separar a conta administrativa da conta do dia a dia?',
      'Para reduzir o risco de comprometimento da conta com mais poder',
      [
        ['Para aumentar a velocidade da rede', 'Não é isso.'],
        ['Para evitar usar senhas', 'Não é isso.'],
      ],
      'Conta privilegiada exposta é perigosa.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que são contas órfãs?',
      'Contas',
      ['contas de quem saiu', 'contas sem dono', 'sem uso e sem dono'],
      'Permanecem ativas sem responsável.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que é segregação de funções?',
      'Separar quem solicita de quem aprova, evitando abuso',
      [
        ['Dividir o servidor em dois', 'Não é isso.'],
        ['Usar duas senhas iguais', 'Não é isso.'],
      ],
      'Controle contra fraude.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva valido(agora, fim): devolva true se a data agora (AAAA-MM-DD) for menor ou igual a fim.',
    'function valido(agora, fim) {\n  // seu código aqui\n}',
    'function valido(agora, fim) {\n  return new Date(agora) <= new Date(fim);\n}',
    'valido',
    [
      { argumentos: ['2026-12-06', '2026-12-10'], esperado: true },
      { argumentos: ['2026-12-12', '2026-12-10'], esperado: false },
      { argumentos: ['2026-12-10', '2026-12-10'], esperado: true },
    ],
    ['Converta com Date.', 'Compare com <=.'],
    'Acessos temporários precisam expirar.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['PAM', 'Gestão de acesso privilegiado'],
        ['JIT', 'Acesso por tempo limitado'],
        ['Break-glass', 'Conta de emergência'],
        ['Privilege creep', 'Acúmulo de permissões'],
      ],
      'Privilégios.',
    ),
    completar(
      'Complete a sigla da gestão de acesso privilegiado.',
      '___ = Privileged Access Management',
      [{ aceitas: ['PAM'], feedback: 'PAM.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que o acesso privilegiado deve ser temporário e registrado.',
    modelo:
      'Porque reduz o tempo de exposição de contas poderosas, permite auditoria de quem fez o quê e limita o impacto de erros ou invasões.',
    rubrica: ['Citou reduzir exposição', 'Citou auditoria', 'Citou limitar impacto'],
  },
  resumo: ['Menor privilégio.', 'Contas separadas.', 'PAM e JIT.', 'Auditoria e revisão.'],
  cards: [
    ['JIT?', 'Acesso temporário.'],
    ['Órfãs?', 'Contas sem dono.'],
    ['Segregação?', 'Quem pede não aprova.'],
    ['Registro?', 'Quem, o quê, quando.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: acesso.', 'Servidores: administração.', 'Governança: auditoria.'],
    profissional: 'Controlar privilégios é a base da segurança.',
  },
  extra: {
    contexto:
      'Contas com poder demais são o caminho favorito dos atacantes. Se uma conta administrativa é roubada, toda a empresa fica exposta. Privilégio mínimo, PAM e auditoria reduzem esse risco e provam, depois, **quem fez o quê**.',
    fundamentos:
      '**Privilégio mínimo**\nCada pessoa e serviço recebe **só o acesso necessário e só pelo tempo necessário**.\n\n- **Contas separadas:** conta normal para o dia a dia e conta **administrativa** apenas para tarefas administrativas (ex.: `joao` e `adm-joao`).\n- **Administrador local:** removido dos usuários; uso pontual via processo aprovado.\n- **Contas de serviço:** senhas longas e gerenciadas (gMSA), sem logon interativo.\n\n**PAM (Privileged Access Management)**\n- **Cofre de senhas:** credenciais privilegiadas guardadas e **rotacionadas**.\n- **Acesso just-in-time:** privilégio concedido por tempo limitado, após solicitação e aprovação.\n- **Gravação de sessão:** vídeo/log do que foi feito em servidores críticos.\n- **Aprovação e justificativa** com número de chamado.\n\n**Auditoria**\n- Habilitar e centralizar logs de **logon, alteração de grupos, acesso a arquivos sensíveis**.\n- **Revisão periódica de acessos (recertificação):** gestores confirmam quem deve manter cada acesso.\n- **Desligamento:** desativar contas rapidamente.\n\n**Contas de grupos sensíveis:** Domain Admins, Enterprise Admins, Schema Admins devem ter **poucos** membros, monitorados.',
    casos:
      '**Caso 1 — técnico usa a conta de domínio admin no PC comum.**\nSe um malware roubar o token, dá controle do domínio. Corrige-se com contas separadas e logon administrativo só em estações seguras.\n\n**Caso 2 — acesso temporário a um servidor.**\nFornecedor precisa de acesso por 2 horas. Pelo PAM, abre-se o acesso com aprovação, grava-se a sessão e o privilégio expira sozinho.\n\n**Caso 3 — auditoria de grupo sensível.**\nUm relatório mostra 14 membros em Domain Admins; 9 já mudaram de função. Remover o excesso reduz o risco imediatamente.',
  },
});
