import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'servcorp.m02.a05',
  resumo:
    'Linux para o suporte: shell, navegação, permissões rwx, chmod, chown, processos, systemd, systemctl, logs, journalctl, rede, ip, ss, curl, dig, disco, df, du, free, SSH com chaves, sudo, menor privilégio, boas práticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Por que o suporte precisa saber Linux',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Muitos servidores corporativos (**web, banco de dados, firewalls, balanceadores, containers**) rodam **Linux**. Você não precisa ser especialista, mas precisa **navegar com segurança**, **ler logs**, **ver serviços e recursos** e **coletar evidências** para escalar bem. O acesso costuma ser por **SSH** (linha de comando remota), então a habilidade central é **ler e interpretar texto** com calma, sem decorar comandos soltos.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'O Linux é como uma **oficina organizada**: tudo é **arquivo** (até dispositivos e processos), cada coisa tem um **lugar** (`/etc` configurações, `/var/log` registros, `/home` pessoas) e cada ferramenta faz **uma coisa bem**, e você **encadeia** ferramentas como **peças de um encaixe** (o pipe `|`).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tarefa', 'Comando (exemplos)'],
              linhas: [
                ['Onde estou? o que tem aqui?', '`pwd`, `ls -la`, `cd`'],
                ['Ler arquivo', '`cat`, `less`, `head`, `tail -f`'],
                ['Procurar texto/arquivo', '`grep`, `find`'],
                ['Processos', '`ps aux`, `top`/`htop`'],
                ['Serviços (systemd)', '`systemctl status nome`'],
                ['Logs', '`journalctl -u nome`, `/var/log`'],
                ['Rede', '`ip a`, `ip r`, `ss -tulpn`, `ping`, `curl`, `dig`'],
                ['Disco e memória', '`df -h`, `du -sh`, `free -h`'],
                ['Acesso remoto', '`ssh usuario@host`'],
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
          titulo: 'Permissões: dono, grupo e outros',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada arquivo tem **dono**, **grupo** e **permissões** para três públicos: **dono (u)**, **grupo (g)** e **outros (o)**, com os bits **r** (ler, 4), **w** (gravar, 2) e **x** (executar/entrar na pasta, 1). Em `-rwxr-x---`, o dono lê/grava/executa, o grupo lê/executa e os outros **não têm acesso**. A forma numérica soma os valores (`750`).',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Modo', 'Significa', 'Exemplo de uso'],
              linhas: [
                ['`600`', 'só o dono lê e grava', 'chaves SSH privadas'],
                ['`640`', 'dono lê/grava; grupo lê', 'arquivos de configuração com segredos'],
                ['`644`', 'todos leem; só o dono grava', 'arquivos públicos comuns'],
                ['`750`', 'dono tudo; grupo lê/executa', 'scripts administrativos'],
                ['`755`', 'todos leem/executam; dono grava', 'programas e diretórios comuns'],
                ['`777`', 'todos podem tudo', '**evitar**: brecha de segurança'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Exemplos de leitura/diagnóstico (seguros)\nls -la /var/www/app           # donos e permissões\nstat /etc/ssh/sshd_config     # detalhes de um arquivo\nid                            # meu usuário e grupos\n\n# Alteração (somente com autorização e registro; prefira o menor privilégio)\n# chmod 640 /caminho/arquivo\n# chown app:app /caminho/arquivo',
              legenda:
                'Comandos de **alteração** aparecem comentados de propósito: só use com autorização e entendimento. Nomes e caminhos são **fictícios**.',
            },
          ],
        },
        {
          titulo: 'Serviços e logs com systemd',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# Estado de um serviço (exemplo: nginx)\nsystemctl status nginx\nsystemctl is-active nginx\nsystemctl is-enabled nginx\n\n# Logs do serviço\njournalctl -u nginx --since "30 min ago" --no-pager | tail -n 50\njournalctl -p err -b --no-pager | tail -n 30     # erros desde o último boot\n\n# Reiniciar (mudança: confirme a janela e a autorização)\n# sudo systemctl restart nginx',
              legenda:
                '`status`, `is-active` e `journalctl` são **leitura**. **Reiniciar** pode interromper usuários: só faça dentro do procedimento.',
            },
          ],
        },
        {
          titulo: 'Rede, disco e memória',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                'ip a                       # interfaces e endereços\nip r                       # rotas\nss -tulpn                  # portas em escuta e processos (pode exigir sudo)\nping -c 4 gateway-ou-host  # conectividade básica\ndig exemplo.local          # consulta DNS (domínio fictício)\ncurl -I https://servico.exemplo.local   # cabeçalhos HTTP (endereço fictício)\n\ndf -h                      # espaço por partição\ndu -sh /var/log/*          # o que consome espaço em /var/log\nfree -h                    # memória e swap',
              legenda:
                'Cada comando responde a **uma pergunta**: a interface está no ar? há rota? a porta escuta? o DNS resolve? há espaço? há memória?',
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
          titulo: 'Roteiro: "o serviço no servidor Linux não responde"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Acesse com segurança',
                  texto: 'SSH com chave e seu usuário pessoal, não contas compartilhadas.',
                },
                {
                  titulo: 'Veja recursos',
                  texto: '`df -h`, `free -h`, `top`: disco cheio ou memória esgotada.',
                },
                {
                  titulo: 'Veja o serviço',
                  texto: '`systemctl status`: ativo, falhou, reiniciando?',
                },
                {
                  titulo: 'Leia os logs',
                  texto: '`journalctl -u serviço` e `/var/log`: o primeiro erro, não o último.',
                },
                {
                  titulo: 'Veja a rede',
                  texto: '`ss -tulpn` (a porta escuta?), `ping`, `dig`, `curl`.',
                },
                {
                  titulo: 'Veja mudanças recentes',
                  texto: 'Atualizações, configuração, certificados vencidos.',
                },
                {
                  titulo: 'Não "conserte" às cegas',
                  texto: 'Reinício e edição só com autorização e registro.',
                },
                {
                  titulo: 'Escale com evidências',
                  texto: 'Copie as linhas relevantes dos logs, horário e comandos usados.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Lendo um log (simulado)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Log FICTÍCIO do serviço "app" (resumo):\n  10:02:11 INFO  iniciando app v3.4\n  10:02:12 INFO  conectando ao banco db-01:5432\n  10:02:17 ERROR conexão recusada por db-01:5432\n  10:02:17 WARN  nova tentativa em 5s\n  10:02:22 ERROR conexão recusada por db-01:5432\n  10:02:22 FATAL sem banco de dados; encerrando\n\nLeitura:\n  - O primeiro erro relevante é "conexão recusada por db-01:5432".\n  - A causa provável NÃO está no app: o banco (ou a rede/firewall) deve ser verificado.\n  - Próximos passos: testar a porta (ss/curl/nc a partir do app), ver o serviço do banco, acionar o responsável.',
              legenda:
                'Treine a **leitura de causa e consequência** em logs: o **primeiro erro** costuma explicar os seguintes.',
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
                [
                  'Conta pessoal + `sudo` só quando necessário',
                  'rastreabilidade e menor privilégio',
                ],
                ['SSH com chaves (sem senha), MFA quando possível', 'segurança'],
                ['Proteger a chave privada (`600`, frase secreta)', 'impedir o roubo de acesso'],
                ['Evitar `rm -rf`, `chmod -R 777`, e editar sem backup', 'erros destrutivos'],
                ['Ler antes de alterar', 'comandos de leitura primeiro'],
                [
                  'Copiar arquivo antes de editar (`cp arquivo arquivo.bak-data`)',
                  'reversão rápida',
                ],
                ['Registrar o que fez', 'auditoria e conhecimento'],
                ['Usar ambientes de teste para aprender', 'sem risco'],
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
                'Mesmo que o time de servidores cuide do Linux, é o **suporte** que costuma receber o primeiro alerta. Com **leitura de logs, checagem de recursos e de rede**, você chega ao escalonamento com **evidências**: "o disco `/var` está 98% cheio desde às 10h; os logs mostram falha ao gravar" vale muito mais do que "o servidor caiu".',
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
            { tipo: 'destaque', variante: 'erro', texto: '**Usar `root` para tudo.**' },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**`chmod -R 777` "para funcionar":** abre a porta para qualquer um.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Colar comandos da internet sem entender.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Apagar logs para "liberar espaço"** sem saber o impacto e sem política.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Reiniciar serviço em produção** sem janela ou aviso.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Guardar senhas em scripts, histórico ou arquivos abertos.**',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Editar arquivos de configuração sem cópia de segurança.**',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**No Linux, comandos destrutivos não pedem confirmação** e não têm lixeira. Antes de qualquer `rm`, `mv` em massa ou `dd`, **releia o comando**, confira o diretório (`pwd`) e tenha backup.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Um serviço web caiu de madrugada. O analista rodou `df -h` e viu `/var` a **100%**: os logs de uma aplicação haviam crescido sem rotação. Ele **coletou evidências**, **escalou** ao time responsável (que ajustou a **rotação de logs** e liberou espaço com segurança) e registrou o incidente. Se tivesse apagado arquivos às cegas, poderia ter removido **logs de auditoria** necessários ou **arquivos em uso**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: processos, descritores e journald',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'No Linux, **tudo é arquivo**, e os processos enxergam o sistema por **descritores de arquivo**. O **systemd** é o gerenciador de serviços: **units** descrevem como iniciar, reiniciar e com quais **dependências** cada serviço sobe. O **journald** guarda logs **estruturados** consultáveis por unidade, prioridade e período; o `rsyslog` e os arquivos em `/var/log` continuam comuns. As **permissões** são verificadas pelo kernel (com **UID/GID**), e mecanismos adicionais como **SELinux/AppArmor** e **capabilities** reforçam o isolamento. O **`sudo`** registra quem executou o quê (em `/var/log/auth.log` ou no journal), o que dá **auditoria**. O **SSH** autentica por **chaves públicas/privadas**, e o arquivo `~/.ssh/authorized_keys` lista quem pode entrar; `sshd_config` define regras (por exemplo, proibir login direto do root). **Containers** compartilham o kernel do host e têm seus próprios namespaces. As distribuições (Ubuntu, RHEL, Debian...) diferem em gerenciadores de pacotes e pequenos detalhes: confirme na documentação da que você usa.',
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
                ['Tudo é arquivo', 'estrutura: /etc, /var/log, /home'],
                ['Permissões', 'rwx para dono, grupo e outros; evitar 777'],
                ['Serviços', 'systemctl status; logs com journalctl'],
                ['Rede', 'ip, ss, ping, dig, curl'],
                ['Disco e memória', 'df -h, du -sh, free -h'],
                ['Segurança', 'conta pessoal, sudo mínimo, SSH com chaves'],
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
                  'O que significa o modo 640?',
                  'dono lê e grava, grupo lê e outros não têm acesso',
                ],
                [
                  'Qual comando mostra o estado de um serviço no systemd?',
                  'systemctl status nome-do-serviço',
                ],
                [
                  'Por que evitar chmod 777?',
                  'porque dá acesso total a qualquer usuário, uma brecha de segurança',
                ],
                ['Como ver quais portas estão em escuta?', 'com ss -tulpn'],
                [
                  'Por que ler o primeiro erro de um log?',
                  'porque costuma explicar os erros seguintes',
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
                'Próxima aula: **PKI e ADCS: emitir, renovar e diagnosticar certificados**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
