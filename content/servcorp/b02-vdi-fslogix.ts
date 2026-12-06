import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv07 = montar({
  id: 'servcorp.m02.a02',
  titulo: 'VDI e perfis no servidor: Citrix e FSLogix',
  objetivo:
    'Entender a infraestrutura de servidor do VDI, perfis de usuário, capacidade e causas de lentidão.',
  pre: ['servcorp.m02.a01'],
  min: 30,
  diag: mc(
    'Para que serve o FSLogix?',
    'Gerenciar perfis de usuário em ambientes virtuais, com container de perfil',
    [
      ['Criptografar e-mails', 'Não é isso.'],
      ['Rotear pacotes', 'Não é isso.'],
    ],
    'Container de perfil acelera o logon.',
    0,
  ),
  simples: {
    titulo: 'Por dentro do VDI',
    texto:
      '**Infraestrutura do VDI/Citrix:**\n- **Hosts** com hipervisor.\n- **VMs** (VDI dedicado ou pool) ou **servidores multissessão** (RDSH).\n- **Delivery Controllers**, **StoreFront**, **gateways**.\n- **Banco de dados** do site.\n- **Licenças.**\n- **Armazenamento** rápido (IOPS).\n- **Perfis** (FSLogix, Citrix Profile Management).\n\n**Tipos de desktop:**\n- **Persistente:** mantém alterações.\n- **Não persistente:** volta ao estado inicial (imagem mestre).\n\n**Imagem mestre:** atualizada em janela e distribuída; erros nela afetam todos.\n\n**Perfil:** pasta do usuário. Perfil grande ou corrompido deixa o logon lento. **FSLogix** monta o perfil em um VHD(X) no logon.\n\n**Sintomas e causas:**\n- Logon lento: perfil grande, GPO, scripts, disco.\n- Sessão travando: CPU/memória do host, latência.\n- Aplicativo faltando: imagem ou publicação.\n- Perfil temporário: falha ao montar o container (storage cheio/sem permissão).\n\n**Operação:** monitoramento do Director/Monitor, capacidade por pico, logoff de sessões ociosas, manutenção em janelas.',
    essencial: 'Imagem mestre, perfil e capacidade explicam a maior parte dos problemas de VDI.',
    guiado: 'VDI lento no logon:\n1. Perfil.\n2. GPO e scripts.\n3. Storage.\n4. Host.',
    tecnico:
      '**Boot storm** (todos ligando juntos) sobrecarrega o storage. **Pools** dimensionados por simultâneos e não por contas. **Imagens** versionadas permitem retornar. **Cache de perfil** (cloud cache) dá resiliência. **Profile bloat** (OST, cache de navegador) infla o perfil. **Patches** na imagem exigem teste.',
  },
  analogia: {
    titulo: 'Hotel com quartos',
    texto:
      'Os quartos (VMs) são iguais e a mala do hóspede (perfil) é entregue na hora. Se a mala é pesada, a entrada demora.',
    limites: 'No hotel a mala é física; no VDI, o perfil é montado pela rede.',
  },
  demo: {
    titulo: 'Perfil grande?',
    instrucoes: 'Avalia o tamanho do perfil.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function perfil(gb) {\n  if (gb > 10) return "Grande";\n  if (gb > 5) return "Atenção";\n  return "Normal";\n}\nconsole.log(perfil(12), perfil(7), perfil(2));',
    },
  },
  tecnica: {
    titulo: 'Peças',
    texto: '- Imagem mestre.\n- Perfil (FSLogix).\n- Storage e IOPS.\n- Host e capacidade.',
  },
  diagrama: {
    titulo: 'Logon lento',
    nos: [
      { forma: 'inicio', texto: 'Logon lento no VDI' },
      { forma: 'passo', texto: 'Verificar perfil, GPO e storage' },
      { forma: 'decisao', texto: 'Perfil grande ou storage lento?' },
      { forma: 'fim', texto: 'Limpar, expandir ou corrigir a imagem' },
    ],
    descricao: 'Meça cada etapa do logon.',
  },
  exemplo: {
    titulo: 'Sinais do perfil',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Perfil do usuário: 14 GB\nTempo de montagem: 52 s\nEspaço livre no share de perfis: 3%',
    },
    comentarios: [
      { linha: 1, texto: 'Perfil grande.' },
      { linha: 2, texto: 'Demora para montar.' },
      { linha: 3, texto: 'Share quase cheio: risco de perfil temporário.' },
    ],
  },
  guiado: [
    prever(
      'O que pode causar um perfil temporário no logon?',
      'Perfil temporário',
      ['falha ao montar o perfil', 'storage cheio', 'permissão', 'perfil corrompido'],
      'Falha ao montar o container de perfil.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que a imagem mestre exige cuidado?',
      'Porque um erro nela afeta todos os desktops derivados',
      [
        ['Porque é usada apenas por um usuário', 'Não é isso.'],
        ['Porque não pode ser atualizada', 'Pode ser atualizada.'],
      ],
      'Teste antes de distribuir.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é boot storm?',
      'Todos ligando juntos',
      ['muitas vms ligando ao mesmo tempo', 'sobrecarga no início do dia', 'pico de inicialização'],
      'Pico de IOPS na inicialização.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve o Director/Monitor?',
      'Visualizar estado e métricas das sessões',
      [
        ['Criar usuários do domínio', 'Não é isso.'],
        ['Instalar o Office', 'Não é isso.'],
      ],
      'Monitoramento do ambiente.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva perfil(gb): maior que 10 devolva "Grande"; maior que 5 "Atenção"; senão "Normal".',
    'function perfil(gb) {\n  // seu código aqui\n}',
    'function perfil(gb) {\n  if (gb > 10) return "Grande";\n  if (gb > 5) return "Atenção";\n  return "Normal";\n}',
    'perfil',
    [
      { argumentos: [12], esperado: 'Grande' },
      { argumentos: [7], esperado: 'Atenção' },
      { argumentos: [2], esperado: 'Normal' },
      { argumentos: [10], esperado: 'Atenção' },
    ],
    ['Teste o maior valor primeiro.', 'Use >.'],
    'Limites simples organizam a manutenção.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Imagem mestre', 'Base dos desktops'],
        ['FSLogix', 'Container de perfil'],
        ['IOPS', 'Operações de disco por segundo'],
        ['Persistente', 'Mantém alterações'],
      ],
      'VDI.',
    ),
    completar(
      'Complete o termo do pico de inicialização.',
      '___ storm sobrecarrega o storage na inicialização',
      [{ aceitas: ['boot'], feedback: 'Boot storm.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como o perfil afeta a velocidade do logon no VDI.',
    modelo:
      'Perfis grandes ou corrompidos demoram a montar e carregar, causando logon lento, e falhas de montagem geram perfis temporários.',
    rubrica: ['Citou perfil grande', 'Citou montagem e logon', 'Citou perfil temporário'],
  },
  resumo: ['Imagem mestre e perfil.', 'Storage e IOPS.', 'Boot storm.', 'Monitore com Director.'],
  cards: [
    ['Perfil?', 'FSLogix.'],
    ['Pico?', 'Boot storm.'],
    ['Imagem?', 'Mestre.'],
    ['Lento?', 'Perfil ou storage.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: VDI.', 'Redes: latência.', 'Armazenamento: IOPS.'],
    profissional: 'A infraestrutura do VDI explica o comportamento percebido pelo usuário.',
  },
});
