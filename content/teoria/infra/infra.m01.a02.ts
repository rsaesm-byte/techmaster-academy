import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'infra.m01.a02',
  resumo:
    'Linux no servidor: processos, serviços com systemd e systemctl, journalctl, logs em /var/log, níveis de log, tail, grep, less, disco e memória com df, du e free, permissões, SSH, logrotate, diagnóstico de incidentes e boas práticas de segurança.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'O diário do servidor',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'A maioria dos servidores usa **Linux**. Para operá-lo, três ideias cobrem o dia a dia: **processo** (um programa em execução), **serviço** ou *daemon* (processo que roda em segundo plano, como `nginx` ou `sshd`, controlado pelo **systemd**) e **log** (o arquivo em que o programa **registra o que faz**). Quando algo dá errado, você **lê o que o sistema registrou**, em vez de adivinhar.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'Os logs são a **caixa-preta do avião**: depois de um incidente, os investigadores não adivinham, eles **leem o registro**. E os comandos `systemctl` são o **painel de controle** do avião: ligam, desligam e mostram o estado de cada sistema.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Necessidade', 'Comando', 'O que mostra'],
              linhas: [
                [
                  'Estado de um serviço',
                  '`systemctl status nginx`',
                  'ativo? desde quando? últimas linhas',
                ],
                [
                  'Iniciar, parar, reiniciar',
                  '`systemctl start|stop|restart nginx`',
                  'controla o serviço',
                ],
                ['Iniciar no boot', '`systemctl enable nginx`', 'liga junto com a máquina'],
                ['Logs de um serviço', '`journalctl -u nginx -n 50`', 'últimas 50 linhas'],
                [
                  'Acompanhar ao vivo',
                  '`tail -f /var/log/app.log`',
                  'novas linhas conforme chegam',
                ],
                ['Filtrar erros', '`grep ERROR app.log`', 'só as linhas com ERROR'],
                ['Processos', '`ps aux`, `top`', 'quem usa CPU e memória'],
                ['Disco e memória', '`df -h`, `free -m`', 'espaço e memória livres'],
              ],
              legenda:
                'Os comandos são exemplos de uso comum. Os nomes de serviços e caminhos variam conforme a distribuição e a aplicação.',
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
          titulo: 'Níveis de log',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Nível', 'Uso', 'Exemplo'],
              linhas: [
                ['DEBUG', 'detalhe para desenvolvedores', 'valor da variável x = 3'],
                ['INFO', 'evento normal', 'Servidor iniciado na porta 8080'],
                ['WARN', 'algo estranho, mas funcionando', 'Disco com 85% de uso'],
                ['ERROR', 'uma operação falhou', 'Falha ao conectar no banco'],
                ['FATAL / CRITICAL', 'o serviço não consegue continuar', 'Sem memória: encerrando'],
              ],
            },
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                '2026-11-21 10:03:12 INFO  Servidor iniciado na porta 8080\n2026-11-21 10:03:40 WARN  Fila com 900 itens (limite 1000)\n2026-11-21 10:04:02 ERROR Falha ao conectar no banco: timeout após 5 s\n2026-11-21 10:04:02 ERROR Tentativa 2 de 3\n2026-11-21 10:04:10 INFO  Conexão restabelecida',
              legenda:
                'Uma boa linha de log tem **data e hora**, **nível** e uma **mensagem que explica** o que ocorreu. Dados de exemplo sintéticos.',
            },
          ],
        },
        {
          titulo: 'Lendo logs com filtros',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'shell',
              fonte:
                '# últimas 100 linhas de um serviço\njournalctl -u nginx -n 100 --no-pager\n\n# só erros de hoje\njournalctl -u nginx --since today -p err\n\n# acompanhar ao vivo e filtrar\ntail -f /var/log/app.log | grep --line-buffered ERROR\n\n# contar erros por tipo de mensagem (ideia)\ngrep ERROR /var/log/app.log | cut -d\' \' -f4- | sort | uniq -c | sort -rn | head\n\n# procurar o que aconteceu antes do erro (3 linhas antes e depois)\ngrep -B3 -A3 "timeout" /var/log/app.log',
              legenda:
                'O **pipe** (`|`) encadeia comandos: a saída de um vira a entrada do próximo. `-p err` filtra por prioridade. Exemplos ilustrativos (Linux com systemd); ajuste os caminhos ao seu ambiente.',
            },
          ],
        },
        {
          titulo: 'Permissões e usuários',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'Detalhe'],
              linhas: [
                ['Usuário e grupo', 'cada arquivo tem dono e grupo'],
                ['Permissões', 'leitura (r), escrita (w), execução (x) para dono, grupo e outros'],
                ['`ls -l`', 'mostra, por exemplo, `-rw-r-----`'],
                ['`chmod`, `chown`', 'alteram permissões e dono'],
                ['`sudo`', 'executa um comando como administrador (root), de forma auditável'],
                [
                  'Princípio do menor privilégio',
                  'o serviço roda com o mínimo de poder necessário',
                ],
              ],
              legenda:
                'Exemplo: `-rw-r-----` = o dono lê e escreve; o grupo só lê; os outros **não acessam**.',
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
          titulo: 'Diagnóstico: o site caiu',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme o sintoma',
                  texto: 'Reproduza: a página abre? Qual o erro? Para quantos usuários?',
                },
                {
                  titulo: 'Veja o estado do serviço',
                  texto: '`systemctl status serviço`: ativo, falhou ou reiniciando em laço?',
                },
                {
                  titulo: 'Leia o log recente',
                  texto:
                    '`journalctl -u serviço -n 100` e procure o primeiro `ERROR` (a causa costuma vir antes dos sintomas).',
                },
                {
                  titulo: 'Olhe os recursos',
                  texto: '`df -h` (disco cheio?), `free -m` (memória?), `top` (CPU?).',
                },
                {
                  titulo: 'Formule uma hipótese',
                  texto: '"O disco encheu por causa do log, e o serviço não consegue gravar."',
                },
                {
                  titulo: 'Corrija a causa',
                  texto: 'Libere espaço, ajuste a rotação de logs, corrija a configuração.',
                },
                {
                  titulo: 'Só então reinicie',
                  texto: 'Reiniciar sem entender apaga pistas e o problema volta.',
                },
                {
                  titulo: 'Registre',
                  texto: 'O que houve, o que fez e como evitar (post-mortem simples).',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Automatizando uma checagem simples',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'python',
              fonte:
                'import shutil, sys\n\ndef checar_disco(caminho="/", limite_pct=85):\n    uso = shutil.disk_usage(caminho)\n    pct = uso.used / uso.total * 100\n    if pct >= limite_pct:\n        print(f"ALERTA: {caminho} com {pct:.0f}% de uso")\n        return 1\n    print(f"ok: {caminho} com {pct:.0f}% de uso")\n    return 0\n\ndef contar_erros(arquivo):\n    total = 0\n    with open(arquivo, encoding="utf-8", errors="replace") as f:\n        for linha in f:\n            if " ERROR " in linha:\n                total += 1\n    return total\n\nif __name__ == "__main__":\n    sys.exit(checar_disco())     # código de saída ≠ 0 permite agendar e alertar',
              legenda:
                'O **código de saída** (0 = ok, diferente de 0 = problema) é o que cron, CI e ferramentas de monitoramento leem. Exemplo não executado aqui.',
            },
          ],
        },
        {
          titulo: 'Rotação de logs e segurança de acesso',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Assunto', 'Boa prática'],
              linhas: [
                ['Rotação', '`logrotate` compacta e apaga logs antigos para não encher o disco'],
                [
                  'Acesso remoto',
                  'SSH com **chaves** (não senhas); desabilitar login direto do root',
                ],
                ['Atualizações', 'aplicar correções de segurança com rotina e janela combinada'],
                ['Firewall', 'abrir só as portas necessárias'],
                ['Segredos', 'nunca registrar senhas, tokens ou dados pessoais em logs'],
                ['Auditoria', 'registrar quem executou `sudo` e quando'],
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
                'Em **suporte e infraestrutura**, ler logs é a habilidade que mais acelera o diagnóstico: quem sabe **filtrar, correlacionar horários e achar o primeiro erro** resolve em minutos o que outros levam horas. Também é o que se faz ao **escalar um chamado**: anexar o trecho do log com data e hora, o comando usado e o que já foi testado, sem expor dados sensíveis.',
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
              texto: '**Reiniciar primeiro, investigar depois:** você perde as pistas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Olhar só o último erro:** o primeiro costuma ser a causa; os seguintes, consequência.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Disco cheio por logs** sem rotação: causa clássica de queda.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Rodar tudo como root:** um erro vira desastre. Use o menor privilégio.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**`chmod 777` "para resolver":** libera tudo a todos. Descubra a permissão correta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Comandos destrutivos sem conferir** (`rm -rf`, `kill -9`): confira o caminho e o alvo antes.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Logs com dados pessoais ou senhas:** vazamento esperando acontecer.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Alterar configuração direto em produção, sem registro:** ninguém sabe depois o que mudou. Anote, versione e tenha um caminho de volta (backup do arquivo).',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma aplicação parou às 3h da manhã. O plantonista reiniciou o serviço e ele voltou, mas caiu de novo duas horas depois. Lendo o `journalctl`, viu o primeiro erro às 2h58: **"No space left on device"**. O `df -h` mostrou `/var` a 100%: um arquivo de log de 40 GB sem rotação. A correção definitiva foi configurar o `logrotate` e criar um **alerta em 80% de disco**. O reinício apenas mascarou a causa por um tempo.',
            },
          ],
        },
        {
          titulo: 'Por dentro: processos, sinais e o systemd',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Cada processo tem um **PID** e um processo-pai; o primeiro, o **PID 1**, é o **systemd** nas distribuições modernas, que inicia os serviços conforme **unidades** (`.service`) com suas **dependências** e políticas de reinício (`Restart=on-failure`). Comandos como `kill` enviam **sinais**: `SIGTERM` (15) pede para encerrar com educação, permitindo limpar e fechar conexões; `SIGKILL` (9) encerra à força, sem chance de limpeza (use por último). O **journal** do systemd guarda logs estruturados e binários, consultados com `journalctl`, enquanto muitos programas ainda gravam texto em `/var/log`. O **OOM killer** do kernel encerra processos quando falta memória: uma queda "misteriosa" de serviço muitas vezes aparece em `dmesg` ou no journal como "Out of memory". Em **contêineres**, o log ideal vai para a **saída padrão** (stdout), e a plataforma o coleta.',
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
                ['Serviço', 'systemctl status/start/stop/restart/enable'],
                ['Logs', 'journalctl -u; /var/log; tail -f; grep'],
                ['Níveis', 'DEBUG, INFO, WARN, ERROR, FATAL'],
                ['Diagnóstico', 'sintoma → estado → log → recursos → causa'],
                ['Disco cheio', 'causa clássica; logrotate e alerta'],
                ['Segurança', 'menor privilégio, SSH com chave'],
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
                  'Qual comando mostra se um serviço está ativo?',
                  'systemctl status nome-do-serviço',
                ],
                ['Como acompanhar um log ao vivo?', 'tail -f arquivo.log'],
                [
                  'Por que procurar o primeiro erro do log?',
                  'porque costuma ser a causa; os seguintes são consequência',
                ],
                [
                  'Qual a causa clássica de queda ligada a logs?',
                  'disco cheio por falta de rotação de logs',
                ],
                [
                  'Por que não usar chmod 777 para resolver?',
                  'porque libera acesso total a todos, criando risco de segurança',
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
                'Próxima aula: **Virtualização e contêineres**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
