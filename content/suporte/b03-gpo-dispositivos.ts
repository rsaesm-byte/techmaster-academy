import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd08 = montar({
  id: 'suporte.m02.a03',
  titulo: 'GPO e gerenciamento de dispositivos',
  objetivo:
    'Entender como as políticas de grupo chegam ao computador e como ferramentas de gerenciamento controlam inventário, software e conformidade.',
  pre: ['suporte.m02.a02'],
  min: 30,
  diag: mc(
    'O que é uma GPO?',
    'Um conjunto de configurações aplicadas a usuários ou computadores do domínio',
    [
      ['Um programa antivírus instalado em cada servidor', 'GPO não é antivírus.'],
      ['Um tipo de cabo usado em redes corporativas', 'GPO não é hardware.'],
    ],
    'GPOs aplicam configurações em massa.',
    0,
  ),
  simples: {
    titulo: 'Regras que chegam sozinhas',
    texto:
      '**GPO (Group Policy Object)** aplica configurações a usuários e computadores: papel de parede, mapeamento de unidades, bloqueios, instalação de software, firewall.\n\n**Como chega:**\n- GPOs são vinculadas a **sites, domínio ou OUs**.\n- Ordem: **L**ocal, **S**ite, **D**omínio, **OU** (a OU mais próxima vence).\n- Atualiza ao ligar, ao logar e a cada 90 minutos aproximadamente.\n- Força com `gpupdate /force`.\n- Diagnostique com `gpresult /r` ou `gpresult /h relatorio.html`.\n\n**Problemas comuns:**\n- O computador está em **OU errada** e não recebe a política.\n- **Sem comunicação** com o controlador de domínio.\n- **Filtro de segurança** ou WMI impede a aplicação.\n- Políticas **conflitantes** (a de maior precedência vence).\n\n**Gerenciamento de dispositivos:**\n- **SCCM/Intune/MDM:** inventário, instalação de software, patches, conformidade.\n- **Inventário:** quem tem qual equipamento, versão e estado.\n- **Conformidade:** criptografia, antivírus e atualizações em dia.',
    essencial:
      'A GPO chega pela OU; se o computador está na OU errada ou sem domínio, a política não chega.',
    guiado:
      'Política não aplicou?\n1. gpupdate /force.\n2. gpresult /r.\n3. Confira a OU.\n4. Confira comunicação com o DC.',
    tecnico:
      '**Herança e bloqueio**: uma OU pode bloquear herança e uma GPO pode ser **Enforced**. **Preferências** (GPP) diferem de **políticas**: preferências podem ser alteradas pelo usuário. **Intune** gerencia dispositivos mesmo fora da rede da empresa (nuvem), e o SCCM costuma depender da rede corporativa. **Registre** o que foi aplicado: mudanças de política afetam muita gente, então passam por gestão de mudanças.',
  },
  analogia: {
    titulo: 'Regulamento do condomínio',
    texto:
      'A regra geral do condomínio (domínio) vale para todos, mas o bloco (OU) pode ter regras próprias. Se você mora no bloco errado, aplica a regra errada.',
    limites: 'O regulamento é lido uma vez; as GPOs são reaplicadas periodicamente.',
  },
  demo: {
    titulo: 'Ordem das GPOs',
    instrucoes: 'Simula a precedência: a última aplicada vence.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function efetivo(politicas) {\n  const r = {};\n  for (const p of politicas) Object.assign(r, p);\n  return r;\n}\nconsole.log(efetivo([{ papel: "azul" }, { papel: "cinza", usb: "bloqueado" }]));',
    },
  },
  tecnica: { titulo: 'LSDOU', texto: '- Local\n- Site\n- Domínio\n- OU: a mais próxima vence.' },
  diagrama: {
    titulo: 'Política não aplicou',
    nos: [
      { forma: 'inicio', texto: 'Política não chegou ao PC' },
      { forma: 'passo', texto: 'gpupdate /force e gpresult /r' },
      { forma: 'decisao', texto: 'O PC está na OU correta?' },
      { forma: 'fim', texto: 'Corrigir OU, filtro ou comunicação' },
    ],
    descricao: 'Comece pela OU.',
  },
  exemplo: {
    titulo: 'Relatório de política',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'gpresult /r\n\nApplied Group Policy Objects:\n    GPO-Padrao-Estacoes\n    GPO-Seguranca-Notebooks\nThe following GPOs were not applied (filtered):\n    GPO-Financeiro',
    },
    comentarios: [
      { linha: 3, texto: 'GPOs aplicadas ao computador.' },
      { linha: 5, texto: 'GPO que ficou de fora.' },
      { linha: 6, texto: 'Filtragem de segurança ou WMI.' },
    ],
  },
  guiado: [
    prever(
      'Qual a ordem de aplicação das GPOs?',
      'Siga a sigla LSDOU.',
      ['local, site, domínio, ou', 'lsdou', 'local site domínio ou'],
      'A OU mais próxima vence por último.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que uma GPO pode não chegar a um computador?',
      'Porque o computador está em uma OU que não recebe aquela política',
      [
        ['Porque a GPO só vale em dias úteis', 'Não há essa regra.'],
        ['Porque o monitor está em baixa resolução', 'Não tem relação.'],
      ],
      'OU e filtro definem o alcance.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual comando reaplica as GPOs na hora?',
      'Reaplicar políticas',
      ['gpupdate /force', 'gpupdate'],
      'Força a atualização imediata.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Qual vantagem do Intune sobre o SCCM tradicional?',
      'Gerencia dispositivos pela nuvem, mesmo fora da rede da empresa',
      [
        ['Substitui o Active Directory em todos os cenários', 'Não substitui em todos.'],
        ['Dispensa qualquer política de conformidade', 'Não dispensa.'],
      ],
      'Útil para trabalho remoto.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva efetivo(politicas): receba uma lista de objetos e devolva um único objeto mesclado, em que as últimas políticas sobrescrevem as anteriores.',
    'function efetivo(politicas) {\n  // seu código aqui\n}',
    'function efetivo(politicas) {\n  const r = {};\n  for (const p of politicas) Object.assign(r, p);\n  return r;\n}',
    'efetivo',
    [
      { argumentos: [[{ a: 1 }, { a: 2, b: 3 }]], esperado: { a: 2, b: 3 } },
      { argumentos: [[]], esperado: {} },
      { argumentos: [[{ x: 'a' }, { y: 'b' }]], esperado: { x: 'a', y: 'b' } },
    ],
    ['Comece com um objeto vazio.', 'Use Object.assign para mesclar.'],
    'A precedência é uma mesclagem em ordem.',
  ),
  rec: [
    associar(
      'Associe a ferramenta ao uso.',
      [
        ['gpresult', 'Ver políticas aplicadas'],
        ['gpupdate', 'Reaplicar políticas'],
        ['Intune', 'Gerenciar dispositivos pela nuvem'],
        ['Inventário', 'Saber o que existe e em que estado'],
      ],
      'Política e dispositivos.',
    ),
    completar(
      'Complete a sigla da ordem das GPOs.',
      'L-S-D-___ (OU)',
      [{ aceitas: ['OU'], feedback: 'LSDOU.' }],
      'Duas letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como diagnosticar uma GPO que não aplicou.',
    modelo:
      'Rodar gpupdate /force, usar gpresult para ver quais políticas chegaram, conferir se o computador está na OU correta, verificar filtros de segurança ou WMI e a comunicação com o controlador de domínio.',
    rubrica: ['Citou gpupdate e gpresult', 'Citou a OU', 'Citou filtros ou comunicação com o DC'],
  },
  resumo: [
    'GPO aplica configurações em massa.',
    'LSDOU: a OU mais próxima vence.',
    'gpresult mostra o que chegou.',
    'Intune gerencia pela nuvem.',
  ],
  cards: [
    ['Reaplicar GPO?', 'gpupdate /force.'],
    ['Ver aplicadas?', 'gpresult /r.'],
    ['Ordem?', 'LSDOU.'],
    ['Dispositivos na nuvem?', 'Intune.'],
  ],
  conexoes: {
    disciplinas: [
      'Servidores: Windows Server e AD.',
      'Segurança: conformidade e hardening.',
      'Redes: comunicação com o domínio.',
    ],
    profissional: 'Entender GPO evita horas de tentativa e erro.',
  },
  extra: {
    contexto:
      'GPO (Política de Grupo) é o jeito de configurar milhares de computadores de uma vez: papel de parede, drives de rede, impressoras, bloqueio de USB, tamanho de senha. Quando algo "só acontece nesse computador" ou "só nessa unidade", a GPO é uma das primeiras suspeitas.\n\nEntender GPO também evita um erro clássico: mexer manualmente em uma configuração que a política **vai sobrescrever** no próximo login.',
    fundamentos:
      '**Como a GPO chega até o computador**\n\n- A GPO é criada no servidor e **vinculada a uma OU**. Todos os usuários/computadores daquela OU a recebem.\n- Existem dois lados: **Computador** (aplicada no boot) e **Usuário** (aplicada no logon).\n- **Ordem de aplicação (LSDOU):** Local, Site, Domínio, OU. A mais próxima do objeto vence em caso de conflito.\n- **Atualização:** a cada ~90 minutos automaticamente; na hora com `gpupdate /force`. Algumas exigem reinício ou novo logon.\n- **Filtros:** segurança (quem recebe) e WMI (por modelo/versão).\n\n**Diagnóstico:**\n- `gpresult /r` mostra quais GPOs foram aplicadas ao usuário e ao computador.\n- `gpresult /h relatorio.html` gera relatório detalhado.\n- Se uma GPO não aparece, verifique: o objeto está na OU certa? Há bloqueio de herança? O computador alcança o controlador de domínio?\n\n**Atenção:** configuração manual feita na máquina é **desfeita pela GPO**. Se o usuário "perde" o papel de parede toda hora, é política.',
    casos:
      '**Caso 1 — drive de rede não mapeou.**\n`gpresult /r` mostra que a GPO "Mapeamentos" não foi aplicada. O computador estava em OU de realocação (que não recebe a política). Você pede ao responsável a movimentação para a OU de origem; após `gpupdate /force` e reinício, o drive aparece.\n\n**Caso 2 — pendrive bloqueado só em alguns PCs.**\nHá GPO de bloqueio de USB nas máquinas administrativas, não nas da produção. Não é defeito: é política. Você explica ao usuário e, se houver necessidade de negócio, abre requisição de exceção.\n\n**Caso 3 — política não chega por falta de rede.**\nNotebook em casa sem VPN não alcança o controlador de domínio e não atualiza políticas. Conecte à VPN e rode `gpupdate /force`.',
  },
});
