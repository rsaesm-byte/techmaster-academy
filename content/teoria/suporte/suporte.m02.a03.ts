import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m02.a03',
  resumo:
    'GPO e gerenciamento de dispositivos: políticas de grupo, escopo e herança, ordem de aplicação, filtros, gpupdate e gpresult, impressoras e unidades mapeadas, Intune e MDM, inventário e conformidade, diagnóstico de políticas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Configuração em escala',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Configurar um computador à mão é aceitável; configurar **milhares** não. As **GPOs** (*Group Policy Objects*, políticas de grupo) permitem definir, de forma central, configurações de segurança, aparência, softwares, impressoras, unidades de rede e muito mais, e aplicá-las automaticamente aos computadores e usuários de **OUs** específicas. Em ambientes modernos, ferramentas de **MDM** (como o Intune) fazem algo equivalente para dispositivos gerenciados pela nuvem.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'A GPO é o **regulamento do condomínio**: define regras para todos os apartamentos de um bloco (OU) de uma só vez, sem bater em cada porta. Se um bloco tem regras específicas, elas se somam às gerais.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Tipo de configuração', 'Exemplos'],
              linhas: [
                ['Segurança', 'política de senhas, bloqueio de tela, firewall, restrição de USB'],
                [
                  'Experiência do usuário',
                  'papel de parede, menu iniciar, página inicial do navegador',
                ],
                ['Software', 'instalação e atualização de programas'],
                ['Recursos', 'impressoras, unidades de rede, atalhos'],
                ['Atualizações', 'janelas e comportamento do Windows Update'],
                ['Scripts', 'execução no logon, logoff, inicialização'],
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
          titulo: 'Escopo, herança e ordem (LSDOU)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'pseudocodigo',
              fonte:
                'Ordem de aplicação (a última prevalece em conflito):\n  1. Local            (política local do computador)\n  2. Site             (site do AD)\n  3. Domínio          (todo o domínio)\n  4. OU               (da mais alta para a mais profunda)\n\nConfiguração de COMPUTADOR: aplicada na inicialização.\nConfiguração de USUÁRIO:    aplicada no logon.',
              legenda:
                'Exceções: **Imposto** (Enforced) impede que políticas mais baixas substituam uma configuração; **Bloquear herança** impede que a OU receba políticas de cima.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Recurso', 'Função'],
              linhas: [
                ['Vínculo (link)', 'associa a GPO a um local (domínio, OU, site)'],
                ['Filtro de segurança', 'limita a GPO a certos grupos ou computadores'],
                ['Filtro WMI', 'condiciona a GPO a atributos (versão do Windows, modelo)'],
                ['Imposto (Enforced)', 'prevalece sobre as demais'],
                ['Bloquear herança', 'OU não recebe políticas dos níveis superiores'],
                [
                  'Loopback',
                  'aplica configurações de usuário conforme o computador (salas, quiosques)',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Atualização e verificação',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                'gpupdate /force          # força nova avaliação das políticas (pode exigir logoff/reinício)\ngpresult /r              # resumo: GPOs aplicadas ao usuário e ao computador\ngpresult /h relatorio.html   # relatório detalhado em HTML\n# (somente leitura; o relatório mostra também GPOs NEGADAS e o motivo)',
              legenda:
                '`gpresult` é a principal ferramenta para responder "por que esta política chegou (ou não chegou) aqui?".',
            },
          ],
        },
        {
          titulo: 'Gerenciamento moderno: Intune e MDM',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Aspecto', 'GPO (local)', 'Intune/MDM (nuvem)'],
              linhas: [
                [
                  'Alcance',
                  'computadores no domínio (rede corporativa)',
                  'dispositivos em qualquer lugar com internet',
                ],
                ['Dispositivos', 'Windows ingressado no domínio', 'Windows, Android, iOS, macOS'],
                ['Aplicação', 'na rede ou VPN', 'pela internet'],
                [
                  'Cenário típico',
                  'parque de desktops e notebooks corporativos',
                  'trabalho remoto, celulares, parque híbrido',
                ],
              ],
              legenda:
                'Muitas empresas usam os dois ao mesmo tempo (**cogerenciamento**), migrando aos poucos.',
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
          titulo: '"A política não está chegando"',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Confirme a OU do objeto',
                  texto: 'O computador/usuário está na OU onde a GPO está vinculada?',
                },
                {
                  titulo: 'Veja o que foi aplicado',
                  texto: '`gpresult /r` ou `/h` no computador do usuário.',
                },
                {
                  titulo: 'Procure "GPOs negadas"',
                  texto:
                    'O relatório indica o motivo: filtro de segurança, WMI, herança bloqueada.',
                },
                {
                  titulo: 'Verifique a conectividade e o DC',
                  texto: 'O computador alcança o controlador de domínio? DNS correto?',
                },
                {
                  titulo: 'Force e reinicie',
                  texto:
                    '`gpupdate /force` e novo logon; algumas configurações só aplicam na inicialização.',
                },
                { titulo: 'Escale com evidências', texto: 'Anexe o relatório e a OU ao chamado.' },
              ],
            },
          ],
        },
        {
          titulo: 'Exemplos de causas comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  'Unidade de rede não aparece',
                  'GPO de mapeamento não alcança o usuário; usuário fora do grupo de filtro; sem acesso ao servidor',
                ],
                [
                  'Impressora não instalada',
                  'GPO/Preferências aplicam por localidade; computador na OU errada',
                ],
                [
                  'Computador novo sem o programa padrão',
                  'objeto na OU padrão ou fora da OU de implantação',
                ],
                [
                  'Tela não bloqueia',
                  'GPO de segurança não aplicada ou substituída por outra de prioridade maior',
                ],
                [
                  'Política antiga continua valendo',
                  'cache; falta de reinício; GPO desvinculada, mas configuração "tatuada" no registro',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Inventário e conformidade',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Ferramentas de inventário e conformidade (como o Intune ou soluções corporativas de gestão) mostram **modelo, número de série, sistema, versão, criptografia de disco, antivírus e atualizações** de cada dispositivo. O suporte as usa para confirmar **quem usa qual equipamento**, verificar se um dispositivo está **em conformidade** (se não, pode perder acesso a recursos) e planejar substituições.',
            },
          ],
        },
        {
          titulo: 'Na vida profissional',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Entender GPO muda o jeito de atender: em vez de "acertar" um computador manualmente (e perder a correção no próximo reinício), você identifica **por que** a configuração está errada e corrige na origem (OU, grupo, política). Isso reduz chamados repetidos e deixa o parque padronizado, o que é essencial em empresas com milhares de máquinas.',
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
              texto:
                '**Alterar configuração local** em um computador gerenciado: a GPO sobrescreve na próxima atualização, e o problema volta.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar uma GPO** sem avaliar o alcance: um erro afeta milhares de máquinas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Esquecer que políticas de computador exigem reinício** e as de usuário exigem novo logon.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Conflitos entre GPOs:** várias políticas configurando o mesmo item; a ordem de aplicação decide.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**GPOs gigantes e sem documentação:** difíceis de depurar. Prefira GPOs pequenas, com nome e descrição claros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Testar mudanças em produção:** use OUs e grupos de teste.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Confiar só no `gpupdate`:** sem rede ao DC, nada acontece.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Mudanças em GPOs** são processos de **mudança** (ITIL): precisam de aprovação, janela e plano de reversão.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Após uma atualização de segurança, os computadores de uma unidade passaram a pedir confirmação a cada acesso a uma pasta de rede. O `gpresult` mostrou uma GPO nova, vinculada ao domínio inteiro, com o item "Prompt for credentials". Um filtro de segurança errado a aplicava a todos em vez de ao grupo de teste. A correção foi ajustar o escopo e documentar. A lição: **toda GPO precisa de escopo explícito e teste em grupo piloto**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: SYSVOL, replicação e cache de políticas',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Uma GPO tem duas partes: o **container no AD** (versão, vínculos, atributos) e o **modelo no SYSVOL**, uma pasta replicada entre os controladores com os arquivos de configuração. Se a replicação do SYSVOL falhar, os DCs ficam com versões diferentes, e computadores atendidos por DCs distintos recebem políticas diferentes: um problema difícil de perceber sem comparar. Os clientes **atualizam em segundo plano** (por padrão, a cada 90 minutos, com variação aleatória) e **mantêm cache** das últimas políticas. Em dispositivos modernos, a nuvem (MDM) usa ciclos próprios de sincronização, daí as diferenças de tempo de efeito.',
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
                ['GPO', 'configuração central por OU'],
                ['Ordem', 'local, site, domínio, OU (a última vence)'],
                ['Imposto / bloquear herança', 'exceções à herança'],
                ['`gpresult` / `gpupdate`', 'verificar e forçar'],
                ['Intune/MDM', 'gerenciamento pela nuvem'],
                ['Mudança', 'testar em piloto e documentar'],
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
                  'O que é uma GPO?',
                  'conjunto de configurações aplicado a usuários e computadores de forma central',
                ],
                ['Qual ferramenta mostra as GPOs aplicadas?', '`gpresult`'],
                [
                  'Por que correção local não dura em máquina gerenciada?',
                  'a GPO reaplica as configurações',
                ],
                ['Qual a ordem de aplicação das GPOs?', 'local, site, domínio e OU'],
                [
                  'Que ferramentas gerenciam dispositivos pela nuvem?',
                  'soluções MDM, como o Intune',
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
                'Próxima aula: **Notebooks Dell, Asus, HP e Lenovo: BIOS, imagem e domínio**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
