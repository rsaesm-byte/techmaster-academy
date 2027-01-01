import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m03.a01',
  resumo:
    'PKI e ADCS: certificados X.509, autoridade certificadora, CA raiz offline, CA emissora, cadeia de confiança, CSR, chave privada, templates, autoenrollment, SAN, CRL, OCSP, expiração, renovação, diagnóstico com certutil, TLS, armazenamento de certificados.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Confiança que se verifica',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma **PKI** (*Public Key Infrastructure*) é o conjunto de **autoridades certificadoras (CAs)**, políticas e processos que **emitem, distribuem, renovam e revogam certificados digitais**. Um certificado **amarra uma identidade** (um servidor, pessoa ou dispositivo) a uma **chave pública**, assinado por uma CA em que os clientes **confiam**. É a base de **HTTPS/TLS**, **Wi-Fi corporativo**, **VPN**, **assinatura de e-mail e documentos** e **autenticação por cartão**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Um certificado é como um **documento de identidade emitido por um cartório**. Você confia no documento porque confia no **cartório** (a CA) e porque ele está **dentro da validade**, **não foi cancelado** e **tem o seu nome**. Em uma empresa, o **cartório interno** (ADCS) atende os sistemas internos; para a internet, usa-se um **cartório público**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Elemento', 'Papel'],
              linhas: [
                ['CA raiz', 'âncora de confiança; idealmente **offline** e muito protegida'],
                ['CA emissora (subordinada)', 'emite os certificados do dia a dia; online (ADCS)'],
                ['Certificado', 'identidade + chave pública + validade, assinado pela CA'],
                ['Chave privada', 'segredo que **nunca sai** do dono'],
                ['CSR', 'pedido de certificado (contém a chave pública)'],
                ['Template', 'modelo que define finalidade, validade e quem pode solicitar'],
                ['CRL / OCSP', 'formas de informar certificados **revogados**'],
                ['Autoenrollment', 'emissão e renovação automáticas por GPO'],
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'conceitos',
      titulo: 'Conceitos',
      icone: '🧠',
      cor: 'verde',
      secoes: [
        {
          titulo: 'Fluxo de emissão e cadeia de confiança',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'O solicitante gera o par de chaves e o CSR',
                  texto: 'A chave privada fica com ele; só a pública vai no pedido.',
                },
                {
                  titulo: 'A CA valida a solicitação',
                  texto: 'Regras do template, permissões e, às vezes, aprovação manual.',
                },
                { titulo: 'A CA assina o certificado', texto: 'Com a chave da CA emissora.' },
                {
                  titulo: 'O certificado é instalado com a chave privada',
                  texto: 'No servidor ou no dispositivo.',
                },
                {
                  titulo: 'O cliente valida a cadeia',
                  texto: 'Certificado → CA emissora → CA raiz confiável.',
                },
                {
                  titulo: 'O cliente verifica validade, nome e revogação',
                  texto: 'Data, SAN/nome do host e CRL/OCSP.',
                },
              ],
            },
            {
              tipo: 'texto',
              texto:
                'Se **qualquer elo** falha (CA raiz não confiável, intermediária ausente, nome diferente, vencido, revogação inacessível), o cliente exibe **erro de certificado**. O **nome** validado hoje é o **SAN** (*Subject Alternative Name*), e não só o campo "CN".',
            },
          ],
        },
        {
          titulo: 'Revogação e disponibilidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **CRL** (lista de revogação) e o **OCSP** (consulta online) informam se um certificado foi **revogado** antes do prazo. Os certificados trazem as **URLs** desses pontos de distribuição. Se eles ficarem **inacessíveis** (CA raiz offline com CRL vencida, firewall bloqueando, servidor web da CRL parado), a validação pode **falhar** e causar **erros em massa**, mesmo com os certificados corretos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  'Aviso de "certificado não confiável"',
                  'CA raiz/intermediária não instalada no cliente',
                ],
                ['"Nome não corresponde"', 'SAN não inclui o nome usado para acessar'],
                ['Certificado expirado', 'falta de renovação/monitoramento'],
                ['Falha de revogação', 'CRL/OCSP inacessível ou vencida'],
                ['Autoenrollment não emite', 'permissão no template, GPO, conectividade com a CA'],
                [
                  'Erro só em alguns clientes',
                  'relógio errado, repositório de confiança diferente',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Diagnóstico com ferramentas do sistema',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Certificados instalados (leitura) no repositório do computador\nGet-ChildItem Cert:\\LocalMachine\\My |\n    Select-Object Subject, NotAfter, Thumbprint |\n    Sort-Object NotAfter\n\n# Certificados que vencem em 30 dias\n$limite = (Get-Date).AddDays(30)\nGet-ChildItem Cert:\\LocalMachine\\My | Where-Object { $_.NotAfter -lt $limite } |\n    Select-Object Subject, NotAfter\n\n# Verificação da cadeia e dos pontos de revogação de um arquivo de certificado (exemplo)\ncertutil -verify -urlfetch C:\\Temp\\servidor.cer',
              legenda:
                'Comandos de **leitura**. `certutil -verify -urlfetch` testa a cadeia e **busca CRL/OCSP**, mostrando onde a validação falha. Caminhos e nomes são fictícios.',
            },
          ],
        },
      ],
    },
    {
      id: 'pratica',
      titulo: 'Na prática',
      icone: '🔬',
      cor: 'roxo',
      secoes: [
        {
          titulo: 'Roteiro: "erro de certificado em um serviço interno"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Leia o erro exato', texto: 'Expirado, nome, não confiável, revogação?' },
                {
                  titulo: 'Veja o certificado apresentado',
                  texto: 'Emissor, validade, SAN, uso da chave.',
                },
                {
                  titulo: 'Compare o nome acessado com o SAN',
                  texto: 'Acessar por IP ou apelido costuma falhar.',
                },
                {
                  titulo: 'Veja a cadeia',
                  texto: 'A intermediária vem junto? A raiz está nos clientes?',
                },
                { titulo: 'Teste a revogação', texto: 'CRL/OCSP acessíveis a partir do cliente?' },
                { titulo: 'Confirme a data do cliente', texto: 'Relógio errado gera erro.' },
                {
                  titulo: 'Veja o template e o autoenrollment',
                  texto: 'Quem pode solicitar? A renovação está ativa?',
                },
                {
                  titulo: 'Renove com o processo aprovado',
                  texto: 'Troca de certificado em produção é mudança.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Inventário de validade (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Dados fictícios: quais certificados exigem ação nos próximos 45 dias?\nfrom datetime import date, timedelta\n\nhoje = date(2027, 1, 10)\ncerts = [\n    ("portal.empresa.local", date(2027, 1, 25)),\n    ("vpn.empresa.local",    date(2027, 6, 2)),\n    ("erp.empresa.local",    date(2027, 2, 15)),\n]\nfor nome, venc in sorted(certs, key=lambda x: x[1]):\n    dias = (venc - hoje).days\n    estado = "URGENTE" if dias <= 15 else "PLANEJAR" if dias <= 45 else "ok"\n    print(f"{nome:24s} vence em {dias:4d} dias  [{estado}]")',
              legenda:
                'Um **inventário com dono e data** evita o problema clássico: **certificado vencido que derruba um serviço**. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de PKI',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['CA raiz offline e protegida', 'comprometer a raiz compromete tudo'],
                ['Templates com o mínimo necessário', 'menos risco de uso indevido'],
                ['Chaves privadas protegidas (HSM/TPM quando possível)', 'impedir cópia'],
                ['Inventário e alertas de expiração', 'evitar vencimentos'],
                ['Validade proporcional ao risco', 'equilíbrio entre segurança e operação'],
                ['Monitorar CRL/OCSP', 'disponibilidade'],
                ['Autoenrollment com permissões restritas', 'controle de quem emite'],
                ['Separar certificado interno de público', 'cada um com o seu uso'],
              ],
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Certificados aparecem em **instalações de agentes, VPN, Wi-Fi, impressoras, portais internos e assinatura**. Quem entende **cadeia, SAN, validade e revogação** resolve "erro de certificado" em minutos e evita o pedido perigoso de **"ignorar o aviso"**. Também é competência central em **segurança** e **infraestrutura**.',
            },
          ],
        },
      ],
    },
    {
      id: 'cuidados',
      titulo: 'Erros e cuidados',
      icone: '⚠️',
      cor: 'vermelho',
      secoes: [
        {
          titulo: 'Armadilhas',
          blocos: [
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Certificado vencido em produção** por falta de inventário e alertas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Clicar em "continuar mesmo assim"** e ensinar o usuário a ignorar avisos.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar chave privada em pasta compartilhada** ou enviá-la por e-mail.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reutilizar a mesma chave** e o mesmo certificado em vários servidores.',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**CA raiz online e sem proteção.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Emitir certificados com nome genérico** ("*") sem necessidade.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Desconsiderar o ponto de revogação** ao mudar firewall ou servidor web.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**A chave privada é o segredo que vale.** Quem a tem se passa pelo servidor. Se houver suspeita de exposição, **revogue, reemita** e trate como incidente de segurança.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa madrugada, diversos serviços internos passaram a falhar com erro de certificado. A causa: a **CRL da CA emissora expirou** porque a tarefa de publicação parou. Os certificados estavam corretos, mas **os clientes não conseguiam validar a revogação**. Republicada a CRL e criado um **alerta de validade**, tudo voltou. A **lição**: a PKI tem **datas de vencimento em várias camadas**, não só nos certificados dos servidores.',
            },
          ],
        },
        {
          titulo: 'Por dentro: X.509, assinatura e extensões',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um certificado **X.509** contém **sujeito**, **emissor**, **número de série**, **período de validade**, **chave pública**, **algoritmos** e **extensões**: **Key Usage / Extended Key Usage** (para que serve: autenticação de servidor, de cliente, assinatura de código, e-mail), **SAN** (nomes válidos), **pontos de distribuição de CRL**, **acesso a informações da autoridade (AIA)** com a URL da CA emissora e do OCSP. A **assinatura** da CA cobre todo o conteúdo; a validação verifica a assinatura **em cadeia** até uma âncora confiável. O **ADCS** suporta **CA autônoma** e **CA corporativa** integrada ao AD (com templates e autoenrollment), **Web Enrollment**, **NDES** (para dispositivos de rede) e **respondedor online (OCSP)**. Uma **PKI em dois níveis** (raiz offline + emissora) é o desenho comum. Em segurança ofensiva, **templates mal configurados** podem permitir **escalonamento de privilégio**, por isso a **revisão de templates** é uma prática de *hardening*. Consulte a documentação oficial e o time de segurança antes de qualquer alteração.',
            },
          ],
        },
      ],
    },
    {
      id: 'revisao',
      titulo: 'Resumo e revisão',
      icone: '🧰',
      cor: 'ciano',
      secoes: [
        {
          titulo: 'Cola de estudo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'O que lembrar'],
              linhas: [
                ['PKI', 'CAs, políticas e processos de certificados'],
                ['Cadeia', 'certificado → emissora → raiz confiável'],
                ['SAN', 'nomes válidos do certificado'],
                ['CRL/OCSP', 'revogação; precisa estar acessível'],
                ['Autoenrollment', 'emissão/renovação automática por GPO'],
                ['Chave privada', 'nunca sai do dono'],
              ],
            },
          ],
        },
        {
          titulo: 'Autoteste',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Pergunta', 'Resposta'],
              linhas: [
                [
                  'O que é um CSR?',
                  'o pedido de certificado, que contém a chave pública do solicitante',
                ],
                [
                  'Por que a CA raiz costuma ficar offline?',
                  'porque comprometê-la compromete toda a PKI',
                ],
                ['Para que serve o SAN?', 'listar os nomes para os quais o certificado é válido'],
                [
                  'O que pode acontecer se a CRL ficar inacessível?',
                  'a validação de revogação pode falhar e causar erros em massa',
                ],
                [
                  'Por que não se deve ignorar avisos de certificado?',
                  'porque o aviso pode indicar falsificação ou erro de configuração real',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Para continuar',
          blocos: [
            {
              tipo: 'lista',
              itens: [
                'Faça os exercícios e os desafios da aula.',
                'Próxima aula: **Identidade moderna: SSO, MFA e Entra ID**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
