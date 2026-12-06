import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sd10 = montar({
  id: 'suporte.m02.a05',
  titulo: 'Certificados digitais no dia a dia',
  objetivo:
    'Entender cadeia de confiança, validade, certificado de usuário e de máquina, e diagnosticar erros comuns.',
  pre: ['suporte.m02.a04'],
  min: 30,
  diag: mc(
    'O que um certificado digital comprova?',
    'A identidade de um servidor, pessoa ou dispositivo, assinada por uma autoridade confiável',
    [
      ['A velocidade da conexão de internet da empresa', 'Não mede velocidade.'],
      ['A quantidade de usuários conectados ao servidor', 'Não conta usuários.'],
    ],
    'Certificados ligam uma identidade a uma chave.',
    0,
  ),
  simples: {
    titulo: 'Crachás digitais',
    texto:
      'Um **certificado digital** liga uma identidade (site, pessoa, máquina) a uma chave, assinada por uma **autoridade certificadora (CA)**.\n\n**Cadeia de confiança:** certificado do servidor → CA intermediária → **CA raiz**. O navegador ou o Windows precisa **confiar na raiz**.\n\n**Onde ver no Windows:**\n- `certmgr.msc`: certificados do **usuário**.\n- `certlm.msc`: certificados do **computador**.\n- Pastas: Pessoal, Autoridades Raiz Confiáveis, Intermediárias.\n\n**Erros comuns:**\n- **Expirado:** renovar.\n- **Nome diferente:** o endereço acessado não está no certificado.\n- **Raiz não confiável:** instalar a CA da empresa (normalmente via GPO).\n- **Horário errado** do PC: o certificado parece inválido.\n- **Revogado:** consulta CRL/OCSP falhou ou o certificado foi revogado.\n\n**Certificado digital ICP-Brasil (e-CPF/e-CNPJ):**\n- **A1:** arquivo instalado no computador, validade de 1 ano.\n- **A3:** em token ou cartão, exige driver e PIN.\n\n**Boas práticas:** nunca compartilhe a chave privada; exportar com senha; registrar validade para renovar antes.',
    essencial:
      'O certificado só é confiável se a cadeia chega a uma raiz que o computador reconhece e se estiver válido e com o nome certo.',
    guiado:
      'Erro de certificado:\n1. Veja validade.\n2. Veja o nome.\n3. Veja a cadeia.\n4. Veja data e hora do PC.',
    tecnico:
      'Em empresas, a CA interna (**ADCS**) emite certificados de máquina e usuário automaticamente (autoenrollment). **Proxies com inspeção TLS** reemitem certificados e exigem a raiz da empresa. **Wildcard** (*.empresa.com) cobre subdomínios. **SAN** lista os nomes válidos. A **chave privada** nunca sai do dono. Use `openssl s_client` ou o navegador para inspecionar a cadeia. Um token A3 que "não é reconhecido" costuma ser **driver** ou serviço do leitor.',
  },
  analogia: {
    titulo: 'Carteira de identidade',
    texto:
      'O certificado é o RG: tem número, validade e órgão emissor. Só vale se o órgão emissor for reconhecido por quem confere.',
    limites:
      'O RG é físico; o certificado pode ser conferido automaticamente pelo computador, e a raiz vem pré-instalada.',
  },
  demo: {
    titulo: 'Validade do certificado',
    instrucoes: 'Calcula quantos dias faltam para o certificado expirar.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function dias(hoje, fim) {\n  const ms = new Date(fim) - new Date(hoje);\n  return Math.floor(ms / 86400000);\n}\nconsole.log(dias("2026-12-06", "2027-01-05"), dias("2026-12-06", "2026-12-01"));',
    },
  },
  tecnica: {
    titulo: 'Onde ver certificados',
    texto:
      '- certmgr.msc: usuário.\n- certlm.msc: computador.\n- Raiz Confiável e Intermediárias.\n- A1 em arquivo, A3 em token.',
  },
  diagrama: {
    titulo: 'Erro de certificado',
    nos: [
      { forma: 'inicio', texto: 'Aviso de certificado inválido' },
      { forma: 'decisao', texto: 'Expirado, nome errado ou raiz não confiável?' },
      { forma: 'passo', texto: 'Corrigir validade, nome ou instalar a raiz' },
      { forma: 'fim', texto: 'Testar e registrar a validade' },
    ],
    descricao: 'Valide as três coisas.',
  },
  exemplo: {
    titulo: 'Instalar certificado',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'certutil -addstore -f Root C:\\\\certs\\\\raiz-empresa.cer\n\nRoot "Autoridades de Certificação Raiz Confiáveis"\nCertificado "Raiz Empresa" adicionado ao repositório.',
    },
    comentarios: [
      { linha: 1, texto: 'Instala a CA raiz no repositório do computador.' },
      { linha: 4, texto: 'Confirmação de instalação.' },
    ],
  },
  guiado: [
    prever(
      'Um certificado A3 fica armazenado onde?',
      'A1 em arquivo; A3 em...',
      ['token', 'em token', 'cartão', 'token ou cartão'],
      'O A3 fica em dispositivo físico com PIN.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que a data errada do PC causa erro de certificado?',
      'Porque o PC pode achar que o certificado ainda não é válido ou já expirou',
      [
        ['Porque a data define a senha do certificado', 'Não define senha.'],
        ['Porque a data muda o nome do certificado', 'Não muda.'],
      ],
      'A validade é comparada com a hora do PC.',
      0,
    ),
  ],
  indep: [
    prever(
      'O que é a CA raiz?',
      'Topo da cadeia',
      ['a autoridade no topo da cadeia', 'autoridade raiz', 'a autoridade certificadora de topo'],
      'É a base da confiança da cadeia.',
      [],
      [],
      'powershell',
    ),
    mc(
      'O que fazer ao receber erro de raiz não confiável em uma ferramenta interna?',
      'Verificar se a CA da empresa está instalada, normalmente distribuída por GPO',
      [
        ['Ignorar o aviso e continuar acessando o sistema', 'Ignorar o aviso é arriscado.'],
        ['Desativar o antivírus do computador do usuário', 'Não resolve.'],
      ],
      'Instale a raiz correta.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva dias(hoje, fim): devolva a quantidade de dias inteiros entre duas datas no formato AAAA-MM-DD (negativo se já expirou).',
    'function dias(hoje, fim) {\n  // seu código aqui\n}',
    'function dias(hoje, fim) {\n  const ms = new Date(fim) - new Date(hoje);\n  return Math.floor(ms / 86400000);\n}',
    'dias',
    [
      { argumentos: ['2026-12-06', '2026-12-16'], esperado: 10 },
      { argumentos: ['2026-12-06', '2026-12-06'], esperado: 0 },
      { argumentos: ['2026-12-06', '2026-12-01'], esperado: -5 },
    ],
    ['Subtraia as datas.', 'Divida por 86400000 e use Math.floor.'],
    'Controlar a validade evita paradas por expiração.',
  ),
  rec: [
    associar(
      'Associe o termo ao significado.',
      [
        ['CA raiz', 'Topo da cadeia de confiança'],
        ['certmgr.msc', 'Certificados do usuário'],
        ['certlm.msc', 'Certificados do computador'],
        ['A3', 'Certificado em token ou cartão'],
      ],
      'Certificados.',
    ),
    completar(
      'Complete o campo que lista os nomes válidos do certificado.',
      'O ___ lista os nomes alternativos do certificado',
      [{ aceitas: ['SAN'], feedback: 'Subject Alternative Name.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique o que acontece quando o PC não confia na CA raiz.',
    modelo:
      'O navegador ou sistema não consegue validar a cadeia e mostra erro de certificado não confiável, mesmo que o certificado esteja correto, até que a CA raiz da empresa seja instalada nos repositórios confiáveis.',
    rubrica: [
      'Citou a cadeia de confiança',
      'Citou o erro apresentado',
      'Citou a instalação da raiz',
    ],
  },
  resumo: [
    'Certificado liga identidade a chave.',
    'Cadeia termina na CA raiz.',
    'certmgr usuário, certlm computador.',
    'A1 arquivo, A3 token.',
  ],
  cards: [
    ['Usuário?', 'certmgr.msc.'],
    ['Computador?', 'certlm.msc.'],
    ['Raiz?', 'Topo da cadeia.'],
    ['A3?', 'Token.'],
  ],
  conexoes: {
    disciplinas: ['Segurança: PKI e TLS.', 'Redes: HTTPS e proxies.', 'Servidores: ADCS.'],
    profissional: 'Muitos erros de acesso são, na verdade, erros de certificado.',
  },
  extra: {
    contexto:
      'Certificado digital é o "documento de identidade" de máquinas, sites e pessoas. Sem ele válido, o usuário vê o aviso "sua conexão não é particular", o Wi-Fi corporativo não conecta, o acesso a sistemas falha ou uma assinatura digital é recusada.\n\nMuitos desses chamados parecem de rede ou do sistema, mas a causa é um certificado expirado, não confiável ou instalado no lugar errado.',
    fundamentos:
      '**Como um certificado funciona (versão prática)**\n\n- Um certificado liga uma **identidade** (site, usuário, computador) a uma **chave pública**, assinada por uma **Autoridade Certificadora (CA)**.\n- O computador só confia se a CA estiver na lista de **raízes confiáveis** e se o certificado estiver **dentro da validade** e com o **nome correto** (o endereço acessado deve constar nele).\n\n**Onde olhar no Windows:**\n- `certmgr.msc` (usuário) e `certlm.msc` (computador).\n- *Pessoal* guarda certificados próprios; *Autoridades de Certificação Raiz Confiáveis* guarda as CAs em que o PC confia.\n\n**Erros comuns:**\n1. **Expirado:** renovar.\n2. **Cadeia incompleta:** falta instalar a CA intermediária/raiz.\n3. **Nome diferente:** acessar por IP ou apelido que não está no certificado.\n4. **Relógio errado:** o PC acha que o certificado ainda não valeu ou já venceu.\n5. **Chave privada ausente:** o certificado foi importado sem a chave (arquivo .cer em vez de .pfx).\n\n**Segurança:** o arquivo `.pfx` contém a chave privada e tem senha; nunca o envie por canal aberto.',
    casos:
      '**Caso 1 — Wi-Fi corporativo não conecta.**\nO notebook perdeu o certificado de máquina (formatação). Você solicita um novo via processo da empresa ou aciona o agente de acesso remoto para instalar o certificado, depois reconecta.\n\n**Caso 2 — site interno com aviso de segurança.**\nA CA interna não está nas raízes confiáveis daquele computador (máquina fora do domínio). Instalar a raiz resolve; **não** oriente o usuário a "continuar mesmo assim" sem saber a origem.\n\n**Caso 3 — assinatura digital recusada.**\nO certificado do usuário expirou ontem. Abre-se requisição de renovação. Orientar a trocar a data do PC seria gambiarra e quebra segurança.',
  },
});
