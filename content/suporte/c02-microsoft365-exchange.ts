import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd12 = montar({
  id: 'suporte.m03.a02',
  titulo: 'Microsoft 365 (E1 e E3) e Exchange Online',
  objetivo:
    'Diferenciar os planos E1 e E3, entender Exchange Online e resolver problemas comuns de Outlook, caixa e autenticação.',
  pre: ['suporte.m03.a01'],
  min: 30,
  diag: mc(
    'Qual a diferença típica entre Microsoft 365 E1 e E3?',
    'O E1 foca nos serviços online sem aplicativos desktop; o E3 inclui os aplicativos desktop e mais recursos de segurança e conformidade',
    [
      [
        'O E1 inclui tudo do E3 e ainda oferece armazenamento ilimitado',
        'O E3 é o plano mais completo.',
      ],
      ['Não há diferença prática entre os dois planos', 'Há diferenças de recursos.'],
    ],
    'Confirme sempre o catálogo atual da Microsoft.',
    0,
  ),
  simples: {
    titulo: 'A nuvem da Microsoft',
    texto:
      '**Microsoft 365** reúne e-mail (Exchange Online), Teams, SharePoint, OneDrive e, conforme o plano, os aplicativos Office.\n\n**E1 x E3 (resumo; confirme no catálogo da Microsoft, pois mudam):**\n- **E1:** serviços online e versões web dos aplicativos; **sem** aplicativos desktop.\n- **E3:** inclui **aplicativos desktop**, mais segurança, conformidade e gerenciamento de dispositivos.\n\n**Exchange Online:**\n- Caixa postal na nuvem com capacidade e retenção definidas pela licença.\n- **Autenticação moderna (OAuth)** substitui senha básica.\n- **Autodiscover** configura o Outlook automaticamente.\n\n**Problemas comuns:**\n- Outlook pedindo senha sempre: credencial em cache, MFA, autenticação moderna.\n- **Caixa cheia:** liberar espaço ou arquivo morto.\n- **Não sincroniza:** modo offline, perfil corrompido, OST danificado.\n- **Licença não atribuída:** usuário sem produto no Entra ID/centro de administração.\n- **Mensagem rejeitada (NDR):** leia o código.\n\n**Ferramentas:** centro de administração do Microsoft 365, Entra ID, Outlook no modo web (OWA) para isolar se o problema é o cliente.',
    essencial:
      'Teste o OWA: se funciona na web, o problema é o cliente Outlook; se não, é a conta, a licença ou o serviço.',
    guiado:
      'Outlook com problema:\n1. Testar OWA.\n2. Ver licença.\n3. Recriar perfil.\n4. Limpar credenciais.',
    tecnico:
      '**OST** é o cache local; **PST** é arquivo de dados antigo. **Perfil do Outlook** pode ser recriado sem perder e-mails da nuvem. **Modo de cache** (últimos meses) afeta desempenho. **Caixas compartilhadas** exigem permissão e **cobertura de licença**. **Litigation hold/retenção** impede exclusão definitiva. Para NDRs, o código (ex.: 5.1.1, 5.7.1) indica destinatário inexistente ou política de rejeição.',
  },
  analogia: {
    titulo: 'Aluguel com serviços',
    texto:
      'A nuvem é como alugar um escritório com serviços: você usa a estrutura, mas o contrato (licença) define o que está disponível.',
    limites: 'No aluguel há contrato fixo; no M365 os planos e recursos mudam com o tempo.',
  },
  demo: {
    titulo: 'OWA ou Outlook?',
    instrucoes: 'Decide onde está a causa pelo teste na web e no cliente.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function causa(owa, outlook) {\n  if (owa && outlook) return "Funciona";\n  if (owa && !outlook) return "Cliente Outlook ou perfil";\n  return "Conta, licença ou serviço";\n}\nconsole.log(causa(true, false), causa(false, false));',
    },
  },
  tecnica: {
    titulo: 'E1 e E3',
    texto:
      '- E1: serviços online, apps web.\n- E3: apps desktop e mais segurança.\n- Confirme no catálogo vigente.\n- Licença define recursos.',
  },
  diagrama: {
    titulo: 'Outlook com problema',
    nos: [
      { forma: 'inicio', texto: 'Outlook não conecta' },
      { forma: 'passo', texto: 'Testar o OWA' },
      { forma: 'decisao', texto: 'OWA funciona?' },
      { forma: 'fim', texto: 'Perfil/cliente ou conta/licença' },
    ],
    descricao: 'Isole o cliente do serviço.',
  },
  exemplo: {
    titulo: 'Código de NDR',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'Delivery has failed to these recipients.\nRemote Server returned: 550 5.1.1 User unknown',
    },
    comentarios: [
      { linha: 2, texto: 'Código SMTP e código avançado.' },
      { linha: 2, texto: '5.1.1: destinatário inexistente.' },
    ],
  },
  guiado: [
    prever(
      'Se o OWA funciona e o Outlook não, onde está o problema?',
      'OWA OK, Outlook falha',
      ['no cliente', 'no outlook', 'perfil', 'cliente outlook'],
      'A conta e o serviço estão bem.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que é o arquivo OST?',
      'O cache local da caixa de correio sincronizada',
      [
        ['Um arquivo de backup permanente criado pelo usuário', 'Esse é o PST.'],
        ['Um certificado de segurança do Exchange', 'Não é certificado.'],
      ],
      'O OST pode ser recriado a partir do servidor.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que significa o erro 5.1.1 em um NDR?',
      '5.1.1 User unknown',
      ['destinatário inexistente', 'usuário desconhecido', 'endereço inexistente'],
      'O endereço de destino não existe.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que recriar o perfil do Outlook é seguro no Exchange Online?',
      'Porque os e-mails ficam no servidor e são sincronizados novamente',
      [
        [
          'Porque o perfil guarda todas as mensagens apenas localmente',
          'Isso vale para PST local.',
        ],
        ['Porque o Exchange apaga o e-mail ao recriar o perfil', 'Não apaga.'],
      ],
      'O dado está na nuvem.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva causa(owa, outlook): se ambos funcionam devolva "Funciona"; se só o OWA funciona "Cliente"; senão "Conta".',
    'function causa(owa, outlook) {\n  // seu código aqui\n}',
    'function causa(owa, outlook) {\n  if (owa && outlook) return "Funciona";\n  if (owa) return "Cliente";\n  return "Conta";\n}',
    'causa',
    [
      { argumentos: [true, true], esperado: 'Funciona' },
      { argumentos: [true, false], esperado: 'Cliente' },
      { argumentos: [false, false], esperado: 'Conta' },
      { argumentos: [false, true], esperado: 'Conta' },
    ],
    ['Teste os dois verdadeiros primeiro.', 'Depois só o OWA.'],
    'Comparar cliente e web isola a causa.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['Exchange Online', 'E-mail na nuvem da Microsoft'],
        ['OWA', 'Outlook pela web'],
        ['Autodiscover', 'Configuração automática do Outlook'],
        ['NDR', 'Relatório de falha de entrega'],
      ],
      'Microsoft 365.',
    ),
    completar(
      'Complete o protocolo moderno de autenticação.',
      'Autenticação moderna usa ___',
      [{ aceitas: ['OAuth'], feedback: 'OAuth 2.0.' }],
      'Cinco letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique como o teste no OWA ajuda a diagnosticar problemas de e-mail.',
    modelo:
      'Se a caixa funciona no OWA, a conta, a licença e o serviço estão bons e o problema está no cliente Outlook, perfil, cache ou rede local; se não funciona, o problema é da conta, licença ou serviço.',
    rubrica: ['Citou o OWA', 'Citou cliente versus serviço', 'Citou perfil, licença ou conta'],
  },
  resumo: [
    'E1 sem apps desktop; E3 com.',
    'Exchange Online é a caixa na nuvem.',
    'Teste o OWA para isolar.',
    'NDR 5.1.1: destinatário inexistente.',
  ],
  cards: [
    ['OWA?', 'Outlook web.'],
    ['OST?', 'Cache local.'],
    ['Autodiscover?', 'Configuração automática.'],
    ['5.1.1?', 'Usuário desconhecido.'],
  ],
  conexoes: {
    disciplinas: [
      'Servidores: Exchange e e-mail.',
      'Segurança: autenticação moderna e MFA.',
      'Redes: DNS e Autodiscover.',
    ],
    profissional: 'M365 concentra boa parte dos chamados de produtividade.',
  },
  extra: {
    contexto:
      'O Microsoft 365 virou a "central" de trabalho: e-mail, Teams, OneDrive, SharePoint e Office. Por trás dele, cada usuário tem uma **licença** (E1, E3...) que decide o que ele pode usar. Quando algo deixa de funcionar de repente, a licença é uma das primeiras coisas a conferir.\n\nExchange Online é o serviço de e-mail em nuvem do pacote; entender onde ele termina e onde começa o seu computador evita procurar problema no lugar errado.',
    fundamentos:
      '**E1 vs E3 (na prática)**\n\n- **E1:** aplicativos **web e móveis** do Office, e-mail, Teams, OneDrive/SharePoint. Não inclui o Office instalado na máquina.\n- **E3:** tudo do E1 + **aplicativos desktop** (Word, Excel, Outlook instalados), mais recursos de segurança e conformidade.\n\n**Exchange Online**\n- A caixa do usuário fica na nuvem; o Outlook (desktop, web ou celular) é só uma "janela".\n- **Perfil do Outlook:** configuração local. Se corromper, o e-mail está intacto na nuvem; basta recriar o perfil.\n- **Autodiscover:** serviço que configura o Outlook sozinho a partir do endereço de e-mail. Se falha, o Outlook pede servidor manual.\n- **Cota/Caixa cheia:** limites de tamanho podem bloquear envio e recebimento.\n\n**Onde testar:** abrir o e-mail no **Outlook na Web** (outlook.office.com). Se funciona lá e não no desktop, o problema é local (perfil, versão, cache). Se não funciona nos dois, é conta/licença/serviço.\n\n**Licença:** o administrador atribui no centro de administração; mudanças podem levar até algumas horas para propagar.',
    casos:
      '**Caso 1 — Outlook desktop não abre, web funciona.**\nO e-mail está saudável na nuvem. Você cria novo perfil do Outlook (Painel de Controle > Email > Perfis) e testa. Sem reinstalar nada.\n\n**Caso 2 — "Não tenho o Word instalado".**\nUsuário com licença **E1** quer o Word no PC. E1 só dá acesso à versão web. Se há necessidade, é requisição de mudança de licença (E3), com aprovação.\n\n**Caso 3 — e-mails não chegam.**\nPrimeiro teste no Outlook na Web e confira a pasta de lixo eletrônico e a cota. Se o remetente é externo, o rastreamento de mensagem no admin mostra se foi bloqueado ou entregue.',
  },
});
