import type { Teoria } from '@/domain/teoria';

const teoria: Teoria = {
  aulaId: 'suporte.m03.a01',
  resumo:
    'Microsoft Office 2013 a 2024: versões, licenciamento por volume e assinatura, Microsoft 365 Apps, ativação, conflitos entre versões, canais de atualização, reparo, desinstalação limpa, add-ins e compatibilidade de arquivos.',
  abas: [
    {
      id: 'visao',
      titulo: 'Visão geral',
      icone: '🧭',
      cor: 'azul',
      secoes: [
        {
          titulo: 'Várias gerações convivendo',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Em empresas grandes, é comum conviver com **várias versões** do Microsoft Office ao mesmo tempo: Office 2013, 2016, 2019, 2021, 2024 (licenças **perpétuas**, compradas uma vez) e o **Microsoft 365 Apps** (licença por **assinatura**, sempre atualizado). Cada uma tem regras próprias de **ativação**, **atualização** e **compatibilidade**, e misturá-las na mesma máquina é uma das principais causas de problemas.',
            },
            {
              tipo: 'destaque',
              variante: 'ideia',
              texto:
                'É como ter **várias edições de uma enciclopédia** na mesma estante: todas funcionam, mas se você tentar encaixar um volume de uma edição em outra, as páginas não casam. O Microsoft 365 é a versão *online* que se reescreve sozinha.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Versão', 'Modelo', 'Atualizações', 'Observações'],
              linhas: [
                [
                  'Office 2013',
                  'perpétuo',
                  'fim do suporte (abril de 2023)',
                  'risco de segurança; migrar',
                ],
                [
                  'Office 2016 / 2019',
                  'perpétuo',
                  'fim do suporte (outubro de 2025 para ambos)',
                  'planejar migração',
                ],
                ['Office 2021', 'perpétuo', 'suporte até outubro de 2026', 'sem novos recursos'],
                ['Office 2024', 'perpétuo', 'suporte até outubro de 2029', 'versão LTSC/atual'],
                [
                  'Microsoft 365 Apps',
                  'assinatura',
                  'contínuas (canais mensal, semestral)',
                  'recursos novos e correções de segurança',
                ],
              ],
              legenda:
                'Datas de suporte mudam: **confirme sempre** no ciclo de vida oficial da Microsoft antes de decidir.',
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
          titulo: 'Licenciamento e ativação',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Modelo', 'Como ativa', 'Observações'],
              linhas: [
                [
                  'Volume (KMS/MAK)',
                  'servidor interno (KMS) ou chave múltipla (MAK)',
                  'o computador precisa **alcançar o KMS** a cada ~180 dias',
                ],
                [
                  'Assinatura (Microsoft 365)',
                  'login da conta corporativa (identidade na nuvem)',
                  'exige licença atribuída ao usuário e conexão periódica',
                ],
                ['Varejo / OEM', 'chave individual', 'não recomendado em ambiente corporativo'],
              ],
              legenda:
                'Erros típicos: "produto não licenciado" (sem acesso ao KMS ou licença não atribuída), "limite de dispositivos" e "conta sem licença".',
            },
            {
              tipo: 'codigo',
              linguagem: 'powershell',
              fonte:
                '# verificação de licença do Office (somente leitura) - caminho varia conforme a versão\ncscript "C:\\\\Program Files\\\\Microsoft Office\\\\Office16\\\\OSPP.VBS" /dstatus\n# resultado: LICENSE STATUS (LICENSED / NOTIFICATION / ...), tipo (VOLUME_KMSCLIENT) e dias restantes',
              legenda:
                'O comando só **lê** o estado. Alterações de licença seguem o procedimento da empresa.',
            },
          ],
        },
        {
          titulo: 'Tecnologia de instalação e conflitos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Tipo', 'Característica'],
              linhas: [
                [
                  'Clique para Executar (C2R)',
                  'instalação virtualizada pela internet; padrão do Microsoft 365 e do Office 2016+',
                ],
                [
                  'MSI (Windows Installer)',
                  'instalação tradicional (Office 2013 e 2016 de volume antigo)',
                ],
              ],
              legenda:
                'O Office **não permite** misturar C2R e MSI **da mesma versão** na mesma máquina, e a convivência de versões diferentes (2016 e 2021, por exemplo) pode causar conflitos de associação de arquivos, add-ins e atalhos.',
            },
            {
              tipo: 'tabela',
              cabecalho: ['Sintoma', 'Provável causa'],
              linhas: [
                [
                  'Mensagem "Conflito de instalação" ao instalar',
                  'mistura de MSI e C2R, ou versão anterior parcial',
                ],
                [
                  'Word abre arquivos em versão errada',
                  'duas versões instaladas e associação de arquivos apontando para a antiga',
                ],
                [
                  'Add-in desaparece ou trava o programa',
                  'add-in incompatível com a versão ou a arquitetura (32 x 64 bits)',
                ],
                ['Excel/Word iniciam em "modo de segurança"', 'falha anterior; add-in suspeito'],
                [
                  '"Desculpe, tivemos um problema" ao abrir arquivos grandes',
                  'memória, arquitetura 32 bits ou arquivo corrompido',
                ],
              ],
            },
          ],
        },
        {
          titulo: 'Canais de atualização do Microsoft 365 Apps',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Canal', 'Frequência', 'Perfil'],
              linhas: [
                ['Atual (Current)', 'mensal, com recursos novos', 'usuários que querem novidades'],
                [
                  'Mensal Enterprise',
                  'mensal, em datas previsíveis',
                  'TI que precisa de planejamento',
                ],
                ['Semestral Enterprise', 'duas vezes ao ano', 'ambientes muito conservadores'],
              ],
              legenda:
                'A empresa decide o canal, geralmente por política; o suporte não deve trocar por conta própria.',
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
          titulo: 'O Office não abre ou trava: roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                {
                  titulo: 'Identifique a versão e o tipo',
                  texto: 'Arquivo > Conta > Sobre: versão, canal, 32/64 bits, licença.',
                },
                {
                  titulo: 'Teste em modo de segurança',
                  texto:
                    'Mantenha a tecla Ctrl ao abrir (ou `outlook /safe`): se funciona, suspeite de **add-ins**.',
                },
                {
                  titulo: 'Desative add-ins',
                  texto: 'Arquivo > Opções > Suplementos > Gerenciar COM > Ir.',
                },
                {
                  titulo: 'Reparo rápido',
                  texto:
                    'Configurações > Aplicativos > Office > Modificar > Reparo rápido (offline).',
                },
                {
                  titulo: 'Reparo online',
                  texto: 'Se persistir, reparo online (reinstala componentes pela internet).',
                },
                {
                  titulo: 'Desinstalação limpa',
                  texto:
                    'Com a ferramenta oficial de suporte da Microsoft; depois reinstale pela fonte corporativa.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Ativação: roteiro',
          blocos: [
            {
              tipo: 'passos',
              itens: [
                { titulo: 'Qual o modelo?', texto: 'Assinatura (conta) ou volume (KMS)?' },
                {
                  titulo: 'A conta tem licença?',
                  texto: 'Confirme no portal de administração se há licença atribuída.',
                },
                {
                  titulo: 'Tem conexão?',
                  texto: 'O KMS exige rede corporativa/VPN; a assinatura, internet.',
                },
                { titulo: 'Hora e data corretas?', texto: 'Hora errada impede a ativação.' },
                {
                  titulo: 'Saia e entre na conta',
                  texto: 'Arquivo > Conta > Sair; feche tudo; entre de novo.',
                },
                {
                  titulo: 'Escale com evidência',
                  texto: 'Mensagem de erro e resultado da verificação de licença.',
                },
              ],
            },
          ],
        },
        {
          titulo: 'Compatibilidade de arquivos',
          blocos: [
            {
              tipo: 'tabela',
              cabecalho: ['Situação', 'Orientação'],
              linhas: [
                [
                  'Arquivo `.docx` aberto em versão antiga',
                  'funciona a partir do Office 2007; recursos novos podem se perder',
                ],
                [
                  'Macros em planilhas (`.xlsm`)',
                  'podem ser **bloqueadas** se baixadas da internet; liberar apenas arquivos confiáveis',
                ],
                ['Excel 32 x 64 bits', 'macros com `Declare` antigas podem falhar em 64 bits'],
                ['Arquivos grandes de Excel/Access', 'preferir 64 bits'],
                [
                  'Fórmulas novas (XLOOKUP, arrays dinâmicos)',
                  'só nas versões novas; quem usa versão antiga vê erros',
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
                'Problemas com Office estão entre os chamados mais comuns, e a maioria nasce de **três fontes**: ativação, conflito de versões e add-ins. Quem consegue identificar rapidamente qual delas é a causa resolve em minutos, sem reinstalar. Também é papel do suporte **sinalizar versões fora de suporte**, pois representam risco de segurança e de compatibilidade.',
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
                '**Instalar uma versão por cima de outra** sem desinstalar corretamente: gera conflitos duradouros.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Usar chaves "da internet"** ou ativadores: ilegal, sem suporte e com risco de malware.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Reinstalar como primeira ação:** testar modo de segurança e reparo costuma resolver sem perder configurações.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Liberar macros** de origem desconhecida: vetor comum de ataque.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto: '**Misturar 32 e 64 bits** de componentes (Office, Visio, Project, add-ins).',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Desinstalar sem backup** de assinaturas, modelos (`.dotx`) e dicionários personalizados.',
            },
            {
              tipo: 'destaque',
              variante: 'erro',
              texto:
                '**Alterar o canal de atualização** de um computador isolado: foge do padrão e gera comportamento diferente.',
            },
            {
              tipo: 'destaque',
              variante: 'atencao',
              texto:
                '**Versões fora de suporte** não recebem correções de segurança: registre o risco e proponha migração.',
            },
          ],
        },
        {
          titulo: 'Um exemplo do dia a dia',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'Após a instalação do Office 2021 em computadores que tinham o 2016, vários usuários relataram que "o Excel abre duas vezes" e que atalhos antigos davam erro. A causa era a **coexistência** das duas versões e atalhos apontando para a antiga. A solução foi padronizar: desinstalar a 2016 com a ferramenta oficial, reinstalar a 2021 pelo pacote corporativo e corrigir as associações por política. A regra passou a ser **uma versão por máquina**.',
            },
          ],
        },
        {
          titulo: 'Por dentro: o que é o Clique para Executar',
          blocos: [
            {
              tipo: 'texto',
              texto:
                'O **Click-to-Run** instala o Office em um ambiente **virtualizado** na pasta `Program Files\\\\Microsoft Office\\\\root`, com um **serviço** (Microsoft Office Click-to-Run) que baixa e aplica as atualizações em segundo plano. Isso permite atualizações rápidas e a **troca de canal** sem reinstalar, mas também significa que, se o serviço for desativado ou o acesso à CDN da Microsoft for bloqueado (proxy), o Office fica sem atualizações. Em empresas, a atualização é frequentemente controlada por **Configuration Manager**, **Intune** ou **Office Deployment Tool**, com arquivos de configuração que definem edição, idioma, canal e aplicativos instalados (por exemplo, sem OneDrive, Teams ou Access).',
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
                ['Versões', '2013 a 2024 (perpétuas) e Microsoft 365 (assinatura)'],
                ['Ativação', 'KMS/MAK ou conta com licença'],
                ['Conflitos', 'MSI x C2R, versões diferentes, 32 x 64 bits'],
                ['Modo de segurança', 'isola add-ins'],
                ['Reparo', 'rápido, online, desinstalação limpa'],
                ['Suporte', 'conferir datas oficiais; migrar o que expirou'],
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
                  'Qual a diferença entre licença perpétua e assinatura?',
                  'perpétua é comprada uma vez; assinatura é paga periodicamente e sempre atualizada',
                ],
                [
                  'Como saber se um add-in causa o problema?',
                  'abrindo o programa em modo de segurança',
                ],
                ['Pode-se misturar C2R e MSI da mesma versão?', 'não'],
                ['O que o KMS exige do computador?', 'alcançar o servidor KMS periodicamente'],
                ['Por que evitar versões fora de suporte?', 'não recebem correções de segurança'],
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
                'Próxima aula: **Microsoft 365 (E1 e E3) e Exchange Online**.',
              ],
            },
          ],
        },
      ],
    },
  ],
};

export default teoria;
