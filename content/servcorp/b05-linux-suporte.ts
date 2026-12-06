import { associar, completar, mc, montar, prever, programaJs } from '../fundamentos/montar';

export const sv10 = montar({
  id: 'servcorp.m02.a05',
  titulo: 'Linux para o suporte: comandos essenciais',
  objetivo:
    'Navegar no Linux, ler logs, gerenciar serviços e permissões básicas para dar suporte em servidores.',
  pre: ['servcorp.m02.a04'],
  min: 30,
  diag: mc(
    'Qual comando lista arquivos de um diretório no Linux?',
    'ls',
    [
      ['dir /x, que é do Windows', 'É do Windows.'],
      ['cdw, que não existe', 'Não existe.'],
    ],
    'ls lista arquivos.',
    0,
  ),
  simples: {
    titulo: 'O outro servidor',
    texto:
      'Muitos servidores corporativos (web, banco, firewalls) rodam **Linux**.\n\n**Navegação:** `pwd`, `ls -la`, `cd`, `cat`, `less`, `grep`, `find`.\n**Permissões:** `chmod`, `chown`, formato `rwx` para dono, grupo e outros.\n**Processos:** `ps aux`, `top`/`htop`, `kill`.\n**Serviços (systemd):** `systemctl status|start|stop|restart nome`.\n**Logs:** `/var/log`, `journalctl -u nome`, `tail -f`.\n**Rede:** `ip a`, `ip r`, `ss -tulpn`, `ping`, `curl`, `dig`.\n**Disco e memória:** `df -h`, `free -h`, `du -sh`.\n**Acesso:** **SSH** (`ssh usuario@host`), chaves em vez de senha, `sudo` com cuidado.\n\n**Boas práticas:**\n- Use o **menor privilégio**, evite `root`.\n- **Leia** antes de alterar (`cat`, `less`).\n- **Backup** antes de editar configuração.\n- **Comandos destrutivos** (`rm -rf`) exigem atenção.\n- **Registre** as ações.\n\n**Diagnóstico típico:** serviço parado → `systemctl status` → `journalctl` → corrigir configuração → reiniciar → validar.',
    essencial:
      'Aprenda o ciclo: status do serviço, logs, configuração, reinício e validação, com menor privilégio.',
    guiado: 'Serviço fora:\n1. systemctl status.\n2. journalctl.\n3. Config.\n4. Reiniciar.',
    tecnico:
      '`grep` filtra texto; `|` encadeia como no PowerShell. **`tail -f`** acompanha logs. **Permissões 755/644** são comuns. **SELinux/AppArmor** podem bloquear acessos legítimos. **Cron** agenda tarefas. **Atualização** com apt/yum/dnf deve seguir mudança. **Disco cheio** (`df -h`) derruba serviços.',
  },
  analogia: {
    titulo: 'Idioma diferente',
    texto:
      'Linux é como outro idioma para os mesmos conceitos: serviços, logs, redes e permissões existem, só os comandos mudam.',
    limites:
      'Em outro idioma você traduz palavras; no Linux, o mesmo diagnóstico usa outras ferramentas.',
  },
  demo: {
    titulo: 'Permissão rwx',
    instrucoes: 'Converte a permissão numérica para letras.',
    simulacao: {
      tipo: 'js',
      codigo:
        'function rwx(n) {\n  return [4, 2, 1].map((b, i) => (n & b ? "rwx"[i] : "-")).join("");\n}\nconsole.log(rwx(7), rwx(5), rwx(4), rwx(0));',
    },
  },
  tecnica: {
    titulo: 'Comandos',
    texto: '- ls, cd, cat, grep.\n- systemctl e journalctl.\n- ip a, ss, df -h.\n- ssh e sudo.',
  },
  diagrama: {
    titulo: 'Serviço parado',
    nos: [
      { forma: 'inicio', texto: 'Serviço fora do ar' },
      { forma: 'passo', texto: 'systemctl status' },
      { forma: 'passo', texto: 'journalctl para o erro' },
      { forma: 'fim', texto: 'Corrigir e reiniciar' },
    ],
    descricao: 'Leia o log.',
  },
  exemplo: {
    titulo: 'Status do serviço',
    codigo: {
      linguagem: 'powershell',
      fonte:
        'systemctl status nginx\n● nginx.service - nginx\n   Active: failed (Result: exit-code)\n   Process: 1234 ExecStart=/usr/sbin/nginx (code=exited, status=1/FAILURE)',
    },
    comentarios: [
      { linha: 2, texto: 'Serviço consultado.' },
      { linha: 3, texto: 'Estado: falhou.' },
      { linha: 4, texto: 'Código de saída 1.' },
    ],
  },
  guiado: [
    prever(
      'Qual comando mostra o espaço em disco no Linux?',
      'Espaço',
      ['df -h', 'df'],
      'df -h.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Para que serve o journalctl?',
      'Ler os logs do systemd',
      [
        ['Compactar arquivos', 'Não é isso.'],
        ['Criar usuários', 'Não é isso.'],
      ],
      'Logs de serviços.',
      0,
    ),
  ],
  indep: [
    prever(
      'Qual permissão numérica dá rwx ao dono e r-x a grupo e outros?',
      'Permissão',
      ['755'],
      '755.',
      [],
      [],
      'powershell',
    ),
    mc(
      'Por que evitar trabalhar sempre como root?',
      'Porque um erro pode causar danos graves ao sistema',
      [
        ['Porque root é mais lento', 'Não é isso.'],
        ['Porque root não pode usar SSH', 'Pode.'],
      ],
      'Menor privilégio.',
      1,
    ),
  ],
  desafio: programaJs(
    'Escreva rwx(n): converta um número de 0 a 7 em uma string de 3 caracteres (r, w, x ou -), por exemplo 7 vira "rwx", 5 vira "r-x".',
    'function rwx(n) {\n  // seu código aqui\n}',
    'function rwx(n) {\n  return [4, 2, 1].map((b, i) => (n & b ? "rwx"[i] : "-")).join("");\n}',
    'rwx',
    [
      { argumentos: [7], esperado: 'rwx' },
      { argumentos: [5], esperado: 'r-x' },
      { argumentos: [4], esperado: 'r--' },
      { argumentos: [0], esperado: '---' },
      { argumentos: [6], esperado: 'rw-' },
    ],
    ['4 é leitura, 2 gravação, 1 execução.', 'Use & para testar o bit.'],
    'Permissões são bits.',
  ),
  rec: [
    associar(
      'Associe o comando à função.',
      [
        ['ls', 'Listar arquivos'],
        ['systemctl', 'Gerenciar serviços'],
        ['ss -tulpn', 'Portas em escuta'],
        ['chmod', 'Alterar permissões'],
      ],
      'Linux.',
    ),
    completar(
      'Complete o comando de acesso remoto seguro.',
      '___ acessa servidores com segurança',
      [{ aceitas: ['SSH'], feedback: 'Secure Shell.' }],
      'Três letras.',
      'powershell',
    ),
  ],
  explique: {
    enunciado: 'Explique o ciclo básico de diagnóstico de um serviço no Linux.',
    modelo:
      'Ver o status do serviço com systemctl, ler os logs com journalctl, corrigir a configuração, reiniciar o serviço e validar o funcionamento.',
    rubrica: ['Citou systemctl', 'Citou journalctl', 'Citou reinício e validação'],
  },
  resumo: [
    'systemctl status, logs, reinício.',
    'df -h e free -h.',
    'SSH e sudo.',
    'Menor privilégio.',
  ],
  cards: [
    ['Logs?', 'journalctl.'],
    ['Serviços?', 'systemctl.'],
    ['Disco?', 'df -h.'],
    ['Remoto?', 'SSH.'],
  ],
  conexoes: {
    disciplinas: ['Servidores: Linux.', 'Redes: ss e ip.', 'Segurança: sudo.'],
    profissional: 'Conhecer o básico de Linux amplia a autonomia no suporte.',
  },
  extra: {
    contexto:
      'Muitos servidores, firewalls e equipamentos usam Linux. Mesmo sem ser administrador Linux, você precisa **navegar, ler logs, ver serviços e testar rede**. Aprender o essencial abre portas na carreira e evita ficar dependente de terceiros.',
    fundamentos:
      '**Terminal em 5 grupos de comandos**\n\n1. **Navegação:** `pwd` (onde estou), `ls -l` (listar), `cd pasta`, `cat arquivo`, `less arquivo` (ler em páginas).\n2. **Arquivos:** `cp`, `mv`, `rm` (**sem lixeira!**), `mkdir`, `nano` ou `vim` para editar.\n3. **Buscas e logs:** `grep "erro" arquivo`, `tail -f /var/log/syslog` (acompanhar), `find / -name arquivo`.\n4. **Processos e serviços:** `ps aux`, `top`, `systemctl status nome`, `systemctl restart nome`, `journalctl -u nome -n 50`.\n5. **Rede e sistema:** `ip a`, `ss -tulpn` (portas em escuta), `ping`, `df -h` (disco), `free -h` (memória), `uptime`.\n\n**Permissões:** `ls -l` mostra `-rwxr-xr--`: dono, grupo e outros (r=ler, w=escrever, x=executar). `chmod 640 arquivo` e `chown usuario:grupo arquivo` ajustam.\n\n**Privilégios:** `sudo comando` executa como administrador; use com cuidado e **nunca** rode comandos desconhecidos.\n\n**Boas práticas**\n- Antes de `rm -r` ou `chmod -R`, confira o caminho com `pwd` e `ls`.\n- Edite com **backup** (`cp arquivo arquivo.bak`).\n- Leia o **log** do serviço antes de mudar configuração.',
    casos:
      '**Caso 1 — serviço web parado.**\n`systemctl status nginx` mostra "failed". `journalctl -u nginx -n 30` aponta erro de sintaxe no arquivo de configuração. Corrige-se, executa-se `nginx -t` e `systemctl restart nginx`.\n\n**Caso 2 — disco cheio.**\n`df -h` mostra `/var` a 100%. `du -sh /var/log/*` revela um log gigante. Roda-se a rotação ou compacta-se com aprovação.\n\n**Caso 3 — porta não responde.**\n`ss -tulpn | grep 443` mostra que ninguém escuta na 443: o serviço não subiu. Não era firewall.',
  },
});
