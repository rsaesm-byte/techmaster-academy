import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m04.a01',
  resumo:
    'Impressão e periféricos: spooler, filas e servidores de impressão, drivers, protocolos IPP, LPR e RAW, impressoras de rede, multifuncionais, scanners, USB, monitores, docks e diagnóstico de falhas.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Do clique em Imprimir ao papel',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Imprimir parece simples, mas envolve uma **cadeia**: o aplicativo gera o documento, o **driver** o converte para a linguagem da impressora, o **spooler** guarda o trabalho em uma **fila**, e ele segue por rede ou USB até o equipamento. Em empresas, a maioria das impressoras é de **rede**, compartilhada por um **servidor de impressão** que centraliza drivers, filas, permissões e controle de cotas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É um **serviço de entrega**: você entrega o pacote (documento) à central (spooler), que o embala (driver) e o despacha pela rota certa (rede) até o destinatário (impressora). Se o pacote trava na central, nada chega.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Etapa', 'Componente', 'Falhas típicas'],
              linhas: [
                [
                  '1. Aplicativo',
                  'Word, navegador, sistema',
                  'arquivo corrompido, configuração de página',
                ],
                [
                  '2. Driver',
                  'tradutor para a impressora',
                  'driver errado ou antigo; conflito de versões',
                ],
                [
                  '3. Spooler / fila',
                  'serviço de spooler (`Spooler`)',
                  'trabalho travado, serviço parado',
                ],
                [
                  '4. Transporte',
                  'rede, USB, servidor de impressão',
                  'porta, IP alterado, VLAN, bloqueio',
                ],
                [
                  '5. Equipamento',
                  'painel, papel, toner, firmware',
                  'atolamento, erro de hardware, memória cheia',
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
          titulo: 'Tipos de conexão',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Como funciona', 'Observações'],
              linhas: [
                [
                  'Impressora local (USB)',
                  'ligada direto ao computador',
                  'simples; difícil de gerenciar em escala',
                ],
                [
                  'Impressora de rede por IP',
                  'porta TCP/IP direta ao equipamento',
                  'depende de IP fixo ou reserva DHCP',
                ],
                [
                  'Compartilhada por servidor',
                  '`\\\\servidor\\\\impressora`',
                  'drivers e permissões centralizados',
                ],
                [
                  'Impressão segura/pull printing',
                  'libera com crachá ou senha no equipamento',
                  'evita documentos esquecidos na bandeja',
                ],
                [
                  'Impressão na nuvem / IPP',
                  'protocolo moderno, sem drivers específicos',
                  'em adoção',
                ],
              ],
              legenda:
                'Em ambiente corporativo, o usual é conectar por **servidor** (nome da fila), e não por IP em cada máquina.',
            },
          ],
        },
        {
          titulo: 'Driver, porta e protocolo',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Conceito', 'O que é'],
              linhas: [
                [
                  'Driver',
                  'software que traduz o documento para a linguagem do equipamento (PCL, PostScript)',
                ],
                ['Porta', 'endereço de destino (USB, IP:porta, caminho de rede)'],
                [
                  'RAW (9100) / LPR / IPP',
                  'protocolos de envio (RAW pela porta 9100 é o mais comum)',
                ],
                [
                  'Driver universal (UPD)',
                  'um driver que atende vários modelos do mesmo fabricante',
                ],
                ['Pontuação e arquitetura', 'drivers de 32 e 64 bits, versão 3 ou 4'],
              ],
              legenda:
                'Instalar o **driver certo** (do fabricante, na versão homologada) evita a maioria das falhas de impressão.',
            },
          ],
        },
        {
          titulo: 'Periféricos comuns',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Periférico', 'Pontos de atenção'],
              linhas: [
                [
                  'Scanner e multifuncional',
                  'digitalizar para e-mail/pasta usa conta de serviço e pasta de rede',
                ],
                [
                  'Monitor e dock',
                  'cabos e adaptadores (HDMI, DisplayPort, USB-C), driver do dock e resolução',
                ],
                [
                  'Leitor de cartão/crachá/token',
                  'driver, serviço de cartão inteligente e porta USB',
                ],
                ['Teclado, mouse, headset', 'bateria, receptor, dispositivo de áudio padrão'],
                ['Webcam', 'permissão do sistema e do aplicativo, outro programa usando a câmera'],
                ['Pen drive/disco externo', 'política pode bloqueá-los; risco de malware'],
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
          titulo: '"Não imprime": roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Delimite',
                  texto: 'Só este usuário? Só este documento? Só esta impressora? Todos?',
                },
                {
                  titulo: 'Veja a fila no computador',
                  texto: 'Há trabalhos travados? Impressora "offline"?',
                },
                {
                  titulo: 'Veja o equipamento',
                  texto: 'Painel de erro, papel, toner, conexão de rede, IP.',
                },
                { titulo: 'Teste outro documento e outro aplicativo', texto: 'Isola o arquivo.' },
                { titulo: 'Teste outro computador', texto: 'Isola a máquina e o driver.' },
                {
                  titulo: 'Limpe o spooler (se for a causa)',
                  texto:
                    'Parar o serviço, apagar os trabalhos e iniciar; só em máquinas autorizadas.',
                },
                {
                  titulo: 'Reinstale a fila/driver correto',
                  texto: 'Pelo servidor de impressão ou pacote homologado.',
                },
                {
                  titulo: 'Escale com dados',
                  texto: 'Modelo, fila, IP, mensagem, horário e testes feitos.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Limpando o spooler (procedimento seguro)',
          blocos: [
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# Em computador autorizado e com o usuário ciente de que trabalhos pendentes serão cancelados\nStop-Service -Name Spooler\nGet-ChildItem "$env:SystemRoot\\\\System32\\\\spool\\\\PRINTERS" -File | Remove-Item\nStart-Service -Name Spooler',
              legenda:
                'Cancela **todos** os trabalhos pendentes da máquina. Use somente quando a fila estiver realmente travada.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                'Apague apenas a pasta de fila de impressão; nunca outras pastas do sistema. Em dúvida, consulte o procedimento da equipe.',
            },
          ],
        },
        {
          titulo: 'Diagnóstico por sintoma',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Causa provável'],
              linhas: [
                [
                  'Impressora aparece "offline"',
                  'rede, IP alterado, impressora desligada, serviço do spooler',
                ],
                ['Imprime caracteres estranhos', 'driver incorreto (linguagem PCL x PostScript)'],
                ['Fila trava no primeiro documento', 'arquivo problemático ou driver defeituoso'],
                ['Só uma pessoa não imprime', 'permissão, fila errada, perfil, driver local'],
                [
                  'Todos de um setor não imprimem',
                  'equipamento, rede/VLAN, servidor de impressão, IP',
                ],
                ['Impressão lenta ou com faixas', 'toner/cilindro, resolução, driver, rede'],
                [
                  'Digitalizar para e-mail não funciona',
                  'autenticação SMTP, conta de serviço, pasta de rede, relay',
                ],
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
                'Impressão e periféricos concentram um volume enorme de chamados, e quem os resolve bem ganha tempo para tarefas mais complexas. O segredo é **delimitar** (um usuário, um setor, um modelo?) e **padronizar** (drivers, filas, nomes, reservas de IP). Em muitas empresas, a impressão é terceirizada, e o suporte atua como **primeiro nível**, coletando os dados que o fornecedor pede para acionar a manutenção.',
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
                '**Instalar drivers de fontes desconhecidas** ou "genéricos": instabilidade e risco de malware.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar** várias versões de driver do mesmo modelo no servidor.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Apontar a impressora pelo IP** sem reserva: se o IP mudar, todos perdem a impressão.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Limpar o spooler sem avisar** quem aguarda impressões.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Documentos sensíveis esquecidos** na bandeja: use impressão segura quando disponível.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Ignorar a segurança dos multifuncionais:** firmware antigo, senha padrão do painel e serviços abertos são brechas.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Manusear o equipamento** além do nível autorizado: risco físico (fusor quente, alta tensão) e perda de garantia.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Dados em disco:** multifuncionais guardam cópias de documentos digitalizados e impressos; em devolução ou descarte, o disco precisa ser apagado de forma segura.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em um andar inteiro, as impressões começaram a sair com caracteres estranhos após uma atualização de driver no servidor. A fila do servidor usava um driver **PostScript** novo, e as impressoras estavam configuradas para **PCL**. A reversão para o driver anterior corrigiu em minutos. O aprendizado: **testar o driver em uma fila-piloto** antes de aplicar em todo o andar, e manter o driver anterior à mão para reversão.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o spooler e as linguagens de impressão',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **spooler** do Windows grava cada trabalho em dois arquivos temporários (`.SPL`, com os dados, e `.SHD`, com as configurações), e um processo (`spoolsv.exe`) os envia à impressora quando ela estiver pronta, permitindo que você continue usando o aplicativo. As **linguagens de descrição de página** (PCL, PostScript, PDF nativo) definem como texto e gráficos são interpretados pelo equipamento; um driver da linguagem errada gera "lixo" impresso. Em segurança, o spooler foi alvo de vulnerabilidades graves (como a *PrintNightmare*), por isso as organizações restringem **quem pode instalar drivers**, o que também explica por que, às vezes, o usuário comum não consegue adicionar uma impressora sozinho.',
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
                ['Cadeia', 'aplicativo → driver → spooler → transporte → impressora'],
                ['Servidor de impressão', 'drivers e filas centralizados'],
                ['Driver certo', 'homologado, na versão correta'],
                ['Spooler', 'limpar só quando necessário e com aviso'],
                ['Delimitar', 'um usuário, um setor ou o modelo todo?'],
                ['Segurança', 'firmware, painel, impressão segura, descarte'],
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
                ['O que faz o spooler?', 'guarda e envia os trabalhos de impressão em fila'],
                [
                  'Por que usar um servidor de impressão?',
                  'para centralizar drivers, filas e permissões',
                ],
                [
                  'O que indica caracteres estranhos na impressão?',
                  'driver ou linguagem de impressão incorretos',
                ],
                [
                  'Por que evitar apontar a impressora pelo IP?',
                  'porque o IP pode mudar e todos perderiam a impressão',
                ],
                [
                  'Qual cuidado ao limpar o spooler?',
                  'avisar o usuário, pois todos os trabalhos pendentes serão cancelados',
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
                'Próxima aula: **Desempenho e falhas do computador**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
