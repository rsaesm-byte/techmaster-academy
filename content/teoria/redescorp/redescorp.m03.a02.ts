import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m03.a02',
  resumo:
    '802.1X, RADIUS e NAC: autenticação antes do acesso, suplicante, autenticador, servidor de autenticação, EAP PEAP EAP-TLS, WPA2 WPA3 Enterprise versus Personal PSK, NPS, ISE, ClearPass, integração com AD, certificados, VLAN dinâmica, MAB, postura, quarentena, diagnóstico de falhas de autenticação.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Provar quem é antes de entrar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **802.1X** exige **autenticação antes de liberar o acesso** à rede, **cabeada ou Wi-Fi**. Em vez de qualquer pessoa plugar um cabo e entrar, ou de todos compartilharem **uma senha de Wi-Fi**, cada usuário ou dispositivo **apresenta credenciais individuais**. Isso permite **identificar quem** está na rede, **aplicar políticas por perfil** (VLAN, ACL) e **revogar** o acesso individualmente. O **NAC** (*Network Access Control*) vai além: verifica também a **postura do dispositivo** (antivírus, patches, criptografia) antes de liberar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como a **portaria de um prédio comercial** com **catraca e crachá**: você **aproxima o crachá** (credencial), a catraca **consulta o sistema** (servidor RADIUS) e **libera só os andares** a que você tem direito. Sem crachá válido, **a catraca não abre** (ou leva a uma **sala de visitantes**).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Papel', 'Quem é', 'Exemplo'],
              linhas: [
                ['Suplicante', 'o cliente que pede acesso', 'notebook, telefone, impressora'],
                [
                  'Autenticador',
                  'equipamento que **controla a porta**',
                  'switch (cabeado) ou AP/controladora (Wi-Fi)',
                ],
                [
                  'Servidor de autenticação',
                  'decide e informa a política (**RADIUS**)',
                  'NPS (Windows), ISE, ClearPass, FreeRADIUS',
                ],
                [
                  'Diretório/PKI',
                  'fonte de identidades e certificados',
                  'Active Directory, Entra ID, ADCS',
                ],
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
          titulo: 'Métodos de autenticação (EAP)',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Método', 'Credencial', 'Segurança e operação'],
              linhas: [
                [
                  'PEAP (MSCHAPv2)',
                  'usuário e senha do AD, dentro de túnel TLS',
                  'simples; depende de **validar o certificado do servidor** no cliente',
                ],
                [
                  'EAP-TLS',
                  '**certificado** do usuário e/ou da máquina',
                  '**mais seguro** (sem senha); exige PKI e gestão de certificados',
                ],
                [
                  'EAP-TTLS',
                  'usuário/senha em túnel',
                  'flexível; menos comum em ambientes Windows',
                ],
                [
                  'MAB (MAC Authentication Bypass)',
                  'endereço MAC',
                  'para dispositivos **sem suplicante** (impressoras, IoT); **fraco**, use com restrições',
                ],
              ],
              legenda:
                'O **EAP-TLS** é a melhor prática para dispositivos corporativos gerenciados; **MAB** deve ser a **exceção**, com **VLAN restrita**.',
            },
            {
              tipo: 'texto',
              texto:
                'O **WPA2/WPA3-Enterprise** é Wi-Fi com 802.1X (credenciais **individuais**), enquanto o **Personal (PSK)** usa **uma senha compartilhada**: quando alguém sai da empresa ou a senha vaza, **é preciso trocá-la em todos os dispositivos**. O **WPA3** melhora a proteção contra ataques de dicionário (SAE) e oferece modo **Enterprise de 192 bits**.',
            },
          ],
        },
        {
          titulo: 'Como o fluxo acontece',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'O cliente se conecta',
                  texto:
                    'Na porta do switch ou no SSID, mas **só o tráfego de autenticação** é permitido.',
                },
                {
                  titulo: 'O autenticador pede identidade',
                  texto: 'Via EAP, o cliente responde com sua identidade.',
                },
                {
                  titulo: 'O autenticador encaminha ao RADIUS',
                  texto: 'Mensagens de acesso com os dados do cliente.',
                },
                {
                  titulo: 'O servidor valida',
                  texto: 'Consulta o AD, valida certificado/senha e aplica políticas.',
                },
                {
                  titulo: 'O servidor responde',
                  texto: '**Accept** (com atributos: VLAN, ACL) ou **Reject**.',
                },
                {
                  titulo: 'O autenticador libera o acesso',
                  texto: 'Coloca a porta/cliente na **VLAN** e regras indicadas.',
                },
              ],
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Se o **servidor RADIUS** ficar indisponível, **ninguém autentica**. Por isso, ele precisa de **redundância** e de uma política de **falha** (o que fazer quando não há resposta).',
            },
          ],
        },
        {
          titulo: 'Sintomas comuns de falha',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Onde investigar'],
              linhas: [
                [
                  'Falha após troca de senha',
                  'senha antiga armazenada no perfil Wi-Fi',
                  'remover/refazer o perfil',
                ],
                [
                  'Certificado expirado ou ausente (EAP-TLS)',
                  'falta de renovação/autoenrollment',
                  'certificados do cliente',
                ],
                [
                  '"Não confia no servidor"',
                  'CA raiz não instalada, nome do servidor incorreto',
                  'certificados do servidor RADIUS e GPO',
                ],
                [
                  'Usuário autentica, mas cai na VLAN errada',
                  'política no RADIUS',
                  'regras e atributos retornados',
                ],
                ['Conta bloqueada/desabilitada', 'AD', 'estado da conta'],
                [
                  'Tudo falha ao mesmo tempo',
                  'servidor RADIUS/AD/link',
                  'disponibilidade do servidor e logs',
                ],
                [
                  'Impressora/IoT sem acesso',
                  'sem suplicante, sem MAB',
                  'política de exceção controlada',
                ],
              ],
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
          titulo: 'Roteiro: "não consigo conectar ao Wi-Fi corporativo"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Defina o escopo',
                  texto: 'Um usuário ou vários? Só Wi-Fi ou também cabeado?',
                },
                {
                  titulo: 'Leia a mensagem exata',
                  texto: 'Credencial inválida, certificado, tempo esgotado?',
                },
                { titulo: 'Confirme a conta', texto: 'Ativa, senha atual, sem bloqueio.' },
                {
                  titulo: 'Veja o perfil do cliente',
                  texto: 'Perfil antigo, método configurado, validação do servidor.',
                },
                {
                  titulo: 'Veja o certificado do dispositivo',
                  texto: 'Existe, é válido e emitido pela CA correta?',
                },
                {
                  titulo: 'Veja os logs do RADIUS',
                  texto: 'Motivo da recusa (regra, credencial, certificado).',
                },
                {
                  titulo: 'Confirme a hora do cliente',
                  texto: 'Relógio errado invalida certificados.',
                },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Horário, usuário, dispositivo, mensagem, motivo no log.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Lendo um log de RADIUS (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Log FICTÍCIO de autenticação (RADIUS):\n  Hora: 08:31:12   Usuário: ana.souza   Dispositivo: NB-0457   Autenticador: AP-3B-02   SSID: Corporativo\n  Método: EAP-TLS\n  Resultado: REJEITADO\n  Motivo: certificado do cliente expirado (NotAfter 2026-12-31)\n\nLeitura:\n  - A conta está ok, a falha é do CERTIFICADO do dispositivo.\n  - Ação: renovar/reemitir o certificado (autoenrollment/gerência de dispositivo), validar a cadeia e testar.\n  - Prevenção: alerta de expiração e renovação automática.',
              legenda:
                'O log do **servidor** costuma trazer **o motivo exato**; aprender a lê-lo economiza **horas**. Dados fictícios.',
            },
          ],
        },
        {
          titulo: 'Boas práticas',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['802.1X com EAP-TLS para dispositivos corporativos', 'sem senhas, mais seguro'],
                ['Validar o certificado do servidor no cliente', 'evita "evil twin"'],
                ['RADIUS redundante', 'disponibilidade'],
                ['VLAN dinâmica por perfil', 'política consistente'],
                ['Visitantes e IoT em segmentos restritos', 'reduz risco'],
                ['MAB só como exceção, com VLAN limitada', 'controle'],
                ['Certificados com renovação automática e alertas', 'evita quedas'],
                ['Monitorar falhas de autenticação', 'detecção precoce e ataques'],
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
                'Chamados de **"não conecta"** frequentemente são **certificados, senhas ou políticas de NAC**. Quem entende o **fluxo 802.1X** e lê **logs do RADIUS** vira **referência** e conversa de igual para igual com **segurança e rede**.',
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
              texto: '**Desativar a validação do certificado do servidor** "para funcionar".',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Senha de Wi-Fi compartilhada** como único controle.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**MAB em tudo**: MAC é fácil de falsificar.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**RADIUS único**: um ponto de falha que derruba o acesso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Certificados sem renovação** e sem alerta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Exceções permanentes** de NAC sem dono.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Liberar acesso "temporário" sem prazo.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Não crie exceções por pressão.** Se alguém pedir acesso liberado "sem 802.1X" porque "é urgente", siga o **processo de exceção** (aprovação, prazo, VLAN restrita). Exceções sem controle se tornam **portas abertas**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Numa segunda-feira, **centenas de notebooks** pararam de conectar ao Wi-Fi corporativo. O **log do RADIUS** mostrou **"certificado do servidor expirado"**: o **certificado do próprio NPS** vencera no fim de semana. Renovado e reimplantado, tudo voltou. O incidente gerou um **inventário de certificados** com **alertas** e a **redundância** do servidor RADIUS.',
            },
          ],
        },
        {
          titulo: 'Por dentro: EAP, RADIUS e CoA',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **RADIUS** (UDP 1812/1813 ou 1645/1646) trafega **Access-Request/Accept/Reject** entre autenticador e servidor, protegido por um **segredo compartilhado** por autenticador; **RADSEC** (RADIUS sobre TLS) é mais seguro. O **EAP** é um **framework**: o autenticador apenas **repassa** as mensagens entre o cliente e o servidor (o **túnel TLS** do PEAP/EAP-TLS termina **no servidor**). O servidor responde com **atributos** (VLAN, ACL, QoS, tempo de sessão). O **CoA** (*Change of Authorization*) permite que o servidor **altere a sessão em curso** (por exemplo, **quarentenar** um dispositivo que perdeu a conformidade). O **NAC** usa **perfilamento** (identificar o tipo de dispositivo por DHCP, MAC, tráfego) e **postura** (agentes e verificações). O **802.1X cabeado** tem **modos**: **single-host, multi-host, multi-domain (telefone + PC) e multi-auth**; há **fallback** (**guest VLAN**, **auth-fail VLAN**, **critical VLAN** quando o servidor cai). O **Wi-Fi Enterprise** suporta **PMF (802.11w)** para proteger quadros de gerência, **fast roaming (802.11r/OKC)** sem refazer todo o handshake. **Certificados** emitidos por **ADCS/MDM** e **templates de autenticação de cliente** são a base do **EAP-TLS**. A implementação varia por fabricante; consulte a documentação e o time de segurança.',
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
                ['802.1X', 'autenticação antes do acesso: suplicante, autenticador, RADIUS'],
                ['EAP-TLS', 'certificado: o mais seguro'],
                ['PEAP', 'usuário/senha em túnel; validar o servidor'],
                ['PSK x Enterprise', 'senha compartilhada x credenciais individuais'],
                ['NAC', 'adiciona perfil e postura do dispositivo'],
                ['RADIUS', 'redundante; o log mostra o motivo da recusa'],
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
                  'Quais os três papéis do 802.1X?',
                  'suplicante, autenticador e servidor de autenticação',
                ],
                [
                  'Qual a vantagem do EAP-TLS?',
                  'usa certificados, eliminando senhas e aumentando a segurança',
                ],
                [
                  'Por que o RADIUS precisa de redundância?',
                  'porque, se cair, ninguém consegue autenticar',
                ],
                ['Por que MAB é um método fraco?', 'porque o endereço MAC é fácil de falsificar'],
                ['Onde ver o motivo da recusa de uma autenticação?', 'nos logs do servidor RADIUS'],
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
                'Próxima aula: **Firewall, proxy e NAT**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
