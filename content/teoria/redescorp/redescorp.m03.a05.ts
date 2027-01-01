import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'redescorp.m03.a05',
  resumo:
    'Segmentação, DMZ e Zero Trust: zonas de rede, usuários servidores visitantes IoT gerência, ACL, firewall entre zonas, DMZ, menor privilégio, defesa em profundidade, Zero Trust identidade dispositivo contexto, microssegmentação, movimento lateral, ZTNA, NAC, monitoramento, plano de migração.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Dividir para conter',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A **segmentação** divide a rede em **zonas** (usuários, servidores, visitantes, IoT, gerência, DMZ), com **regras explícitas** sobre o que pode passar entre elas. Assim, um **incidente** em uma zona **não se espalha** facilmente para as outras. A **DMZ** é a zona de **serviços expostos à internet** (web, gateway de e-mail, proxies reversos), **isolada** da rede interna. Os princípios que guiam tudo: **menor privilégio**, **defesa em profundidade** e **Zero Trust**: **nada é confiável só por estar "dentro"**; cada acesso é **verificado** por **identidade, dispositivo e contexto**.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Compare uma **rede plana** a um **navio sem compartimentos estanques**: um furo **afunda tudo**. A segmentação cria **compartimentos** com **portas de vedação**: se um deles alaga, **os outros seguem a flutuar**. Já o **Zero Trust** é como **conferir o crachá em cada porta**, e não só na entrada do prédio.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Zona', 'Conteúdo', 'Regras típicas'],
              linhas: [
                [
                  'Usuários',
                  'notebooks e estações',
                  'acessam servidores autorizados e internet filtrada',
                ],
                [
                  'Servidores',
                  'aplicações e bancos',
                  'recebem só o necessário; sem navegação livre',
                ],
                [
                  'Visitantes',
                  'dispositivos de terceiros',
                  '**só internet**, isolados da rede interna',
                ],
                [
                  'IoT/OT',
                  'câmeras, impressoras, sensores',
                  'isolados; acessos mínimos; monitoramento',
                ],
                [
                  'Gerência',
                  'acesso administrativo',
                  'restrito a administradores e estações seguras',
                ],
                [
                  'DMZ',
                  'serviços publicados',
                  'entrada da internet só nela; saída limitada para a rede interna',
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
          titulo: 'Defesa em profundidade e menor privilégio',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Nenhum controle é perfeito; por isso, **várias camadas** se complementam: **segurança física**, **rede segmentada**, **firewall e IPS**, **endpoint (EDR)**, **identidade forte (MFA)**, **patches**, **backups**, **monitoramento** e **pessoas treinadas**. **Menor privilégio** significa conceder **só o acesso necessário**, **pelo tempo necessário**. Em rede, traduz-se em **regras "de quem para quem e por qual porta"**, e não em "tudo liberado entre zonas".',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Camada', 'Exemplo', 'O que protege'],
              linhas: [
                ['Perímetro', 'firewall/NGFW, VPN/ZTNA', 'entrada e saída'],
                ['Rede interna', 'segmentação, NAC, 802.1X', 'movimento lateral'],
                ['Endpoint', 'EDR, criptografia, patches', 'dispositivos'],
                ['Identidade', 'MFA, acesso condicional, PAM', 'contas'],
                ['Aplicação', 'WAF, autenticação forte', 'serviços'],
                ['Dados', 'classificação, criptografia, backup', 'informação'],
                ['Operações', 'SIEM, resposta a incidentes', 'detecção e reação'],
              ],
            },
          ],
        },
        {
          titulo: 'Zero Trust na prática',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Zero Trust** parte de três ideias: **nunca confiar automaticamente**, **sempre verificar** (identidade, dispositivo, localização, risco) e **assumir que haverá violação** (projetar para **limitar o dano**). Na prática: **MFA em tudo**, **acesso por aplicação** (ZTNA) em vez de "rede toda" pela VPN, **verificação de postura do dispositivo**, **microssegmentação** e **monitoramento contínuo**. Não é um **produto**, e sim **uma estratégia** implantada **por etapas**.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modelo tradicional', 'Zero Trust'],
              linhas: [
                [
                  'Confia em quem está dentro da rede',
                  'verifica cada acesso, de onde quer que venha',
                ],
                ['VPN dá acesso amplo à rede', 'acesso **por aplicação**, com contexto'],
                ['Perímetro forte, interior plano', 'segmentação e microssegmentação'],
                ['Identidade verificada uma vez', 'verificação contínua e risco adaptativo'],
                ['Dispositivo sempre confiável', 'postura verificada a cada acesso'],
              ],
            },
          ],
        },
        {
          titulo: 'Microssegmentação e movimento lateral',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **movimento lateral** é a forma como um invasor, depois de entrar em **uma máquina**, **salta para outras** explorando **redes planas** e **permissões excessivas**. A **microssegmentação** aplica **controles por carga de trabalho** (servidor, aplicação, contêiner), e não só por sub-rede: cada servidor **só conversa com o que precisa** (por exemplo, o servidor web fala **só com o aplicativo**, que fala **só com o banco**). Isso **reduz drasticamente** o alcance de um comprometimento.',
            },
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                '# Matriz simples de comunicação permitida entre zonas (dados FICTÍCIOS)\npermitido = {\n    ("Usuarios", "Servidores"):  ["443", "445"],\n    ("Usuarios", "Internet"):    ["80", "443"],\n    ("Visitantes", "Internet"):  ["80", "443"],\n    ("Servidores", "Servidores"):["1433"],          # app -> banco (microssegmentado na prática)\n    ("Gerencia", "Servidores"):  ["22", "3389"],\n}\ndef checar(origem, destino, porta):\n    return porta in permitido.get((origem, destino), [])\n\nfor caso in [("Usuarios","Servidores","443"), ("Visitantes","Servidores","445"), ("Usuarios","Servidores","3389")]:\n    print(caso, "->", "PERMITIDO" if checar(*caso) else "NEGADO")',
              legenda:
                'Uma **matriz de comunicação** é o coração da segmentação: **tudo que não está listado é negado**. Dados fictícios.',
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
          titulo: 'Roteiro: planejar uma segmentação (visão de suporte/projeto)',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Levante o que existe',
                  texto: 'Inventário de ativos, VLANs, fluxos e donos.',
                },
                { titulo: 'Defina zonas e critérios', texto: 'Por função, criticidade e risco.' },
                {
                  titulo: 'Mapeie os fluxos necessários',
                  texto: 'Quem fala com quem, em que porta, por quê.',
                },
                {
                  titulo: 'Desenhe as regras mínimas',
                  texto: 'Permitir o necessário; negar e registrar o restante.',
                },
                {
                  titulo: 'Implemente em etapas',
                  texto: 'Comece em modo monitor; depois bloqueie; zonas de baixo risco primeiro.',
                },
                {
                  titulo: 'Teste e comunique',
                  texto: 'Validar aplicações; avisar as equipes afetadas.',
                },
                {
                  titulo: 'Monitore e ajuste',
                  texto: 'Logs de negações legítimas indicam fluxos esquecidos.',
                },
                {
                  titulo: 'Mantenha e revise',
                  texto: 'Atualizar regras com mudanças e remover exceções antigas.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Leitura de uma negação legítima (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Log FICTÍCIO do firewall interno:\n  10:14:02  NEGADO  origem=10.20.10.57 (Usuarios)  destino=10.20.40.30 (Servidores)  porta=8443\n  10:14:04  NEGADO  (repetido 12x)\n\nPerguntas:\n  1. Essa comunicação é legítima (um sistema novo)? Quem é o dono do destino?\n  2. Há pedido de mudança/justificativa?\n  3. Se sim: criar regra mínima (origem, destino, porta, prazo) e documentar.\n  4. Se não: pode ser varredura/malware: avisar a segurança.',
              legenda:
                'Negações nos logs são **matéria-prima**: indicam **fluxos esquecidos** ou **atividade suspeita**.',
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
                ['Começar pelos ativos mais críticos', 'maior retorno'],
                ['Visitantes e IoT isolados desde o início', 'baixo custo, alto ganho'],
                ['Gerência em rede separada e protegida', 'evita comprometimento administrativo'],
                ['Monitorar antes de bloquear', 'evita quedas'],
                ['Manter matriz e diagrama atualizados', 'suporte e auditoria'],
                ['Revisões periódicas de regras e exceções', 'evita acúmulo'],
                ['Integrar identidade, dispositivo e rede', 'Zero Trust efetivo'],
                ['Exercícios de incidente incluindo segmentação', 'validar a contenção'],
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
                'Segmentação e Zero Trust estão no **centro das estratégias de segurança** atuais. Mesmo no suporte, entender **por que uma regra existe** ajuda a **pedir liberações corretas** e a **não enxergar a segurança como obstáculo**, mas como **parte do serviço**. Também abre portas para **arquitetura de rede e segurança**.',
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
              texto: '**Rede plana**: tudo conversa com tudo.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Regras "any" entre zonas** "temporárias" que viram permanentes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**IoT e câmeras na mesma rede de servidores.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**DMZ com acesso amplo à rede interna.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Bloquear sem monitorar antes**: queda de sistemas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Tratar Zero Trust como um produto** que se compra.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Esquecer o acesso de administração** (gerência) na modelagem.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Segurança excessiva sem comunicação quebra o negócio; segurança frouxa quebra a empresa.** O equilíbrio vem de **mapear fluxos**, **testar** e **comunicar**. Mudanças amplas exigem **janela, reversão e donos envolvidos**.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um ransomware entrou por **uma estação** do Financeiro. Como **servidores estavam em outra zona** com **regras mínimas** (só 443 e 445 de grupos específicos), o malware **não conseguiu** se espalhar para os servidores e o dano ficou **em poucas estações**. Em outra empresa, **rede plana** levou o mesmo ataque a **todo o ambiente**. A **diferença** foi **a segmentação**, definida **antes** do incidente.',
            },
          ],
        },
        {
          titulo: 'Por dentro: arquiteturas e evolução',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O modelo clássico de **perímetro** (castelo e fosso) perde sentido com **nuvem, trabalho remoto e SaaS**. O **NIST SP 800-207** descreve a arquitetura **Zero Trust** com **ponto de decisão de política (PDP)** e **ponto de aplicação (PEP)**; as decisões usam **identidade**, **postura do dispositivo**, **risco** e **contexto**. **SASE/SSE** entrega **ZTNA, proxy seguro e firewall como serviço** a partir da **nuvem**. A **microssegmentação** pode ser feita por **agentes no host**, **firewall distribuído do hipervisor** ou **políticas de contêiner** (network policies), e usa **rótulos/tags** em vez de IPs. **Redes OT/industriais** exigem **zonas e conduítes** (ISA/IEC 62443) por causa de **equipamentos legados**. **Dados e fluxos** devem ser **classificados** para decidir **quem acessa o quê**. A **observabilidade de rede** (NetFlow, captura, NDR) mostra **quem fala com quem** e orienta a **construção das regras**. Em **nuvem**, **grupos de segurança**, **NACLs** e **firewalls gerenciados** implementam segmentação, e **peering/transit** devem respeitar **políticas** entre redes. Começar com **casos de uso de alto valor** (acesso remoto, administradores, ativos críticos) e evoluir por fases é mais realista que um "big bang". Adapte à realidade e à maturidade da sua organização.',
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
                ['Segmentação', 'zonas com regras explícitas; conter o dano'],
                ['DMZ', 'serviços expostos, isolados da rede interna'],
                ['Defesa em profundidade', 'várias camadas complementares'],
                ['Zero Trust', 'nunca confiar, sempre verificar, assumir violação'],
                ['Microssegmentação', 'por carga de trabalho; reduz movimento lateral'],
                ['Implantação', 'monitorar antes de bloquear; por etapas'],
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
                  'Para que serve a DMZ?',
                  'abrigar serviços expostos à internet, isolados da rede interna',
                ],
                [
                  'O que é defesa em profundidade?',
                  'usar várias camadas de controle que se complementam',
                ],
                [
                  'Qual a ideia central do Zero Trust?',
                  'não confiar automaticamente em ninguém nem em nada e verificar cada acesso',
                ],
                [
                  'O que é movimento lateral?',
                  'o invasor saltando de máquina em máquina dentro da rede após a primeira invasão',
                ],
                [
                  'Por que monitorar antes de bloquear ao segmentar?',
                  'para descobrir fluxos legítimos e evitar derrubar sistemas',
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
                'Próxima aula: **Modelo OSI como roteiro de diagnóstico**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
