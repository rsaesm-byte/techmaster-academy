import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m02.a05',
  resumo:
    'DNS corporativo: resolução de nomes, registros A AAAA CNAME MX TXT PTR SRV NS SOA, zonas direta e reversa, recursão, cache, TTL, forwarders, DNS do AD, SRV, split-DNS, nslookup, Resolve-DnsName, dig, DNS errado no cliente, propagação, DNS sobre HTTPS, segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'A "lista telefônica" da rede',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **DNS** traduz **nomes** (`erp.empresa.com`) em **endereços IP**, e vice-versa. Quase toda ação na rede começa com uma consulta DNS; por isso, **"a internet não abre" e "o sistema não conecta"** muitas vezes são **DNS**, e não conectividade. Em redes **Windows/AD**, o DNS é **essencial**: clientes localizam **controladores de domínio** por **registros SRV** no DNS. Um cliente apontando para um **DNS público** (ex.: `8.8.8.8`) **não encontra** o domínio interno.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O DNS é como uma **lista telefônica em camadas**: você pergunta ao **atendente local** (DNS recursivo) "qual o telefone da Empresa X?". Se ele **não sabe**, **pergunta a quem sabe** (raiz → domínio → servidor da zona), **anota a resposta por um tempo** (cache) e te passa. Da próxima vez, **responde na hora**, até o prazo (TTL) expirar.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Registro', 'Função', 'Exemplo (fictício)'],
              linhas: [
                ['A / AAAA', 'nome → IPv4 / IPv6', 'erp.empresa.local → 10.20.40.15'],
                ['CNAME', 'apelido para outro nome', 'sistema → erp.empresa.local'],
                ['MX', 'servidores de e-mail do domínio', 'empresa.com → mail.empresa.com'],
                ['TXT', 'SPF, DKIM, DMARC, verificações', 'v=spf1 ...'],
                ['PTR', 'IP → nome (zona reversa)', '15.40.20.10 → erp.empresa.local'],
                ['SRV', 'serviços (AD, telefonia)', '_ldap._tcp.dc._msdcs...'],
                ['NS / SOA', 'servidores autoritativos / dados da zona', 'delegação e controle'],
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
          titulo: 'Cache, TTL e recursão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **TTL** (*Time To Live*) diz **por quanto tempo** uma resposta pode ficar em **cache**. **TTL alto** reduz consultas, mas **atrasa** a propagação de mudanças; **TTL baixo** espalha mudanças rápido, com mais consultas. Antes de **migrar um servidor**, é comum **baixar o TTL** dias antes. Os **clientes** e os **servidores recursivos** guardam cache: por isso, após uma mudança, alguns veem o **nome antigo**. O comando `ipconfig /flushdns` limpa o cache do cliente (não o dos servidores).',
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Consultas de DNS (leitura). Nomes e IPs FICTÍCIOS.\n# Windows:\n#   nslookup erp.empresa.local\n#   Resolve-DnsName erp.empresa.local -Type A\n#   Resolve-DnsName -Name _ldap._tcp.dc._msdcs.empresa.local -Type SRV    (localização dos DCs)\n#   ipconfig /displaydns   |   ipconfig /flushdns\n# Linux:\n#   dig erp.empresa.local\n#   dig @10.20.40.10 erp.empresa.local        (consultar um servidor DNS específico)\n#   dig -x 10.20.40.15                        (reverso/PTR)\n\n# Leitura de um resultado FICTÍCIO:\n#   erp.empresa.local.  300  IN  A  10.20.40.15     <- TTL de 300 s\n#   SERVER: 10.20.40.10#53                            <- qual servidor respondeu',
              legenda:
                '**Consultar um servidor específico** ajuda a comparar respostas entre DNS internos e externos e a achar **inconsistências**.',
            },
          ],
        },
        {
          titulo: 'DNS no Active Directory e split-DNS',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No **AD**, os clientes devem usar **apenas os DNS do domínio** (DCs com DNS integrado), e esses servidores usam **encaminhadores (*forwarders*)** para a internet. Assim, o cliente resolve **nomes internos e externos** pelo mesmo caminho. O **split-DNS** (ou *split-horizon*) responde **de forma diferente** para quem está **dentro** e **fora**: `portal.empresa.com` resolve para um **IP interno** na LAN e para o **IP público** na internet, evitando "hairpin NAT" e expondo menos informação.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável', 'Ação'],
              linhas: [
                [
                  '"Não encontra o domínio" / não loga',
                  'cliente com **DNS público** ou errado',
                  'corrigir o DNS do cliente (DHCP/GPO)',
                ],
                [
                  'Nome resolve para IP antigo',
                  'cache/TTL, registro desatualizado',
                  'limpar cache, atualizar o registro',
                ],
                ['Funciona por IP, falha por nome', 'DNS ou nome digitado', 'testar `nslookup`'],
                [
                  'Só alguns clientes falham',
                  'DNS secundário divergente, VPN com DNS errado',
                  'comparar servidores',
                ],
                [
                  'Nome interno resolve na VPN mas não no Wi-Fi visitante (ou vice-versa)',
                  'split-DNS e política por rede',
                  'revisar a política',
                ],
                ['Email indo para spam', 'SPF/DKIM/DMARC/PTR incorretos', 'revisar TXT e reverso'],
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
          titulo: 'Roteiro: "não abre o sistema pelo nome"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Teste por IP',
                  texto: 'Se acessa por IP, o problema é resolução de nomes.',
                },
                {
                  titulo: 'Veja o DNS do cliente',
                  texto: '`ipconfig /all`: servidores DNS esperados?',
                },
                { titulo: 'Resolva o nome', texto: '`nslookup` ou `Resolve-DnsName` no cliente.' },
                {
                  titulo: 'Compare com outro servidor DNS',
                  texto: 'A resposta difere? Qual servidor está certo?',
                },
                {
                  titulo: 'Veja o registro e o TTL',
                  texto: 'Existe? IP correto? Foi alterado recentemente?',
                },
                {
                  titulo: 'Limpe o cache',
                  texto: '`ipconfig /flushdns` no cliente; aguardar TTL nos servidores.',
                },
                {
                  titulo: 'Veja a rede/VPN',
                  texto: 'O cliente alcança o servidor DNS (porta 53)?',
                },
                {
                  titulo: 'Corrija e registre',
                  texto: 'Registro, escopo DHCP, GPO, encaminhador.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Comparar respostas de dois DNS (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Lógica de comparação (dados FICTÍCIOS; em campo, use nslookup/dig em cada servidor)\nrespostas = {\n    "DNS-1 (10.20.40.10)": {"erp.empresa.local": "10.20.40.15"},\n    "DNS-2 (10.20.40.11)": {"erp.empresa.local": "10.20.40.99"},   # divergente!\n}\nnome = "erp.empresa.local"\nvalores = {srv: dados.get(nome) for srv, dados in respostas.items()}\nprint(valores)\nif len(set(valores.values())) > 1:\n    print("Inconsistência entre servidores DNS: suspeitar de replicação ou registro antigo")',
              legenda:
                'Quando **só alguns clientes** falham, vale **comparar os servidores DNS** que eles usam.',
            },
          ],
        },
        {
          titulo: 'Boas práticas de DNS corporativo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Prática', 'Por quê'],
              linhas: [
                ['Clientes só com DNS internos do domínio', 'AD funcional'],
                ['Forwarders bem definidos e redundantes', 'internet e nomes externos'],
                ['Zonas reversas para servidores', 'e-mail e diagnósticos'],
                ['TTL baixo antes de migrações', 'trocas rápidas'],
                ['Aging e scavenging configurados', 'limpa registros obsoletos'],
                ['Segurança: atualizações dinâmicas seguras', 'evita alteração indevida'],
                ['Monitorar tempo de resposta e falhas', 'detecção precoce'],
                ['Documentar split-DNS e exceções', 'suporte consistente'],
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
                '**DNS** está na raiz de **e-mail, VPN, AD, certificados, nuvem e web**. Saber **consultar, comparar e interpretar** respostas é uma das **habilidades de diagnóstico mais valorizadas**, e explica o famoso "**é sempre o DNS**".',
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
            { tipo: 'destaque', variante: 'erro', texto: '**DNS público no cliente de domínio.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Editar o arquivo hosts** como solução permanente (esconde o problema).',
            },
            { tipo: 'destaque', variante: 'erro', texto: '**TTL alto antes de uma migração.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Registros órfãos** e duplicados por falta de limpeza.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Um único servidor DNS** sem redundância.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Permitir atualização dinâmica não segura.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o reverso (PTR)** de servidores de e-mail.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Alterar DNS afeta tudo.** Registros do AD (SRV, A de DCs) não devem ser alterados sem conhecimento: **login e replicação dependem deles**. Siga o processo e registre mudanças.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Após **migrar o ERP** para um novo servidor, **alguns usuários** ainda abriam o **sistema antigo**. O **TTL** do registro era de **24 horas**. A equipe **baixou o TTL antes**, mas desta vez não. A solução rápida foi **limpar o cache** nos clientes afetados e nos DNS secundários. Na próxima migração, o **TTL foi reduzido 2 dias antes**, e a troca foi **instantânea**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: hierarquia, autoridade e segurança',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O DNS é uma **hierarquia**: **raiz** (`.`) → **TLD** (`.com`, `.br`) → **domínio** → **subdomínios**. Um **servidor recursivo** obtém respostas consultando **servidores autoritativos** em sequência e **guarda em cache**; o **autoritativo** responde por **zonas** que administra (com **NS** e **SOA**). **Zonas** podem ser **primárias e secundárias** (transferência **AXFR/IXFR**) ou **integradas ao AD** (replicadas com o diretório). **Segurança:** **DNSSEC** assina respostas para evitar **falsificação**; **DoT/DoH** (DNS sobre TLS/HTTPS) **criptografam** consultas, mas podem **contornar políticas corporativas** se não forem gerenciados; **ataques comuns** incluem **cache poisoning**, **túnel DNS** (exfiltração de dados) e **DNS amplification** (DDoS). **Filtragem de DNS** bloqueia domínios maliciosos. **Registros de e-mail (SPF, DKIM, DMARC)** vivem em TXT e influenciam a **entregabilidade**. O **DNS do AD** usa **SRV** para localizar **DCs, catálogo global e Kerberos** por **site**. Em **nuvem**, **zonas privadas** e **resolvers condicionais** integram DNS corporativo e de provedores. **Monitoramento** de latência e taxa de falhas de resolução é um bom sinal de saúde. Veja a documentação e as políticas da sua organização.',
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
                ['DNS', 'nome → IP; essencial ao AD'],
                ['Registros', 'A, AAAA, CNAME, MX, TXT, PTR, SRV, NS'],
                ['Cache/TTL', 'TTL baixo antes de migrações'],
                ['Clientes de domínio', 'só DNS internos'],
                ['Split-DNS', 'respostas diferentes por origem'],
                ['Ferramentas', 'nslookup, Resolve-DnsName, dig'],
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
                  'Por que um cliente de domínio com DNS público falha?',
                  'porque não consegue localizar os controladores de domínio pelos registros SRV internos',
                ],
                ['O que é TTL?', 'o tempo pelo qual uma resposta DNS pode ficar em cache'],
                ['Para que serve o registro PTR?', 'para resolver IP em nome (zona reversa)'],
                [
                  'O que é split-DNS?',
                  'responder de forma diferente para clientes internos e externos',
                ],
                [
                  'Qual o primeiro teste para separar DNS de conectividade?',
                  'acessar pelo IP: se funciona, o problema é a resolução de nomes',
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
                'Próxima aula: **Wi-Fi corporativo: bandas, canais e roaming**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
