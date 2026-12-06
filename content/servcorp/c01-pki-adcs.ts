import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv11 = montar({
  id: 'servcorp.m03.a01',
  titulo: 'PKI e ADCS: emitir, renovar e diagnosticar certificados',
  objetivo: 'Entender uma PKI corporativa, templates, CSR, cadeia, revogação e diagnóstico.',
  pre: ['servcorp.m02.a05'],
  min: 30,
  diag: mc(
    'O que é uma CSR?',
    'Uma solicitação de certificado enviada à autoridade certificadora',
    [
      ['Um backup do servidor de certificados', 'Não é isso.'],
      ['Uma lista de usuários revogados', 'Isso é CRL.'],
    ],
    'CSR contém a chave pública e os dados do solicitante.',
    0,
  ),
  simples: {
    titulo: 'A fábrica de certificados',
    texto:
      '**PKI** é o conjunto de CAs, políticas e processos que emitem e gerenciam certificados.\n\n**Hierarquia típica:** **CA raiz offline** → **CA(s) emissora(s)** (ADCS) → certificados de servidores, usuários e dispositivos.\n\n**Fluxo de emissão:**\n1. O solicitante gera **chave privada** e **CSR**.\n2. A CA valida e assina.\n3. O certificado é instalado junto da chave.\n\n**ADCS (Active Directory Certificate Services):** **templates** definem finalidade, validade e quem pode solicitar; **autoenrollment** emite e renova por GPO.\n\n**Revogação:** **CRL** (lista) e **OCSP** (consulta online). Se o ponto de distribuição não é acessível, a validação falha.\n\n**Problemas comuns:**\n- Certificado **expirado** (monitore datas).\n- **Nome** ausente no SAN.\n- **Cadeia** incompleta (falta a intermediária).\n- **CRL** inacessível.\n- **Template** sem permissão.\n- **Chave privada** ausente (certificado importado sem a chave).\n\n**Ferramentas:** `certreq`, `certutil`, `certsrv`, `Get-ChildItem Cert:\\\\LocalMachine\\\\My`, `openssl x509 -in cert -text`.\n\n**Segurança:** proteja a CA raiz (offline), restrinja templates, use algoritmos fortes (RSA 2048+ ou ECDSA) e registre emissões.',
    essencial:
      'PKI = hierarquia de CAs; templates e autoenrollment automatizam; cadeia, nome, validade e revogação são os pontos de falha.',
    guiado: 'Erro de certificado:\n1. Validade.\n2. Nome no SAN.\n3. Cadeia.\n4. Revogação.',
    tecnico:
      '**SAN** substitui o CN para validação de nomes. **Wildcard** facilita, mas amplia o risco. **Renovação automática** evita expiração. **HSM** protege chaves de CAs. **Certificados de máquina** habilitam 802.1X e VPN. **Inventário** de certificados evita surpresas. **Revogação** imediata reduz risco após comprometimento.',
  },
  analogia: {
    titulo: 'Fábrica de crachás',
    texto:
      'A raiz é a casa da moeda; as emissoras são as filiais que imprimem; cada crachá tem validade e pode ser cancelado em uma lista.',
    limites: 'Na fábrica o cancelamento é manual; na PKI, os clientes consultam CRL/OCSP.',
  },
  demo: {
    titulo: 'Dias para expirar',
    instrucoes: 'Calcula os dias restantes e o alerta.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function alerta(dias) {\n  if (dias < 0) return "Expirado";\n  if (dias <= 30) return "Renovar";\n  return "OK";\n}\nconsole.log(alerta(-2), alerta(20), alerta(200));',
    },
  },
  tecnica: {
    titulo: 'Elementos',
    texto: '- CA raiz e emissoras.\n- CSR e templates.\n- CRL e OCSP.\n- SAN e cadeia.',
  },
  diagrama: {
    titulo: 'Emitir certificado',
    nos: [
      { forma: 'inicio', texto: 'Servidor precisa de certificado' },
      { forma: 'passo', texto: 'Gerar chave e CSR' },
      { forma: 'passo', texto: 'CA valida e assina' },
      { forma: 'fim', texto: 'Instalar, vincular ao serviço e monitorar a validade' },
    ],
    descricao: 'Proteja a chave privada.',
  },
  exemplo: {
    titulo: 'CSR com certreq',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'certreq -new request.inf request.csr\ncertreq -submit -attrib "CertificateTemplate:WebServer" request.csr cert.cer\ncertreq -accept cert.cer',
    },
    comentarios: [
      { linha: 1, texto: 'Gera a solicitação.' },
      { linha: 2, texto: 'Envia à CA com o template.' },
      { linha: 3, texto: 'Instala o certificado emitido.' },
    ],
  },
  guiado: [
    prever(
      'Qual campo lista os nomes válidos de um certificado?',
      'Campo',
      ['san', 'subject alternative name'],
      'SAN.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que acontece se a CRL estiver inacessível?',
      'A validação de revogação pode falhar',
      [
        ['O certificado é renovado automaticamente', 'Não é isso.'],
        ['O servidor é desligado', 'Não é isso.'],
      ],
      'Disponibilidade da revogação importa.',
      0,
    ),
  ],
  indep: [
    prever(
      'Por que a CA raiz costuma ficar offline?',
      'Proteção',
      ['para proteger a chave raiz', 'segurança', 'proteger a chave'],
      'Reduz exposição.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que faz o autoenrollment?',
      'Emite e renova certificados automaticamente por política',
      [
        ['Cria usuários do AD', 'Não é isso.'],
        ['Instala o Windows', 'Não é isso.'],
      ],
      'Automatiza o ciclo.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva alerta(dias): menor que 0 devolva "Expirado"; até 30 "Renovar"; senão "OK".',
    'function alerta(dias) {\n  // seu código aqui\n}',
    'function alerta(dias) {\n  if (dias < 0) return "Expirado";\n  if (dias <= 30) return "Renovar";\n  return "OK";\n}',
    'alerta',
    [
      { argumentos: [-2], esperado: 'Expirado' },
      { argumentos: [20], esperado: 'Renovar' },
      { argumentos: [200], esperado: 'OK' },
      { argumentos: [30], esperado: 'Renovar' },
    ],
    ['Teste negativo primeiro.', 'Depois 30.'],
    'Alertas de validade evitam paradas.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['CSR', 'Solicitação de certificado'],
        ['CRL', 'Lista de revogados'],
        ['OCSP', 'Consulta online de revogação'],
        ['Template', 'Modelo de certificado no ADCS'],
      ],
      'PKI.',
    ),
    completar(
      'Complete a sigla do serviço de certificados do AD.',
      '___ = Active Directory Certificate Services',
      [{ aceitas: ['ADCS'], feedback: 'ADCS.' }],
      'Quatro letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique por que a cadeia incompleta causa erro de certificado.',
    modelo:
      'Porque o cliente precisa montar a cadeia até uma raiz confiável; sem a intermediária, não valida a assinatura, e o certificado aparece como não confiável.',
    rubrica: ['Citou a cadeia', 'Citou a intermediária', 'Concluiu pelo erro'],
  },
  resumo: [
    'PKI: hierarquia de CAs.',
    'CSR e templates.',
    'SAN, cadeia e revogação.',
    'Monitore validades.',
  ],
  cards: [
    ['CSR?', 'Solicitação.'],
    ['Revogação?', 'CRL/OCSP.'],
    ['Raiz?', 'Offline.'],
    ['Automação?', 'Autoenrollment.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: PKI.', 'Servidores: ADCS.', 'Redes: TLS.'],
    profissional: 'Gerenciar certificados evita paradas surpresa.',
  },
  extra: {
    contexto:
      'Quando um certificado interno expira, sistemas inteiros param: Wi-Fi, VPN, sites internos, assinatura. A PKI (infraestrutura de chaves públicas) é quem emite e gerencia esses certificados, e o ADCS é a CA do Windows. Saber como funciona permite diagnosticar o "certificado inválido" em vez de apenas reinstalar.',
    fundamentos:
      '**Peças da PKI**\n\n- **CA raiz:** a âncora de confiança; normalmente fica **offline** e protegida.\n- **CA emissora (subordinada):** online, emite certificados aos usuários/máquinas.\n- **Modelos de certificado (templates):** definem finalidade, validade, quem pode pedir e se há autoinscrição (autoenrollment via GPO).\n- **CRL / OCSP:** informam quais certificados foram **revogados**. Se o cliente não alcança a CRL, a validação pode falhar.\n- **Cadeia de confiança:** certificado final > emissora > raiz. Todos precisam estar presentes e confiáveis.\n\n**Ciclo de vida**\n1. **Solicitação:** a máquina/usuário gera um par de chaves e pede o certificado.\n2. **Emissão** pela CA conforme o modelo.\n3. **Uso** (autenticação, TLS, assinatura).\n4. **Renovação** antes de vencer (autoenrollment automatiza).\n5. **Revogação** em caso de comprometimento ou saída.\n\n**Ferramentas**\n- `certutil -dump arquivo.cer`: detalhes do certificado.\n- `certutil -verify -urlfetch arquivo.cer`: testa a cadeia e a revogação.\n- `certlm.msc` / `certmgr.msc`: lojas de certificados.\n- `gpupdate /force` dispara a autoinscrição.\n\n**Causas de falha comuns:** modelo sem permissão de inscrição, CRL inacessível ou expirada, certificado emitido com **nome (SAN)** incorreto, CA intermediária ausente no cliente.',
    casos:
      '**Caso 1 — Wi-Fi corporativo parou para todos.**\nO certificado do servidor RADIUS expirou. Renova-se pelo modelo adequado e reinicia-se o serviço; os clientes voltam. Lição: monitorar datas de vencimento.\n\n**Caso 2 — certificado válido, mas "revogação não verificada".**\nA estação não alcança a URL da CRL (firewall/DNS). Liberar o acesso ou publicar a CRL internamente resolve.\n\n**Caso 3 — site interno com erro de nome.**\nO certificado foi emitido só para `app.empresa.com`, mas o acesso é por `app` (nome curto). Reemite-se com os nomes corretos no SAN.',
  },
});
