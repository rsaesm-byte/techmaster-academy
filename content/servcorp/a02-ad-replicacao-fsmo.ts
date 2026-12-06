import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv02 = montar({
  id: 'servcorp.m01.a02',
  titulo: 'AD avançado: replicação, FSMO e saúde',
  objetivo:
    'Entender controladores de domínio, replicação, FSMO e executar verificações de saúde do AD.',
  pre: ['servcorp.m01.a01'],
  min: 30,
  diag: mc(
    'Para que servem várias controladoras de domínio?',
    'Redundância e autenticação distribuída por site',
    [
      ['Aumentar o número de usuários permitidos', 'Não limita usuários.'],
      ['Substituir o DNS da rede', 'DNS é outro serviço.'],
    ],
    'Mais DCs, mais disponibilidade.',
    0,
  ),
  simples: {
    titulo: 'Saúde do diretório',
    texto:
      '**Controlador de domínio (DC)** guarda uma cópia do AD. Mudanças **replicam** entre DCs (dentro e entre **sites**).\n\n**Sites e sub-redes:** definem a topologia; clientes usam o DC do seu site.\n\n**FSMO (5 funções):** **Schema master** e **Domain naming** (floresta); **PDC emulator**, **RID master** e **Infrastructure master** (domínio). O **PDC emulator** cuida de bloqueios de senha e hora.\n\n**Catálogo global (GC):** busca em toda a floresta.\n\n**Verificações:**\n- `dcdiag /v`\n- `repadmin /replsummary`\n- `repadmin /showrepl`\n- `nltest /dsgetdc:empresa.local`\n- `Get-ADDomainController -Filter *`\n\n**Falhas comuns:** DNS incorreto, hora desalinhada, firewall bloqueando RPC, DC offline, USN rollback.\n\n**Cuidados:** nunca restaure DC de snapshot sem orientação; **backup de System State**; **Lixeira do AD** habilitada.\n\n**Sintoma típico de replicação:** usuário muda a senha e outro site ainda aceita a antiga.',
    essencial:
      'Replicação mantém os DCs iguais; FSMO são funções únicas; dcdiag e repadmin mostram a saúde.',
    guiado: 'AD estranho:\n1. dcdiag.\n2. repadmin.\n3. DNS e hora.\n4. Rede entre DCs.',
    tecnico:
      '**RID pool** esgotado impede criar objetos. **Tombstone lifetime** limita restauração. **Seizing** de FSMO é último recurso. **Sysvol** replica GPOs (DFSR). **Time sync** do PDC define a hora do domínio. **Sites** mal configurados fazem clientes autenticarem em DC distante e lento.',
  },
  analogia: {
    titulo: 'Cópias de um livro',
    texto:
      'Vários exemplares do mesmo livro em bibliotecas. Quando o autor corrige uma página, a correção chega a todos, mas leva um tempo.',
    limites: 'Na biblioteca o ajuste é manual; no AD ele é automático, mas pode atrasar.',
  },
  demo: {
    titulo: 'Replicação em dia?',
    instrucoes: 'Verifica se a replicação está dentro de um limite.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function ok(minutosAtraso) {\n  return minutosAtraso <= 15 ? "Em dia" : "Atrasada";\n}\nconsole.log(ok(5), ok(60));',
    },
  },
  tecnica: {
    titulo: 'Comandos de saúde',
    texto: '- dcdiag /v\n- repadmin /replsummary\n- nltest /dsgetdc\n- Get-ADDomainController',
  },
  diagrama: {
    titulo: 'Verificar o AD',
    nos: [
      { forma: 'inicio', texto: 'Comportamento estranho no AD' },
      { forma: 'passo', texto: 'dcdiag e repadmin' },
      { forma: 'decisao', texto: 'Erros de DNS, hora ou replicação?' },
      { forma: 'fim', texto: 'Corrigir a causa e revalidar' },
    ],
    descricao: 'Comece pelo DNS.',
  },
  exemplo: {
    titulo: 'Resumo de replicação',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'repadmin /replsummary\nDestination DSA   largest delta   fails/total\nDC-SP01           00h:05m:12s     0 / 10\nDC-RJ02           13h:21m:40s     3 / 10',
    },
    comentarios: [
      { linha: 3, texto: 'DC em dia.' },
      { linha: 4, texto: 'DC com atraso e falhas.' },
    ],
  },
  guiado: [
    prever(
      'Qual FSMO cuida de bloqueios de senha e hora?',
      'PDC emulator',
      ['pdc emulator', 'pdc'],
      'PDC emulator.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que pode causar falha de replicação entre sites?',
      'Problemas de DNS, hora ou firewall',
      [
        ['Cor do cabo de rede', 'Não é causa.'],
        ['Excesso de papel de parede', 'Não é causa.'],
      ],
      'Diagnostique a infraestrutura.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual comando resume a replicação?',
      'repadmin',
      ['repadmin /replsummary', 'replsummary'],
      'Mostra atrasos e falhas.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que não restaurar um DC de snapshot sem orientação?',
      'Pode causar USN rollback e inconsistência no diretório',
      [
        ['Porque snapshots são proibidos em qualquer caso', 'Há cenários suportados.'],
        ['Porque deixa o AD mais rápido', 'Não é isso.'],
      ],
      'Restauração exige procedimento.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva ok(minutosAtraso): devolva "Em dia" se for menor ou igual a 15; senão "Atrasada".',
    'function ok(minutosAtraso) {\n  // seu código aqui\n}',
    'function ok(minutosAtraso) {\n  return minutosAtraso <= 15 ? "Em dia" : "Atrasada";\n}',
    'ok',
    [
      { argumentos: [5], esperado: 'Em dia' },
      { argumentos: [60], esperado: 'Atrasada' },
      { argumentos: [15], esperado: 'Em dia' },
    ],
    ['Compare com 15.', 'Operador ternário.'],
    'Limites claros guiam a ação.',
  ),
  rec: [
    associar(
      'Associe o item à função.',
      [
        ['PDC emulator', 'Bloqueios de senha e hora'],
        ['RID master', 'Distribui identificadores'],
        ['GC', 'Catálogo global'],
        ['dcdiag', 'Diagnóstico de DC'],
      ],
      'AD.',
    ),
    completar(
      'Complete o comando de replicação.',
      '___ /replsummary',
      [{ aceitas: ['repadmin'], feedback: 'Resumo da replicação.' }],
      'Oito letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que DNS correto é crítico para a replicação do AD.',
    modelo:
      'Porque os DCs se localizam por registros DNS (SRV); com DNS incorreto, não encontram uns aos outros e a replicação e o logon falham.',
    rubrica: ['Citou localização por DNS', 'Citou replicação', 'Citou logon'],
  },
  resumo: ['DCs replicam.', 'FSMO: 5 funções.', 'dcdiag e repadmin.', 'DNS e hora primeiro.'],
  cards: [
    ['Bloqueios?', 'PDC emulator.'],
    ['Saúde?', 'dcdiag.'],
    ['Replicação?', 'repadmin.'],
    ['Restaurar?', 'Com procedimento.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: AD.', 'Redes: DNS.', 'Segurança: identidade.'],
    profissional: 'AD saudável sustenta todo o atendimento.',
  },
  extra: {
    contexto:
      'O AD não vive em um servidor só: vários **controladores de domínio** mantêm cópias que se sincronizam. Quando a replicação falha, aparecem sintomas confusos: senha que "funciona em um lugar e não em outro", política que não chega, usuário novo que "ainda não existe" na unidade. Saber verificar a saúde do AD é uma habilidade de ouro.',
    fundamentos:
      '**Replicação**\n\nCada controlador de domínio (DC) tem uma cópia do banco do AD. Mudanças são replicadas aos outros em **multi-master** (qualquer DC aceita mudanças). **Sites** do AD representam locais físicos e controlam o tráfego de replicação entre eles.\n\n**Funções FSMO (5 papéis únicos)**\n- **Schema Master** e **Domain Naming Master** (por floresta): alterar o esquema e criar domínios.\n- **PDC Emulator** (por domínio): fonte de tempo, bloqueios de conta e senhas recentes. É o mais crítico no dia a dia.\n- **RID Master:** distribui blocos de identificadores para criar objetos.\n- **Infrastructure Master:** referências entre domínios.\n\n**Comandos de saúde**\n- `repadmin /replsummary`: resumo de replicação e falhas.\n- `repadmin /showrepl`: detalhe por parceiro.\n- `dcdiag /v`: testes gerais do DC (DNS, conectividade, serviços).\n- `nltest /dsgetdc:dominio`: qual DC o cliente está usando.\n\n**Causas comuns de falha:** **DNS** incorreto (a maior), relógio fora de sincronia (>5 min), firewall bloqueando portas, DC desligado por mais tempo do que o permitido (tombstone).\n\n**Regra:** corrija **DNS e hora** antes de qualquer outra coisa.',
    casos:
      '**Caso 1 — usuário novo não existe na filial.**\n`repadmin /replsummary` mostra erro de replicação entre matriz e filial há 3 dias. Causa: DNS do DC da filial apontando para si mesmo sem os registros SRV. Corrigido o DNS, a replicação retoma.\n\n**Caso 2 — senha trocada não vale em um local.**\nA mudança ainda não replicou para o DC local. Enquanto isso o **PDC Emulator** é consultado em caso de erro, e a diferença some quando a replicação completa.\n\n**Caso 3 — autenticação falha de forma estranha.**\nO relógio de um DC estava 9 minutos adiantado; o Kerberos recusa tickets. Sincronizar com o PDC resolve.',
  },
});
